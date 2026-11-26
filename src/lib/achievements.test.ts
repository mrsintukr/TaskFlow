import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BADGE_DEFINITIONS,
  computeStreakStats,
  evaluateBadges,
  recordActivityDate,
  syncUnlockedBadges,
} from './achievements';
import { createInitialState, markStepCompleted, parseLearnerState } from './engine';
import { SYLLABUS_LESSONS, getLessonById } from '../content/curriculum';

test('computeStreakStats handles consecutive days across month boundary, grace window, and broken streaks', () => {
  const empty = computeStreakStats([], '2026-02-02');
  assert.equal(empty.currentStreak, 0);
  assert.equal(empty.longestStreak, 0);
  assert.equal(empty.activeToday, false);
  assert.equal(empty.last7Days.length, 7);

  // Active across month boundary ending today
  const crossMonth = computeStreakStats(
    ['2026-01-30', '2026-01-31', '2026-02-01', '2026-02-01'],
    '2026-02-01'
  );
  assert.equal(crossMonth.currentStreak, 3);
  assert.equal(crossMonth.longestStreak, 3);
  assert.equal(crossMonth.totalActiveDays, 3);
  assert.equal(crossMonth.activeToday, true);

  // Grace window: active yesterday keeps currentStreak alive
  const grace = computeStreakStats(['2026-01-30', '2026-01-31', '2026-02-01'], '2026-02-02');
  assert.equal(grace.currentStreak, 3);
  assert.equal(grace.longestStreak, 3);
  assert.equal(grace.activeToday, false);

  // Missed 2 days: currentStreak resets to 0, longestStreak preserved
  const broken = computeStreakStats(['2026-01-10', '2026-01-11', '2026-01-12', '2026-01-13'], '2026-01-20');
  assert.equal(broken.currentStreak, 0);
  assert.equal(broken.longestStreak, 4);
});

test('BADGE_DEFINITIONS has 20 unique badges with full en/bn/hinglish copy and valid lesson IDs', () => {
  assert.equal(BADGE_DEFINITIONS.length, 20);
  const ids = new Set(BADGE_DEFINITIONS.map((b) => b.id));
  assert.equal(ids.size, 20);

  const syllabusSet = new Set(SYLLABUS_LESSONS.map((l) => l.id));
  for (const badge of BADGE_DEFINITIONS) {
    for (const lang of ['en', 'bn', 'hinglish'] as const) {
      assert.ok(badge.copy[lang].title.trim().length > 0, `Missing ${lang} title for ${badge.id}`);
      assert.ok(badge.copy[lang].description.trim().length > 0, `Missing ${lang} desc for ${badge.id}`);
      assert.ok(badge.copy[lang].unitLabel.trim().length > 0, `Missing ${lang} unitLabel for ${badge.id}`);
    }
    if (badge.requiredLessonIds) {
      assert.equal(badge.requiredLessonIds.length, badge.target);
      for (const lid of badge.requiredLessonIds) {
        assert.ok(syllabusSet.has(lid), `Badge ${badge.id} references unknown lesson ${lid}`);
      }
    }
  }
});

test('completing a syllabus lesson unlocks First Footstep once and does not duplicate on re-sync', () => {
  const lesson = getLessonById('u1-01-terminologies-org')!;
  let state = createInitialState();
  for (const step of lesson.steps) {
    state = markStepCompleted(state, lesson, step.id, undefined, '2026-03-10T10:00:00.000Z');
  }

  const firstSync = syncUnlockedBadges(state, '2026-03-10T10:00:00.000Z');
  assert.ok(firstSync.newlyUnlocked.some((b) => b.id === 'first-step'));
  assert.ok(firstSync.nextState.unlockedBadges['first-step']);
  assert.ok(firstSync.nextState.activityDates.includes('2026-03-10'));

  const secondSync = syncUnlockedBadges(firstSync.nextState, '2026-03-10T10:05:00.000Z');
  assert.equal(secondSync.newlyUnlocked.length, 0);
});

test('completing all Stack lessons unlocks Stack Architect and 3 consecutive days unlocks 3-Day Streak', () => {
  let state = createInitialState();
  const stackLessonIds = [
    'u2-01-adt-stack',
    'u2-02-infix-to-postfix',
    'u2-03-postfix-evaluation',
  ];

  for (const id of stackLessonIds) {
    const lesson = getLessonById(id)!;
    for (const step of lesson.steps) {
      state = markStepCompleted(state, lesson, step.id, undefined, '2026-03-12T09:00:00.000Z');
    }
  }

  state = {
    ...state,
    activityDates: recordActivityDate(
      recordActivityDate(recordActivityDate([], '2026-03-10'), '2026-03-11'),
      '2026-03-12'
    ),
  };

  const evaluated = evaluateBadges(state, '2026-03-12');
  const stackBadge = evaluated.find((b) => b.definition.id === 'ds-stacks')!;
  const streakBadge = evaluated.find((b) => b.definition.id === 'streak-3')!;

  assert.equal(stackBadge.unlocked, true);
  assert.equal(stackBadge.pct, 100);
  assert.equal(streakBadge.unlocked, true);
  assert.equal(streakBadge.current, 3);
});

test('parseLearnerState safely upgrades legacy JSON missing activityDates and unlockedBadges', () => {
  const legacyJson = JSON.stringify({
    version: 1,
    lastLessonId: 'u1-01-terminologies-org',
    lessons: {},
    attempts: [],
    reviews: {},
    savedCode: {},
    recentActivity: [],
  });
  const migrated = parseLearnerState(legacyJson);
  assert.equal(migrated.lastLessonId, 'u1-01-terminologies-org');
  assert.deepEqual(migrated.activityDates, []);
  assert.deepEqual(migrated.unlockedBadges, {});
});
