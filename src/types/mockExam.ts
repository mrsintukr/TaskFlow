import { z } from 'zod';

const MockLanguageSchema = z.enum(['en', 'bn', 'hinglish']);

export const MockExamPresetSchema = z.enum(['full_70', 'sprint_35']);
export type MockExamPreset = z.infer<typeof MockExamPresetSchema>;

export const MockPaperMixSchema = z.enum(['balanced', 'high_yield']);
export type MockPaperMix = z.infer<typeof MockPaperMixSchema>;

export const MakautGradeSchema = z.enum(['O', 'E', 'A', 'B', 'C', 'D', 'F']);
export type MakautGrade = z.infer<typeof MakautGradeSchema>;

export const ActiveMockExamSchema = z.object({
  id: z.string(),
  preset: MockExamPresetSchema,
  mix: MockPaperMixSchema,
  startedAt: z.string(),
  totalDurationSeconds: z.number().int().min(60),
  remainingSeconds: z.number().int().min(0),
  isPaused: z.boolean().default(false),
  groupAIds: z.array(z.string()),
  groupBIds: z.array(z.string()),
  groupCIds: z.array(z.string()),
  mcqAnswers: z.record(z.string(), z.number().int().min(0).max(3)).default({}),
  writtenAnswers: z.record(z.string(), z.string().max(3000)).default({}),
  selectedGroupBIds: z.array(z.string()).default([]),
  selectedGroupCIds: z.array(z.string()).default([]),
  flaggedIds: z.array(z.string()).default([]),
});

export type ActiveMockExam = z.infer<typeof ActiveMockExamSchema>;

export const MockQuestionResultSchema = z.object({
  pyqId: z.string(),
  group: z.enum(['A', 'B', 'C']),
  unit: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
  maxMarks: z.number().int().min(1).max(15),
  awardedMarks: z.number().min(0).max(15),
  countedInTotal: z.boolean(),
  gradingSource: z.enum(['auto_mcq', 'ai_rubric', 'self_rubric', 'unattempted']),
  selectedOptionIndex: z.number().int().min(0).max(3).optional(),
  writtenAnswer: z.string().max(3000).optional(),
  feedback: z.string().max(1200).optional(),
  strengths: z.array(z.string().max(300)).max(4).optional(),
  missingPoints: z.array(z.string().max(300)).max(4).optional(),
});

export type MockQuestionResult = z.infer<typeof MockQuestionResultSchema>;

export const MockUnitScoreSchema = z.object({
  unit: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
  earned: z.number().min(0),
  possible: z.number().min(0),
  percentage: z.number().min(0).max(100).nullable(),
});

export type MockUnitScore = z.infer<typeof MockUnitScoreSchema>;

export const MockExamReportSchema = z.object({
  id: z.string(),
  preset: MockExamPresetSchema,
  mix: MockPaperMixSchema,
  startedAt: z.string(),
  completedAt: z.string(),
  durationUsedSeconds: z.number().int().min(0),
  totalScore: z.number().min(0).max(70),
  maxMarks: z.number().int().min(35).max(70),
  percentage: z.number().min(0).max(100),
  grade: MakautGradeSchema,
  gradePoint: z.number().int().min(2).max(10),
  aiGradingUnavailable: z.boolean().default(false),
  overallAdvice: z.string().max(1200).optional(),
  unitBreakdown: z.array(MockUnitScoreSchema),
  results: z.array(MockQuestionResultSchema),
});

export type MockExamReport = z.infer<typeof MockExamReportSchema>;

export const MockGradeItemRequestSchema = z.object({
  pyqId: z.string().min(1).max(80),
  learnerAnswer: z.string().min(1).max(3000),
});

export const MockGradeRequestSchema = z.object({
  preset: MockExamPresetSchema,
  language: MockLanguageSchema.default('en'),
  items: z.array(MockGradeItemRequestSchema).min(1).max(6),
});

export type MockGradeRequest = z.infer<typeof MockGradeRequestSchema>;

export const MockGradeItemResponseSchema = z.object({
  pyqId: z.string(),
  awardedMarks: z.number().min(0).max(15),
  maxMarks: z.number().int().min(5).max(15),
  feedback: z.string().min(1).max(1200),
  strengths: z.array(z.string().max(300)).max(4),
  missingPoints: z.array(z.string().max(300)).max(4),
});

export const MockGradeResponseSchema = z.object({
  grades: z.array(MockGradeItemResponseSchema),
  overallAdvice: z.string().min(1).max(1200),
});

export type MockGradeResponse = z.infer<typeof MockGradeResponseSchema>;
