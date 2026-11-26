import { MAKAUT_PYQS } from '../content/pyqBank';
import { AppLanguage, LearnerState } from '../types/curriculum';
import {
  PyqGroup,
  PyqProgressEntry,
  PyqQuestion,
  PyqStatus,
  PyqUnit,
} from '../types/pyq';
import { recordActivityDate, toLocalDateKey } from './achievements';

export const HIGH_YIELD_MIN_REPEATS = 4;

export interface PyqFilters {
  group: 'ALL' | PyqGroup;
  unit: 0 | PyqUnit;
  year: number | null;
  highYieldOnly: boolean;
  misprintOnly: boolean;
  topicKey: string | null;
  search: string;
}

export const DEFAULT_PYQ_FILTERS: PyqFilters = {
  group: 'ALL',
  unit: 0,
  year: null,
  highYieldOnly: false,
  misprintOnly: false,
  topicKey: null,
  search: '',
};

export interface HighYieldTopicStat {
  topicKey: string;
  unit: PyqUnit;
  label: Record<AppLanguage, string>;
  questionCount: number;
  masteredCount: number;
  distinctYears: number[];
  appearances: number;
  masteryPct: number;
}

export interface PyqReadinessStats {
  totalQuestions: number;
  masteredCount: number;
  needsReviewCount: number;
  highYieldTotal: number;
  highYieldMastered: number;
  groupATotal: number;
  groupAAttempted: number;
  groupACorrect: number;
  groupAAccuracyPct: number | null;
  misprintTotal: number;
  misprintReviewed: number;
  byUnit: {
    unit: PyqUnit;
    total: number;
    mastered: number;
    pct: number;
  }[];
  byGroup: {
    group: PyqGroup;
    total: number;
    mastered: number;
  }[];
}

export function getPyqEntry(
  state: LearnerState,
  pyqId: string
): PyqProgressEntry | undefined {
  return state.pyqProgress?.[pyqId];
}

export function isHighYieldPyq(q: PyqQuestion): boolean {
  return q.years.length >= HIGH_YIELD_MIN_REPEATS;
}

export function filterPyqs(
  questions: PyqQuestion[],
  filters: PyqFilters,
  lang: AppLanguage
): PyqQuestion[] {
  const query = filters.search.trim().toLowerCase();

  return questions
    .filter((q) => {
      if (filters.group !== 'ALL' && q.group !== filters.group) return false;
      if (filters.unit !== 0 && q.unit !== filters.unit) return false;
      if (filters.year !== null && !q.years.includes(filters.year)) return false;
      if (filters.highYieldOnly && !isHighYieldPyq(q)) return false;
      if (filters.misprintOnly && !q.organizerCorrection) return false;
      if (filters.topicKey && q.topicKey !== filters.topicKey) return false;
      if (query) {
        const haystack = [
          q.prompt.en,
          q.prompt[lang],
          q.topicLabel.en,
          q.topicLabel[lang],
          q.sourceRef,
          q.years.join(' '),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      // Highest repeat frequency first, then Group A -> B -> C
      if (b.years.length !== a.years.length) {
        return b.years.length - a.years.length;
      }
      return a.group.localeCompare(b.group);
    });
}

export function recordPyqMcqAttempt(
  state: LearnerState,
  question: PyqQuestion,
  selectedOptionIndex: number,
  nowIso: string = new Date().toISOString()
): LearnerState {
  const isCorrect = question.correctOptionIndex === selectedOptionIndex;
  const existing = state.pyqProgress?.[question.id];
  const nextStatus: PyqStatus = isCorrect ? 'mastered' : 'needs_review';

  const updatedEntry: PyqProgressEntry = {
    pyqId: question.id,
    status: nextStatus,
    selectedOptionIndex,
    mcqCorrect: isCorrect,
    attempts: (existing?.attempts ?? 0) + 1,
    bestScore: isCorrect ? 1 : existing?.bestScore ?? 0,
    maxMarks: 1,
    lastDraft: existing?.lastDraft,
    updatedAt: nowIso,
  };

  const activityEntry = {
    id: `pyq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    label: `MAKAUT PYQ · Group ${question.group}`,
    detail: isCorrect
      ? `Solved Group A PYQ (${question.topicLabel.en})`
      : `Reviewing Group A PYQ (${question.topicLabel.en})`,
    timestamp: nowIso,
    lessonId: question.lessonId,
  };

  return {
    ...state,
    pyqProgress: {
      ...(state.pyqProgress ?? {}),
      [question.id]: updatedEntry,
    },
    recentActivity: [activityEntry, ...state.recentActivity].slice(0, 12),
    activityDates: recordActivityDate(state.activityDates ?? [], toLocalDateKey(nowIso)),
  };
}

export function savePyqDraft(
  state: LearnerState,
  pyqId: string,
  draft: string,
  nowIso: string = new Date().toISOString()
): LearnerState {
  const existing = state.pyqProgress?.[pyqId];
  const boundedDraft = draft.slice(0, 3000);
  const updatedEntry: PyqProgressEntry = {
    pyqId,
    status: existing?.status ?? 'unseen',
    selectedOptionIndex: existing?.selectedOptionIndex,
    mcqCorrect: existing?.mcqCorrect,
    attempts: existing?.attempts ?? 0,
    bestScore: existing?.bestScore,
    maxMarks: existing?.maxMarks,
    lastDraft: boundedDraft,
    updatedAt: nowIso,
  };

  return {
    ...state,
    pyqProgress: {
      ...(state.pyqProgress ?? {}),
      [pyqId]: updatedEntry,
    },
  };
}

export function recordPyqSubjectiveGrade(
  state: LearnerState,
  question: PyqQuestion,
  draft: string,
  scoreOutOf: number | null,
  maxMarks: number,
  nowIso: string = new Date().toISOString()
): LearnerState {
  const existing = state.pyqProgress?.[question.id];
  const prevBest = existing?.bestScore;
  const nextBest =
    scoreOutOf === null
      ? prevBest
      : prevBest !== undefined
        ? Math.max(prevBest, scoreOutOf)
        : scoreOutOf;

  const autoMastered =
    scoreOutOf !== null && maxMarks > 0 && scoreOutOf / maxMarks >= 0.75;
  const nextStatus: PyqStatus =
    existing?.status === 'mastered' || autoMastered
      ? 'mastered'
      : 'needs_review';

  const updatedEntry: PyqProgressEntry = {
    pyqId: question.id,
    status: nextStatus,
    attempts: (existing?.attempts ?? 0) + 1,
    bestScore: nextBest,
    maxMarks,
    lastDraft: draft.slice(0, 3000),
    updatedAt: nowIso,
  };

  const activityEntry = {
    id: `pyqg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    label: `MAKAUT PYQ · Group ${question.group}`,
    detail:
      scoreOutOf !== null
        ? `Graded ${scoreOutOf}/${maxMarks} on ${question.topicLabel.en}`
        : `Studied AI walkthrough for ${question.topicLabel.en}`,
    timestamp: nowIso,
    lessonId: question.lessonId,
  };

  return {
    ...state,
    pyqProgress: {
      ...(state.pyqProgress ?? {}),
      [question.id]: updatedEntry,
    },
    recentActivity: [activityEntry, ...state.recentActivity].slice(0, 12),
    activityDates: recordActivityDate(state.activityDates ?? [], toLocalDateKey(nowIso)),
  };
}

export function setPyqStatus(
  state: LearnerState,
  question: PyqQuestion,
  status: PyqStatus,
  nowIso: string = new Date().toISOString()
): LearnerState {
  const existing = state.pyqProgress?.[question.id];
  const updatedEntry: PyqProgressEntry = {
    pyqId: question.id,
    status,
    selectedOptionIndex: existing?.selectedOptionIndex,
    mcqCorrect: existing?.mcqCorrect,
    attempts: Math.max(1, existing?.attempts ?? 0),
    bestScore: existing?.bestScore,
    maxMarks: existing?.maxMarks ?? question.marks,
    lastDraft: existing?.lastDraft,
    updatedAt: nowIso,
  };

  const activityEntry = {
    id: `pyqs-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    label: `MAKAUT PYQ · Group ${question.group}`,
    detail:
      status === 'mastered'
        ? `Mastered PYQ (${question.topicLabel.en})`
        : `Flagged PYQ for revision (${question.topicLabel.en})`,
    timestamp: nowIso,
    lessonId: question.lessonId,
  };

  return {
    ...state,
    pyqProgress: {
      ...(state.pyqProgress ?? {}),
      [question.id]: updatedEntry,
    },
    recentActivity: [activityEntry, ...state.recentActivity].slice(0, 12),
    activityDates: recordActivityDate(state.activityDates ?? [], toLocalDateKey(nowIso)),
  };
}

export function computePyqStats(state: LearnerState): PyqReadinessStats {
  const progress = state.pyqProgress ?? {};
  let masteredCount = 0;
  let needsReviewCount = 0;
  let highYieldTotal = 0;
  let highYieldMastered = 0;
  let groupATotal = 0;
  let groupAAttempted = 0;
  let groupACorrect = 0;
  let misprintTotal = 0;
  let misprintReviewed = 0;

  const units: PyqUnit[] = [1, 2, 3, 4];
  const unitMap = new Map<PyqUnit, { total: number; mastered: number }>(
    units.map((u) => [u, { total: 0, mastered: 0 }])
  );
  const groups: PyqGroup[] = ['A', 'B', 'C'];
  const groupMap = new Map<PyqGroup, { total: number; mastered: number }>(
    groups.map((g) => [g, { total: 0, mastered: 0 }])
  );

  for (const q of MAKAUT_PYQS) {
    const entry = progress[q.id];
    const isMastered = entry?.status === 'mastered';
    const isNeedsReview = entry?.status === 'needs_review';

    if (isMastered) masteredCount += 1;
    if (isNeedsReview) needsReviewCount += 1;

    if (isHighYieldPyq(q)) {
      highYieldTotal += 1;
      if (isMastered) highYieldMastered += 1;
    }

    if (q.group === 'A') {
      groupATotal += 1;
      if (entry && entry.attempts > 0) {
        groupAAttempted += 1;
        if (entry.mcqCorrect) groupACorrect += 1;
      }
    }

    if (q.organizerCorrection) {
      misprintTotal += 1;
      if (entry && (isMastered || entry.attempts > 0)) {
        misprintReviewed += 1;
      }
    }

    const uBucket = unitMap.get(q.unit)!;
    uBucket.total += 1;
    if (isMastered) uBucket.mastered += 1;

    const gBucket = groupMap.get(q.group)!;
    gBucket.total += 1;
    if (isMastered) gBucket.mastered += 1;
  }

  return {
    totalQuestions: MAKAUT_PYQS.length,
    masteredCount,
    needsReviewCount,
    highYieldTotal,
    highYieldMastered,
    groupATotal,
    groupAAttempted,
    groupACorrect,
    groupAAccuracyPct:
      groupAAttempted > 0 ? Math.round((groupACorrect / groupAAttempted) * 100) : null,
    misprintTotal,
    misprintReviewed,
    byUnit: units.map((unit) => {
      const b = unitMap.get(unit)!;
      return {
        unit,
        total: b.total,
        mastered: b.mastered,
        pct: b.total > 0 ? Math.round((b.mastered / b.total) * 100) : 0,
      };
    }),
    byGroup: groups.map((group) => {
      const b = groupMap.get(group)!;
      return { group, total: b.total, mastered: b.mastered };
    }),
  };
}

export function computeHighYieldTopics(state: LearnerState): HighYieldTopicStat[] {
  const progress = state.pyqProgress ?? {};
  const map = new Map<
    string,
    {
      topicKey: string;
      unit: PyqUnit;
      label: Record<AppLanguage, string>;
      questionCount: number;
      masteredCount: number;
      yearSet: Set<number>;
    }
  >();

  for (const q of MAKAUT_PYQS) {
    const existing = map.get(q.topicKey) ?? {
      topicKey: q.topicKey,
      unit: q.unit,
      label: q.topicLabel,
      questionCount: 0,
      masteredCount: 0,
      yearSet: new Set<number>(),
    };
    existing.questionCount += 1;
    if (progress[q.id]?.status === 'mastered') {
      existing.masteredCount += 1;
    }
    for (const yr of q.years) {
      existing.yearSet.add(yr);
    }
    map.set(q.topicKey, existing);
  }

  return Array.from(map.values())
    .map((item) => {
      const distinctYears = Array.from(item.yearSet).sort((a, b) => b - a);
      return {
        topicKey: item.topicKey,
        unit: item.unit,
        label: item.label,
        questionCount: item.questionCount,
        masteredCount: item.masteredCount,
        distinctYears,
        appearances: distinctYears.length,
        masteryPct:
          item.questionCount > 0
            ? Math.round((item.masteredCount / item.questionCount) * 100)
            : 0,
      };
    })
    .sort((a, b) => b.appearances - a.appearances || b.questionCount - a.questionCount);
}
