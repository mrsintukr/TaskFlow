# Changes

Every change made during the 2026-11-28 work session, with the reason for it. Plan and
status: [`IMPLEMENTATION_PLAN.md`](IMPLEMENTATION_PLAN.md). Nothing here has been committed yet.

## 1. Learner progress could be wiped silently

**Files:** `src/lib/engine.ts`, `src/App.tsx`

**Problem.** `parseLearnerState` returned a brand-new empty state whenever the stored JSON
failed `LearnerStateSchema`, even if only one entry was bad. `App.tsx` autosaves on every
state change, so the next save overwrote the learner's real progress. Any future schema
change, or one corrupted entry, would erase everything with no way to recover it.

**Change.**
- Added `parseLearnerStateDetailed(raw)`, which returns the state and a status:
  `empty`, `ok`, `salvaged`, or `reset`.
- When validation fails, the stored data is now salvaged instead of discarded. Each
  top-level field is validated separately. For record fields (`lessons`, `reviews`,
  `savedCode`, `unlockedBadges`, `pyqProgress`, `cMastery`) and array fields (`attempts`,
  `recentActivity`, `activityDates`, `mockExamHistory`), each entry is validated
  separately, so only invalid entries are dropped. Invalid scalar fields fall back to defaults.
- `reset` is used only when the data is not JSON or not an object.
- `loadLearnerState` copies the original raw data to
  `dsa_mentor_learner_state_v1__recovery_<ISO timestamp>` before the app can overwrite it,
  keeping the newest 3 copies, and logs a console warning.
- `parseLearnerState(raw)` keeps its old signature and behavior for valid input, so existing
  callers and tests are unchanged.

**Why this approach.** Salvaging keeps as much progress as possible without guessing at
data. The raw backup means nothing is lost even when salvage drops entries.

## 2. App crashed on startup when storage was blocked

**Files:** `src/lib/engine.ts`, `src/App.tsx`

**Problem.** `loadLearnerState` called `localStorage.getItem` without a try/catch. Browsers
that block storage throw there, which crashed the app before it rendered. It was also
called three times in `App.tsx` during startup.

**Change.**
- `getItem` is wrapped in try/catch. On failure the app runs with fresh in-memory state.
- `App.tsx` now loads stored state once. The initial lesson and C topic are derived from
  that same state instead of re-reading storage.

## 3. AI endpoints had no effective rate limit on Vercel

**Files:** `server/rateLimit.ts` (new), `server/apiApp.ts`, `.env.example`

**Problem.** The four AI routes are public and unauthenticated. The old limiter stored
counts in a process-local `Map`. On Vercel, each serverless instance has its own memory
and instances are recycled, so the 20/min limit barely applied, and nothing capped total
Gemini spend.

**Change.**
- New `checkAiRateLimit(ip)` in `server/rateLimit.ts`:
  - Per-IP fixed window, `AI_RATE_LIMIT_PER_MINUTE` (default 20, same as before).
  - Optional global daily cap across all callers, `AI_DAILY_GLOBAL_LIMIT` (off when unset).
    This bounds cost even if callers rotate IPs.
  - Uses Upstash Redis over its REST API (`SET NX PX` + `INCR` in one pipeline call) when
    `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are set, so all instances share
    counters. Uses `fetch`, so no new dependency.
  - Falls back to in-memory counters if Upstash is not configured or fails (1.5 s timeout),
    so an Upstash outage does not disable AI features.
- `server/apiApp.ts`: the old `isRateLimited` was removed. All four routes call one helper,
  `rejectIfRateLimited`. It keeps each route's existing 429 message, uses a separate
  message for the global cap, and sets a `Retry-After` header.
- `.env.example` documents the new variables.

**Why this approach.** Real per-user protection needs accounts (Phase 5). Until then, a
shared counter plus a global cap is the strongest protection that needs no auth.

**Not verified.** The Upstash path was not run against a real Upstash database (no
credentials available). The in-memory path was tested end to end (see Verification).

## 4. Source PDFs were publicly served

**Files:** `public/assets/aistudio/*` (removed from git tracking), `docs/PROJECT_PLAN.md`
(moved), `.gitignore`, `server.ts`, `vercel.json`

**Problem.** `public/assets/aistudio/` held three DSA textbook PDFs (about 61 MB together),
a screenshot, and the product plan. Nothing in the app referenced them, but Vite copies
`public/` into the build, so they were downloadable from the live site and cached for a
year. If the PDFs are copyrighted this is a redistribution risk, and they also bloat every
deploy.

**Change.**
- `DSA_Mentor_Project_Plan_c99cec42.md` → `docs/PROJECT_PLAN.md` (`git mv`, still tracked).
- The three PDFs and the screenshot were untracked with `git rm --cached` and moved to a
  local `reference/` folder, which is now in `.gitignore`. **The files are still on disk.**
- Removed the `/assets/aistudio` static route from `server.ts` and its cache header from
  `vercel.json`.

**Not done.** The PDFs are still in git history (the repo pack is about 60 MB). Removing
them from history requires rewriting history and force-pushing, so it needs your decision.

## 5. Scripts, package metadata, and dependencies

**Files:** `package.json`, `bun.lock`, `server.ts`

| Change | Reason |
| --- | --- |
| Added `test`: `tsx --test "src/**/*.test.ts"` | 9 test files existed but there was no way to run them; plain `node --test` fails on the extensionless imports. |
| `clean` now uses `node -e` + `fs.rmSync` | `rm -rf` does not exist on Windows. |
| `start` is now `node server.ts --production`; `server.ts` sets `NODE_ENV=production` when it sees `--production` | `start` previously ran the Vite dev server unless `NODE_ENV` was set outside the script, which needs shell-specific syntax. |
| Added `engines.node` (now `24.x`, see section 8) | `start` runs `.ts` files directly with Node's type stripping, which is on by default from 22.18. |
| Package name `react-example` → `dsa-mentor` | Template leftover; matches `metadata.json`. |
| Removed `motion`, `next-themes`, `autoprefixer`, `esbuild` (via `bun remove`, so `bun.lock` is in sync) | None are imported anywhere. Tailwind 4 does not need autoprefixer; `tsx` brings its own esbuild. |

**Kept on purpose.** `shadcn` stays in `dependencies` because `src/index.css` imports
`shadcn/tailwind.css` at build time.

## 6. Documentation

**Files:** `README.md` (new), `.env.example`, `IMPLEMENTATION_PLAN.md` (new), `CHANGES.md` (new)

- `README.md`: features, stack, setup, scripts, env vars, API routes, structure, deployment,
  and how learner data and recovery backups work.
- `.env.example`: comments now explain local and Vercel setup, not only AI Studio, and list
  the rate-limit variables.

## Corrections to the earlier review

- The earlier review reported a garbled character in a `vite.config.ts` comment. The file
  contains a valid em dash; the terminal output encoding garbled it. No change was made.

## Verification

All commands were run after the changes:

| Check | Result |
| --- | --- |
| `tsc --noEmit` | Exit 0, no errors |
| `npm test` | 51/51 pass |
| `npm run build` | Succeeds |
| `npm run clean` | Removes `dist/` on Windows |
| Salvage logic (throwaway script, not committed) | One bad lesson and one bad attempt dropped; valid lesson, saved code, and `lastLessonId` kept; non-JSON and array input → `reset`; valid state → `ok` |
| `node server.ts --production` | `/api/health` → 200; deep link → SPA `index.html`; old PDF URL → `index.html`, no longer the file |
| Per-IP limit (`AI_RATE_LIMIT_PER_MINUTE=3`) | Requests 1–3 → 400 (no API key, empty body), 4–5 → 429 with `Retry-After` |
| Global cap (`AI_DAILY_GLOBAL_LIMIT=2`) | Requests 1–2 → 400, request 3 → 429 with `Retry-After` until UTC midnight |

No new tests were added. API and rate-limiter tests are listed as planned in
`IMPLEMENTATION_PLAN.md`.

## 7. Vercel error TS2688: Cannot find type definition file for 'vite/client'

**Files:** `tsconfig.json`, `src/globals.d.ts` (new)

**Problem.** The Vercel deployment reported `TS2688: Cannot find type definition file for
'vite/client'`, caused by `"types": ["vite/client"]` in `tsconfig.json`. Vercel type-checks
`api/index.ts` with its own compiler settings and resolution, and it could not resolve that
entry. The same project type-checks cleanly on a local machine.

**Change.**
- Removed `"types": ["vite/client"]` from `tsconfig.json`. The code never used anything from
  `vite/client` except permission to write `import './index.css'` (no `import.meta.env`, no
  asset imports).
- Added `src/globals.d.ts` with `declare module '*.css';` so that stylesheet import still
  type-checks.

**Verification.** After the change: `tsc --noEmit` exit 0, the `api/index.ts`-only compile
exit 0, `npm run build` succeeds, 51/51 tests pass.

**Not verified.** I could not reproduce the error locally and did not have the Vercel build
log, so the cause above is my best explanation, not a confirmed one. Confirm by redeploying.

## 8. Vercel build warnings

**Files:** `package.json`, `README.md`

The build after section 7 showed three warnings (no errors):

| Warning | Cause | Action |
| --- | --- | --- |
| `Detected "engines": { "node": ">=22.18.0" } ... will automatically upgrade when a new major Node.js Version is released` | An open-ended range lets Vercel move the project to a new Node major (Node 26 is now available on Vercel) without any code change. | Pinned `engines.node` to `24.x`, the version all local checks ran on (24.19.0). Vercel still applies minor and patch updates within 24. |
| `npm warn Unknown env config "cache-dir"` | Comes from an `npm_config_cache_dir` variable in the build environment. The repo has no `.npmrc` that sets it. | No code change. Check Vercel Environment Variables for `NPM_CONFIG_CACHE_DIR` / `npm_config_cache_dir`; if none, it is set by Vercel's build image and is harmless. |
| `Some chunks are larger than 500 kB` | The whole app ships as one 1.6 MB JS file (441 KB gzip). | No change yet. Raising `chunkSizeWarningLimit` would only hide it; the real fix is code-splitting, listed in `IMPLEMENTATION_PLAN.md` Phase 4. |

## 9. `/api/health` now reports configuration state

**Files:** `server/apiApp.ts`

**Problem.** After deploying, the AI grader kept answering "not configured" and there was no
way to tell from outside whether Vercel had `GEMINI_API_KEY`, had only the placeholder, or
was serving a deployment without the variable.

**Change.** `GET /api/health` now returns, besides `ok`:
- `geminiKey`: `"missing"`, `"placeholder"` (still `MY_GEMINI_API_KEY`), or `"set"`.
- `sharedRateLimit`: `true` when both Upstash variables are present.
- `vercelEnv`: `"production"`, `"preview"`, or `"development"` on Vercel, `null` elsewhere.

The key value is never returned. The extra information tells an anonymous caller only whether
two settings exist, which is low sensitivity. Remove the extra fields if you would rather not
expose even that.

**Verification.** `tsc --noEmit` exit 0; 51/51 tests; a local script confirmed all three
`geminiKey` states (unset, placeholder, real-looking value).

## 10. Daily AI cap is on by default

**Files:** `server/rateLimit.ts`, `.env.example`, `README.md`

**Problem.** `AI_DAILY_GLOBAL_LIMIT` was off unless set, so a public deployment with a real
`GEMINI_API_KEY` had no upper bound on daily Gemini usage.

**Change.** When `AI_DAILY_GLOBAL_LIMIT` is unset or invalid, the cap defaults to 500 requests
per UTC day. A positive integer overrides it; `0` disables the cap. On Vercel the cap is only
shared across instances when both Upstash variables are set.

## Home page with a 3D data-structure figure (2026-12-01)

**Files:** `src/components/home/*`, `src/lib/home.ts`, `src/lib/homeScene.ts`, `src/content/homeCopy.ts`, `src/App.tsx`, `src/lib/seo.ts`, `src/index.css`, `package.json`

**What.** New Home view (English, Bengali, Hinglish). A sticky 3D figure of five labelled memory blocks turns from a stack into a queue, a linked list and a binary tree as the page scrolls. Below it: an interactive predict/trace example, real content counts, and plain facts. New learners (no started lessons) land on Home; returning learners keep the dashboard. `?view=home` and `?view=dashboard` force a screen; `?autostart=1` is unchanged.

**Why.** First-time visitors had no introduction. The figure shows the actual subject of the course instead of decoration.

**Details.**
- Adds `three` and `@react-three/fiber`. The scene is lazy loaded (about 244 KB gzip chunk); a static SVG stack paints first and is the only visual when WebGL is missing, motion is reduced, Save-Data is on, or device memory is 2 GB or less.
- Rendering pauses when the figure is off screen or the tab is hidden.
- Pure logic is tested in `home.test.ts` and `homeScene.test.ts`.
- Dropped `@react-three/drei`: boxes, lines and canvas-texture labels did not need it.

