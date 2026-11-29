import 'dotenv/config';
import express, { type Express, type Request, type Response } from 'express';
import { type GenerateContentResponse, GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { getLessonById } from '../src/content/curriculum.ts';
import { getPyqById } from '../src/content/pyqBank.ts';
import { getCTopicById } from '../src/content/cMasteryBank.ts';
import {
  TutorRequestSchema,
  type TutorResponse,
  TutorResponseSchema,
} from '../src/types/curriculum.ts';
import {
  PyqAssistRequestSchema,
  type PyqAssistResponse,
  PyqAssistResponseSchema,
} from '../src/types/pyq.ts';
import {
  MockGradeRequestSchema,
  type MockGradeResponse,
  MockGradeResponseSchema,
} from '../src/types/mockExam.ts';
import {
  CMasteryCheckRequestSchema,
  type CMasteryCheckResponse,
  CMasteryCheckResponseSchema,
} from '../src/types/cMastery.ts';
import { checkAiRateLimit } from './rateLimit.ts';

const GLOBAL_LIMIT_MESSAGE =
  "AI features have reached today's usage limit. Built-in hints, model solutions, and self-scoring still work.";

/**
 * Applies the per-IP and global AI rate limits. Sends a 429 and returns true when the
 * request must be rejected.
 */
async function rejectIfRateLimited(
  req: Request,
  res: Response,
  perIpMessage: string
): Promise<boolean> {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  const result = await checkAiRateLimit(clientIp);
  if (!result.limited) return false;
  res.setHeader('Retry-After', String(result.retryAfterSeconds));
  res.status(429).json({
    error: result.scope === 'global' ? GLOBAL_LIMIT_MESSAGE : perIpMessage,
  });
  return true;
}

const TUTOR_SYSTEM_INSTRUCTION = `You are DSA Mentor, a calm, patient human-style programming tutor helping a beginner learn Data Structures and Algorithms in C.

Follow these strict rules on every response:
1. Teach one concept at a time in concise, plain beginner-friendly language (2-4 short sentences max).
2. Use the provided lesson curriculum as the absolute source of truth. Never contradict the curriculum answer or claim a wrong answer is right.
3. Never reveal the complete coding solution or direct final answer when a hint is requested. Guide with progressive hints (level 1 = conceptual nudge, level 2 = narrow the focus, level 3 = concrete next step without giving the full answer).
4. Explain the reasoning behind a correction, not just "Correct" or "Incorrect".
5. Ask at most one short, useful follow-up question when helpful.
6. Never claim code was executed unless test output was explicitly supplied.
7. Never claim the learner has mastered a topic based on one response.
8. Avoid fake enthusiasm, emojis, exclamation marks, generic praise ("Great job!", "Amazing!"), or theatrical metaphors.
9. Return strict JSON matching the schema with fields: message, misconception (string or null), hint (string or null), next_action, should_advance (always false when answering hints or wrong attempts).`;

const PYQ_ASSIST_SYSTEM_INSTRUCTION = `You are a calm, fair MAKAUT B.Tech CSE (PCC-CS301 Data Structure & Algorithm) university examiner and tutor.

Follow these strict rules on every response:
1. Ground every evaluation strictly in the provided official question, verified model solution, and rubric points.
2. In "grade" mode:
   - Award a realistic partial-credit score between 0 and maxMarks (in 0.5 or integer increments) strictly proportional to how many rubric points the learner actually addressed correctly.
   - If the learner's answer is empty, gibberish, or completely off-topic, score 0 and set verdict to "needs_work".
   - List concrete strengths (what earned marks) and concrete missingPoints (what lost marks or was omitted).
   - Provide concise, constructive stepByStepFeedback and a clean exam-ready modelAnswerOutline.
   - Set verdict: "excellent" (>=85%), "good" (65-84%), "partial" (35-64%), or "needs_work" (<35%).
3. In "explain" mode:
   - Set scoreOutOf to null and verdict to "explanation".
   - Provide a crystal-clear step-by-step walkthrough (stepByStepFeedback) teaching how to solve and structure this exact MAKAUT question for full marks, plus a concise modelAnswerOutline and examTip.
   - Populate strengths with key exam-scoring concepts and missingPoints with common student mistakes/traps to avoid.
4. Keep C code, pointer syntax, formulas, expressions, and Big-O notation exact in standard ASCII/English regardless of the requested explanation language.
5. Never use emojis, exclamation-mark hype, or fake praise. Return strict JSON matching the schema.`;

const MOCK_GRADE_SYSTEM_INSTRUCTION = `You are a calm, fair MAKAUT B.Tech CSE (PCC-CS301 Data Structure & Algorithm) university examiner grading a batch of Group B (5 marks) and Group C (15 marks) mock exam answers.

Follow these strict rules:
1. Evaluate each item strictly against its provided official MAKAUT question, verified model solution, and authoritative marking rubric.
2. Award realistic partial credit in 0.5 or integer increments between 0 and maxMarks strictly proportional to the rubric points genuinely covered by the student's answer.
3. If an answer is empty, gibberish, or completely off-topic, award 0 marks.
4. For each item return: pyqId (exact match), awardedMarks, maxMarks, concise constructive feedback (2-4 sentences), 1-3 concrete strengths, and 1-3 concrete missingPoints.
5. Also return overallAdvice (2-3 crisp sentences summarizing the highest-leverage improvements across the paper).
6. Keep C code, pointer syntax, formulas, and Big-O notation in standard ASCII/English regardless of output language.
7. Never use emojis or fake praise. Return strict JSON matching the schema.`;

const C_MASTERY_SYSTEM_INSTRUCTION = `You are a strict, fair, calm C programming mastery examiner verifying whether a beginner student genuinely understands a Core C concept BEFORE unlocking the next topic.

Follow these strict rules:
1. Evaluate the learner's explanation strictly against the authoritative rubric points provided for this topic.
2. NEVER pass vague, generic, copied-prompt, or shallow one-line answers (such as "it works well" or "pointers store memory"). Require clear, accurate reasoning covering the core mechanism.
3. Award masteryScore from 0 to 100 proportional to rubric mastery:
   - 80-100 (understood: true): Accurately explains all essential rubric concepts with no major misconceptions.
   - 50-79 (understood: false): Partially right, but misses an important rubric point or blurs a key mechanism.
   - 0-49 (understood: false): Vague, incorrect, off-topic, or contains a major C misconception.
4. Set understood to true ONLY when masteryScore >= 80 AND every critical rubric point is accurately addressed without major errors.
5. List 1-4 concrete coveredConcepts and 0-4 specific missingOrWrongConcepts.
6. Write a concise socraticFollowUp (1-3 sentences): if not yet mastered, ask ONE focused Socratic question that nudges them to fix the missing/wrong concept; if mastered, give a calm 1-2 sentence confirmation of their reasoning.
7. Write a short nextHint (empty string if mastered; a concrete conceptual hint without giving away a copy-paste paragraph if not mastered).
8. Keep C code, operators (&, *, ->, '\\0'), and syntax exact in ASCII/English regardless of explanation language. Never use emojis or hype. Return strict JSON matching the schema.`;

type GeminiKeyStatus = 'missing' | 'placeholder' | 'set';

function getGeminiKeyStatus(): GeminiKeyStatus {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return 'missing';
  if (apiKey === 'MY_GEMINI_API_KEY') return 'placeholder';
  return 'set';
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (getGeminiKeyStatus() !== 'set' || !apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getUpstreamErrorStatus(err: unknown): number {
  if (err instanceof Error && (err.name === 'AbortError' || err.message.includes('aborted'))) {
    return 504;
  }
  if (typeof err === 'object' && err !== null) {
    if ('status' in err && Number.isFinite(Number((err as { status?: unknown }).status))) {
      return Number((err as { status?: unknown }).status);
    }
    if ('code' in err && Number.isFinite(Number((err as { code?: unknown }).code))) {
      return Number((err as { code?: unknown }).code);
    }
  }
  return 502;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function stripJsonCodeFences(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('```')) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
  }
  return trimmed;
}

function clampString(val: unknown, maxLen: number): unknown {
  if (typeof val !== 'string') return val;
  return val.length > maxLen ? val.slice(0, maxLen) : val;
}

function clampStringArray(val: unknown, maxItems: number, maxItemLen: number): unknown {
  if (!Array.isArray(val)) return val;
  return val
    .slice(0, maxItems)
    .map((item) =>
      typeof item === 'string' && item.length > maxItemLen ? item.slice(0, maxItemLen) : item
    );
}

/**
 * Calls Gemini with bounded per-attempt timeouts (staying safely within Vercel's 60s
 * serverless budget) and fast failover between gemini-4-hydrogen and gemini-3.1-flash-lite.
 */
async function generateJsonWithRetry(
  ai: GoogleGenAI,
  params: {
    contents: string;
    systemInstruction: string;
    responseSchema: Record<string, unknown>;
  }
): Promise<GenerateContentResponse> {
  const attempts: {
    model: 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite';
    delayMs: number;
    timeoutMs: number;
  }[] = [
    { model: 'gemini-4-hydrogen', delayMs: 0, timeoutMs: 14_000 },
    { model: 'gemini-3.1-flash-lite', delayMs: 350, timeoutMs: 13_000 },
    { model: 'gemini-4-hydrogen', delayMs: 700, timeoutMs: 14_000 },
    { model: 'gemini-3.1-flash-lite', delayMs: 900, timeoutMs: 13_000 },
  ];

  let lastError: unknown;
  for (let i = 0; i < attempts.length; i++) {
    const { model, delayMs, timeoutMs } = attempts[i];
    if (delayMs > 0) {
      await sleep(delayMs);
    }
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await ai.models.generateContent({
        model,
        contents: params.contents,
        config: {
          systemInstruction: params.systemInstruction,
          abortSignal: controller.signal,
          ...(model === 'gemini-4-hydrogen'
            ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
            : {}),
          responseMimeType: 'application/json',
          responseSchema: params.responseSchema,
        },
      });
    } catch (err) {
      lastError = err;
      const status = getUpstreamErrorStatus(err);
      console.warn(`Gemini attempt ${i + 1} (${model}) failed with status ${status}`);
      const isTransient =
        status === 503 || status === 500 || status === 502 || status === 504 || status === 429;
      if (!isTransient || i === attempts.length - 1) {
        throw err;
      }
    } finally {
      clearTimeout(timeoutId);
    }
  }
  throw lastError;
}

export function createApiApp(): Express {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '128kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    // Reports configuration state only (never the key itself) so a deployment can be
    // checked without reading logs. `geminiKey` is 'missing', 'placeholder', or 'set'.
    res.json({
      ok: true,
      geminiKey: getGeminiKeyStatus(),
      sharedRateLimit: Boolean(
        process.env.UPSTASH_REDIS_REST_URL?.trim() && process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
      ),
      vercelEnv: process.env.VERCEL_ENV ?? null,
    });
  });

  app.post('/api/tutor', async (req: Request, res: Response) => {
    if (
      await rejectIfRateLimited(
        req,
        res,
        'Too many tutor requests. Pause a moment and try again in a minute.'
      )
    ) {
      return;
    }

    const parsedReq = TutorRequestSchema.safeParse(req.body);
    if (!parsedReq.success) {
      res.status(400).json({
        error: 'Invalid tutor request payload.',
        details: parsedReq.error.flatten(),
      });
      return;
    }

    const payload = parsedReq.data;
    const lesson = getLessonById(payload.lessonId);
    if (!lesson) {
      res.status(404).json({ error: 'Lesson not found in curriculum.' });
      return;
    }

    const step = lesson.steps.find((s) => s.id === payload.stepId);
    if (!step) {
      res.status(404).json({ error: 'Step not found in lesson.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'AI tutor is not configured in this environment. Use the built-in lesson hints below, or configure GEMINI_API_KEY in your deployment environment variables.',
      });
      return;
    }

    const stepSummary = {
      type: step.type,
      title: step.title,
      prompt:
        'prompt' in step
          ? step.prompt
          : 'problemStatement' in step
            ? step.problemStatement
            : 'body' in step
              ? step.body
              : '',
      code: 'code' in step ? step.code : 'starterCode' in step ? step.starterCode : lesson.referenceCode,
      curatedHints:
        'hints' in step
          ? step.hints
          : 'hint' in step
            ? [step.hint]
            : [],
    };

    const languageInstruction =
      payload.language === 'bn'
        ? 'Preferred Response Language: Bengali (বাংলা script). Write message, misconception, and hint in clear, natural Bengali suitable for a B.Tech CSE student, while keeping C code, variable names, syntax, and Big-O notation in standard ASCII/English.'
        : payload.language === 'hinglish'
          ? 'Preferred Response Language: Hinglish (natural conversational Hindi written in Roman/Latin script mixed with standard CS English terms, e.g., "Array ka index 0 se start hota hai"). Keep C code, variable names, syntax, and Big-O notation exact.'
          : 'Preferred Response Language: English.';

    const userPrompt = [
      languageInstruction,
      `Current Lesson: ${lesson.title} (Objective: ${lesson.learningObjective})`,
      `Current Step: ${stepSummary.title} (${stepSummary.type})`,
      `Step Content: ${stepSummary.prompt}`,
      stepSummary.code ? `Reference Code:\n${stepSummary.code}` : '',
      stepSummary.curatedHints.length > 0
        ? `Curriculum Hints (use as progression guide, do not copy verbatim unless appropriate): ${stepSummary.curatedHints.join(' | ')}`
        : '',
      `Request Mode: ${payload.mode}${payload.hintLevel ? ` (Hint level ${payload.hintLevel} of 3)` : ''}`,
      payload.learnerAnswer ? `Learner's Answer: ${payload.learnerAnswer}` : '',
      payload.learnerQuestion ? `Learner's Question: ${payload.learnerQuestion}` : '',
      payload.learnerCode ? `Learner's Current Code:\n${payload.learnerCode}` : '',
      payload.recentAttempts && payload.recentAttempts.length > 0
        ? `Recent Attempts in this lesson: ${JSON.stringify(payload.recentAttempts)}`
        : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      const response = await generateJsonWithRetry(ai, {
        contents: userPrompt,
        systemInstruction: TUTOR_SYSTEM_INSTRUCTION,
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            message: {
              type: Type.STRING,
              description: 'A short, calm explanation for the learner (2-4 sentences).',
            },
            misconception: {
              type: Type.STRING,
              nullable: true,
              description: 'The likely concept the learner is mixing up, or null.',
            },
            hint: {
              type: Type.STRING,
              nullable: true,
              description: 'A small next hint without revealing the solution, or null.',
            },
            next_action: {
              type: Type.STRING,
              enum: [
                'TRY_AGAIN',
                'SHOW_SMALLER_EXAMPLE',
                'GIVE_HINT',
                'START_DRY_RUN',
                'CONTINUE_LESSON',
                'REVIEW_PREREQUISITE',
              ],
              description: 'Suggested next pedagogical action.',
            },
            should_advance: {
              type: Type.BOOLEAN,
              description: 'Whether the learner is ready to continue (never true on wrong answers or hint requests).',
            },
          },
          required: ['message', 'misconception', 'hint', 'next_action', 'should_advance'],
        },
      });

      const rawText = stripJsonCodeFences(response.text ?? '');
      let parsedJson: unknown;
      try {
        parsedJson = JSON.parse(rawText);
      } catch {
        res.status(502).json({
          error: 'Tutor returned a malformed response. Try again or use the built-in lesson hint.',
        });
        return;
      }

      const normalizedTutor =
        parsedJson && typeof parsedJson === 'object'
          ? {
              ...(parsedJson as Record<string, unknown>),
              message: clampString((parsedJson as Record<string, unknown>).message, 1200),
              misconception:
                (parsedJson as Record<string, unknown>).misconception === null
                  ? null
                  : clampString((parsedJson as Record<string, unknown>).misconception, 300),
              hint:
                (parsedJson as Record<string, unknown>).hint === null
                  ? null
                  : clampString((parsedJson as Record<string, unknown>).hint, 400),
            }
          : parsedJson;

      const validated = TutorResponseSchema.safeParse(normalizedTutor);
      if (!validated.success) {
        res.status(502).json({
          error: 'Tutor response did not match the expected structure. Try again shortly.',
        });
        return;
      }

      const safeTutorResponse: TutorResponse = {
        ...validated.data,
        should_advance:
          payload.mode === 'hint' || payload.mode === 'explain_wrong'
            ? false
            : validated.data.should_advance,
      };

      res.json(safeTutorResponse);
    } catch (err) {
      const status = getUpstreamErrorStatus(err);
      console.error('Tutor API error:', status);
      if (status === 403 || status === 400) {
        res.status(502).json({
          error: 'Tutor service could not authenticate. Check GEMINI_API_KEY in your environment variables.',
        });
        return;
      }
      if (status === 429) {
        res.status(429).json({
          error: 'Tutor quota temporarily reached. Use the built-in lesson hints or try again shortly.',
        });
        return;
      }
      if (status === 503 || status === 504) {
        res.status(503).json({
          error: 'AI tutor is experiencing high demand right now. Please retry in a few seconds or use the built-in hints.',
        });
        return;
      }
      res.status(502).json({
        error: 'Unable to reach the AI tutor right now. You can continue using the built-in hints.',
      });
    }
  });

  app.post('/api/pyq-assist', async (req: Request, res: Response) => {
    if (
      await rejectIfRateLimited(
        req,
        res,
        'Too many AI grading requests. Please wait a minute and try again.'
      )
    ) {
      return;
    }

    const parsedReq = PyqAssistRequestSchema.safeParse(req.body);
    if (!parsedReq.success) {
      res.status(400).json({
        error: 'Invalid PYQ assistant request payload.',
        details: parsedReq.error.flatten(),
      });
      return;
    }

    const payload = parsedReq.data;
    const question = getPyqById(payload.pyqId);
    if (!question) {
      res.status(404).json({ error: 'MAKAUT PYQ not found in bank.' });
      return;
    }

    if (payload.mode === 'grade' && (!payload.learnerAnswer || payload.learnerAnswer.trim().length < 8)) {
      res.status(400).json({
        error: 'Write at least a short explanation, trace, or C code attempt before requesting AI grading.',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'AI answer grader is not configured in this environment. Use the built-in Model Solution & Rubric below, or configure GEMINI_API_KEY in your deployment environment variables.',
      });
      return;
    }

    const languageInstruction =
      payload.language === 'bn'
        ? 'Preferred Output Language: Bengali (বাংলা script). Write strengths, missingPoints, stepByStepFeedback, modelAnswerOutline, and examTip in clear, natural academic Bengali suitable for a MAKAUT CSE student, while keeping C code, syntax, expressions, and Big-O notation in standard ASCII/English.'
        : payload.language === 'hinglish'
          ? 'Preferred Output Language: Hinglish (natural Hindi in Roman script mixed with standard CS English terms). Keep C code, expressions, formulas, and Big-O notation exact.'
          : 'Preferred Output Language: English.';

    const userPrompt = [
      languageInstruction,
      `Mode: ${payload.mode === 'grade' ? 'GRADE LEARNER ANSWER' : 'STEP-BY-STEP EXAM EXPLAINER'}`,
      `MAKAUT PCC-CS301 Question (Unit ${question.unit}, Group ${question.group}, Max Marks: ${question.marks}, Repeated in: ${question.years.join(', ')})`,
      `Question Prompt:\n${question.prompt.en}`,
      question.options
        ? `Options:\n${question.options.map((o) => `(${o.label}) ${o.text}`).join('\n')}`
        : '',
      `Official Verified Summary:\n${question.modelAnswerSummary.en}`,
      `Official Worked Steps:\n${question.workedSteps.en.map((s, idx) => `${idx + 1}. ${s}`).join('\n')}`,
      question.cCodeSolution ? `Reference C Code:\n${question.cCodeSolution}` : '',
      question.complexityNote ? `Complexity Note: ${question.complexityNote}` : '',
      `Authoritative Marking Rubric (${question.marks} marks total):\n${question.rubricPoints.map((r, idx) => `${idx + 1}. ${r}`).join('\n')}`,
      question.organizerCorrection
        ? `Important Exam Guide Answer-Key Correction: Popular exam guides wrongly list "${question.organizerCorrection.printedAnswer.en}". The verified truth is "${question.organizerCorrection.verifiedAnswer.en}". Mention this trap if helpful.`
        : '',
      payload.mode === 'grade'
        ? `Learner's Submitted Answer:\n${payload.learnerAnswer}`
        : 'Task: Explain step-by-step how to solve this question cleanly in a MAKAUT exam to score full marks.',
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      const response = await generateJsonWithRetry(ai, {
        contents: userPrompt,
        systemInstruction: PYQ_ASSIST_SYSTEM_INSTRUCTION,
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            scoreOutOf: {
              type: Type.NUMBER,
              nullable: true,
              description: 'Marks awarded (0 to maxMarks) in grade mode, or null in explain mode.',
            },
            maxMarks: {
              type: Type.INTEGER,
              description: 'Maximum marks for this MAKAUT question (1, 5, or 15).',
            },
            verdict: {
              type: Type.STRING,
              enum: ['excellent', 'good', 'partial', 'needs_work', 'explanation'],
              description: 'Overall grading verdict or explanation indicator.',
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '2-4 specific points earned (grade mode) or key scoring ideas (explain mode).',
            },
            missingPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Missing rubric items (grade mode) or common exam pitfalls to avoid (explain mode).',
            },
            stepByStepFeedback: {
              type: Type.STRING,
              description: 'Clear step-by-step evaluation or solution walkthrough.',
            },
            modelAnswerOutline: {
              type: Type.STRING,
              description: 'Concise exam-ready answer structure showing how to write for full marks.',
            },
            examTip: {
              type: Type.STRING,
              description: 'One high-value MAKAUT exam presentation or time-saving tip.',
            },
          },
          required: [
            'scoreOutOf',
            'maxMarks',
            'verdict',
            'strengths',
            'missingPoints',
            'stepByStepFeedback',
            'modelAnswerOutline',
            'examTip',
          ],
        },
      });

      const rawText = stripJsonCodeFences(response.text ?? '');
      let parsedJson: unknown;
      try {
        parsedJson = JSON.parse(rawText);
      } catch {
        res.status(502).json({
          error: 'AI grader returned a malformed response. Try again or inspect the Model Solution below.',
        });
        return;
      }

      const normalizedPyq =
        parsedJson && typeof parsedJson === 'object'
          ? {
              ...(parsedJson as Record<string, unknown>),
              strengths: clampStringArray((parsedJson as Record<string, unknown>).strengths, 6, 400),
              missingPoints: clampStringArray(
                (parsedJson as Record<string, unknown>).missingPoints,
                6,
                400
              ),
              stepByStepFeedback: clampString(
                (parsedJson as Record<string, unknown>).stepByStepFeedback,
                2400
              ),
              modelAnswerOutline: clampString(
                (parsedJson as Record<string, unknown>).modelAnswerOutline,
                2400
              ),
              examTip: clampString((parsedJson as Record<string, unknown>).examTip, 600),
            }
          : parsedJson;

      const validated = PyqAssistResponseSchema.safeParse(normalizedPyq);
      if (!validated.success) {
        res.status(502).json({
          error: 'AI grader output did not match the expected rubric structure. Try again shortly.',
        });
        return;
      }

      const clampedScore =
        payload.mode === 'explain'
          ? null
          : validated.data.scoreOutOf === null
            ? 0
            : Math.max(0, Math.min(question.marks, Math.round(validated.data.scoreOutOf * 2) / 2));

      const safeResult: PyqAssistResponse = {
        ...validated.data,
        scoreOutOf: clampedScore,
        maxMarks: question.marks,
        verdict: payload.mode === 'explain' ? 'explanation' : validated.data.verdict,
      };

      res.json(safeResult);
    } catch (err) {
      const status = getUpstreamErrorStatus(err);
      console.error('PYQ Assist API error:', status);
      if (status === 403 || status === 400) {
        res.status(502).json({
          error: 'AI answer grader could not authenticate. Check GEMINI_API_KEY in your environment variables.',
        });
        return;
      }
      if (status === 429) {
        res.status(429).json({
          error: 'AI grader quota temporarily reached. Use the built-in Model Solution or try again shortly.',
        });
        return;
      }
      if (status === 503 || status === 504) {
        res.status(503).json({
          error: 'AI answer grader is temporarily busy. Please try again in a few seconds or inspect the Model Solution below.',
        });
        return;
      }
      res.status(502).json({
        error: 'Unable to reach the AI answer grader right now. You can still use the built-in Model Solution & Rubric.',
      });
    }
  });

  app.post('/api/mock-grade', async (req: Request, res: Response) => {
    if (
      await rejectIfRateLimited(
        req,
        res,
        'Too many AI grading requests. Please wait a minute and try again.'
      )
    ) {
      return;
    }

    const parsedReq = MockGradeRequestSchema.safeParse(req.body);
    if (!parsedReq.success) {
      res.status(400).json({
        error: 'Invalid mock exam grading payload.',
        details: parsedReq.error.flatten(),
      });
      return;
    }

    const payload = parsedReq.data;
    const resolvedItems = [];
    for (const item of payload.items) {
      const q = getPyqById(item.pyqId);
      if (!q) {
        res.status(404).json({ error: `MAKAUT PYQ "${item.pyqId}" not found in bank.` });
        return;
      }
      if (q.group === 'A') {
        res.status(400).json({ error: `PYQ "${item.pyqId}" is a Group A MCQ and is auto-graded.` });
        return;
      }
      resolvedItems.push({ question: q, learnerAnswer: item.learnerAnswer.trim() });
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'AI examiner is not configured in this environment. Group A MCQs were auto-graded; use the Self-Score Rubric on Group B & C answers or configure GEMINI_API_KEY in your deployment environment variables.',
      });
      return;
    }

    const languageInstruction =
      payload.language === 'bn'
        ? 'Preferred Output Language: Bengali (বাংলা script). Write feedback, strengths, missingPoints, and overallAdvice in natural academic Bengali for a MAKAUT CSE student, keeping C code, syntax, and Big-O notation in ASCII/English.'
        : payload.language === 'hinglish'
          ? 'Preferred Output Language: Hinglish (natural Hindi in Roman script mixed with CS English terms). Keep C code, formulas, and Big-O notation exact.'
          : 'Preferred Output Language: English.';

    const itemsPrompt = resolvedItems
      .map(({ question, learnerAnswer }, idx) =>
        [
          `--- ITEM ${idx + 1} ---`,
          `pyqId: ${question.id}`,
          `Unit: ${question.unit} | Group: ${question.group} | Max Marks: ${question.marks}`,
          `Prompt: ${question.prompt.en}`,
          `Official Model Summary: ${question.modelAnswerSummary.en}`,
          `Official Worked Steps:\n${question.workedSteps.en.map((s, i) => `${i + 1}. ${s}`).join('\n')}`,
          question.cCodeSolution ? `Reference C Code:\n${question.cCodeSolution}` : '',
          `Authoritative Rubric (${question.marks} marks):\n${question.rubricPoints.map((r, i) => `${i + 1}. ${r}`).join('\n')}`,
          `Student Answer:\n${learnerAnswer}`,
        ]
          .filter(Boolean)
          .join('\n')
      )
      .join('\n\n');

    const userPrompt = [
      languageInstruction,
      `Exam Preset: ${payload.preset === 'full_70' ? 'Full MAKAUT 70-Mark Paper' : 'Express 35-Mark Sprint'}`,
      `Grade all ${resolvedItems.length} written answer(s) below strictly by their pyqId and marking rubrics.`,
      itemsPrompt,
    ].join('\n\n');

    try {
      const response = await generateJsonWithRetry(ai, {
        contents: userPrompt,
        systemInstruction: MOCK_GRADE_SYSTEM_INSTRUCTION,
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            grades: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  pyqId: { type: Type.STRING, description: 'Exact pyqId from input.' },
                  awardedMarks: {
                    type: Type.NUMBER,
                    description: 'Marks awarded (0 to maxMarks in 0.5 increments).',
                  },
                  maxMarks: {
                    type: Type.INTEGER,
                    description: 'Maximum marks for this question (5 or 15).',
                  },
                  feedback: {
                    type: Type.STRING,
                    description: 'Concise constructive examiner feedback.',
                  },
                  strengths: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: '1-3 points that earned marks.',
                  },
                  missingPoints: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: '1-3 missing rubric items or exam improvements.',
                  },
                },
                required: [
                  'pyqId',
                  'awardedMarks',
                  'maxMarks',
                  'feedback',
                  'strengths',
                  'missingPoints',
                ],
              },
            },
            overallAdvice: {
              type: Type.STRING,
              description: '2-3 sentence paper-wide exam readiness recommendation.',
            },
          },
          required: ['grades', 'overallAdvice'],
        },
      });

      const rawText = stripJsonCodeFences(response.text ?? '');
      let parsedJson: unknown;
      try {
        parsedJson = JSON.parse(rawText);
      } catch {
        res.status(502).json({
          error: 'AI examiner returned a malformed response. Use the Self-Score Rubric below.',
        });
        return;
      }

      const normalizedMock =
        parsedJson && typeof parsedJson === 'object'
          ? {
              ...(parsedJson as Record<string, unknown>),
              overallAdvice: clampString(
                (parsedJson as Record<string, unknown>).overallAdvice,
                1200
              ),
              grades: Array.isArray((parsedJson as Record<string, unknown>).grades)
                ? ((parsedJson as Record<string, unknown>).grades as unknown[]).map((item) =>
                    item && typeof item === 'object'
                      ? {
                          ...(item as Record<string, unknown>),
                          feedback: clampString((item as Record<string, unknown>).feedback, 1200),
                          strengths: clampStringArray(
                            (item as Record<string, unknown>).strengths,
                            4,
                            300
                          ),
                          missingPoints: clampStringArray(
                            (item as Record<string, unknown>).missingPoints,
                            4,
                            300
                          ),
                        }
                      : item
                  )
                : (parsedJson as Record<string, unknown>).grades,
            }
          : parsedJson;

      const validated = MockGradeResponseSchema.safeParse(normalizedMock);
      if (!validated.success) {
        res.status(502).json({
          error: 'AI examiner output did not match the expected schema. Use the Self-Score Rubric below.',
        });
        return;
      }

      const questionById = new Map(resolvedItems.map((it) => [it.question.id, it.question]));
      const safeGrades = validated.data.grades
        .filter((g) => questionById.has(g.pyqId))
        .map((g) => {
          const q = questionById.get(g.pyqId)!;
          const clamped = Math.max(
            0,
            Math.min(q.marks, Math.round(g.awardedMarks * 2) / 2)
          );
          return {
            ...g,
            awardedMarks: clamped,
            maxMarks: q.marks,
          };
        });

      const safeResponse: MockGradeResponse = {
        grades: safeGrades,
        overallAdvice: validated.data.overallAdvice,
      };

      res.json(safeResponse);
    } catch (err) {
      const status = getUpstreamErrorStatus(err);
      console.error('Mock Grade API error:', status);
      if (status === 403 || status === 400) {
        res.status(502).json({
          error: 'AI examiner could not authenticate. Check GEMINI_API_KEY in your environment variables.',
        });
        return;
      }
      if (status === 429) {
        res.status(429).json({
          error: 'AI examiner quota reached. Use the Self-Score Rubric on your report card.',
        });
        return;
      }
      if (status === 503 || status === 504) {
        res.status(503).json({
          error: 'AI examiner is temporarily busy. Group A is graded; retry shortly or use the Self-Score Rubric below.',
        });
        return;
      }
      res.status(502).json({
        error: 'Unable to reach the AI examiner right now. Group A is graded; use the Self-Score Rubric for written answers.',
      });
    }
  });

  app.post('/api/c-mastery-check', async (req: Request, res: Response) => {
    if (
      await rejectIfRateLimited(
        req,
        res,
        'Too many verification requests. Please wait a minute or use the Built-in Verification Challenge.'
      )
    ) {
      return;
    }

    const parsedReq = CMasteryCheckRequestSchema.safeParse(req.body);
    if (!parsedReq.success) {
      res.status(400).json({
        error: 'Write at least a couple of sentences (15+ characters) explaining the concept in your own words.',
        details: parsedReq.error.flatten(),
      });
      return;
    }

    const payload = parsedReq.data;
    const topic = getCTopicById(payload.topicId);
    if (!topic) {
      res.status(404).json({ error: 'Core C topic not found.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'AI Concept Gate is not configured in this environment. Complete the Built-in 2-Question Verification Challenge below to prove understanding.',
      });
      return;
    }

    const languageInstruction =
      payload.language === 'bn'
        ? 'Preferred Response Language: Bengali (বাংলা script). Write coveredConcepts, missingOrWrongConcepts, socraticFollowUp, and nextHint in clear, natural Bengali while keeping C code, syntax, operators (&, *, ->), and memory addresses in ASCII/English.'
        : payload.language === 'hinglish'
          ? 'Preferred Response Language: Hinglish (natural conversational Hindi in Roman script mixed with standard C programming English terms). Keep C code, operators, and syntax exact.'
          : 'Preferred Response Language: English.';

    const userPrompt = [
      languageInstruction,
      `Core C Topic #${topic.sequence}: ${topic.title.en}`,
      `Question Prompt Given to Learner:\n${topic.conceptGate.prompt.en}`,
      `Authoritative Mastery Rubric (ALL essential points must be genuinely understood for masteryScore >= 80):\n${topic.conceptGate.rubricPoints.map((pt, i) => `${i + 1}. ${pt}`).join('\n')}`,
      `Reference Concept Summary:\n${topic.conceptGate.modelIdea.en}`,
      `Learner's Own-Words Explanation:\n${payload.learnerExplanation.trim()}`,
    ].join('\n\n');

    try {
      const response = await generateJsonWithRetry(ai, {
        contents: userPrompt,
        systemInstruction: C_MASTERY_SYSTEM_INSTRUCTION,
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            understood: {
              type: Type.BOOLEAN,
              description: 'True ONLY if masteryScore >= 80 and all essential rubric concepts are accurately explained.',
            },
            masteryScore: {
              type: Type.INTEGER,
              description: 'Integer score from 0 to 100.',
            },
            coveredConcepts: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Specific rubric concepts the learner explained accurately.',
            },
            missingOrWrongConcepts: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Specific missing rubric points or misconceptions.',
            },
            socraticFollowUp: {
              type: Type.STRING,
              description: 'One concise Socratic follow-up question or calm mastery confirmation.',
            },
            nextHint: {
              type: Type.STRING,
              description: 'Concrete hint to guide revision (or empty string if mastered).',
            },
          },
          required: [
            'understood',
            'masteryScore',
            'coveredConcepts',
            'missingOrWrongConcepts',
            'socraticFollowUp',
            'nextHint',
          ],
        },
      });

      const rawText = stripJsonCodeFences(response.text ?? '');
      let parsedJson: unknown;
      try {
        parsedJson = JSON.parse(rawText);
      } catch {
        res.status(502).json({
          error: 'AI verifier returned a malformed response. Retry or use the Built-in Verification Challenge below.',
        });
        return;
      }

      const normalizedMastery =
        parsedJson && typeof parsedJson === 'object'
          ? {
              ...(parsedJson as Record<string, unknown>),
              coveredConcepts: clampStringArray(
                (parsedJson as Record<string, unknown>).coveredConcepts,
                8,
                300
              ),
              missingOrWrongConcepts: clampStringArray(
                (parsedJson as Record<string, unknown>).missingOrWrongConcepts,
                8,
                300
              ),
              socraticFollowUp: clampString(
                (parsedJson as Record<string, unknown>).socraticFollowUp,
                600
              ),
              nextHint: clampString((parsedJson as Record<string, unknown>).nextHint, 400),
            }
          : parsedJson;

      const validated = CMasteryCheckResponseSchema.safeParse(normalizedMastery);
      if (!validated.success) {
        res.status(502).json({
          error: 'AI verifier response did not match expected format. Retry or use the Built-in Verification Challenge.',
        });
        return;
      }

      const clampedScore = Math.max(0, Math.min(100, Math.round(validated.data.masteryScore)));
      const strictUnderstood = Boolean(validated.data.understood && clampedScore >= 80);

      const safeResult: CMasteryCheckResponse = {
        ...validated.data,
        masteryScore: clampedScore,
        understood: strictUnderstood,
      };

      res.json(safeResult);
    } catch (err) {
      const status = getUpstreamErrorStatus(err);
      console.error('C Mastery Check API error:', status);
      if (status === 403 || status === 400) {
        res.status(502).json({
          error: 'AI Concept Gate could not authenticate. Use the Built-in Verification Challenge below.',
        });
        return;
      }
      if (status === 429) {
        res.status(429).json({
          error: 'AI verification quota reached. Complete the Built-in Verification Challenge below.',
        });
        return;
      }
      if (status === 503 || status === 504) {
        res.status(503).json({
          error: 'AI Concept Gate is temporarily busy. Retry shortly or complete the Built-in Verification Challenge below.',
        });
        return;
      }
      res.status(502).json({
        error: 'Unable to reach AI Concept Gate right now. Complete the Built-in Verification Challenge below.',
      });
    }
  });

  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  return app;
}
