import test from 'node:test';
import assert from 'node:assert/strict';
import { getLessonById } from '../content/curriculum';
import {
  MAKAUT_PYQS,
  getPyqById,
  getPyqsByLessonId,
} from '../content/pyqBank';
import { getVisualizerById } from '../content/visualizers';
import { syncUnlockedBadges } from './achievements';
import { createInitialState, parseLearnerState } from './engine';
import {
  DEFAULT_PYQ_FILTERS,
  computeHighYieldTopics,
  computePyqStats,
  filterPyqs,
  recordPyqMcqAttempt,
  recordPyqSubjectiveGrade,
  savePyqDraft,
  setPyqStatus,
} from './pyqEngine';

test('MAKAUT_PYQS validates curriculum links, visualizer links, multilingual copy, and Group A keys', () => {
  assert.ok(MAKAUT_PYQS.length >= 50, 'Expected at least 50 curated MAKAUT PYQs across Units 1-4');
  const ids = new Set<string>();

  for (const q of MAKAUT_PYQS) {
    assert.equal(ids.has(q.id), false, `Duplicate PYQ id ${q.id}`);
    ids.add(q.id);
    assert.ok(getLessonById(q.lessonId), `Unknown lessonId ${q.lessonId} on ${q.id}`);
    if (q.visualizerId) {
      assert.ok(getVisualizerById(q.visualizerId), `Unknown visualizerId ${q.visualizerId} on ${q.id}`);
    }
    assert.ok(q.years.length > 0, `Missing exam years on ${q.id}`);
    assert.ok(q.prompt.en.length > 10);
    assert.ok(q.prompt.bn.length > 10);
    assert.ok(q.prompt.hinglish.length > 10);
    assert.doesNotMatch(q.sourceRef, /Part [123]|DSA-\d|Organizer/i, `Unclean sourceRef on ${q.id}`);
    if (q.organizerCorrection) {
      assert.doesNotMatch(
        q.organizerCorrection.citation,
        /Part [123]|DSA-\d|Organizer/i,
        `Unclean citation on ${q.id}`
      );
      assert.doesNotMatch(
        q.organizerCorrection.explanation.en,
        /Organizer|DSA-\d|Part [123]/i,
        `Unclean correction explanation on ${q.id}`
      );
    }

    if (q.group === 'A') {
      assert.equal(q.marks, 1);
      assert.equal(q.options?.length, 4);
      assert.ok(
        q.correctOptionIndex !== undefined &&
          q.correctOptionIndex >= 0 &&
          q.correctOptionIndex < 4
      );
    }
  }

  const treesAndGraphsQs = MAKAUT_PYQS.filter(
    (q) =>
      q.topicKey.includes('tree') ||
      q.topicKey.includes('graph')
  );
  assert.ok(treesAndGraphsQs.length >= 18, 'Expected comprehensive Trees & Graphs PYQs');
  assert.ok(treesAndGraphsQs.some((q) => q.group === 'A'));
  assert.ok(treesAndGraphsQs.some((q) => q.group === 'B'));
  assert.ok(treesAndGraphsQs.some((q) => q.group === 'C'));
  assert.ok(
    treesAndGraphsQs.filter((q) => Boolean(q.organizerCorrection)).length >= 5,
    'Expected Trees & Graphs Exam Guide Answer-Key Correction entries'
  );
});

test('filterPyqs accurately filters by Misprint Guard, Group, Unit, and Exam Year', () => {
  const misprints = filterPyqs(
    MAKAUT_PYQS,
    { ...DEFAULT_PYQ_FILTERS, misprintOnly: true },
    'en'
  );
  assert.ok(misprints.length >= 14);
  assert.ok(misprints.every((q) => Boolean(q.organizerCorrection)));

  const groupC = filterPyqs(
    MAKAUT_PYQS,
    { ...DEFAULT_PYQ_FILTERS, group: 'C' },
    'en'
  );
  assert.ok(groupC.length >= 5);
  assert.ok(groupC.every((q) => q.group === 'C' && q.marks === 15));

  const year2022 = filterPyqs(
    MAKAUT_PYQS,
    { ...DEFAULT_PYQ_FILTERS, year: 2022 },
    'en'
  );
  assert.ok(year2022.length > 0);
  assert.ok(year2022.every((q) => q.years.includes(2022)));
});

test('recordPyqMcqAttempt updates readiness stats and unlocks Answer-Key Fact-Checker badge', () => {
  let state = createInitialState();
  const misprintQs = MAKAUT_PYQS.filter((q) => q.group === 'A' && q.organizerCorrection);
  assert.ok(misprintQs.length >= 3);

  for (let i = 0; i < 3; i++) {
    const q = misprintQs[i];
    state = recordPyqMcqAttempt(state, q, q.correctOptionIndex!, '2026-11-23T10:00:00.000Z');
  }

  const stats = computePyqStats(state);
  assert.equal(stats.masteredCount, 3);
  assert.equal(stats.groupAAccuracyPct, 100);
  assert.equal(stats.misprintReviewed, 3);

  const { nextState, newlyUnlocked } = syncUnlockedBadges(state, '2026-11-23T10:00:00.000Z');
  assert.ok(newlyUnlocked.some((b) => b.id === 'misprint-spotter'));
  assert.ok(nextState.unlockedBadges['misprint-spotter']);
});

test('tracks subjective drafts, AI grading scores, high-yield repeat topics, and status updates', () => {
  let state = createInitialState();
  const polyQ = getPyqById('pyq-c-polynomial-addition-ll')!;
  assert.ok(polyQ);

  state = savePyqDraft(state, polyQ.id, 'struct Term { int coeff, exp; struct Term *next; };');
  assert.ok(state.pyqProgress[polyQ.id]?.lastDraft?.includes('struct Term'));

  state = recordPyqSubjectiveGrade(
    state,
    polyQ,
    'Complete polynomial merge solution',
    13,
    15,
    '2026-11-23T11:00:00.000Z'
  );
  assert.equal(state.pyqProgress[polyQ.id]?.bestScore, 13);
  assert.equal(state.pyqProgress[polyQ.id]?.status, 'mastered');

  const topics = computeHighYieldTopics(state);
  assert.ok(topics.length > 5);
  const polyTopic = topics.find((t) => t.topicKey === 'polynomial-ll')!;
  assert.ok(polyTopic.appearances >= 8);
  assert.equal(polyTopic.masteryPct, 100);

  state = setPyqStatus(state, polyQ, 'needs_review');
  assert.equal(state.pyqProgress[polyQ.id]?.status, 'needs_review');
});

test('parseLearnerState preserves backward compatibility when legacy JSON omits pyqProgress', () => {
  const legacyJson = JSON.stringify({
    version: 1,
    lastLessonId: 'u1-01-terminologies-org',
    lessons: {},
    attempts: [],
    reviews: {},
    savedCode: {},
    recentActivity: [],
  });
  const parsed = parseLearnerState(legacyJson);
  assert.equal(parsed.lastLessonId, 'u1-01-terminologies-org');
  assert.deepEqual(parsed.pyqProgress, {});

  const lessonPyqs = getPyqsByLessonId('u1-01-terminologies-org');
  assert.ok(lessonPyqs.length > 0);
});
