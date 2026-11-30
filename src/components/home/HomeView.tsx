import {
  Component,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { HOME_COPY } from '@/content/homeCopy';
import { cn } from '@/lib/utils';
import {
  detectRender3dEnvironment,
  fillTemplate,
  getHomeStats,
  shouldUse3d,
} from '@/lib/home';
import {
  STAGE_IDS,
  getBlockInfo,
  stageFromCenters,
  stageIdFromIndex,
  type StageId,
} from '@/lib/homeScene';
import { StaticHeroFallback } from './StaticHeroFallback';

const HeroScene = lazy(() => import('./HeroScene'));

interface HomeViewProps {
  hasStartedAny: boolean;
  theme: 'light' | 'dark';
  onStart: () => void;
  onOpenPath: () => void;
  onOpenDashboard: () => void;
}

class SceneBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn('Home 3D scene failed, using the static figure instead.', error, info);
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const EXAMPLE_CODE = `int a[] = {4, 9, 2};
int i = 0;
while (a[i] < 5)
    i++;`;

const EXAMPLE_TRACE = [
  { i: 0, value: 4, test: 'true' },
  { i: 1, value: 9, test: 'false' },
];
const EXAMPLE_ANSWER = 1;
const EXAMPLE_OPTIONS = [0, 1, 2];

const ACCENT_BUTTON =
  'inline-flex items-center gap-2 rounded-sm bg-[var(--home-accent)] px-5 py-3 text-sm font-semibold text-[var(--home-accent-ink)] transition-transform hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--home-accent)] cursor-pointer';
const TEXT_LINK =
  'text-sm font-medium underline decoration-[var(--home-rule)] underline-offset-4 transition-colors hover:decoration-[var(--home-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--home-accent)] cursor-pointer';
const EYEBROW = 'font-mono text-xs uppercase tracking-[0.14em]';

export function HomeView({
  hasStartedAny,
  theme,
  onStart,
  onOpenPath,
  onOpenDashboard,
}: HomeViewProps) {
  const { lang } = useLanguage();
  const copy = HOME_COPY[lang];
  const stats = useMemo(() => getHomeStats(), []);
  const environment = useMemo(() => detectRender3dEnvironment(), []);
  const wants3d = shouldUse3d(environment);

  const stageRef = useRef(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const [stageId, setStageId] = useState<StageId>('stack');
  const [mount3d, setMount3d] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);

  const stageNumber = STAGE_IDS.indexOf(stageId);
  const stageCopy = copy.stages[stageId];
  const show3d = wants3d && !sceneFailed;

  // Load the 3D chunk after the first paint so the headline is never blocked on it.
  useEffect(() => {
    if (!show3d) return undefined;
    const idle = (window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    });
    if (idle.requestIdleCallback) {
      const id = idle.requestIdleCallback(() => setMount3d(true), { timeout: 1200 });
      return () => idle.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(() => setMount3d(true), 300);
    return () => window.clearTimeout(id);
  }, [show3d]);

  // Map scroll position to a continuous stage value, without re-rendering per frame.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const centers = stepRefs.current.map((el) => {
        if (!el) return 0;
        const rect = el.getBoundingClientRect();
        return rect.top + rect.height / 2;
      });
      const desktop = window.matchMedia('(min-width: 1024px)').matches;
      const referenceY = window.innerHeight * (desktop ? 0.5 : 0.72);
      const stage = stageFromCenters(centers, referenceY);
      stageRef.current = stage;
      const next = stageIdFromIndex(stage);
      setStageId((prev) => (prev === next ? prev : next));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Pause rendering while the figure is off screen or the tab is hidden.
  useEffect(() => {
    const el = panelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.05 }
    );
    observer.observe(el);
    const onVisibility = () => setTabVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const handleReady = useCallback(() => setSceneReady(true), []);
  const handleFailed = useCallback(() => setSceneFailed(true), []);

  const readout = useMemo(() => {
    if (hoverIndex === null) return null;
    const info = getBlockInfo(stageId, hoverIndex);
    return fillTemplate(copy.readouts[stageId], {
      i: info.index,
      value: info.value,
      address: info.address,
      next: info.next,
      left: info.left,
      right: info.right,
    });
  }, [copy, hoverIndex, stageId]);

  const lead = fillTemplate(copy.heroLead, { lessons: stats.lessons, units: stats.units });
  const headingTone = lang === 'bn' ? 'leading-[1.3]' : 'leading-[1.05] tracking-tight';
  const startLabel = hasStartedAny ? copy.ctaContinue : copy.ctaStart;
  const figureLabel = fillTemplate(copy.figLabel, { n: stageNumber + 1 });

  const statFor = (key: string): string => {
    switch (key) {
      case 'lessons':
        return String(stats.lessons);
      case 'cTopics':
        return String(stats.cTopics);
      case 'visualizers':
        return String(stats.visualizers);
      case 'pyqs':
        return String(stats.pyqs);
      default:
        return '';
    }
  };

  return (
    <div className="home-scope">
      {/* Story: a sticky figure on one side, steps scrolling on the other. */}
      <section aria-labelledby="home-title" className="relative">
        <div className="pointer-events-none sticky top-14 z-20 h-[40svh] border-b border-[var(--home-rule)] bg-background lg:z-0 lg:-mb-[calc(100svh-3.5rem)] lg:h-[calc(100svh-3.5rem)] lg:border-b-0 lg:bg-transparent">
          <div className="mx-auto h-full max-w-6xl px-4 sm:px-6">
            <figure
              ref={panelRef}
              className="pointer-events-auto relative m-0 h-full lg:ml-auto lg:w-1/2"
            >
              <div className="absolute inset-x-0 top-2 bottom-14 lg:top-6">
                <div
                  className={cn(
                    'absolute inset-0 transition-opacity duration-500',
                    show3d && sceneReady ? 'opacity-0' : 'opacity-100'
                  )}
                >
                  <StaticHeroFallback animate={!environment.prefersReducedMotion} />
                </div>
                {show3d && mount3d ? (
                  <div
                    className={cn(
                      'absolute inset-0 transition-opacity duration-500',
                      sceneReady ? 'opacity-100' : 'opacity-0'
                    )}
                  >
                    <SceneBoundary onError={handleFailed}>
                      <Suspense fallback={null}>
                        <HeroScene
                          stageRef={stageRef}
                          stageId={stageId}
                          dark={theme === 'dark'}
                          running={inView && tabVisible}
                          onHover={setHoverIndex}
                          onReady={handleReady}
                        />
                      </Suspense>
                    </SceneBoundary>
                  </div>
                ) : null}
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 flex min-h-12 flex-wrap items-start justify-between gap-x-4 gap-y-1 border-t border-[var(--home-rule)] pt-2 font-mono text-[11px] leading-snug text-muted-foreground">
                <span className="uppercase tracking-[0.12em]">
                  {figureLabel} · {stageCopy.kicker}
                </span>
                <span className="text-right text-foreground" aria-hidden="true">
                  {readout ?? stageCopy.caption}
                </span>
              </figcaption>
              <p className="sr-only">{copy.sceneAlt}</p>
            </figure>
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="lg:w-1/2 lg:pr-12">
            <div
              ref={(node) => {
                stepRefs.current[0] = node;
              }}
              className="flex min-h-[56svh] flex-col justify-center py-10 lg:min-h-[calc(100svh-3.5rem)]"
            >
              <p className={cn(EYEBROW, 'text-muted-foreground')}>{copy.eyebrow}</p>
              <h1
                id="home-title"
                className={cn(
                  'mt-5 text-4xl font-semibold sm:text-5xl lg:text-[3.3rem]',
                  headingTone
                )}
              >
                {copy.heroTitle}
              </h1>
              <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-muted-foreground sm:text-lg">
                {lead}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <button type="button" onClick={onStart} className={ACCENT_BUTTON}>
                  {startLabel}
                  <span aria-hidden="true">→</span>
                </button>
                <button type="button" onClick={onOpenPath} className={TEXT_LINK}>
                  {copy.ctaPath}
                </button>
                {hasStartedAny ? (
                  <button type="button" onClick={onOpenDashboard} className={TEXT_LINK}>
                    {copy.ctaDashboard}
                  </button>
                ) : null}
              </div>
            </div>

            {STAGE_IDS.slice(1).map((id, k) => {
              const step = copy.stages[id];
              const isActive = stageId === id;
              return (
                <section
                  key={id}
                  ref={(node) => {
                    stepRefs.current[k + 1] = node;
                  }}
                  aria-labelledby={`home-step-${id}`}
                  className="flex min-h-[56svh] items-center py-10 lg:min-h-[85svh]"
                >
                  <div
                    className={cn(
                      'border-l-2 pl-5 transition-colors duration-500',
                      isActive ? 'border-[var(--home-accent)]' : 'border-[var(--home-rule)]'
                    )}
                  >
                    <p className={cn(EYEBROW, 'text-[var(--home-accent)]')}>
                      {fillTemplate(copy.figLabel, { n: k + 2 })} · {step.kicker}
                    </p>
                    <h2
                      id={`home-step-${id}`}
                      className={cn(
                        'mt-3 text-2xl font-semibold sm:text-3xl',
                        lang === 'bn' ? 'leading-[1.35]' : 'leading-tight'
                      )}
                    >
                      {step.title}
                    </h2>
                    <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      {/* How a lesson works */}
      <section
        aria-labelledby="home-loop-title"
        className="relative z-10 border-t border-[var(--home-rule)] bg-background"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className={cn(EYEBROW, 'text-[var(--home-accent)]')}>{copy.loop.eyebrow}</p>
              <h2
                id="home-loop-title"
                className={cn(
                  'mt-3 text-3xl font-semibold sm:text-4xl',
                  lang === 'bn' ? 'leading-[1.3]' : 'leading-tight tracking-tight'
                )}
              >
                {copy.loop.title}
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
                {copy.loop.intro}
              </p>
            </div>
            <ol className="lg:col-span-7">
              {copy.loop.steps.map((step, index) => (
                <li
                  key={step.name}
                  className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-[var(--home-rule)] py-5 first:border-t-0 first:pt-0"
                >
                  <span className="font-mono text-sm text-[var(--home-accent)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{step.name}</h3>
                    <p className="mt-1 max-w-lg leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <figure className="mt-14 border border-[var(--home-rule)] bg-[var(--home-paper)]">
            <figcaption
              className={cn(
                EYEBROW,
                'border-b border-[var(--home-rule)] px-4 py-2 text-muted-foreground'
              )}
            >
              {copy.loop.exampleLabel}
            </figcaption>
            <div className="grid lg:grid-cols-2">
              <pre className="m-0 overflow-x-auto p-5 text-sm leading-relaxed">
                <code>{EXAMPLE_CODE}</code>
              </pre>
              <div className="border-t border-[var(--home-rule)] p-5 lg:border-t-0 lg:border-l">
                <p className="font-medium">{copy.loop.question}</p>
                <div
                  role="group"
                  aria-label={copy.loop.choose}
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {EXAMPLE_OPTIONS.map((option) => {
                    const isPicked = picked === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={isPicked}
                        onClick={() => setPicked(option)}
                        className={cn(
                          'min-w-12 rounded-sm border px-4 py-2 font-mono text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--home-accent)] cursor-pointer',
                          isPicked
                            ? 'border-[var(--home-accent)] bg-[var(--home-accent)] text-[var(--home-accent-ink)]'
                            : 'border-[var(--home-ink)]/40 hover:border-[var(--home-accent)]'
                        )}
                      >
                        i = {option}
                      </button>
                    );
                  })}
                </div>
                <div aria-live="polite" className="mt-4 min-h-[9rem]">
                  {picked === null ? (
                    <p className="text-sm text-muted-foreground">{copy.loop.choose}</p>
                  ) : (
                    <>
                      <p className="text-sm font-medium">
                        {picked === EXAMPLE_ANSWER ? copy.loop.correct : copy.loop.incorrect}
                      </p>
                      <table className="mt-3 w-full max-w-xs border-collapse font-mono text-sm">
                        <thead>
                          <tr className="border-b border-[var(--home-rule)] text-left text-xs text-muted-foreground">
                            <th className="py-1 pr-4 font-medium">i</th>
                            <th className="py-1 pr-4 font-medium">a[i]</th>
                            <th className="py-1 font-medium">a[i] &lt; 5</th>
                          </tr>
                        </thead>
                        <tbody>
                          {EXAMPLE_TRACE.map((row) => (
                            <tr key={row.i} className="border-b border-[var(--home-rule)]">
                              <td className="py-1 pr-4">{row.i}</td>
                              <td className="py-1 pr-4">{row.value}</td>
                              <td className="py-1">{row.test}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <p className="mt-3 text-sm">
                        <span className="text-muted-foreground">{copy.loop.answerLabel}: </span>
                        {copy.loop.answer}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </figure>
        </div>
      </section>

      {/* What is inside */}
      <section
        aria-labelledby="home-inside-title"
        className="relative z-10 border-t border-[var(--home-rule)] bg-background"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className={cn(EYEBROW, 'text-[var(--home-accent)]')}>{copy.inside.eyebrow}</p>
              <h2
                id="home-inside-title"
                className={cn(
                  'mt-3 text-3xl font-semibold sm:text-4xl',
                  lang === 'bn' ? 'leading-[1.3]' : 'leading-tight tracking-tight'
                )}
              >
                {copy.inside.title}
              </h2>
            </div>
            <ul className="lg:col-span-7">
              {copy.inside.rows.map((row) => (
                <li
                  key={row.key}
                  className="grid grid-cols-[5rem_1fr] items-baseline gap-4 border-t border-[var(--home-rule)] py-5 first:border-t-0 first:pt-0 sm:grid-cols-[7rem_1fr]"
                >
                  <span className="font-mono text-3xl font-semibold tabular-nums sm:text-4xl">
                    {fillTemplate(row.figure, { n: statFor(row.key) })}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{row.title}</h3>
                    <p className="mt-1 max-w-lg leading-relaxed text-muted-foreground">
                      {row.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Plain facts and closing call to action */}
      <section
        aria-labelledby="home-notes-title"
        className="relative z-10 border-t border-[var(--home-rule)] bg-[var(--home-paper)]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <h2 id="home-notes-title" className={cn(EYEBROW, 'text-muted-foreground')}>
            {copy.notes.title}
          </h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3 md:gap-0">
            {copy.notes.items.map((item) => (
              <div
                key={item.title}
                className="md:border-l md:border-[var(--home-rule)] md:px-6 md:first:border-l-0 md:first:pl-0"
              >
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start gap-6 border-t border-[var(--home-rule)] pt-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2
                className={cn(
                  'text-3xl font-semibold sm:text-4xl',
                  lang === 'bn' ? 'leading-[1.3]' : 'leading-tight tracking-tight'
                )}
              >
                {copy.final.title}
              </h2>
              <p className="mt-3 max-w-md text-muted-foreground">{copy.final.body}</p>
            </div>
            <button type="button" onClick={onStart} className={ACCENT_BUTTON}>
              {startLabel}
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
