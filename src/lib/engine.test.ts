import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COURSE_META,
  SYLLABUS_LESSONS,
  SYLLABUS_UNITS,
  getLessonById,
} from '../content/curriculum';
import { VISUALIZER_TEMPLATES, getVisualizerById } from '../content/visualizers';
import { evaluateCExercise } from './cEvaluator';
import {
  checkStepAnswer,
  clampVisualizerFrame,
  computeLearningMetrics,
  createInitialState,
  getDueReviewQuestions,
  getNextRecommendedLesson,
  getUnitProgress,
  markStepCompleted,
  parseLearnerState,
  recordAttempt,
  recordReviewAnswer,
  setLessonStepIndex,
} from './engine';

test('PCC-CS301 syllabus integrity: 4 units, 38 hours, 21 lessons, valid visualizers and solutions', () => {
  assert.equal(COURSE_META.code, 'PCC-CS301');
  assert.equal(SYLLABUS_UNITS.length, 4);

  const totalHours = SYLLABUS_UNITS.reduce((acc, u) => acc + u.hours, 0);
  assert.equal(totalHours, 38);
  assert.equal(SYLLABUS_LESSONS.length, 21);

  const seenIds = new Set<string>();
  for (const lesson of SYLLABUS_LESSONS) {
    assert.ok(!seenIds.has(lesson.id), `Duplicate lesson id: ${lesson.id}`);
    seenIds.add(lesson.id);
    assert.ok(lesson.unitNumber >= 1 && lesson.unitNumber <= 4);
    assert.ok(lesson.steps.length >= 3, `${lesson.id} should have at least 3 steps`);

    for (const step of lesson.steps) {
      if (step.type === 'dry_run') {
        const tpl = getVisualizerById(step.templateId);
        assert.ok(tpl, `Missing visualizer template '${step.templateId}' in ${lesson.id}`);
        assert.ok(
          step.requiredStepsViewed <= tpl.frames.length,
          `requiredStepsViewed exceeds frames for ${step.templateId}`
        );
      }
      if (step.type === 'coding_exercise') {
        const evalRes = evaluateCExercise(
          step.solutionCode,
          step.functionName,
          step.testCases
        );
        assert.equal(
          evalRes.compileError,
          undefined,
          `Solution compile error in ${lesson.id}: ${evalRes.compileError}`
        );
        assert.equal(
          evalRes.allPassed,
          true,
          `Solution failed tests in ${lesson.id}: ${JSON.stringify(evalRes.results)}`
        );
      }
    }
  }
});

test('checkStepAnswer returns misconception feedback on wrong prediction and accepts correct option', () => {
  const lesson = getLessonById('u1-01-terminologies-org')!;
  const predictStep = lesson.steps.find((s) => s.id === 'u1-1-predict')!;

  const wrong = checkStepAnswer(predictStep, 'Arrays and Linked Lists');
  assert.ok(wrong);
  assert.equal(wrong.isCorrect, false);
  assert.match(wrong.explanation, /linear/i);
  assert.ok(wrong.misconception);

  const right = checkStepAnswer(predictStep, 'Trees and Graphs');
  assert.ok(right);
  assert.equal(right.isCorrect, true);
});

test('checkStepAnswer handles short_answer with whitespace normalization', () => {
  const lesson = getLessonById('u2-03-postfix-evaluation')!;
  const shortStep = lesson.steps.find((s) => s.id === 'u2-3-short')!;

  assert.equal(shortStep.type, 'short_answer');
  const accepted = shortStep.acceptedAnswers[0];
  const right = checkStepAnswer(shortStep, `  ${accepted}  `);
  assert.ok(right);
  assert.equal(right.isCorrect, true);

  const wrong = checkStepAnswer(shortStep, '99999');
  assert.ok(wrong);
  assert.equal(wrong.isCorrect, false);
});

test('recordAttempt tracks first-attempt accuracy and retry recovery accurately', () => {
  const lesson = getLessonById('u1-01-terminologies-org')!;
  const step = lesson.steps.find((s) => s.id === 'u1-1-predict')!;

  let state = createInitialState();
  state = recordAttempt(state, lesson, step, 'Arrays and Linked Lists', false);
  assert.equal(state.lessons[lesson.id].firstAttemptTotalCount, 1);
  assert.equal(state.lessons[lesson.id].firstAttemptCorrectCount, 0);
  assert.equal(state.lessons[lesson.id].retryRecoveredCount, 0);
  assert.equal(state.lessons[lesson.id].completedStepIds.includes(step.id), false);

  state = recordAttempt(state, lesson, step, 'Trees and Graphs', true);
  assert.equal(state.lessons[lesson.id].firstAttemptTotalCount, 1);
  assert.equal(state.lessons[lesson.id].firstAttemptCorrectCount, 0);
  assert.equal(state.lessons[lesson.id].retryRecoveredCount, 1);
  assert.equal(state.lessons[lesson.id].completedStepIds.includes(step.id), true);
});

test('completing all steps of Unit 1 Lesson 1 updates unit progress, schedules review, and advances', () => {
  const lesson1 = getLessonById('u1-01-terminologies-org')!;
  let state = createInitialState();

  assert.equal(getNextRecommendedLesson(state).id, 'u1-01-terminologies-org');
  assert.deepEqual(getUnitProgress(state, 1), {
    unitNumber: 1,
    completed: 0,
    total: 5,
    pct: 0,
  });

  for (const step of lesson1.steps) {
    state = markStepCompleted(state, lesson1, step.id);
  }

  assert.equal(state.lessons[lesson1.id].status, 'completed');
  assert.equal(getNextRecommendedLesson(state).id, 'u1-02-ds-operations');
  assert.deepEqual(getUnitProgress(state, 1), {
    unitNumber: 1,
    completed: 1,
    total: 5,
    pct: 20,
  });

  const due = getDueReviewQuestions(state);
  assert.equal(due.length, 1);
  assert.equal(due[0].lessonId, lesson1.id);

  // Answering the review question correctly clears it from due queue
  state = recordReviewAnswer(state, due[0], true);
  assert.equal(getDueReviewQuestions(state).length, 0);

  const metrics = computeLearningMetrics(state);
  assert.equal(metrics.completedLessons, 1);
  assert.equal(metrics.totalJourneyLessons, 21);
  assert.equal(metrics.delayedReviewAccuracyPct, 100);
});

test('parseLearnerState recovers safely from malformed JSON', () => {
  const bad = parseLearnerState('{not valid json');
  assert.equal(bad.version, 1);
  assert.deepEqual(bad.lessons, {});

  const wrongVersion = parseLearnerState(JSON.stringify({ version: 99 }));
  assert.equal(wrongVersion.version, 1);
});

test('setLessonStepIndex clamps within bounds and preserves lastLessonId', () => {
  const lesson = getLessonById('u3-01-singly-linked-list')!;
  let state = createInitialState();
  state = setLessonStepIndex(state, lesson, 999);
  assert.equal(state.lessons[lesson.id].currentStepIndex, lesson.steps.length - 1);
  state = setLessonStepIndex(state, lesson, -5);
  assert.equal(state.lessons[lesson.id].currentStepIndex, 0);
  assert.equal(state.lastLessonId, lesson.id);
});

test('clampVisualizerFrame and all 10 visualizer templates maintain valid step bounds', () => {
  assert.equal(clampVisualizerFrame(0, -1, 10), 0);
  assert.equal(clampVisualizerFrame(9, 1, 10), 9);
  assert.equal(clampVisualizerFrame(2, 1, 10), 3);

  assert.equal(VISUALIZER_TEMPLATES.length, 10);
  for (const tpl of VISUALIZER_TEMPLATES) {
    assert.ok(tpl.unitNumber >= 1 && tpl.unitNumber <= 4);
    assert.ok(tpl.frames.length >= 4, `${tpl.id} should have multiple trace frames`);
    for (const frame of tpl.frames) {
      assert.ok(frame.activeLine >= 1);
      for (const idx of frame.highlightedIndexes) {
        assert.ok(
          idx >= 0 && idx < frame.arrayValues.length,
          `Out of bounds highlight ${idx} in ${tpl.id} step ${frame.stepNumber}`
        );
      }
      for (const ptr of frame.pointers) {
        assert.ok(
          ptr.index >= 0 && ptr.index < frame.arrayValues.length,
          `Out of bounds pointer ${ptr.name}=${ptr.index} in ${tpl.id} step ${frame.stepNumber}`
        );
      }
    }
  }
});
