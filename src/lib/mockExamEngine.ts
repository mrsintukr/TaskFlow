import { MAKAUT_PYQS, getPyqById } from '../content/pyqBank';
import { AppLanguage, LearnerState } from '../types/curriculum';
import {
  ActiveMockExam,
  MakautGrade,
  MockExamPreset,
  MockExamReport,
  MockPaperMix,
  MockQuestionResult,
  MockUnitScore,
} from '../types/mockExam';
import { PyqQuestion, PyqUnit } from '../types/pyq';
import { recordActivityDate, toLocalDateKey } from './achievements';

export interface MockPresetConfig {
  preset: MockExamPreset;
  maxMarks: 70 | 35;
  durationMinutes: 180 | 45;
  groupACount: number;
  groupBOffered: number;
  groupBChoose: number;
  groupCOffered: number;
  groupCChoose: number;
}

export const MOCK_PRESET_CONFIG: Record<MockExamPreset, MockPresetConfig> = {
  full_70: {
    preset: 'full_70',
    maxMarks: 70,
    durationMinutes: 180,
    groupACount: 10,
    groupBOffered: 5,
    groupBChoose: 3,
    groupCOffered: 5,
    groupCChoose: 3,
  },
  sprint_35: {
    preset: 'sprint_35',
    maxMarks: 35,
    durationMinutes: 45,
    groupACount: 10,
    groupBOffered: 3,
    groupBChoose: 2,
    groupCOffered: 2,
    groupCChoose: 1,
  },
};

export interface MakautGradeInfo {
  percentage: number;
  grade: MakautGrade;
  gradePoint: number;
  remark: Record<AppLanguage, string>;
}

export function calculateMakautGrade(score: number, maxMarks: number): MakautGradeInfo {
  const safeMax = maxMarks > 0 ? maxMarks : 70;
  const clampedScore = Math.max(0, Math.min(safeMax, score));
  const percentage = Math.round((clampedScore / safeMax) * 100);

  if (percentage >= 90) {
    return {
      percentage,
      grade: 'O',
      gradePoint: 10,
      remark: {
        en: 'Outstanding — Distinction-level MAKAUT readiness',
        bn: 'অসাধারণ — ডিস্টিংশন মানের MAKAUT প্রস্তুতি',
        hinglish: 'Outstanding — Distinction level MAKAUT readiness',
      },
    };
  }
  if (percentage >= 80) {
    return {
      percentage,
      grade: 'E',
      gradePoint: 9,
      remark: {
        en: 'Excellent — Strong command across core units',
        bn: 'চমৎকার — মূল ইউনিটগুলোতে দৃঢ় দখল',
        hinglish: 'Excellent — Core units par strong command hai',
      },
    };
  }
  if (percentage >= 70) {
    return {
      percentage,
      grade: 'A',
      gradePoint: 8,
      remark: {
        en: 'Very Good — Solid pass, tighten long-answer rubrics',
        bn: 'খুব ভালো — বড় প্রশ্নের রুব্রিক পয়েন্ট আরও গুছিয়ে নিন',
        hinglish: 'Very Good — Long-answer rubric points thoda aur polish karo',
      },
    };
  }
  if (percentage >= 60) {
    return {
      percentage,
      grade: 'B',
      gradePoint: 7,
      remark: {
        en: 'Good — Review weak units & C code dry runs',
        bn: 'ভালো — দুর্বল ইউনিট ও C কোড ড্রাই-রান ঝালিয়ে নিন',
        hinglish: 'Good — Weak units aur C code dry runs revise karo',
      },
    };
  }
  if (percentage >= 50) {
    return {
      percentage,
      grade: 'C',
      gradePoint: 6,
      remark: {
        en: 'Fair — Focus on high-yield Group B & C repeats',
        bn: 'মোটামুটি — হাই-ইল্ড গ্রুপ B ও C রিপিট প্রশ্নে মন দিন',
        hinglish: 'Fair — High-yield Group B aur C repeated questions par focus karo',
      },
    };
  }
  if (percentage >= 40) {
    return {
      percentage,
      grade: 'D',
      gradePoint: 5,
      remark: {
        en: 'Pass Borderline — Use the Cram Sheet & drill Group A',
        bn: 'পাস সীমারেখা — Cram Sheet পড়ুন ও গ্রুপ A অনুশীলন করুন',
        hinglish: 'Borderline Pass — Cram Sheet revise karo aur Group A drill karo',
      },
    };
  }
  return {
    percentage,
    grade: 'F',
    gradePoint: 2,
    remark: {
      en: 'Needs Recovery — Master high-yield topics before exam day',
      bn: 'পুনরুদ্ধার প্রয়োজন — পরীক্ষার আগে হাই-ইল্ড টপিকগুলো আয়ত্ত করুন',
      hinglish: 'Needs Recovery — Exam se pehle high-yield topics solid karo',
    },
  };
}

/** Deterministic PRNG (Mulberry32) so tests can assert reproducible papers */
function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Picks `count` distinct questions from `pool`, spreading across Units 1–4 first
 * so every MAKAUT paper reflects the entire syllabus.
 */
function pickBalancedFromPool(
  pool: PyqQuestion[],
  count: number,
  mix: MockPaperMix,
  rng: () => number
): PyqQuestion[] {
  const orderedPool =
    mix === 'high_yield'
      ? [...pool].sort((a, b) => {
          const diff = b.years.length - a.years.length;
          if (diff !== 0) return diff;
          return rng() - 0.5;
        })
      : shuffleWithRng(pool, rng);

  const byUnit: Record<PyqUnit, PyqQuestion[]> = {
    1: [],
    2: [],
    3: [],
    4: [],
  };
  for (const q of orderedPool) {
    byUnit[q.unit].push(q);
  }

  const picked: PyqQuestion[] = [];
  const pickedIds = new Set<string>();
  const unitCycle: PyqUnit[] = shuffleWithRng([1, 2, 3, 4], rng);

  // Round-robin across units so no single unit monopolizes the paper
  let progressed = true;
  while (picked.length < count && progressed) {
    progressed = false;
    for (const u of unitCycle) {
      if (picked.length >= count) break;
      const next = byUnit[u].shift();
      if (next && !pickedIds.has(next.id)) {
        picked.push(next);
        pickedIds.add(next.id);
        progressed = true;
      }
    }
  }

  return picked;
}

export function generateMockExam(
  preset: MockExamPreset,
  mix: MockPaperMix,
  seed: number = Date.now(),
  startedAt: string = new Date().toISOString()
): ActiveMockExam {
  const config = MOCK_PRESET_CONFIG[preset];
  const rng = createRng(seed);

  const groupAPool = MAKAUT_PYQS.filter((q) => q.group === 'A');
  const groupBPool = MAKAUT_PYQS.filter((q) => q.group === 'B');
  const groupCPool = MAKAUT_PYQS.filter((q) => q.group === 'C');

  const groupA = pickBalancedFromPool(groupAPool, config.groupACount, mix, rng);
  const groupB = pickBalancedFromPool(groupBPool, config.groupBOffered, mix, rng);
  const groupC = pickBalancedFromPool(groupCPool, config.groupCOffered, mix, rng);

  const totalDurationSeconds = config.durationMinutes * 60;

  return {
    id: `mock-${preset}-${Math.abs(seed).toString(36)}`,
    preset,
    mix,
    startedAt,
    totalDurationSeconds,
    remainingSeconds: totalDurationSeconds,
    isPaused: false,
    groupAIds: groupA.map((q) => q.id),
    groupBIds: groupB.map((q) => q.id),
    groupCIds: groupC.map((q) => q.id),
    mcqAnswers: {},
    writtenAnswers: {},
    selectedGroupBIds: [],
    selectedGroupCIds: [],
    flaggedIds: [],
  };
}

export function toggleMockFlag(exam: ActiveMockExam, pyqId: string): ActiveMockExam {
  const exists = exam.flaggedIds.includes(pyqId);
  return {
    ...exam,
    flaggedIds: exists
      ? exam.flaggedIds.filter((id) => id !== pyqId)
      : [...exam.flaggedIds, pyqId],
  };
}

export function setMockMcqAnswer(
  exam: ActiveMockExam,
  pyqId: string,
  optionIndex: number
): ActiveMockExam {
  return {
    ...exam,
    mcqAnswers: {
      ...exam.mcqAnswers,
      [pyqId]: optionIndex,
    },
  };
}

export function toggleMockSelectedQuestion(
  exam: ActiveMockExam,
  group: 'B' | 'C',
  pyqId: string
): ActiveMockExam {
  const config = MOCK_PRESET_CONFIG[exam.preset];
  const cap = group === 'B' ? config.groupBChoose : config.groupCChoose;
  const key = group === 'B' ? 'selectedGroupBIds' : 'selectedGroupCIds';
  const current = exam[key];

  if (current.includes(pyqId)) {
    return {
      ...exam,
      [key]: current.filter((id) => id !== pyqId),
    };
  }

  if (current.length >= cap) {
    // Do not exceed MAKAUT choice limit; learner must deselect one first
    return exam;
  }

  return {
    ...exam,
    [key]: [...current, pyqId],
  };
}

export function updateMockWrittenAnswer(
  exam: ActiveMockExam,
  group: 'B' | 'C',
  pyqId: string,
  text: string
): ActiveMockExam {
  const trimmedDraft = text.slice(0, 3000);
  const config = MOCK_PRESET_CONFIG[exam.preset];
  const cap = group === 'B' ? config.groupBChoose : config.groupCChoose;
  const key = group === 'B' ? 'selectedGroupBIds' : 'selectedGroupCIds';
  const currentSelected = exam[key];

  let nextSelected = currentSelected;
  if (trimmedDraft.trim().length > 0 && !currentSelected.includes(pyqId) && currentSelected.length < cap) {
    nextSelected = [...currentSelected, pyqId];
  } else if (trimmedDraft.trim().length === 0 && currentSelected.includes(pyqId)) {
    nextSelected = currentSelected.filter((id) => id !== pyqId);
  }

  return {
    ...exam,
    writtenAnswers: {
      ...exam.writtenAnswers,
      [pyqId]: trimmedDraft,
    },
    [key]: nextSelected,
  };
}

/**
 * Resolves the exact list of Group B or Group C question IDs that will count toward
 * the final MAKAUT score (strictly capped at groupBChoose / groupCChoose).
 */
export function resolveSubmittedGroupIds(exam: ActiveMockExam, group: 'B' | 'C'): string[] {
  const config = MOCK_PRESET_CONFIG[exam.preset];
  const cap = group === 'B' ? config.groupBChoose : config.groupCChoose;
  const offered = group === 'B' ? exam.groupBIds : exam.groupCIds;
  const explicit = (group === 'B' ? exam.selectedGroupBIds : exam.selectedGroupCIds).filter((id) =>
    offered.includes(id)
  );

  const chosen = [...explicit.slice(0, cap)];

  // If learner wrote answers without explicitly selecting up to cap, include them in order
  if (chosen.length < cap) {
    for (const id of offered) {
      if (chosen.length >= cap) break;
      if (!chosen.includes(id) && (exam.writtenAnswers[id] ?? '').trim().length > 0) {
        chosen.push(id);
      }
    }
  }

  return chosen;
}

export interface SubjectiveGradeInput {
  awardedMarks: number;
  gradingSource: 'ai_rubric' | 'self_rubric';
  feedback?: string;
  strengths?: string[];
  missingPoints?: string[];
}

export function evaluateMockExamReport(
  exam: ActiveMockExam,
  subjectiveGrades: Record<string, SubjectiveGradeInput> = {},
  options?: {
    aiGradingUnavailable?: boolean;
    overallAdvice?: string;
    completedAt?: string;
  }
): MockExamReport {
  const config = MOCK_PRESET_CONFIG[exam.preset];
  const completedAt = options?.completedAt ?? new Date().toISOString();
  const durationUsedSeconds = Math.max(0, exam.totalDurationSeconds - exam.remainingSeconds);

  const submittedB = new Set(resolveSubmittedGroupIds(exam, 'B'));
  const submittedC = new Set(resolveSubmittedGroupIds(exam, 'C'));

  const results: MockQuestionResult[] = [];

  // Group A (all mandatory, 1M each)
  for (const pyqId of exam.groupAIds) {
    const q = getPyqById(pyqId);
    if (!q) continue;
    const selectedOptionIndex = exam.mcqAnswers[pyqId];
    const attempted = selectedOptionIndex !== undefined;
    const awardedMarks = attempted && selectedOptionIndex === q.correctOptionIndex ? 1 : 0;

    results.push({
      pyqId: q.id,
      group: 'A',
      unit: q.unit,
      maxMarks: 1,
      awardedMarks,
      countedInTotal: true,
      gradingSource: attempted ? 'auto_mcq' : 'unattempted',
      selectedOptionIndex,
    });
  }

  // Group B (5M each, up to groupBChoose counted)
  for (const pyqId of exam.groupBIds) {
    const q = getPyqById(pyqId);
    if (!q) continue;
    const countedInTotal = submittedB.has(pyqId);
    const written = (exam.writtenAnswers[pyqId] ?? '').trim();
    const grade = subjectiveGrades[pyqId];
    const awardedMarks =
      countedInTotal && grade
        ? Math.max(0, Math.min(5, Math.round(grade.awardedMarks * 2) / 2))
        : 0;

    results.push({
      pyqId: q.id,
      group: 'B',
      unit: q.unit,
      maxMarks: 5,
      awardedMarks,
      countedInTotal,
      gradingSource:
        countedInTotal && grade ? grade.gradingSource : 'unattempted',
      writtenAnswer: written || undefined,
      feedback: grade?.feedback,
      strengths: grade?.strengths,
      missingPoints: grade?.missingPoints,
    });
  }

  // Group C (15M each, up to groupCChoose counted)
  for (const pyqId of exam.groupCIds) {
    const q = getPyqById(pyqId);
    if (!q) continue;
    const countedInTotal = submittedC.has(pyqId);
    const written = (exam.writtenAnswers[pyqId] ?? '').trim();
    const grade = subjectiveGrades[pyqId];
    const awardedMarks =
      countedInTotal && grade
        ? Math.max(0, Math.min(15, Math.round(grade.awardedMarks * 2) / 2))
        : 0;

    results.push({
      pyqId: q.id,
      group: 'C',
      unit: q.unit,
      maxMarks: 15,
      awardedMarks,
      countedInTotal,
      gradingSource:
        countedInTotal && grade ? grade.gradingSource : 'unattempted',
      writtenAnswer: written || undefined,
      feedback: grade?.feedback,
      strengths: grade?.strengths,
      missingPoints: grade?.missingPoints,
    });
  }

  const rawTotal = results.reduce(
    (sum, r) => (r.countedInTotal ? sum + r.awardedMarks : sum),
    0
  );
  const totalScore = Math.max(0, Math.min(config.maxMarks, Math.round(rawTotal * 2) / 2));
  const gradeInfo = calculateMakautGrade(totalScore, config.maxMarks);

  // Unit breakdown across all counted questions
  const units: PyqUnit[] = [1, 2, 3, 4];
  const unitBreakdown: MockUnitScore[] = units.map((unit) => {
    const unitItems = results.filter((r) => r.unit === unit && r.countedInTotal);
    const possible = unitItems.reduce((s, r) => s + r.maxMarks, 0);
    const earned = unitItems.reduce((s, r) => s + r.awardedMarks, 0);
    return {
      unit,
      earned: Math.round(earned * 2) / 2,
      possible,
      percentage: possible > 0 ? Math.round((earned / possible) * 100) : null,
    };
  });

  return {
    id: exam.id,
    preset: exam.preset,
    mix: exam.mix,
    startedAt: exam.startedAt,
    completedAt,
    durationUsedSeconds,
    totalScore,
    maxMarks: config.maxMarks,
    percentage: gradeInfo.percentage,
    grade: gradeInfo.grade,
    gradePoint: gradeInfo.gradePoint,
    aiGradingUnavailable: Boolean(options?.aiGradingUnavailable),
    overallAdvice: options?.overallAdvice,
    unitBreakdown,
    results,
  };
}

/**
 * Re-computes totals & MAKAUT letter grade after a learner updates a self-scored
 * Group B/C question on an offline/fallback report.
 */
export function applySelfScoreToReport(
  report: MockExamReport,
  pyqId: string,
  score: number
): MockExamReport {
  const updatedResults: MockQuestionResult[] = report.results.map((r) => {
    if (r.pyqId !== pyqId || !r.countedInTotal || r.group === 'A') return r;
    const clamped = Math.max(0, Math.min(r.maxMarks, Math.round(score * 2) / 2));
    return {
      ...r,
      awardedMarks: clamped,
      gradingSource: 'self_rubric',
    };
  });

  const rawTotal = updatedResults.reduce(
    (sum, r) => (r.countedInTotal ? sum + r.awardedMarks : sum),
    0
  );
  const totalScore = Math.max(0, Math.min(report.maxMarks, Math.round(rawTotal * 2) / 2));
  const gradeInfo = calculateMakautGrade(totalScore, report.maxMarks);

  const units: PyqUnit[] = [1, 2, 3, 4];
  const unitBreakdown: MockUnitScore[] = units.map((unit) => {
    const unitItems = updatedResults.filter((r) => r.unit === unit && r.countedInTotal);
    const possible = unitItems.reduce((s, r) => s + r.maxMarks, 0);
    const earned = unitItems.reduce((s, r) => s + r.awardedMarks, 0);
    return {
      unit,
      earned: Math.round(earned * 2) / 2,
      possible,
      percentage: possible > 0 ? Math.round((earned / possible) * 100) : null,
    };
  });

  return {
    ...report,
    totalScore,
    percentage: gradeInfo.percentage,
    grade: gradeInfo.grade,
    gradePoint: gradeInfo.gradePoint,
    unitBreakdown,
    results: updatedResults,
  };
}

export function applyMockReportToLearnerState(
  state: LearnerState,
  report: MockExamReport
): LearnerState {
  const nextPyqProgress = { ...(state.pyqProgress ?? {}) };

  for (const res of report.results) {
    if (!res.countedInTotal || res.gradingSource === 'unattempted') continue;
    const prev = nextPyqProgress[res.pyqId];
    const masteredNow =
      res.group === 'A'
        ? res.awardedMarks === 1
        : res.awardedMarks / res.maxMarks >= 0.7;

    nextPyqProgress[res.pyqId] = {
      pyqId: res.pyqId,
      status: masteredNow
        ? 'mastered'
        : prev?.status === 'mastered'
          ? 'mastered'
          : 'needs_review',
      selectedOptionIndex:
        res.selectedOptionIndex ?? prev?.selectedOptionIndex,
      mcqCorrect:
        res.group === 'A' ? res.awardedMarks === 1 : prev?.mcqCorrect,
      attempts: (prev?.attempts ?? 0) + 1,
      bestScore:
        prev?.bestScore !== undefined
          ? Math.max(prev.bestScore, res.awardedMarks)
          : res.awardedMarks,
      maxMarks: res.maxMarks,
      lastDraft: res.writtenAnswer ?? prev?.lastDraft,
      updatedAt: report.completedAt,
    };
  }

  const existingHistory = state.mockExamHistory ?? [];
  const filteredHistory = existingHistory.filter((h) => h.id !== report.id);
  const nextHistory = [report, ...filteredHistory].slice(0, 20);

  const activity = {
    id: `mock-${report.id}-${Date.now()}`,
    label: `MAKAUT Mock (${report.maxMarks}M) · Grade ${report.grade}`,
    detail: `Scored ${report.totalScore}/${report.maxMarks} (${report.percentage}%)`,
    timestamp: report.completedAt,
  };

  return {
    ...state,
    activeMockExam: null,
    mockExamHistory: nextHistory,
    pyqProgress: nextPyqProgress,
    activityDates: recordActivityDate(
      state.activityDates ?? [],
      toLocalDateKey(report.completedAt)
    ),
    recentActivity: [activity, ...state.recentActivity].slice(0, 12),
  };
}

export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hrs > 0) {
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}
