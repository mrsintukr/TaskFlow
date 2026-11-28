# DSA Mentor (TaskFlow)

An interactive Data Structures & Algorithms learning app for beginners, aligned with the
MAKAUT PCC-CS301 syllabus. Lessons follow a predict → trace → code loop, with an optional
Gemini-powered tutor for hints and grading. UI is available in English, Bengali, and Hinglish.

Product intent and roadmap: [`docs/PROJECT_PLAN.md`](docs/PROJECT_PLAN.md).
Current implementation plan: [`IMPLEMENTATION_PLAN.md`](IMPLEMENTATION_PLAN.md).
Change log with reasons: [`CHANGES.md`](CHANGES.md).

## Features

- **DSA path**: 21 lessons across a C-loops refresher and 4 units (searching, stacks/queues,
  linked lists/trees, sorting/hashing/graphs) with explanation, prediction, dry-run,
  checkpoint, and practice steps.
- **Core C mastery track**: gated topics that unlock after a concept check.
- **Visualizer lab**: step-through traces for 10 algorithm templates.
- **Exam prep**: past-question bank, cram sheet, and a timed mock exam.
- **AI assistance** (optional): tutor hints, answer grading, mock-exam grading, and C concept checks.
- **Progress**: saved in the browser (`localStorage`), with export/import backup.

## Tech stack

| Layer | Choice |
| --- | --- |
| Frontend | React 19, TypeScript, Vite 8 |
| Styling | Tailwind CSS 4, shadcn/ui on Base UI primitives |
| Server | Express 4 (`server.ts` locally, `api/index.ts` as a Vercel function) |
| AI | Google Gemini via `@google/genai` (server-side only) |
| Validation | Zod (request payloads, AI responses, stored progress) |
| Tests | Node's built-in test runner via `tsx` |

## Getting started

Requirements: Node.js 24 (pinned via `engines` in `package.json`; Vercel uses the same major).
[Bun](https://bun.sh) is used for installs (`bun.lock`); `npm run <script>` works for running scripts.

```bash
bun install
cp .env.example .env     # then set GEMINI_API_KEY (optional)
bun run dev              # http://localhost:3000
```

Without `GEMINI_API_KEY` the app still runs. AI routes return 503 and the UI falls back to the
built-in hints, model solutions, and self-scoring rubrics.

## Scripts

| Script | What it does |
| --- | --- |
| `dev` | Express + Vite dev server with HMR on port 3000 (`--port N` to change) |
| `build` | Production build of the frontend into `dist/` |
| `start` | Serves `dist/` and the API in production mode (run `build` first) |
| `preview` | Vite static preview of `dist/` (no API routes) |
| `lint` | Type check with `tsc --noEmit` |
| `test` | Runs all `src/**/*.test.ts` tests |
| `clean` | Deletes `dist/` |

## Environment variables

See [`.env.example`](.env.example) for the full list.

| Variable | Required | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | For AI features | Gemini API key. Server-side only. |
| `AI_RATE_LIMIT_PER_MINUTE` | No | Per-IP AI requests per minute (default 20). |
| `AI_DAILY_GLOBAL_LIMIT` | No | Total AI requests per UTC day across all users. Recommended for public deployments. |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Recommended on Vercel | Shares rate-limit counters across serverless instances. Without them, limits are per instance. |

## API

All routes are `POST` with JSON bodies validated by Zod, except `/api/health`.

| Route | Purpose |
| --- | --- |
| `GET /api/health` | Liveness check |
| `/api/tutor` | Contextual hints and explanations for a lesson step |
| `/api/pyq-assist` | Grade or explain a past exam question |
| `/api/mock-grade` | Grade written answers from a mock exam |
| `/api/c-mastery-check` | Evaluate a learner's own-words explanation of a C concept |

AI routes are rate limited (see environment variables) and return `429` with a `Retry-After`
header when a limit is hit.

## Project structure

```text
api/index.ts          Vercel serverless entry (wraps the Express API)
server.ts             Local/production Node server (API + Vite or static dist)
server/apiApp.ts      Express routes, Gemini calls, response validation
server/rateLimit.ts   Per-IP and global AI rate limiting (memory or Upstash)
src/content/          Curriculum, PYQ bank, C mastery topics, visualizer data
src/lib/              Learning engine, evaluators, i18n, SEO (+ *.test.ts)
src/components/       Views and shadcn/ui components
src/types/            Zod schemas and inferred types
docs/PROJECT_PLAN.md  Product plan
```

## Deployment (Vercel)

`vercel.json` builds with `npm run build`, serves `dist/`, and routes `/api/*` to
`api/index.ts`. Set the environment variables above in the Vercel project settings. For
effective rate limiting on Vercel, configure Upstash and `AI_DAILY_GLOBAL_LIMIT`.

## Learner data

Progress is stored only in the browser under `localStorage` key
`dsa_mentor_learner_state_v1`. If stored data fails validation (for example after a schema
change), the app keeps every valid field and entry, and saves the original data under a
`dsa_mentor_learner_state_v1__recovery_<timestamp>` key before writing anything new.
Use the export/import controls in the **Progress** view (Review tab) to move progress between browsers.
