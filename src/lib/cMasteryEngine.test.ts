import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { C_MASTERY_TOPICS, C_MODULES } from '../content/cMasteryBank';
import { createInitialState, parseLearnerState } from './engine';
import {
  clearCMidRunPrediction,
  computeCMasteryStats,
  getCTopicGateStatus,
  getRequiredAnatomyLines,
  getRequiredPredictionSteps,
  isCTopicMastered,
  isCTopicUnlocked,
  recordCAiConceptCheck,
  recordCAnatomyLine,
  recordCDryRunProgress,
  recordCFallbackCheckPass,
  recordCTraceQuizPass,
} from './cMasteryEngine';
import { evaluateBadges } from './achievements';
import { LearnerState } from '../types/curriculum';

function masterTopic(state: LearnerState, topicIndex: number): LearnerState {
  const topic = C_MASTERY_TOPICS[topicIndex];
  let s = state;
  for (const ln of getRequiredAnatomyLines(topic)) {
    s = recordCAnatomyLine(s, topic, ln, '2026-11-24T10:00:00Z');
  }
  for (const step of getRequiredPredictionSteps(topic)) {
    s = clearCMidRunPrediction(s, topic, step, '2026-11-24T10:01:00Z');
  }
  s = recordCDryRunProgress(s, topic, topic.dryRunFrames.length, '2026-11-24T10:02:00Z');
  for (const q of topic.traceQuiz) {
    s = recordCTraceQuizPass(s, topic, q.id, '2026-11-24T10:03:00Z');
  }
  s = recordCAiConceptCheck(
    s,
    topic,
    {
      understood: true,
      masteryScore: 92,
      coveredConcepts: ['All core points'],
      missingOrWrongConcepts: [],
      socraticFollowUp: 'Well reasoned.',
      nextHint: '',
    },
    'Detailed learner explanation covering all key C mechanisms.',
    '2026-11-24T10:04:00Z'
  );
  return s;
}

describe('Core C Mastery Curriculum Integrity', () => {
  it('contains 4 modules and 12 strictly sequenced topics', () => {
    assert.equal(C_MODULES.length, 4);
    assert.equal(C_MASTERY_TOPICS.length, 12);
    C_MASTERY_TOPICS.forEach((topic, idx) => {
      assert.equal(topic.sequence, idx + 1, `Topic ${topic.id} sequence mismatch`);
    });
  });

  it('provides trilingual EN/BN/Hinglish text and explains EVERY non-blank program line', () => {
    for (const topic of C_MASTERY_TOPICS) {
      for (const lang of ['en', 'bn', 'hinglish'] as const) {
        assert.ok(topic.title[lang].trim().length > 0, `${topic.id} missing title.${lang}`);
        assert.ok(topic.summary[lang].trim().length > 0, `${topic.id} missing summary.${lang}`);
        assert.ok(
          topic.conceptGate.prompt[lang].trim().length > 0,
          `${topic.id} missing conceptGate.prompt.${lang}`
        );
      }

      const codeLines = topic.programCode.split('\n');
      const explainedSet = new Set(topic.lineExplanations.map((e) => e.line));
      codeLines.forEach((lineText, idx) => {
        const lineNum = idx + 1;
        if (lineText.trim().length > 0) {
          assert.ok(
            explainedSet.has(lineNum),
            `${topic.id} missing lineExplanation for non-blank line ${lineNum}: "${lineText}"`
          );
        }
      });

      for (const frame of topic.dryRunFrames) {
        assert.ok(
          frame.activeLine >= 1 && frame.activeLine <= codeLines.length,
          `${topic.id} step ${frame.stepNumber} activeLine ${frame.activeLine} out of range (1..${codeLines.length})`
        );
      }

      assert.equal(topic.traceQuiz.length, 3, `${topic.id} must have 3 trace quiz questions`);
      assert.equal(
        topic.conceptGate.fallbackChecks.length,
        2,
        `${topic.id} must have 2 fallback verification checks`
      );
      assert.ok(
        topic.conceptGate.rubricPoints.length >= 2,
        `${topic.id} must have >= 2 rubric points`
      );
    }
  });
});

describe('Strict Mastery Gating & Sequential Locking', () => {
  it('unlocks Topic 01 initially and locks Topics 02..12 until predecessors are mastered', () => {
    const state = createInitialState();
    assert.equal(isCTopicUnlocked(state, C_MASTERY_TOPICS[0].id), true);
    for (let i = 1; i < C_MASTERY_TOPICS.length; i++) {
      assert.equal(
        isCTopicUnlocked(state, C_MASTERY_TOPICS[i].id),
        false,
        `Topic ${i + 1} should start locked`
      );
    }
  });

  it('enforces Gate 1 -> Gate 2 -> Gate 3 -> Gate 4 strictly without bypassing', () => {
    let state = createInitialState();
    const topic1 = C_MASTERY_TOPICS[0];

    // Attempting Gate 2/3/4 before Gate 1 is ignored
    state = recordCDryRunProgress(state, topic1, topic1.dryRunFrames.length);
    state = recordCTraceQuizPass(state, topic1, topic1.traceQuiz[0].id);
    assert.equal(getCTopicGateStatus(topic1, state.cMastery[topic1.id]).gate2Unlocked, false);
    assert.equal(getCTopicGateStatus(topic1, state.cMastery[topic1.id]).gate3Unlocked, false);

    // Complete Gate 1
    for (const ln of getRequiredAnatomyLines(topic1)) {
      state = recordCAnatomyLine(state, topic1, ln);
    }
    assert.equal(getCTopicGateStatus(topic1, state.cMastery[topic1.id]).gate1Done, true);
    assert.equal(getCTopicGateStatus(topic1, state.cMastery[topic1.id]).gate2Unlocked, true);

    // Reach final dry-run step WITHOUT clearing predictions -> Gate 2 still NOT done
    state = recordCDryRunProgress(state, topic1, topic1.dryRunFrames.length);
    if (getRequiredPredictionSteps(topic1).length > 0) {
      assert.equal(getCTopicGateStatus(topic1, state.cMastery[topic1.id]).gate2Done, false);
    }

    // Clear all predictions -> Gate 2 done, Gate 3 unlocked
    for (const step of getRequiredPredictionSteps(topic1)) {
      state = clearCMidRunPrediction(state, topic1, step);
    }
    assert.equal(getCTopicGateStatus(topic1, state.cMastery[topic1.id]).gate2Done, true);
    assert.equal(getCTopicGateStatus(topic1, state.cMastery[topic1.id]).gate3Unlocked, true);

    // Pass 2 of 3 quiz questions -> Gate 4 still locked
    state = recordCTraceQuizPass(state, topic1, topic1.traceQuiz[0].id);
    state = recordCTraceQuizPass(state, topic1, topic1.traceQuiz[1].id);
    assert.equal(getCTopicGateStatus(topic1, state.cMastery[topic1.id]).gate4Unlocked, false);

    // Pass 3rd quiz question -> Gate 4 unlocked
    state = recordCTraceQuizPass(state, topic1, topic1.traceQuiz[2].id);
    assert.equal(getCTopicGateStatus(topic1, state.cMastery[topic1.id]).gate4Unlocked, true);

    // AI check with score 75 (< 80) does NOT unlock Topic 02
    state = recordCAiConceptCheck(
      state,
      topic1,
      {
        understood: true,
        masteryScore: 75,
        coveredConcepts: ['partial'],
        missingOrWrongConcepts: ['missing detail'],
        socraticFollowUp: 'What about & in scanf?',
        nextHint: 'Think about memory addresses.',
      },
      'Incomplete explanation draft here'
    );
    assert.equal(isCTopicMastered(state, topic1.id), false);
    assert.equal(isCTopicUnlocked(state, C_MASTERY_TOPICS[1].id), false);

    // AI check with understood=true & score>=80 masters Topic 01 and unlocks Topic 02!
    state = recordCAiConceptCheck(
      state,
      topic1,
      {
        understood: true,
        masteryScore: 88,
        coveredConcepts: ['main', 'format specifiers', '& address'],
        missingOrWrongConcepts: [],
        socraticFollowUp: 'Clear explanation.',
        nextHint: '',
      },
      'Complete accurate explanation of C program structure and I/O.'
    );
    assert.equal(isCTopicMastered(state, topic1.id), true);
    assert.equal(isCTopicUnlocked(state, C_MASTERY_TOPICS[1].id), true);
    assert.equal(isCTopicUnlocked(state, C_MASTERY_TOPICS[2].id), false);
  });

  it('supports strict 2/2 fallback verification when AI service is unavailable', () => {
    let state = createInitialState();
    const topic1 = C_MASTERY_TOPICS[0];
    for (const ln of getRequiredAnatomyLines(topic1)) {
      state = recordCAnatomyLine(state, topic1, ln);
    }
    for (const step of getRequiredPredictionSteps(topic1)) {
      state = clearCMidRunPrediction(state, topic1, step);
    }
    state = recordCDryRunProgress(state, topic1, topic1.dryRunFrames.length);
    for (const q of topic1.traceQuiz) {
      state = recordCTraceQuizPass(state, topic1, q.id);
    }

    // Passing only 1 of 2 fallbacks is not enough
    state = recordCFallbackCheckPass(state, topic1, topic1.conceptGate.fallbackChecks[0].id);
    assert.equal(isCTopicMastered(state, topic1.id), false);

    // Passing 2nd fallback completes Gate 4 and unlocks Topic 02
    state = recordCFallbackCheckPass(state, topic1, topic1.conceptGate.fallbackChecks[1].id);
    assert.equal(isCTopicMastered(state, topic1.id), true);
    assert.equal(isCTopicUnlocked(state, C_MASTERY_TOPICS[1].id), true);
  });

  it('keeps legacy LearnerState backward compatible and unlocks C Mastery badges', () => {
    const legacy = parseLearnerState(
      JSON.stringify({
        version: 1,
        lastLessonId: 'u1-01-terminologies-org',
        lessons: {},
        attempts: [],
        reviews: {},
        savedCode: {},
        recentActivity: [],
      })
    );
    assert.deepEqual(legacy.cMastery, {});

    let state = createInitialState();
    for (let i = 0; i < C_MASTERY_TOPICS.length; i++) {
      state = masterTopic(state, i);
    }
    const stats = computeCMasteryStats(state);
    assert.equal(stats.masteredCount, 12);
    assert.equal(stats.pct, 100);

    const badges = evaluateBadges(state, '2026-11-24');
    const pointerBadge = badges.find((b) => b.definition.id === 'pointer-architect');
    const cMasterBadge = badges.find((b) => b.definition.id === 'c-foundation-master');
    assert.ok(pointerBadge?.unlocked, 'Pointer Architect badge should unlock');
    assert.ok(cMasterBadge?.unlocked, 'C Foundation Master badge should unlock');
  });
});
