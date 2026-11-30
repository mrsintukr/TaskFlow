# 3D Home Page Plan

Status: proposal. Nothing here is implemented yet.

## 1. Goal

Add a landing page that introduces DSA Mentor to a first-time visitor in under 10 seconds,
shows what the app does, and sends them into the first lesson. The 3D element must teach
something about the product. It must not be decoration.

Success criteria:

- A visitor can say what the app is, who it is for (MAKAUT PCC-CS301 students), and what to do next, without scrolling.
- Returning learners reach their dashboard in one click (or skip the page automatically).
- First contentful paint stays fast on a mid-range Android phone on 4G.
- The page is fully usable with 3D disabled.

## 2. Current state

- `App.tsx` switches screens with a `view` state (`useState<AppView>`), default `'dashboard'`, with an optional `?view=` query param. There is no router.
- Stack: React 19, Vite 8, Tailwind 4, shadcn/ui, Geist Variable font, lucide icons.
- Theme tokens are in `src/index.css` (OKLCH, light and dark). Languages: English, Bengali, Hinglish via `LanguageContext`.
- No 3D library is installed.

## 3. The core idea: one 3D object that is the product

The "AI slop" look comes from generic floating gradient blobs, glassmorphism cards, purple-to-blue gradients, and stock sparkle icons. We avoid all of it by building the 3D scene out of the actual subject: **data structures**.

**Hero scene: a physical stack of memory cells.**

- A column of 5 to 6 slabs, drawn like labelled blocks with addresses (`0x1000`, `0x1004`...) etched on the faces.
- On load, the stack pushes a block in and pops one out on a slow loop. Scrolling the page continues the story: stack becomes a queue, then a linked list whose nodes are connected by real pointer arrows, then a small binary tree.
- The scene mirrors the curriculum order (stacks/queues, linked lists/trees, sorting, graphs), so the scroll is a preview of the learning path.
- Hovering a block shows its value and pointer, matching the app's trace vocabulary (predict, trace, code).

Why this works: it is specific to the site, it is accurate, and nobody else's landing page looks like it.

## 4. Visual direction

Avoid:

- Purple/blue neon gradients, glow orbs, floating random shapes, bokeh.
- Frosted-glass cards stacked everywhere.
- Emoji or sparkle icons as section markers.
- Centered hero with a pill badge ("New: AI powered") and two identical rounded buttons.
- Generic copy such as "Unlock your potential" or "Revolutionize learning".

Use:

- **Material feel:** matte paper/ceramic blocks, sharp edges with a small bevel, soft contact shadows. Think printed textbook diagram turned into an object, not a sci-fi hologram.
- **Palette (OKLCH, defined as new tokens, not reusing the slate-blue primary only):**
  - Ground: warm off-white `oklch(0.97 0.01 85)` light, deep ink `oklch(0.17 0.01 260)` dark.
  - Ink: near-black for text and block outlines.
  - One accent: a single saturated signal color (a warm vermilion or amber, around `oklch(0.68 0.19 45)`) used only for the "active" element: the top of stack, the node being visited, the primary button. One accent means the eye always knows what matters.
  - Optional second tone: muted green for "correct" to match the existing checkpoint feedback.
- **Typography:** keep Geist for UI and body. Add IBM Plex Mono (already referenced in `--font-mono`, confirm it is actually loaded) for addresses, code snippets, and labels. Headline in Geist at a large size with tight tracking, left aligned, set against a monospaced annotation column. Bengali fallback stays Noto Sans Bengali.
- **Layout:** asymmetric. Text on the left 5 columns, scene bleeding off the right edge. Annotated like an engineering drawing: thin leader lines, small mono captions ("push(x) -> top++"). A visible 12-column grid and hairline rules give structure instead of cards.
- **Motion:** slow, mechanical, eased like a physical object (no bounce, no spring overshoot). Durations 600 to 900 ms for transitions. Idle motion is minimal: the stack changes every 4 to 5 seconds.
- **Lighting:** one key light plus an ambient fill. Soft shadow on a flat ground plane. No bloom or post-processing.

Design skills to apply while building: grid and typographic hierarchy, restrained single-accent color, annotation/diagram aesthetics (technical drawing), motion principles (easing, staging, purposeful movement). Do an explicit "slop check" against the Avoid list before each review.

## 5. Page structure

1. **Hero (above the fold)**
   - Headline: states the outcome, for example "Learn data structures by predicting what the code does." Final copy to be written in all three languages.
   - One sentence: MAKAUT PCC-CS301 aligned, 21 lessons, works without an account.
   - Primary button: "Start lesson 1" (or "Continue" for returning users). Secondary text link: "See the learning path".
   - 3D stack scene on the right.
2. **How a lesson works**: scroll-driven. The scene animates a single push operation while three captions appear in turn: Predict, Trace, Code. Mirrors the app's loop.
3. **What is inside**: a plain table-like list, not feature cards. Rows: DSA path (21 lessons), C mastery track, Visualizer lab (10 templates), Exam prep (PYQ bank, cram sheet, mock exam), Optional AI tutor. Each row has a mono count on the left and a one-line description.
4. **Learning path preview**: the scene morphs stack, queue, linked list, tree as the user scrolls. Clickable nodes jump to that unit.
5. **Honest notes**: progress saved locally in the browser, export/import available, AI is optional. Builds trust, and these facts come from the README.
6. **Final call to action** and footer (language switch, theme switch).

Content rules: use real numbers from the repo (21 lessons, 10 visualizer templates), read from `curriculum.ts` and `visualizers.ts` so they never go stale.

## 6. Technical approach

### 6.1 Library choice

| Option | Pros | Cons |
| --- | --- | --- |
| three + @react-three/fiber + @react-three/drei | Declarative React, large ecosystem, easy scroll sync | About 150 KB gzipped for three core; must be lazy loaded |
| Raw three.js | Smaller control surface | More imperative glue code in a React 19 app |
| CSS 3D transforms | No dependency, very light | Hard to light, shadow, and morph; limited fidelity |

Recommendation: **react-three-fiber + drei**, lazy loaded. The scene is made of boxes, lines, and text, so geometry cost is tiny. Use CSS 3D as the fallback tier (see 6.4).

New dependencies: `three`, `@react-three/fiber`, `@react-three/drei` (and `@types/three`). Check React 19 compatibility of the chosen fiber version before installing.

### 6.2 Routing and integration

- Add `'home'` to `AppView`, with a new `src/components/HomeView.tsx`.
- Show the home view when there is no saved learner progress, or when the URL has `?view=home`. Returning learners (existing `dsa_mentor_learner_state_v1`) default to `dashboard`, with a "Home" entry in the nav.
- "Start lesson 1" sets `activeLessonId` to the first lesson and switches view. No new routing library.
- Home must not alter learner state on load.

### 6.3 File layout

```text
src/components/home/
  HomeView.tsx            page composition, copy, sections
  HeroScene.tsx           lazy-loaded Canvas wrapper
  scene/
    MemoryBlock.tsx       single labelled slab
    StackScene.tsx        push/pop animation
    ListScene.tsx         nodes plus pointer arrows
    TreeScene.tsx         binary tree
    sceneTimeline.ts      scroll progress -> scene state (pure, testable)
  StaticHeroFallback.tsx  SVG/CSS version of the same stack
src/lib/home.ts           returning-user check, stats from curriculum
src/lib/home.test.ts
```

`sceneTimeline.ts` and `home.ts` stay pure so they can be covered with the existing `tsx --test` runner. Rendering is verified manually.

### 6.4 Performance and fallbacks

- Lazy load the Canvas with `React.lazy` and render `StaticHeroFallback` first, so the headline and button paint immediately without waiting for three.js.
- Render on demand (`frameloop="demand"`) when the scene is idle, and pause when the tab is hidden or the hero is off screen (IntersectionObserver).
- Cap device pixel ratio at 2. Use instanced meshes for repeated blocks.
- Block labels: bake text into a small canvas texture or use drei `Text` (SDF) sparingly. Keep draw calls under about 50.
- Budget: initial JS for the home route under 120 KB gzipped excluding the lazy 3D chunk; 3D chunk under 220 KB gzipped; 60 fps on a mid-range laptop, 30 fps acceptable on low-end phones.
- Fallback triggers: no WebGL, `prefers-reduced-motion`, Save-Data header, or low-memory device. Fallback shows the static SVG stack with a simple CSS transition.

### 6.5 Accessibility

- All meaning is also in text. The canvas is `aria-hidden` and has a text description of what it shows nearby.
- Respect `prefers-reduced-motion`: no scroll-driven morphing, show still frames.
- Keyboard: buttons and links are real elements outside the canvas. Visible focus rings.
- Contrast meets WCAG AA in light and dark. Accent color is never the only signal.
- Bengali and Hinglish headlines must fit the layout. Test long strings.

### 6.6 Theming and i18n

- Scene colors read from CSS variables so light/dark switch the material and background without reloading the canvas.
- All copy goes through `LanguageContext` and `src/lib/i18n.ts`. Add keys for all three languages together, and extend `i18n.test.ts` so missing keys fail.

## 7. Milestones

1. **Design spike (0.5 day):** static HTML/Tailwind mock of the hero in both themes and all three languages. Review against the slop checklist. No 3D yet.
2. **Static hero and page sections (1 day):** `HomeView`, copy, stats, fallback SVG, wiring into `App.tsx`, returning-user logic.
3. **Stack scene (1 day):** fiber setup, blocks, push/pop loop, lighting, shadows, hover labels.
4. **Scroll story (1 to 1.5 days):** timeline mapping, stack to queue to list to tree, pointer arrows, node click to unit.
5. **Performance and accessibility pass (0.5 to 1 day):** budgets, fallbacks, reduced motion, low-end device testing, Lighthouse.
6. **Polish and docs (0.5 day):** update `README.md`, `CHANGES.md` with reasons, screenshots.

## 8. Slop checklist (run at every review)

- [ ] Is the 3D object a real data structure, not abstract shapes?
- [ ] Exactly one accent color, used only for the active element?
- [ ] No glow, bloom, neon gradient, or glass panels?
- [ ] Copy states a concrete outcome, with real numbers from the repo?
- [ ] No emoji or sparkle icons as decoration?
- [ ] Layout is asymmetric and grid-based, not a centered stack of equal cards?
- [ ] Motion is slow, eased, and has a purpose?
- [ ] Looks correct with 3D off?

## 9. Risks

| Risk | Mitigation |
| --- | --- |
| Bundle size hurts first load | Lazy loaded canvas, static fallback paints first, budgets enforced in review |
| Poor performance on low-end phones | On-demand frameloop, DPR cap, fallback triggers |
| Library incompatibility with React 19 or Vite 8 | Verify versions in milestone 1 before committing to the approach |
| Scene becomes a gimmick | Every animation maps to a lesson concept; cut anything that does not |
| Bengali/Hinglish copy breaks layout | Test all languages at the design spike |

## 10. Open questions

- Should first-time visitors always land on Home, or only when no progress exists? (Plan assumes the second.)
- Is a public marketing URL needed (for SEO), or is Home only inside the app? `src/lib` has SEO code that may need a route-level update.
- Accent color preference: vermilion/amber (proposed) or another single hue?
- Is adding `three` and fiber acceptable as the first non-UI heavy dependency?

## 11. Implementation status (2026-12-01)

Implemented. Deviations from the plan above:

- `@react-three/drei` is not used. Labels are canvas textures, and the camera is orthographic (azimuth 28 degrees, elevation 24 degrees).
- The scene uses 5 blocks, not 6. Scroll steps are stack, queue, list, tree. The Predict/Trace/Code section is a separate interactive HTML example, not part of the 3D scene.
- Scene math lives in `src/lib/homeScene.ts` (not `scene/sceneTimeline.ts`); all copy is in `src/content/homeCopy.ts` so `i18n.ts` is untouched.
- Clicking a node to jump to a unit is deferred. Hover readouts are done.
- The 3D chunk is about 244 KB gzip, above the 220 KB budget. It is lazy loaded, and three.js is most of it.
- Open questions resolved: Home shows only when no lesson has been started; accent is vermilion (#c93c20 light, #ff7a45 dark); a public SEO route is not added (single-page app, `home` has its own metadata).
