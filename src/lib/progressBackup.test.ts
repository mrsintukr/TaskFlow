import assert from 'node:assert/strict';
import test from 'node:test';
import { SYLLABUS_LESSONS } from '../content/curriculum';
import { createInitialState } from './engine';
import {
  MAX_BACKUP_BYTES,
  buildBackupFilename,
  parseProgressBackup,
  serializeProgressBackup,
} from './progressBackup';

test('serializeProgressBackup and parseProgressBackup round-trip full learner state cleanly', () => {
  const firstLessonId = SYLLABUS_LESSONS[0].id;
  const base = createInitialState();
  base.lastLessonId = firstLessonId;
  base.lessons[firstLessonId] = {
    lessonId: firstLessonId,
    status: 'completed',
    currentStepIndex: 4,
    completedStepIds: ['s1', 's2', 's3', 's4'],
    firstAttemptCorrectCount: 3,
    firstAttemptTotalCount: 3,
    retryRecoveredCount: 0,
    hintsUsed: 0,
    dryRunCompleted: true,
    exercisePassed: true,
    lastActivityAt: '2026-11-26T10:00:00.000Z',
  };
  base.cMastery['c-01-structure-vars-io'] = {
    topicId: 'c-01-structure-vars-io',
    inspectedLines: [1, 2, 3],
    anatomyCompleted: true,
    maxDryRunStepReached: 5,
    clearedPredictionSteps: [3],
    dryRunCompleted: true,
    passedQuizIds: ['q1', 'q2', 'q3'],
    conceptVerified: true,
    passedFallbackIds: [],
    lastExplanationDraft: 'Complete explanation',
    lastAiFeedback: null,
    attempts: 1,
    masteredAt: '2026-11-26T10:05:00.000Z',
    updatedAt: '2026-11-26T10:05:00.000Z',
  };

  const json = serializeProgressBackup(base, '2026-11-26T10:15:00.000Z');
  const parsed = parseProgressBackup(json);

  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.state.lastLessonId, firstLessonId);
    assert.equal(parsed.summary.completedLessons, 1);
    assert.equal(parsed.summary.masteredCTopics, 1);
    assert.equal(parsed.summary.exportedAt, '2026-11-26T10:15:00.000Z');
    assert.ok(parsed.summary.unlockedBadgesCount >= 1);
  }
});

test('parseProgressBackup supports raw LearnerState JSON for backward compatibility', () => {
  const base = createInitialState();
  const parsed = parseProgressBackup(JSON.stringify(base));
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.summary.exportedAt, null);
    assert.equal(parsed.summary.completedLessons, 0);
  }
});

test('parseProgressBackup rejects oversized, malformed, and unrelated JSON payloads', () => {
  const oversized = parseProgressBackup('{}', MAX_BACKUP_BYTES + 1);
  assert.equal(oversized.ok, false);
  if (!oversized.ok) assert.equal(oversized.reason, 'size_exceeded');

  const broken = parseProgressBackup('{not-valid-json');
  assert.equal(broken.ok, false);
  if (!broken.ok) assert.equal(broken.reason, 'invalid_json');

  const unrelated = parseProgressBackup(JSON.stringify({ hello: 'world', count: 42 }));
  assert.equal(unrelated.ok, false);
  if (!unrelated.ok) assert.equal(unrelated.reason, 'invalid_schema');
});

test('buildBackupFilename produces stable YYYY-MM-DD backup filename', () => {
  const filename = buildBackupFilename(new Date(2026, 10, 26));
  assert.equal(filename, 'dsa-mentor-backup-2026-11-26.json');
});
