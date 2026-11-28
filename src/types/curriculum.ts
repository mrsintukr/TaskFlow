import { z } from 'zod';
import { CTopicProgressSchema } from './cMastery.ts';
import { ActiveMockExamSchema, MockExamReportSchema } from './mockExam.ts';

export type StepType =
  | 'connect'
  | 'explain'
  | 'code_example'
  | 'prediction'
  | 'short_answer'
  | 'dry_run'
  | 'coding_exercise'
  | 'checkpoint';

export interface KeyTerm {
  term: string;
  definition: string;
}

export interface SmallerExample {
  title: string;
  explanation: string;
  code: string;
}

export interface BaseStep {
  id: string;
  type: StepType;
  stageLabel: string;
  title: string;
}

export interface ConnectStep extends BaseStep {
  type: 'connect';
  body: string;
  priorLink: string;
}

export interface ExplainStep extends BaseStep {
  type: 'explain';
  body: string;
  keyTakeaway: string;
  visualBoxes?: { index: number; value: string; highlight?: boolean; label?: string }[];
}

export interface CodeExampleStep extends BaseStep {
  type: 'code_example';
  body: string;
  code: string;
  language: 'c';
  annotations: { line: number; text: string }[];
}

export interface OptionFeedback {
  option: string;
  isCorrect: boolean;
  explanation: string;
  misconception?: string;
}

export interface PredictionStep extends BaseStep {
  type: 'prediction';
  prompt: string;
  code?: string;
  options: OptionFeedback[];
  hint: string;
  smallerExample?: SmallerExample;
}

export interface ShortAnswerStep extends BaseStep {
  type: 'short_answer';
  prompt: string;
  code?: string;
  placeholder: string;
  acceptedAnswers: string[];
  correctFeedback: string;
  incorrectFeedback: string;
  misconceptionHint: string;
  hint: string;
}

export interface DryRunStep extends BaseStep {
  type: 'dry_run';
  prompt: string;
  templateId: string;
  requiredStepsViewed: number;
  checkQuestion?: {
    prompt: string;
    options: OptionFeedback[];
  };
}

export interface TestCase {
  id: string;
  label: string;
  inputArray: number[];
  extraArg?: number;
  extraArgName?: string;
  expected: number;
  isHidden?: boolean;
}

export interface CodingExerciseStep extends BaseStep {
  type: 'coding_exercise';
  exerciseId: string;
  functionName: string;
  problemStatement: string;
  exampleInput: string;
  exampleOutput: string;
  starterCode: string;
  solutionCode: string;
  hints: [string, string, string];
  testCases: TestCase[];
}

export interface CheckpointStep extends BaseStep {
  type: 'checkpoint';
  prompt: string;
  code?: string;
  options: OptionFeedback[];
  hint: string;
}

export type LessonStep =
  | ConnectStep
  | ExplainStep
  | CodeExampleStep
  | PredictionStep
  | ShortAnswerStep
  | DryRunStep
  | CodingExerciseStep
  | CheckpointStep;

export interface ReviewQuestion {
  id: string;
  lessonId: string;
  lessonTitle: string;
  concept: string;
  prompt: string;
  code?: string;
  options: OptionFeedback[];
}

export interface Lesson {
  id: string;
  stageId: string;
  unitNumber: number;
  unitTitle: string;
  sequence: number;
  title: string;
  shortTitle: string;
  learningObjective: string;
  estimatedMinutes: number;
  prerequisites: string[];
  language: 'c';
  keyTerms: KeyTerm[];
  referenceCode: string;
  steps: LessonStep[];
  reviewQuestion?: ReviewQuestion;
}

export interface CurriculumStage {
  id: string;
  number: number;
  title: string;
  hours: number;
  description: string;
  prerequisites: string[];
  status: 'available' | 'refresher' | 'preview' | 'planned';
  lessonSummaries: {
    id: string;
    title: string;
    implemented: boolean;
  }[];
}

export interface VisualizerPointer {
  name: string;
  index: number;
  tone: 'primary' | 'secondary' | 'accent';
}

export interface VisualizerFrame {
  stepNumber: number;
  activeLine: number;
  arrayValues: (number | string)[];
  cellLabels?: string[];
  highlightedIndexes: number[];
  eliminatedRange?: { start: number; end: number }[];
  pointers: VisualizerPointer[];
  variables: Record<string, string | number>;
  outputSoFar: string[];
  operationLabel: string;
  explanation: string;
  traceRow?: {
    step: number;
    values: Record<string, string | number>;
  };
}

export interface VisualizerTemplate {
  id: string;
  unitNumber: number;
  title: string;
  category: string;
  description: string;
  visualMode?: 'array' | 'linked-list' | 'hash-table';
  code: string;
  traceColumns: string[];
  frames: VisualizerFrame[];
}

export const TutorNextActionSchema = z.enum([
  'TRY_AGAIN',
  'SHOW_SMALLER_EXAMPLE',
  'GIVE_HINT',
  'START_DRY_RUN',
  'CONTINUE_LESSON',
  'REVIEW_PREREQUISITE',
]);

export type TutorNextAction = z.infer<typeof TutorNextActionSchema>;

export const TutorResponseSchema = z.object({
  message: z.string().min(1).max(1200),
  misconception: z.string().max(300).nullable(),
  hint: z.string().max(400).nullable(),
  next_action: TutorNextActionSchema,
  should_advance: z.boolean(),
});

export type TutorResponse = z.infer<typeof TutorResponseSchema>;

export const AppLanguageSchema = z.enum(['en', 'bn', 'hinglish']);

export type AppLanguage = z.infer<typeof AppLanguageSchema>;

export const TutorRequestSchema = z.object({
  lessonId: z.string().min(1).max(80),
  stepId: z.string().min(1).max(80),
  mode: z.enum(['hint', 'explain_simpler', 'explain_wrong', 'ask_question']),
  language: AppLanguageSchema.optional(),
  hintLevel: z.number().int().min(1).max(3).optional(),
  learnerQuestion: z.string().max(600).optional(),
  learnerAnswer: z.string().max(400).optional(),
  learnerCode: z.string().max(4000).optional(),
  recentAttempts: z
    .array(
      z.object({
        stepId: z.string().max(80),
        answer: z.string().max(300),
        isCorrect: z.boolean(),
      })
    )
    .max(10)
    .optional(),
});

export type TutorRequest = z.infer<typeof TutorRequestSchema>;

export const AttemptRecordSchema = z.object({
  id: z.string(),
  lessonId: z.string(),
  stepId: z.string(),
  answer: z.string(),
  isCorrect: z.boolean(),
  attemptNumber: z.number().int().min(1),
  timestamp: z.string(),
});

export type AttemptRecord = z.infer<typeof AttemptRecordSchema>;

export const LessonProgressSchema = z.object({
  lessonId: z.string(),
  status: z.enum(['not_started', 'in_progress', 'needs_review', 'completed']),
  currentStepIndex: z.number().int().min(0),
  completedStepIds: z.array(z.string()),
  firstAttemptCorrectCount: z.number().int().min(0),
  firstAttemptTotalCount: z.number().int().min(0),
  retryRecoveredCount: z.number().int().min(0),
  hintsUsed: z.number().int().min(0),
  dryRunCompleted: z.boolean(),
  exercisePassed: z.boolean(),
  lastActivityAt: z.string(),
});

export type LessonProgress = z.infer<typeof LessonProgressSchema>;

export const ReviewOutcomeSchema = z.object({
  questionId: z.string(),
  lessonId: z.string(),
  attempts: z.number().int().min(0),
  lastCorrect: z.boolean().nullable(),
  lastReviewedAt: z.string().nullable(),
});

export type ReviewOutcome = z.infer<typeof ReviewOutcomeSchema>;

export const LearnerStateSchema = z.object({
  version: z.literal(1),
  lastLessonId: z.string().nullable(),
  lessons: z.record(z.string(), LessonProgressSchema),
  attempts: z.array(AttemptRecordSchema),
  reviews: z.record(z.string(), ReviewOutcomeSchema),
  savedCode: z.record(z.string(), z.string()),
  recentActivity: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      detail: z.string(),
      timestamp: z.string(),
      lessonId: z.string().optional(),
    })
  ),
  activityDates: z.array(z.string()).default([]),
  unlockedBadges: z.record(z.string(), z.string()).default({}),
  pyqProgress: z
    .record(
      z.string(),
      z.object({
        pyqId: z.string(),
        status: z.enum(['unseen', 'needs_review', 'mastered']),
        selectedOptionIndex: z.number().int().min(0).max(3).optional(),
        mcqCorrect: z.boolean().optional(),
        attempts: z.number().int().min(0),
        bestScore: z.number().min(0).max(15).optional(),
        maxMarks: z.number().int().min(1).max(15).optional(),
        lastDraft: z.string().max(3000).optional(),
        updatedAt: z.string(),
      })
    )
    .default({}),
  activeMockExam: ActiveMockExamSchema.nullable().default(null),
  mockExamHistory: z.array(MockExamReportSchema).default([]),
  cMastery: z.record(z.string(), CTopicProgressSchema).default({}),
});

export type LearnerState = z.infer<typeof LearnerStateSchema>;
