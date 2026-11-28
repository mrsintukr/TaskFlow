# Implementation Plan

This plan comes from a review of the codebase against [`docs/PROJECT_PLAN.md`](docs/PROJECT_PLAN.md).
Work is ordered by risk: protect learner data first, then cost and security, then project
hygiene, then new capability. Each change is logged with its reason in [`CHANGES.md`](CHANGES.md).

Status key: **Done** · **Next** · **Planned** · **Needs decision**

## Baseline (2026-11-28, before changes)

| Check | Result |
| --- | --- |
| Type check (`tsc --noEmit`) | Clean |
| Tests (`tsx --test`) | 51/51 pass; no `test` script existed |
| Build (`vite build`) | Succeeds; single 1.6 MB JS chunk (441 KB gzip) |
| Gemini model IDs | Valid in the installed SDK (`@google/genai` 3.6.1) |

---

## Phase 1: Protect learner progress (Done)

| # | Task | Status |
| --- | --- | --- |
| 1.1 | Stop invalid stored progress from being replaced by a blank state and then overwritten by autosave. Salvage every valid field and entry instead. | Done |
| 1.2 | Back up the original unreadable data under a recovery key before anything is overwritten. | Done |
| 1.3 | Catch `localStorage.getItem` errors (blocked storage) so the app starts instead of crashing. | Done |
| 1.4 | Read stored progress once on startup instead of three times. | Done |

Follow-ups (Planned):
- Show the learner a message when progress was salvaged or reset, with a way to download the
  recovery copy. This needs new UI strings in all three languages.
- Add a schema `version` migration path before the next breaking change to `LearnerStateSchema`.

## Phase 2: AI cost and abuse protection (Done, partly needs your setup)

| # | Task | Status |
| --- | --- | --- |
| 2.1 | Replace the per-instance in-memory limiter with a limiter that uses Upstash Redis when configured and falls back to memory otherwise. | Done |
| 2.2 | Add an optional global daily cap (`AI_DAILY_GLOBAL_LIMIT`) to bound total Gemini spend regardless of caller IP. | Done |
| 2.3 | Return `Retry-After` on 429 responses. | Done |
| 2.4 | Create an Upstash Redis database and set `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, and `AI_DAILY_GLOBAL_LIMIT` in Vercel. | Needs your action |
| 2.5 | Require sign-in for AI routes once accounts exist (Phase 4). | Planned |

## Phase 3: Remove public reference files (Done, history cleanup needs decision)

| # | Task | Status |
| --- | --- | --- |
| 3.1 | Stop serving the three source PDFs (61 MB) and the screenshot from `public/`. They are untracked and kept locally in `reference/` (gitignored). | Done |
| 3.2 | Move the product plan to `docs/PROJECT_PLAN.md` so it stays in the repo but is not publicly served. | Done |
| 3.3 | Remove the now-unused `/assets/aistudio` static route and cache header. | Done |
| 3.4 | Purge the PDFs from git history (about 60 MB of the pack). This rewrites history and needs a force push. | Needs decision |

## Phase 4: Project hygiene (Done)

| # | Task | Status |
| --- | --- | --- |
| 4.1 | Add a `test` script. | Done |
| 4.2 | Make `clean` work on Windows. | Done |
| 4.3 | Make `start` actually run in production mode. | Done |
| 4.4 | Rename the package from `react-example` to `dsa-mentor` and declare the Node version. | Done |
| 4.5 | Remove unused dependencies (`motion`, `next-themes`, `autoprefixer`, `esbuild`). | Done |
| 4.6 | Add a README and rewrite `.env.example`. | Done |

Remaining hygiene (Planned, lower priority):
- Code-split the 1.6 MB bundle: lazy-load each view and the large content modules.
- Move Gemini model names into env vars (`GEMINI_PRIMARY_MODEL`, `GEMINI_FALLBACK_MODEL`).
- Replace the four copies of "parse JSON → clamp → zod validate → map errors" in
  `server/apiApp.ts` with one helper.
- Add tests for the API routes (rate limit, validation, malformed AI output) and the rate limiter.

## Phase 5: Accounts and server-side progress (Needs decision)

`docs/PROJECT_PLAN.md` specifies Supabase Auth and Postgres with row-level security.

Decisions needed before starting:
1. Supabase (as planned) or another provider.
2. Whether sign-in is required, or optional with guest mode kept on `localStorage`.
3. Whether AI routes require sign-in (closes the open-endpoint risk properly).

Proposed approach once decided:
1. Add Supabase client (browser) and service client (server). Keys go in env vars only.
2. Tables: `profiles`, `learner_state` (one JSON row per user, validated by `LearnerStateSchema`),
   later normalized `lesson_attempts`/`user_progress` if analytics need it. RLS: user can only
   read/write own rows.
3. Sync: on sign-in, merge local state into server state (keep the newer per-lesson entries),
   then save to both.
4. Verify AI requests with the Supabase JWT and rate limit per user instead of per IP.
5. Tests for merge logic and access boundaries.

## Phase 6: Coding practice (Planned)

1. Replace the `<textarea>` editor with a syntax-highlighting editor (Monaco or CodeMirror 6;
   CodeMirror is much smaller for mobile).
2. Add exercises for Units 2 and 3. Today only 3 exist (linear search, binary search,
   find-min-index).
3. Decide between extending the in-browser C-subset interpreter (`src/lib/cEvaluator.ts`) to
   cover structs/pointers, or adding an isolated sandboxed runner (for example Judge0 or a
   hosted sandbox). The plan forbids running learner code on the app server.

## Phase 7: Content and visualizers (Planned)

- Missing topics from the plan: complexity basics, recursion with call-stack view,
  two pointers, prefix sums.
- Linked-list and recursion visualizers.
- Confirm the review queue schedules delayed recall over time, not only on completion.

## Phase 8: Pilot readiness (Planned)

- Error reporting (for example Sentry) and minimal privacy-respecting usage metrics from the
  plan: lesson completion, first-attempt accuracy, retry success, hint usage.
- Manual mobile and keyboard/accessibility pass in a browser.

## Open product question

The plan targets a beginner DSA mentor with minimal gamification. The app now also contains
badges and a MAKAUT exam-prep suite (PYQ bank, mock exams). Deciding which is primary will
change the priority of Phases 6–8.
