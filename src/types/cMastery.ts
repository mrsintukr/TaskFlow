import { z } from 'zod';
import type { AppLanguage } from './curriculum.ts';

export type LocalizedText = Record<AppLanguage, string>;

export type CModuleNumber = 1 | 2 | 3 | 4;

export interface CModuleMeta {
  number: CModuleNumber;
  title: LocalizedText;
  subtitle: LocalizedText;
}

export interface CConceptBlock {
  heading: LocalizedText;
  body: LocalizedText;
  keyRule: LocalizedText;
}

export interface CLineExplanation {
  /** 1-based line number matching the C program source */
  line: number;
  /** Short grammatical role label (e.g. "Header Include", "Pointer Dereference") */
  role: LocalizedText;
  /** Exact plain-language explanation of what this line does */
  whatItDoes: LocalizedText;
  /** Why this line matters or what bug happens if altered */
  whyItMatters: LocalizedText;
  /** Marks lines that MUST be inspected to unlock Gate 2 (if omitted, all non-blank lines count) */
  isKeyLine?: boolean;
}

export interface CVariableWatch {
  name: string;
  type: string;
  address: string;
  value: string;
  changed?: boolean;
  note?: string;
}

export interface CStackFrame {
  fnName: string;
  locals: string;
  status: 'active' | 'waiting' | 'returning';
}

export interface CHeapBlock {
  address: string;
  label: string;
  values: string;
  status: 'allocated' | 'freed';
}

export interface CMidRunPrediction {
  prompt: LocalizedText;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: LocalizedText;
  }[];
}

export interface CDryRunFrame {
  stepNumber: number;
  /** 1-based active executing line */
  activeLine: number;
  /** Short operation badge text (unboxed metadata) */
  phase: LocalizedText;
  /** Detailed step-by-step narration of this execution tick */
  narration: LocalizedText;
  /** Snapshot of all visible variables & their simulated addresses */
  variables: CVariableWatch[];
  /** Optional call stack frames (for functions, recursion, pointers) */
  callStack?: CStackFrame[];
  /** Optional heap blocks (for malloc/calloc/realloc/free) */
  heapBlocks?: CHeapBlock[];
  /** Accumulated stdout output lines up to this step */
  stdout: string[];
  /** Compact trace row keyed by traceColumns */
  traceRow: Record<string, string>;
  /** Optional mid-run pause check to prevent mindless clicking */
  predictionCheck?: CMidRunPrediction;
}

export interface CTraceQuestion {
  id: string;
  kind: 'output' | 'state' | 'bug';
  prompt: LocalizedText;
  codeSnippet?: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: LocalizedText;
  }[];
  hint: LocalizedText;
}

export interface CConceptGate {
  prompt: LocalizedText;
  /** Authoritative criteria evaluated strictly on the server */
  rubricPoints: string[];
  /** Reference explanation shown only after mastery or deep remediation */
  modelIdea: LocalizedText;
  /** 2 strict deterministic fallback checks if AI service is unavailable */
  fallbackChecks: CTraceQuestion[];
}

export interface CTopic {
  id: string;
  sequence: number;
  moduleNumber: CModuleNumber;
  title: LocalizedText;
  summary: LocalizedText;
  estimatedMinutes: number;
  keyConcepts: LocalizedText[];
  conceptBlocks: CConceptBlock[];
  programTitle: LocalizedText;
  programCode: string;
  lineExplanations: CLineExplanation[];
  traceColumns: string[];
  dryRunFrames: CDryRunFrame[];
  traceQuiz: CTraceQuestion[];
  conceptGate: CConceptGate;
}

export const CTopicAiFeedbackSchema = z.object({
  understood: z.boolean(),
  masteryScore: z.number().min(0).max(100),
  coveredConcepts: z.array(z.string()).max(8),
  missingOrWrongConcepts: z.array(z.string()).max(8),
  socraticFollowUp: z.string().max(600),
  nextHint: z.string().max(400),
  checkedAt: z.string(),
});

export type CTopicAiFeedback = z.infer<typeof CTopicAiFeedbackSchema>;

export const CTopicProgressSchema = z.object({
  topicId: z.string(),
  inspectedLines: z.array(z.number().int().min(1)).default([]),
  anatomyCompleted: z.boolean().default(false),
  maxDryRunStepReached: z.number().int().min(0).default(0),
  clearedPredictionSteps: z.array(z.number().int().min(1)).default([]),
  dryRunCompleted: z.boolean().default(false),
  passedQuizIds: z.array(z.string()).default([]),
  conceptVerified: z.boolean().default(false),
  passedFallbackIds: z.array(z.string()).default([]),
  lastExplanationDraft: z.string().max(2000).default(''),
  lastAiFeedback: CTopicAiFeedbackSchema.nullable().default(null),
  attempts: z.number().int().min(0).default(0),
  masteredAt: z.string().nullable().default(null),
  updatedAt: z.string(),
});

export type CTopicProgress = z.infer<typeof CTopicProgressSchema>;

export const CMasteryCheckRequestSchema = z.object({
  topicId: z.string().min(1).max(80),
  learnerExplanation: z.string().min(15).max(1800),
  language: z.enum(['en', 'bn', 'hinglish']).default('en'),
});

export type CMasteryCheckRequest = z.infer<typeof CMasteryCheckRequestSchema>;

export const CMasteryCheckResponseSchema = z.object({
  understood: z.boolean(),
  masteryScore: z.number().min(0).max(100),
  coveredConcepts: z.array(z.string()).max(8),
  missingOrWrongConcepts: z.array(z.string()).max(8),
  socraticFollowUp: z.string().min(1).max(600),
  nextHint: z.string().max(400),
});

export type CMasteryCheckResponse = z.infer<typeof CMasteryCheckResponseSchema>;
