import { z } from 'zod';
import { type AppLanguage, AppLanguageSchema } from './curriculum.ts';

export type PyqGroup = 'A' | 'B' | 'C';
export type PyqUnit = 1 | 2 | 3 | 4;
export type PyqStatus = 'unseen' | 'needs_review' | 'mastered';

export type LocalizedText = Record<AppLanguage, string>;
export type LocalizedList = Record<AppLanguage, string[]>;

export interface OrganizerCorrection {
  citation: string;
  printedAnswer: LocalizedText;
  verifiedAnswer: LocalizedText;
  explanation: LocalizedText;
}

export interface PyqOption {
  label: 'a' | 'b' | 'c' | 'd';
  text: string;
}

export interface PyqQuestion {
  id: string;
  unit: PyqUnit;
  group: PyqGroup;
  marks: 1 | 5 | 15;
  years: number[];
  sourceRef: string;
  topicKey: string;
  topicLabel: LocalizedText;
  lessonId: string;
  visualizerId?: string;
  prompt: LocalizedText;
  codeSnippet?: string;
  options?: PyqOption[];
  correctOptionIndex?: number;
  modelAnswerSummary: LocalizedText;
  workedSteps: LocalizedList;
  complexityNote?: string;
  cCodeSolution?: string;
  rubricPoints: string[];
  organizerCorrection?: OrganizerCorrection;
}

export const PyqProgressEntrySchema = z.object({
  pyqId: z.string(),
  status: z.enum(['unseen', 'needs_review', 'mastered']),
  selectedOptionIndex: z.number().int().min(0).max(3).optional(),
  mcqCorrect: z.boolean().optional(),
  attempts: z.number().int().min(0),
  bestScore: z.number().min(0).max(15).optional(),
  maxMarks: z.number().int().min(1).max(15).optional(),
  lastDraft: z.string().max(3000).optional(),
  updatedAt: z.string(),
});

export type PyqProgressEntry = z.infer<typeof PyqProgressEntrySchema>;

export const PyqAssistRequestSchema = z.object({
  pyqId: z.string().min(1).max(80),
  mode: z.enum(['grade', 'explain']),
  language: AppLanguageSchema.default('en'),
  learnerAnswer: z.string().max(3000).optional(),
});

export type PyqAssistRequest = z.infer<typeof PyqAssistRequestSchema>;

export const PyqAssistVerdictSchema = z.enum([
  'excellent',
  'good',
  'partial',
  'needs_work',
  'explanation',
]);

export type PyqAssistVerdict = z.infer<typeof PyqAssistVerdictSchema>;

export const PyqAssistResponseSchema = z.object({
  scoreOutOf: z.number().min(0).max(15).nullable(),
  maxMarks: z.number().int().min(1).max(15),
  verdict: PyqAssistVerdictSchema,
  strengths: z.array(z.string().max(400)).max(6),
  missingPoints: z.array(z.string().max(400)).max(6),
  stepByStepFeedback: z.string().min(1).max(2400),
  modelAnswerOutline: z.string().min(1).max(2400),
  examTip: z.string().min(1).max(600),
});

export type PyqAssistResponse = z.infer<typeof PyqAssistResponseSchema>;
