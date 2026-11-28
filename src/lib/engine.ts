import {
  SYLLABUS_LESSONS,
  getAllReviewQuestions,
  getLessonById,
  getLessonsByUnit,
} from '../content/curriculum';
import {
  LearnerState,
  LearnerStateSchema,
  Lesson,
  LessonProgress,
  LessonStep,
  OptionFeedback,
  ReviewQuestion,
} from '../types/curriculum';
import { recordActivityDate, toLocalDateKey } from './achievements';

export const STORAGE_KEY = 'dsa_mentor_learner_state_v1';

export interface AnswerCheckResult {
  isCorrect: boolean;
  explanation: string;
  misconception?: string;
}

export interface LearningMetrics {
  completedLessons: number;
  totalJourneyLessons: number;
  firstAttemptAccuracyPct: number | null;
  firstAttemptCorrect: number;
  firstAttemptTotal: number;
  retryRecoveredCount: number;
  exercisesPassed: number;
  delayedReviewAccuracyPct: number | null;
  hintsUsed: number;
}

export function createInitialState(): LearnerState {
  return {
    version: 1,
    lastLessonId: null,
    lessons: {},
    attempts: [],
    reviews: {},
    savedCode: {},
    recentActivity: [],
    activityDates: [],
    unlockedBadges: {},
    pyqProgress: {},
    activeMockExam: null,
    mockExamHistory: [],
    cMastery: {},
  };
}

/** Prefix for copies of stored progress that failed validation. */
export const RECOVERY_BACKUP_KEY_PREFIX = `${STORAGE_KEY}__recovery_`;
const MAX_RECOVERY_BACKUPS = 3;

/**
 * - `empty`: nothing was stored.
 * - `ok`: stored data passed validation unchanged.
 * - `salvaged`: stored data failed validation; every field/entry that still validates was kept.
 * - `reset`: stored data could not be read at all (not JSON / not an object).
 */
export type LearnerStateParseStatus = 'empty' | 'ok' | 'salvaged' | 'reset';

export interface LearnerStateParseResult {
  state: LearnerState;
  status: LearnerStateParseStatus;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

type LearnerStateKey = keyof typeof LearnerStateSchema.shape;

// Fields whose entries are independent, so a bad entry can be dropped on its own.
const RECORD_FIELDS = new Set<LearnerStateKey>([
  'lessons',
  'reviews',
  'savedCode',
  'unlockedBadges',
  'pyqProgress',
  'cMastery',
]);
const ARRAY_FIELDS = new Set<LearnerStateKey>([
  'attempts',
  'recentActivity',
  'activityDates',
  'mockExamHistory',
]);

/**
 * Rebuilds a LearnerState from data that failed strict validation, keeping every
 * top-level field that validates and, for record/array fields, every individual
 * entry that validates. One bad entry no longer discards all progress.
 */
function salvageLearnerState(parsed: Record<string, unknown>): LearnerState {
  const shape = LearnerStateSchema.shape;
  const salvaged: Record<string, unknown> = { ...createInitialState() };

  for (const key of Object.keys(shape) as LearnerStateKey[]) {
    if (key === 'version') continue;
    const value = parsed[key];
    if (value === undefined) continue;

    const fieldSchema = shape[key];
    const whole = fieldSchema.safeParse(value);
    if (whole.success) {
      salvaged[key] = whole.data;
      continue;
    }

    // Validate entries one at a time by wrapping each in a single-entry container
    // of the same field schema, so no schema introspection is needed.
    if (ARRAY_FIELDS.has(key) && Array.isArray(value)) {
      const kept: unknown[] = [];
      for (const item of value) {
        const res = fieldSchema.safeParse([item]);
        if (res.success && Array.isArray(res.data)) kept.push(res.data[0]);
      }
      salvaged[key] = kept;
    } else if (RECORD_FIELDS.has(key) && isPlainObject(value)) {
      const kept: Record<string, unknown> = {};
      for (const [entryKey, entryValue] of Object.entries(value)) {
        const res = fieldSchema.safeParse({ [entryKey]: entryValue });
        if (res.success && isPlainObject(res.data)) {
          kept[entryKey] = (res.data as Record<string, unknown>)[entryKey];
        }
      }
      salvaged[key] = kept;
    }
    // Any other invalid field keeps its default from createInitialState().
  }

  const final = LearnerStateSchema.safeParse(salvaged);
  return final.success ? final.data : createInitialState();
}

export function parseLearnerStateDetailed(raw: string | null): LearnerStateParseResult {
  if (!raw) return { state: createInitialState(), status: 'empty' };

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { state: createInitialState(), status: 'reset' };
  }

  const result = LearnerStateSchema.safeParse(parsed);
  if (result.success) {
    return { state: result.data, status: 'ok' };
  }
  if (!isPlainObject(parsed)) {
    return { state: createInitialState(), status: 'reset' };
  }
  return { state: salvageLearnerState(parsed), status: 'salvaged' };
}

export function parseLearnerState(raw: string | null): LearnerState {
  return parseLearnerStateDetailed(raw).state;
}

/**
 * Stores the raw, unreadable progress under a timestamped key before the app
 * autosaves over it. Keeps the newest MAX_RECOVERY_BACKUPS copies.
 */
function backupUnreadableState(storage: Storage, raw: string): string | null {
  try {
    const existing: string[] = [];
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i);
      if (key && key.startsWith(RECOVERY_BACKUP_KEY_PREFIX)) existing.push(key);
    }
    existing.sort();
    while (existing.length >= MAX_RECOVERY_BACKUPS) {
      const oldest = existing.shift();
      if (oldest) storage.removeItem(oldest);
    }
    const backupKey = `${RECOVERY_BACKUP_KEY_PREFIX}${new Date().toISOString()}`;
    storage.setItem(backupKey, raw);
    return backupKey;
  } catch {
    return null;
  }
}

export function loadLearnerState(): LearnerState {
  if (typeof window === 'undefined') return createInitialState();

  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked (privacy modes, disabled cookies). Run with fresh in-memory state.
    return createInitialState();
  }

  const { state, status } = parseLearnerStateDetailed(raw);
  if (raw && (status === 'salvaged' || status === 'reset')) {
    const backupKey = backupUnreadableState(window.localStorage, raw);
    console.warn(
      `Stored progress failed validation (${status}). ` +
        (backupKey ? `Original data saved to localStorage key "${backupKey}".` : 'Backup could not be written.')
    );
  }
  return state;
}

export function saveLearnerState(state: LearnerState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function getOrInitLessonProgress(state: LearnerState, lessonId: string): LessonProgress {
  const existing = state.lessons[lessonId];
  if (existing) return existing;
  return {
    lessonId,
    status: 'not_started',
    currentStepIndex: 0,
    completedStepIds: [],
    firstAttemptCorrectCount: 0,
    firstAttemptTotalCount: 0,
    retryRecoveredCount: 0,
    hintsUsed: 0,
    dryRunCompleted: false,
    exercisePassed: false,
    lastActivityAt: new Date().toISOString(),
  };
}

export function checkStepAnswer(step: LessonStep, answer: string): AnswerCheckResult | null {
  const normalized = answer.trim();
  if (!normalized) return null;

  if (step.type === 'prediction' || step.type === 'checkpoint') {
    const matched: OptionFeedback | undefined = step.options.find(
      (opt) => opt.option === normalized
    );
    if (!matched) {
      return {
        isCorrect: false,
        explanation: 'Select one of the listed options before checking your answer.',
      };
    }
    return {
      isCorrect: matched.isCorrect,
      explanation: matched.explanation,
      misconception: matched.misconception,
    };
  }

  if (step.type === 'short_answer') {
    const isCorrect = step.acceptedAnswers.some(
      (accepted) => accepted.trim().toLowerCase() === normalized.toLowerCase()
    );
    return {
      isCorrect,
      explanation: isCorrect ? step.correctFeedback : step.incorrectFeedback,
      misconception: isCorrect ? undefined : step.misconceptionHint,
    };
  }

  return null;
}

export function recordAttempt(
  state: LearnerState,
  lesson: Lesson,
  step: LessonStep,
  answer: string,
  isCorrect: boolean,
  nowIso: string = new Date().toISOString()
): LearnerState {
  const prevAttemptsForStep = state.attempts.filter(
    (a) => a.lessonId === lesson.id && a.stepId === step.id
  );
  const attemptNumber = prevAttemptsForStep.length + 1;
  const hadPriorFailure = prevAttemptsForStep.some((a) => !a.isCorrect);
  const hadPriorSuccess = prevAttemptsForStep.some((a) => a.isCorrect);

  const prevProgress = getOrInitLessonProgress(state, lesson.id);

  let firstAttemptCorrectCount = prevProgress.firstAttemptCorrectCount;
  let firstAttemptTotalCount = prevProgress.firstAttemptTotalCount;
  let retryRecoveredCount = prevProgress.retryRecoveredCount;

  if (attemptNumber === 1) {
    firstAttemptTotalCount += 1;
    if (isCorrect) {
      firstAttemptCorrectCount += 1;
    }
  } else if (isCorrect && hadPriorFailure && !hadPriorSuccess) {
    retryRecoveredCount += 1;
  }

  const completedStepIds =
    isCorrect && !prevProgress.completedStepIds.includes(step.id)
      ? [...prevProgress.completedStepIds, step.id]
      : prevProgress.completedStepIds;

  const updatedProgress: LessonProgress = {
    ...prevProgress,
    status: prevProgress.status === 'not_started' ? 'in_progress' : prevProgress.status,
    completedStepIds,
    firstAttemptCorrectCount,
    firstAttemptTotalCount,
    retryRecoveredCount,
    lastActivityAt: nowIso,
  };

  const newAttempt = {
    id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    lessonId: lesson.id,
    stepId: step.id,
    answer,
    isCorrect,
    attemptNumber,
    timestamp: nowIso,
  };

  const activityEntry = {
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    label: lesson.shortTitle,
    detail: isCorrect
      ? `Solved "${step.title}"${attemptNumber > 1 ? ` on attempt ${attemptNumber}` : ''}`
      : `Missed "${step.title}" — reviewing feedback`,
    timestamp: nowIso,
    lessonId: lesson.id,
  };

  return {
    ...state,
    lastLessonId: lesson.id,
    lessons: {
      ...state.lessons,
      [lesson.id]: updatedProgress,
    },
    attempts: [...state.attempts, newAttempt].slice(-200),
    recentActivity: [activityEntry, ...state.recentActivity].slice(0, 12),
    activityDates: recordActivityDate(state.activityDates ?? [], toLocalDateKey(nowIso)),
  };
}

export function markStepCompleted(
  state: LearnerState,
  lesson: Lesson,
  stepId: string,
  flags?: { dryRunCompleted?: boolean; exercisePassed?: boolean },
  nowIso: string = new Date().toISOString()
): LearnerState {
  const prev = getOrInitLessonProgress(state, lesson.id);
  const completedStepIds = prev.completedStepIds.includes(stepId)
    ? prev.completedStepIds
    : [...prev.completedStepIds, stepId];

  const allStepsDone = lesson.steps.every((s) => completedStepIds.includes(s.id));
  let nextStatus = prev.status === 'not_started' ? 'in_progress' : prev.status;

  if (allStepsDone) {
    const accuracy =
      prev.firstAttemptTotalCount > 0
        ? prev.firstAttemptCorrectCount / prev.firstAttemptTotalCount
        : 1;
    nextStatus = accuracy < 0.6 && prev.firstAttemptTotalCount >= 2 ? 'needs_review' : 'completed';
  }

  const updatedProgress: LessonProgress = {
    ...prev,
    status: nextStatus,
    completedStepIds,
    dryRunCompleted: prev.dryRunCompleted || Boolean(flags?.dryRunCompleted),
    exercisePassed: prev.exercisePassed || Boolean(flags?.exercisePassed),
    lastActivityAt: nowIso,
  };

  const nextReviews = { ...state.reviews };
  if (allStepsDone && lesson.reviewQuestion && !nextReviews[lesson.reviewQuestion.id]) {
    nextReviews[lesson.reviewQuestion.id] = {
      questionId: lesson.reviewQuestion.id,
      lessonId: lesson.id,
      attempts: 0,
      lastCorrect: null,
      lastReviewedAt: null,
    };
  }

  const recentActivity = allStepsDone
    ? [
        {
          id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          label: lesson.shortTitle,
          detail:
            nextStatus === 'needs_review'
              ? 'Finished lesson (flagged for review)'
              : 'Completed lesson',
          timestamp: nowIso,
          lessonId: lesson.id,
        },
        ...state.recentActivity,
      ].slice(0, 12)
    : state.recentActivity;

  return {
    ...state,
    lastLessonId: lesson.id,
    lessons: {
      ...state.lessons,
      [lesson.id]: updatedProgress,
    },
    reviews: nextReviews,
    recentActivity,
    activityDates: recordActivityDate(state.activityDates ?? [], toLocalDateKey(nowIso)),
  };
}

export function setLessonStepIndex(
  state: LearnerState,
  lesson: Lesson,
  stepIndex: number,
  nowIso: string = new Date().toISOString()
): LearnerState {
  const clamped = Math.max(0, Math.min(stepIndex, lesson.steps.length - 1));
  const prev = getOrInitLessonProgress(state, lesson.id);

  return {
    ...state,
    lastLessonId: lesson.id,
    lessons: {
      ...state.lessons,
      [lesson.id]: {
        ...prev,
        status: prev.status === 'not_started' ? 'in_progress' : prev.status,
        currentStepIndex: clamped,
        lastActivityAt: nowIso,
      },
    },
  };
}

export function recordHintUsage(state: LearnerState, lessonId: string): LearnerState {
  const prev = getOrInitLessonProgress(state, lessonId);
  return {
    ...state,
    lessons: {
      ...state.lessons,
      [lessonId]: {
        ...prev,
        hintsUsed: prev.hintsUsed + 1,
        lastActivityAt: new Date().toISOString(),
      },
    },
  };
}

export function saveExerciseDraft(
  state: LearnerState,
  exerciseId: string,
  code: string
): LearnerState {
  return {
    ...state,
    savedCode: {
      ...state.savedCode,
      [exerciseId]: code,
    },
  };
}

export function recordReviewAnswer(
  state: LearnerState,
  question: ReviewQuestion,
  isCorrect: boolean,
  nowIso: string = new Date().toISOString()
): LearnerState {
  const existing = state.reviews[question.id] ?? {
    questionId: question.id,
    lessonId: question.lessonId,
    attempts: 0,
    lastCorrect: null,
    lastReviewedAt: null,
  };

  const nextLessonProgress = state.lessons[question.lessonId];
  const updatedLessons = { ...state.lessons };
  if (nextLessonProgress && isCorrect && nextLessonProgress.status === 'needs_review') {
    updatedLessons[question.lessonId] = {
      ...nextLessonProgress,
      status: 'completed',
      lastActivityAt: nowIso,
    };
  }

  return {
    ...state,
    lessons: updatedLessons,
    reviews: {
      ...state.reviews,
      [question.id]: {
        ...existing,
        attempts: existing.attempts + 1,
        lastCorrect: isCorrect,
        lastReviewedAt: nowIso,
      },
    },
    recentActivity: [
      {
        id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        label: 'Recall check',
        detail: isCorrect
          ? `Recalled "${question.concept}"`
          : `Revisit "${question.concept}"`,
        timestamp: nowIso,
        lessonId: question.lessonId,
      },
      ...state.recentActivity,
    ].slice(0, 12),
    activityDates: recordActivityDate(state.activityDates ?? [], toLocalDateKey(nowIso)),
  };
}

export function getNextRecommendedLesson(state: LearnerState): Lesson {
  if (state.lastLessonId) {
    const lastLesson = getLessonById(state.lastLessonId);
    const lastProg = state.lessons[state.lastLessonId];
    if (lastLesson && lastProg && lastProg.status === 'in_progress') {
      return lastLesson;
    }
  }

  for (const lesson of SYLLABUS_LESSONS) {
    const prog = state.lessons[lesson.id];
    if (!prog || prog.status === 'not_started' || prog.status === 'in_progress') {
      return lesson;
    }
  }

  const needsReview = SYLLABUS_LESSONS.find(
    (l) => state.lessons[l.id]?.status === 'needs_review'
  );
  return needsReview ?? SYLLABUS_LESSONS[0];
}

export function getDueReviewQuestions(state: LearnerState): ReviewQuestion[] {
  const allReviews = getAllReviewQuestions();
  return allReviews.filter((q) => {
    const lessonProg = state.lessons[q.lessonId];
    const outcome = state.reviews[q.id];
    if (!lessonProg) return false;
    const isFinished =
      lessonProg.status === 'completed' || lessonProg.status === 'needs_review';
    if (!isFinished) return false;
    return !outcome || outcome.lastCorrect !== true;
  });
}

export interface UnitProgress {
  unitNumber: number;
  completed: number;
  total: number;
  pct: number;
}

export function getUnitProgress(state: LearnerState, unitNumber: number): UnitProgress {
  const unitLessons = getLessonsByUnit(unitNumber);
  const total = unitLessons.length;
  let completed = 0;
  for (const lesson of unitLessons) {
    const status = state.lessons[lesson.id]?.status;
    if (status === 'completed' || status === 'needs_review') {
      completed += 1;
    }
  }
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { unitNumber, completed, total, pct };
}

export function computeLearningMetrics(state: LearnerState): LearningMetrics {
  const syllabusIds = new Set(SYLLABUS_LESSONS.map((l) => l.id));
  let completedLessons = 0;
  let firstAttemptCorrect = 0;
  let firstAttemptTotal = 0;
  let retryRecoveredCount = 0;
  let exercisesPassed = 0;
  let hintsUsed = 0;

  for (const prog of Object.values(state.lessons)) {
    if (
      syllabusIds.has(prog.lessonId) &&
      (prog.status === 'completed' || prog.status === 'needs_review')
    ) {
      completedLessons += 1;
    }
    firstAttemptCorrect += prog.firstAttemptCorrectCount;
    firstAttemptTotal += prog.firstAttemptTotalCount;
    retryRecoveredCount += prog.retryRecoveredCount;
    if (prog.exercisePassed) exercisesPassed += 1;
    hintsUsed += prog.hintsUsed;
  }

  const reviewEntries = Object.values(state.reviews).filter((r) => r.attempts > 0);
  const reviewCorrect = reviewEntries.filter((r) => r.lastCorrect === true).length;

  return {
    completedLessons,
    totalJourneyLessons: SYLLABUS_LESSONS.length,
    firstAttemptAccuracyPct:
      firstAttemptTotal > 0 ? Math.round((firstAttemptCorrect / firstAttemptTotal) * 100) : null,
    firstAttemptCorrect,
    firstAttemptTotal,
    retryRecoveredCount,
    exercisesPassed,
    delayedReviewAccuracyPct:
      reviewEntries.length > 0 ? Math.round((reviewCorrect / reviewEntries.length) * 100) : null,
    hintsUsed,
  };
}

export function clampVisualizerFrame(
  currentIndex: number,
  delta: number,
  totalFrames: number
): number {
  if (totalFrames <= 0) return 0;
  return Math.max(0, Math.min(currentIndex + delta, totalFrames - 1));
}
