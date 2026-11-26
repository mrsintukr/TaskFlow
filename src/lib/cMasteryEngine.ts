import { C_MASTERY_TOPICS, C_MODULES, getCTopicById, getPrevCTopic } from '../content/cMasteryBank';
import { recordActivityDate, toLocalDateKey } from './achievements';
import { LearnerState } from '../types/curriculum';
import {
  CMasteryCheckResponse,
  CModuleNumber,
  CTopic,
  CTopicProgress,
} from '../types/cMastery';

export interface CTopicGateStatus {
  gate1Done: boolean;
  gate2Unlocked: boolean;
  gate2Done: boolean;
  gate3Unlocked: boolean;
  gate3Done: boolean;
  gate4Unlocked: boolean;
  gate4Done: boolean;
  isMastered: boolean;
  inspectedRequiredCount: number;
  totalRequiredLines: number;
  clearedPredictionsCount: number;
  totalPredictions: number;
  passedQuizCount: number;
  totalQuizCount: number;
  activeGate: 1 | 2 | 3 | 4;
}

export interface CModuleStat {
  moduleNumber: CModuleNumber;
  mastered: number;
  total: number;
  pct: number;
}

export interface CMasteryStats {
  masteredCount: number;
  inProgressCount: number;
  totalTopics: number;
  pct: number;
  moduleStats: CModuleStat[];
}

export function getRequiredAnatomyLines(topic: CTopic): number[] {
  const keyLines = topic.lineExplanations.filter((l) => l.isKeyLine).map((l) => l.line);
  if (keyLines.length > 0) {
    return keyLines;
  }
  return topic.lineExplanations.map((l) => l.line);
}

export function getRequiredPredictionSteps(topic: CTopic): number[] {
  return topic.dryRunFrames
    .filter((f) => Boolean(f.predictionCheck))
    .map((f) => f.stepNumber);
}

export function getOrInitCTopicProgress(
  state: LearnerState,
  topicId: string,
  nowIso: string = new Date().toISOString()
): CTopicProgress {
  const existing = state.cMastery?.[topicId];
  if (existing) return existing;
  return {
    topicId,
    inspectedLines: [],
    anatomyCompleted: false,
    maxDryRunStepReached: 0,
    clearedPredictionSteps: [],
    dryRunCompleted: false,
    passedQuizIds: [],
    conceptVerified: false,
    passedFallbackIds: [],
    lastExplanationDraft: '',
    lastAiFeedback: null,
    attempts: 0,
    masteredAt: null,
    updatedAt: nowIso,
  };
}

export function getCTopicGateStatus(
  topic: CTopic,
  progress: CTopicProgress | undefined
): CTopicGateStatus {
  const requiredLines = getRequiredAnatomyLines(topic);
  const inspectedSet = new Set(progress?.inspectedLines ?? []);
  const inspectedRequiredCount = requiredLines.filter((ln) => inspectedSet.has(ln)).length;
  const gate1Done =
    Boolean(progress?.anatomyCompleted) ||
    (requiredLines.length > 0 && inspectedRequiredCount >= requiredLines.length);

  const requiredPredictions = getRequiredPredictionSteps(topic);
  const clearedSet = new Set(progress?.clearedPredictionSteps ?? []);
  const clearedPredictionsCount = requiredPredictions.filter((st) => clearedSet.has(st)).length;

  const gate2Unlocked = gate1Done;
  const reachedLastStep = (progress?.maxDryRunStepReached ?? 0) >= topic.dryRunFrames.length;
  const allPredictionsCleared = clearedPredictionsCount >= requiredPredictions.length;
  const gate2Done =
    gate1Done &&
    (Boolean(progress?.dryRunCompleted) || (reachedLastStep && allPredictionsCleared));

  const passedQuizSet = new Set(progress?.passedQuizIds ?? []);
  const passedQuizCount = topic.traceQuiz.filter((q) => passedQuizSet.has(q.id)).length;
  const totalQuizCount = topic.traceQuiz.length;

  const gate3Unlocked = gate2Done;
  const gate3Done = gate2Done && totalQuizCount > 0 && passedQuizCount >= totalQuizCount;

  const gate4Unlocked = gate3Done;
  const gate4Done = gate3Done && Boolean(progress?.conceptVerified);
  const isMastered = gate4Done;

  let activeGate: 1 | 2 | 3 | 4 = 1;
  if (gate3Done) activeGate = 4;
  else if (gate2Done) activeGate = 3;
  else if (gate1Done) activeGate = 2;

  return {
    gate1Done,
    gate2Unlocked,
    gate2Done,
    gate3Unlocked,
    gate3Done,
    gate4Unlocked,
    gate4Done,
    isMastered,
    inspectedRequiredCount,
    totalRequiredLines: requiredLines.length,
    clearedPredictionsCount,
    totalPredictions: requiredPredictions.length,
    passedQuizCount,
    totalQuizCount,
    activeGate,
  };
}

export function isCTopicMastered(state: LearnerState, topicId: string): boolean {
  const topic = getCTopicById(topicId);
  if (!topic) return false;
  return getCTopicGateStatus(topic, state.cMastery?.[topicId]).isMastered;
}

/**
 * Strict sequential mastery lock:
 * Topic 01 is always unlocked. Topic k (k > 1) is unlocked ONLY when Topic k-1 is fully mastered.
 */
export function isCTopicUnlocked(state: LearnerState, topicId: string): boolean {
  const topic = getCTopicById(topicId);
  if (!topic) return false;
  if (topic.sequence <= 1) return true;
  const prevTopic = getPrevCTopic(topicId);
  if (!prevTopic) return true;
  return isCTopicMastered(state, prevTopic.id);
}

export function getNextUnlockedCTopic(state: LearnerState): CTopic {
  for (const topic of C_MASTERY_TOPICS) {
    if (!isCTopicMastered(state, topic.id)) {
      return topic;
    }
  }
  return C_MASTERY_TOPICS[C_MASTERY_TOPICS.length - 1];
}

export function computeCMasteryStats(state: LearnerState): CMasteryStats {
  const totalTopics = C_MASTERY_TOPICS.length;
  let masteredCount = 0;
  let inProgressCount = 0;

  for (const topic of C_MASTERY_TOPICS) {
    const prog = state.cMastery?.[topic.id];
    const gate = getCTopicGateStatus(topic, prog);
    if (gate.isMastered) {
      masteredCount += 1;
    } else if (
      prog &&
      (prog.inspectedLines.length > 0 ||
        prog.maxDryRunStepReached > 0 ||
        prog.passedQuizIds.length > 0 ||
        prog.attempts > 0)
    ) {
      inProgressCount += 1;
    }
  }

  const moduleStats: CModuleStat[] = C_MODULES.map((mod) => {
    const modTopics = C_MASTERY_TOPICS.filter((t) => t.moduleNumber === mod.number);
    const modMastered = modTopics.filter((t) => isCTopicMastered(state, t.id)).length;
    return {
      moduleNumber: mod.number,
      mastered: modMastered,
      total: modTopics.length,
      pct: modTopics.length > 0 ? Math.round((modMastered / modTopics.length) * 100) : 0,
    };
  });

  return {
    masteredCount,
    inProgressCount,
    totalTopics,
    pct: totalTopics > 0 ? Math.round((masteredCount / totalTopics) * 100) : 0,
    moduleStats,
  };
}

function updateTopicProgress(
  state: LearnerState,
  topicId: string,
  nextProg: CTopicProgress,
  extra?: {
    recordDay?: boolean;
    nowIso?: string;
    activity?: { label: string; detail: string };
  }
): LearnerState {
  const nowIso = extra?.nowIso ?? nextProg.updatedAt;
  const nextActivityDates = extra?.recordDay
    ? recordActivityDate(state.activityDates ?? [], toLocalDateKey(nowIso))
    : state.activityDates ?? [];
  const nextRecent = extra?.activity
    ? [
        {
          id: `cm-${topicId}-${Date.now()}`,
          label: extra.activity.label,
          detail: extra.activity.detail,
          timestamp: nowIso,
        },
        ...state.recentActivity,
      ].slice(0, 12)
    : state.recentActivity;

  return {
    ...state,
    cMastery: {
      ...(state.cMastery ?? {}),
      [topicId]: nextProg,
    },
    activityDates: nextActivityDates,
    recentActivity: nextRecent,
  };
}

export function recordCAnatomyLine(
  state: LearnerState,
  topic: CTopic,
  lineNumber: number,
  nowIso: string = new Date().toISOString()
): LearnerState {
  if (!isCTopicUnlocked(state, topic.id)) return state;
  const prev = getOrInitCTopicProgress(state, topic.id, nowIso);
  const inspectedLines = prev.inspectedLines.includes(lineNumber)
    ? prev.inspectedLines
    : [...prev.inspectedLines, lineNumber].sort((a, b) => a - b);

  const requiredLines = getRequiredAnatomyLines(topic);
  const allRequiredSeen = requiredLines.every((ln) => inspectedLines.includes(ln));

  const nextProg: CTopicProgress = {
    ...prev,
    inspectedLines,
    anatomyCompleted: prev.anatomyCompleted || allRequiredSeen,
    updatedAt: nowIso,
  };

  return updateTopicProgress(state, topic.id, nextProg, {
    recordDay: allRequiredSeen && !prev.anatomyCompleted,
    nowIso,
  });
}

export function recordCDryRunProgress(
  state: LearnerState,
  topic: CTopic,
  stepNumber: number,
  nowIso: string = new Date().toISOString()
): LearnerState {
  if (!isCTopicUnlocked(state, topic.id)) return state;
  const prev = getOrInitCTopicProgress(state, topic.id, nowIso);
  const gateBefore = getCTopicGateStatus(topic, prev);
  if (!gateBefore.gate2Unlocked) return state;

  const clampedStep = Math.max(0, Math.min(topic.dryRunFrames.length, stepNumber));
  const maxDryRunStepReached = Math.max(prev.maxDryRunStepReached, clampedStep);
  const requiredPredictions = getRequiredPredictionSteps(topic);
  const allPredictionsCleared = requiredPredictions.every((st) =>
    prev.clearedPredictionSteps.includes(st)
  );
  const dryRunCompleted =
    prev.dryRunCompleted ||
    (maxDryRunStepReached >= topic.dryRunFrames.length && allPredictionsCleared);

  const nextProg: CTopicProgress = {
    ...prev,
    maxDryRunStepReached,
    dryRunCompleted,
    updatedAt: nowIso,
  };

  return updateTopicProgress(state, topic.id, nextProg, {
    recordDay: dryRunCompleted && !prev.dryRunCompleted,
    nowIso,
  });
}

export function clearCMidRunPrediction(
  state: LearnerState,
  topic: CTopic,
  stepNumber: number,
  nowIso: string = new Date().toISOString()
): LearnerState {
  if (!isCTopicUnlocked(state, topic.id)) return state;
  const prev = getOrInitCTopicProgress(state, topic.id, nowIso);
  const gateBefore = getCTopicGateStatus(topic, prev);
  if (!gateBefore.gate2Unlocked) return state;

  const clearedPredictionSteps = prev.clearedPredictionSteps.includes(stepNumber)
    ? prev.clearedPredictionSteps
    : [...prev.clearedPredictionSteps, stepNumber].sort((a, b) => a - b);

  const maxDryRunStepReached = Math.max(prev.maxDryRunStepReached, stepNumber);
  const requiredPredictions = getRequiredPredictionSteps(topic);
  const allPredictionsCleared = requiredPredictions.every((st) =>
    clearedPredictionSteps.includes(st)
  );
  const dryRunCompleted =
    prev.dryRunCompleted ||
    (maxDryRunStepReached >= topic.dryRunFrames.length && allPredictionsCleared);

  const nextProg: CTopicProgress = {
    ...prev,
    maxDryRunStepReached,
    clearedPredictionSteps,
    dryRunCompleted,
    updatedAt: nowIso,
  };

  return updateTopicProgress(state, topic.id, nextProg, {
    recordDay: true,
    nowIso,
  });
}

export function recordCTraceQuizPass(
  state: LearnerState,
  topic: CTopic,
  questionId: string,
  nowIso: string = new Date().toISOString()
): LearnerState {
  if (!isCTopicUnlocked(state, topic.id)) return state;
  const prev = getOrInitCTopicProgress(state, topic.id, nowIso);
  const gateBefore = getCTopicGateStatus(topic, prev);
  if (!gateBefore.gate3Unlocked) return state;

  const isValidQuestion = topic.traceQuiz.some((q) => q.id === questionId);
  if (!isValidQuestion) return state;

  const passedQuizIds = prev.passedQuizIds.includes(questionId)
    ? prev.passedQuizIds
    : [...prev.passedQuizIds, questionId];

  const nextProg: CTopicProgress = {
    ...prev,
    passedQuizIds,
    updatedAt: nowIso,
  };

  return updateTopicProgress(state, topic.id, nextProg, {
    recordDay: true,
    nowIso,
  });
}

export function saveCExplanationDraft(
  state: LearnerState,
  topicId: string,
  draft: string,
  nowIso: string = new Date().toISOString()
): LearnerState {
  const prev = getOrInitCTopicProgress(state, topicId, nowIso);
  const nextProg: CTopicProgress = {
    ...prev,
    lastExplanationDraft: draft.slice(0, 2000),
    updatedAt: nowIso,
  };
  return updateTopicProgress(state, topicId, nextProg, { nowIso });
}

export function recordCAiConceptCheck(
  state: LearnerState,
  topic: CTopic,
  result: CMasteryCheckResponse,
  draft: string,
  nowIso: string = new Date().toISOString()
): LearnerState {
  if (!isCTopicUnlocked(state, topic.id)) return state;
  const prev = getOrInitCTopicProgress(state, topic.id, nowIso);
  const gateBefore = getCTopicGateStatus(topic, prev);
  if (!gateBefore.gate4Unlocked) return state;

  const passedNow = Boolean(result.understood && result.masteryScore >= 80);
  const alreadyMastered = prev.conceptVerified;
  const conceptVerified = alreadyMastered || passedNow;

  const nextProg: CTopicProgress = {
    ...prev,
    attempts: prev.attempts + 1,
    lastExplanationDraft: draft.slice(0, 2000),
    lastAiFeedback: {
      ...result,
      understood: passedNow,
      checkedAt: nowIso,
    },
    conceptVerified,
    masteredAt: prev.masteredAt ?? (passedNow ? nowIso : null),
    updatedAt: nowIso,
  };

  return updateTopicProgress(state, topic.id, nextProg, {
    recordDay: true,
    nowIso,
    activity:
      passedNow && !alreadyMastered
        ? {
            label: 'Core C mastered',
            detail: `Mastered C Topic ${String(topic.sequence).padStart(2, '0')}: ${topic.title.en}`,
          }
        : undefined,
  });
}

export function recordCFallbackCheckPass(
  state: LearnerState,
  topic: CTopic,
  checkId: string,
  nowIso: string = new Date().toISOString()
): LearnerState {
  if (!isCTopicUnlocked(state, topic.id)) return state;
  const prev = getOrInitCTopicProgress(state, topic.id, nowIso);
  const gateBefore = getCTopicGateStatus(topic, prev);
  if (!gateBefore.gate4Unlocked) return state;

  const valid = topic.conceptGate.fallbackChecks.some((c) => c.id === checkId);
  if (!valid) return state;

  const passedFallbackIds = prev.passedFallbackIds.includes(checkId)
    ? prev.passedFallbackIds
    : [...prev.passedFallbackIds, checkId];

  const allFallbacksPassed = topic.conceptGate.fallbackChecks.every((c) =>
    passedFallbackIds.includes(c.id)
  );
  const alreadyMastered = prev.conceptVerified;
  const conceptVerified = alreadyMastered || allFallbacksPassed;

  const nextProg: CTopicProgress = {
    ...prev,
    passedFallbackIds,
    conceptVerified,
    masteredAt: prev.masteredAt ?? (allFallbacksPassed ? nowIso : null),
    updatedAt: nowIso,
  };

  return updateTopicProgress(state, topic.id, nextProg, {
    recordDay: true,
    nowIso,
    activity:
      allFallbacksPassed && !alreadyMastered
        ? {
            label: 'Core C mastered',
            detail: `Mastered C Topic ${String(topic.sequence).padStart(2, '0')}: ${topic.title.en}`,
          }
        : undefined,
  });
}
