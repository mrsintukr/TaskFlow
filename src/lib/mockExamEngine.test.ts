import test from 'node:test';
import assert from 'node:assert/strict';
import { SYLLABUS_LESSONS } from '../content/curriculum';
import { VISUALIZER_TEMPLATES } from '../content/visualizers';
import {
  COMPLEXITY_MATRIX,
  EXAM_C_TEMPLATES,
  EXAM_FORMULAS,
  getLiveOrganizerMisprints,
} from '../content/cramSheet';
import { getPyqById } from '../content/pyqBank';
import { syncUnlockedBadges } from './achievements';
import { createInitialState, parseLearnerState } from './engine';
import {
  MOCK_PRESET_CONFIG,
  applyMockReportToLearnerState,
  applySelfScoreToReport,
  calculateMakautGrade,
  evaluateMockExamReport,
  formatCountdown,
  generateMockExam,
  resolveSubmittedGroupIds,
  setMockMcqAnswer,
  toggleMockFlag,
  toggleMockSelectedQuestion,
  updateMockWrittenAnswer,
} from './mockExamEngine';

test('generateMockExam creates valid full_70 and sprint_35 papers with zero duplicates and all-unit balance', () => {
  const full = generateMockExam('full_70', 'balanced', 202603);
  assert.equal(full.groupAIds.length, 10);
  assert.equal(full.groupBIds.length, 5);
  assert.equal(full.groupCIds.length, 5);
  assert.equal(full.totalDurationSeconds, 180 * 60);

  const fullAllIds = [...full.groupAIds, ...full.groupBIds, ...full.groupCIds];
  assert.equal(new Set(fullAllIds).size, 20, 'All 20 questions must be distinct');

  const unitsRepresented = new Set(fullAllIds.map((id) => getPyqById(id)?.unit));
  assert.deepEqual(Array.from(unitsRepresented).sort(), [1, 2, 3, 4]);

  const sprint = generateMockExam('sprint_35', 'high_yield', 98765);
  assert.equal(sprint.groupAIds.length, 10);
  assert.equal(sprint.groupBIds.length, 3);
  assert.equal(sprint.groupCIds.length, 2);
  assert.equal(sprint.totalDurationSeconds, 45 * 60);
  const sprintAll = [...sprint.groupAIds, ...sprint.groupBIds, ...sprint.groupCIds];
  assert.equal(new Set(sprintAll).size, 15);
});

test('Group B/C selection caps strictly enforce MAKAUT choose-any-N rules', () => {
  let exam = generateMockExam('full_70', 'balanced', 12345);
  // Attempt to select 4 of 5 Group B questions — cap is 3
  for (let i = 0; i < 4; i++) {
    exam = toggleMockSelectedQuestion(exam, 'B', exam.groupBIds[i]);
  }
  assert.equal(exam.selectedGroupBIds.length, MOCK_PRESET_CONFIG.full_70.groupBChoose);
  assert.equal(exam.selectedGroupBIds.includes(exam.groupBIds[3]), false);

  // Deselect one, then 4th can be selected
  exam = toggleMockSelectedQuestion(exam, 'B', exam.groupBIds[0]);
  exam = toggleMockSelectedQuestion(exam, 'B', exam.groupBIds[3]);
  assert.equal(exam.selectedGroupBIds.length, 3);
  assert.equal(exam.selectedGroupBIds.includes(exam.groupBIds[3]), true);

  // Flag toggle works symmetrically
  exam = toggleMockFlag(exam, exam.groupAIds[0]);
  assert.equal(exam.flaggedIds.includes(exam.groupAIds[0]), true);
  exam = toggleMockFlag(exam, exam.groupAIds[0]);
  assert.equal(exam.flaggedIds.includes(exam.groupAIds[0]), false);
});

test('calculateMakautGrade maps percentages accurately to O/E/A/B/C/D/F and grade points', () => {
  assert.equal(calculateMakautGrade(66, 70).grade, 'O');
  assert.equal(calculateMakautGrade(66, 70).gradePoint, 10);
  assert.equal(calculateMakautGrade(58, 70).grade, 'E');
  assert.equal(calculateMakautGrade(50, 70).grade, 'A');
  assert.equal(calculateMakautGrade(44, 70).grade, 'B');
  assert.equal(calculateMakautGrade(36, 70).grade, 'C');
  assert.equal(calculateMakautGrade(29, 70).grade, 'D');
  assert.equal(calculateMakautGrade(20, 70).grade, 'F');
  assert.equal(calculateMakautGrade(20, 70).gradePoint, 2);
});

test('evaluateMockExamReport, self-scoring, and applyMockReportToLearnerState unlock Mock Exam Finisher badge', () => {
  let exam = generateMockExam('sprint_35', 'balanced', 555);

  // Answer all 10 Group A MCQs accurately
  for (const id of exam.groupAIds) {
    const q = getPyqById(id)!;
    exam = setMockMcqAnswer(exam, id, q.correctOptionIndex!);
  }

  // Write answers for 2 Group B and 1 Group C
  exam = updateMockWrittenAnswer(exam, 'B', exam.groupBIds[0], 'Stack uses LIFO order with O(1) push/pop.');
  exam = updateMockWrittenAnswer(exam, 'B', exam.groupBIds[1], 'Circular queue avoids false overflow.');
  exam = updateMockWrittenAnswer(exam, 'C', exam.groupCIds[0], 'Detailed C algorithm and O(n log n) derivation.');

  assert.equal(resolveSubmittedGroupIds(exam, 'B').length, 2);
  assert.equal(resolveSubmittedGroupIds(exam, 'C').length, 1);

  const offlineReport = evaluateMockExamReport(exam, {}, { aiGradingUnavailable: true });
  assert.equal(offlineReport.totalScore, 10); // 10 Group A MCQs auto-graded
  assert.equal(offlineReport.aiGradingUnavailable, true);

  // Apply self-scores to written answers and confirm MAKAUT grade updates live
  let selfScored = applySelfScoreToReport(offlineReport, exam.groupBIds[0], 4);
  selfScored = applySelfScoreToReport(selfScored, exam.groupBIds[1], 5);
  selfScored = applySelfScoreToReport(selfScored, exam.groupCIds[0], 13);
  assert.equal(selfScored.totalScore, 32); // 10 + 4 + 5 + 13
  assert.equal(selfScored.grade, 'O'); // 32/35 = 91%

  // Persist into LearnerState and verify badge unlock
  const baseState = createInitialState();
  const nextState = applyMockReportToLearnerState(baseState, selfScored);
  assert.equal(nextState.activeMockExam, null);
  assert.equal(nextState.mockExamHistory.length, 1);

  const { newlyUnlocked } = syncUnlockedBadges(nextState);
  assert.ok(newlyUnlocked.some((b) => b.id === 'mock-finisher'));
});

test('parseLearnerState preserves backward compatibility for legacy JSON missing mock fields', () => {
  const legacy = JSON.stringify({
    version: 1,
    lastLessonId: null,
    lessons: {},
    attempts: [],
    reviews: {},
    savedCode: {},
    recentActivity: [],
  });
  const parsed = parseLearnerState(legacy);
  assert.equal(parsed.activeMockExam, null);
  assert.deepEqual(parsed.mockExamHistory, []);
});

test('formatCountdown formats HH:MM:SS and MM:SS accurately', () => {
  assert.equal(formatCountdown(10800), '03:00:00');
  assert.equal(formatCountdown(2700), '45:00');
  assert.equal(formatCountdown(59), '00:59');
  assert.equal(formatCountdown(-5), '00:00');
});

test('cramSheet datasets have valid trilingual copy, valid lesson/visualizer references, and 18 live misprints', () => {
  const lessonIds = new Set(SYLLABUS_LESSONS.map((l) => l.id));
  const vizIds = new Set(VISUALIZER_TEMPLATES.map((v) => v.id));

  assert.ok(COMPLEXITY_MATRIX.length >= 18);
  assert.equal(EXAM_C_TEMPLATES.length, 7);
  assert.equal(EXAM_FORMULAS.length, 8);
  assert.equal(getLiveOrganizerMisprints().length, 18);

  for (const row of COMPLEXITY_MATRIX) {
    assert.ok(lessonIds.has(row.lessonId), `Unknown lessonId ${row.lessonId} on matrix row ${row.id}`);
    if (row.visualizerId) {
      assert.ok(vizIds.has(row.visualizerId), `Unknown visualizerId ${row.visualizerId} on matrix row ${row.id}`);
    }
    for (const lang of ['en', 'bn', 'hinglish'] as const) {
      assert.ok(row.name[lang].trim().length > 0);
      assert.ok(row.examNote[lang].trim().length > 0);
    }
  }

  for (const tpl of EXAM_C_TEMPLATES) {
    assert.ok(lessonIds.has(tpl.lessonId), `Unknown lessonId ${tpl.lessonId} on template ${tpl.id}`);
    if (tpl.visualizerId) {
      assert.ok(vizIds.has(tpl.visualizerId), `Unknown visualizerId ${tpl.visualizerId} on template ${tpl.id}`);
    }
    assert.ok(tpl.code.trim().length > 40);
    for (const lang of ['en', 'bn', 'hinglish'] as const) {
      assert.ok(tpl.title[lang].trim().length > 0);
      assert.ok(tpl.examTip[lang].trim().length > 0);
    }
  }

  for (const fm of EXAM_FORMULAS) {
    assert.ok(lessonIds.has(fm.lessonId), `Unknown lessonId ${fm.lessonId} on formula ${fm.id}`);
    assert.ok(fm.formula.trim().length > 10);
    for (const lang of ['en', 'bn', 'hinglish'] as const) {
      assert.ok(fm.title[lang].trim().length > 0);
      assert.ok(fm.workedExample[lang].trim().length > 0);
      assert.ok(fm.examTrap[lang].trim().length > 0);
    }
  }
});
