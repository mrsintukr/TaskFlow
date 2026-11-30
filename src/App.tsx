/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Globe, Menu, Moon, Sun } from 'lucide-react';
import { toast } from 'sonner';
import { SYLLABUS_LESSONS, getLessonById } from './content/curriculum';
import { C_MASTERY_TOPICS, getCTopicById } from './content/cMasteryBank';
import {
  createInitialState,
  getNextRecommendedLesson,
  loadLearnerState,
  markStepCompleted,
  recordAttempt,
  recordHintUsage,
  recordReviewAnswer,
  saveExerciseDraft,
  saveLearnerState,
  setLessonStepIndex,
} from './lib/engine';
import {
  clearCMidRunPrediction,
  getNextUnlockedCTopic,
  isCTopicUnlocked,
  recordCAiConceptCheck,
  recordCAnatomyLine,
  recordCDryRunProgress,
  recordCFallbackCheckPass,
  recordCTraceQuizPass,
  saveCExplanationDraft,
} from './lib/cMasteryEngine';
import { LANGUAGE_OPTIONS } from './lib/i18n';
import { getInitialView } from './lib/home';
import { HOME_COPY } from './content/homeCopy';
import { syncUnlockedBadges } from './lib/achievements';
import {
  recordPyqMcqAttempt,
  recordPyqSubjectiveGrade,
  savePyqDraft,
  setPyqStatus,
} from './lib/pyqEngine';
import { applyMockReportToLearnerState } from './lib/mockExamEngine';
import { applyDocumentSeo, buildPageSeoMetadata } from './lib/seo';
import { useLanguage } from './context/LanguageContext';
import { LearnerState, Lesson, LessonStep, ReviewQuestion } from './types/curriculum';
import { ActiveMockExam, MockExamReport } from './types/mockExam';
import { PyqQuestion, PyqStatus } from './types/pyq';
import { CMasteryCheckResponse, CTopic } from './types/cMastery';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Toaster } from '@/components/ui/sonner';
import { DashboardView } from './components/DashboardView';
import { LearningPathTrack, LearningPathView } from './components/LearningPathView';
import { LessonWorkspace } from './components/LessonWorkspace';
import { CTopicWorkspace } from './components/CTopicWorkspace';
import { VisualizerLabView } from './components/VisualizerLabView';
import { PyqPrepMode, PyqPrepView } from './components/PyqPrepView';
import { ProgressHubView, ProgressSubtab } from './components/ProgressHubView';
import { HomeView } from './components/home/HomeView';

type AppView = 'home' | 'dashboard' | 'path' | 'lesson' | 'c-topic' | 'visualizer' | 'pyq' | 'progress';
type AppTheme = 'light' | 'dark';

const THEME_STORAGE_KEY = 'dsa-mentor-theme';

function loadInitialTheme(): AppTheme {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export default function App() {
  const { lang, setLang, t } = useLanguage();
  const [theme, setTheme] = useState<AppTheme>(() => loadInitialTheme());
  const [state, setState] = useState<LearnerState>(() => loadLearnerState());
  const [view, setView] = useState<AppView>(() => {
    if (typeof window === 'undefined') return 'dashboard';
    return getInitialView(window.location.search, Object.keys(state.lessons).length > 0);
  });
  const [activeLessonId, setActiveLessonId] = useState<string>(
    () => getNextRecommendedLesson(state).id
  );
  const [pathTrack, setPathTrack] = useState<LearningPathTrack>('dsa');
  const [activeCTopicId, setActiveCTopicId] = useState<string>(
    () => getNextUnlockedCTopic(state).id
  );
  const [visualizerTemplateId, setVisualizerTemplateId] = useState<string>('array-traversal');
  const [selectedPyqId, setSelectedPyqId] = useState<string | null>(null);
  const [pyqMode, setPyqMode] = useState<PyqPrepMode>('bank');
  const [cramFocusId, setCramFocusId] = useState<string | null>(null);
  const [progressSubtab, setProgressSubtab] = useState<ProgressSubtab>('review');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync shadcn .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Persist learner progress automatically
  useEffect(() => {
    saveLearnerState(state);
  }, [state]);

  const openProgress = useCallback((subtab: ProgressSubtab) => {
    setProgressSubtab(subtab);
    setView('progress');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const applyWithBadges = (updater: (prev: LearnerState) => LearnerState) => {
    setState((prev) => {
      const updated = updater(prev);
      const { nextState, newlyUnlocked } = syncUnlockedBadges(updated);
      if (newlyUnlocked.length > 0) {
        newlyUnlocked.forEach((badge) => {
          const copy = badge.copy[lang];
          toast.success(`${t.achievements.toastEyebrow}: ${copy.title}`, {
            description: copy.description,
            action: {
              label: t.achievements.toastViewAll,
              onClick: () => openProgress('achievements'),
            },
          });
        });
      }
      return nextState;
    });
  };

  const recommendedLesson = getNextRecommendedLesson(state);
  const activeLesson = getLessonById(activeLessonId) ?? SYLLABUS_LESSONS[0];
  const activeCTopic = getCTopicById(activeCTopicId) ?? C_MASTERY_TOPICS[0];

  // Dynamically sync document title, OpenGraph tags, Twitter cards, canonical URL, and JSON-LD
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const seoMeta = buildPageSeoMetadata({
      view,
      lang,
      origin: window.location.origin,
      pathname: window.location.pathname,
      pathTrack,
      pyqMode,
      progressSubtab,
      lessonTitle: activeLesson.title,
      lessonObjective: activeLesson.learningObjective,
      cTopicTitle: activeCTopic.title.en,
      cTopicSummary: activeCTopic.summary.en,
    });
    applyDocumentSeo(seoMeta);
  }, [
    view,
    lang,
    pathTrack,
    pyqMode,
    progressSubtab,
    activeLesson.title,
    activeLesson.learningObjective,
    activeCTopic.title.en,
    activeCTopic.summary.en,
  ]);

  const activeJourneyIdx = SYLLABUS_LESSONS.findIndex((l) => l.id === activeLesson.id);
  const nextLesson =
    activeJourneyIdx >= 0 && activeJourneyIdx < SYLLABUS_LESSONS.length - 1
      ? SYLLABUS_LESSONS[activeJourneyIdx + 1]
      : null;

  const openLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setPathTrack('dsa');
    setView('lesson');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openCTopic = (topicId: string) => {
    if (!isCTopicUnlocked(state, topicId)) {
      setPathTrack('c-mastery');
      setView('path');
      return;
    }
    setActiveCTopicId(topicId);
    setPathTrack('c-mastery');
    setView('c-topic');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openCMastery = (topicId?: string) => {
    setPathTrack('c-mastery');
    if (topicId && isCTopicUnlocked(state, topicId)) {
      setActiveCTopicId(topicId);
      setView('c-topic');
    } else {
      setView('path');
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateTo = (target: Exclude<AppView, 'lesson' | 'c-topic'>) => {
    setView(target);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleRecordAttempt = (
    lesson: Lesson,
    step: LessonStep,
    answer: string,
    isCorrect: boolean
  ) => {
    applyWithBadges((prev) => recordAttempt(prev, lesson, step, answer, isCorrect));
  };

  const handleCompleteStep = (
    lesson: Lesson,
    stepId: string,
    flags?: { dryRunCompleted?: boolean; exercisePassed?: boolean }
  ) => {
    applyWithBadges((prev) => markStepCompleted(prev, lesson, stepId, flags));
  };

  const handleChangeStepIndex = (lesson: Lesson, nextIndex: number) => {
    setState((prev) => setLessonStepIndex(prev, lesson, nextIndex));
  };

  const handleSaveCodeDraft = (exerciseId: string, code: string) => {
    setState((prev) => saveExerciseDraft(prev, exerciseId, code));
  };

  const handleRecordHint = (lessonId: string) => {
    setState((prev) => recordHintUsage(prev, lessonId));
  };

  const openPyq = (pyqId?: string, mode: PyqPrepMode = 'bank') => {
    if (pyqId) {
      setSelectedPyqId(pyqId);
    }
    setPyqMode(mode);
    setView('pyq');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openCramSheet = (focusTemplateId?: string) => {
    setCramFocusId(focusTemplateId ?? null);
    setPyqMode('cram');
    setView('pyq');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleRecordReview = (question: ReviewQuestion, isCorrect: boolean) => {
    applyWithBadges((prev) => recordReviewAnswer(prev, question, isCorrect));
  };

  const handleRecordPyqMcq = (question: PyqQuestion, selectedOptionIndex: number) => {
    applyWithBadges((prev) => recordPyqMcqAttempt(prev, question, selectedOptionIndex));
  };

  const handleSavePyqDraft = (pyqId: string, draft: string) => {
    setState((prev) => savePyqDraft(prev, pyqId, draft));
  };

  const handleRecordPyqGrade = (
    question: PyqQuestion,
    draft: string,
    scoreOutOf: number | null,
    maxMarks: number
  ) => {
    applyWithBadges((prev) =>
      recordPyqSubjectiveGrade(prev, question, draft, scoreOutOf, maxMarks)
    );
  };

  const handleSetPyqStatus = (question: PyqQuestion, status: PyqStatus) => {
    applyWithBadges((prev) => setPyqStatus(prev, question, status));
  };

  const handleUpdateActiveMock = useCallback((exam: ActiveMockExam | null) => {
    setState((prev) => ({ ...prev, activeMockExam: exam }));
  }, []);

  const handleCompleteMockExam = (report: MockExamReport) => {
    applyWithBadges((prev) => applyMockReportToLearnerState(prev, report));
  };

  const handleUpdateMockHistoryReport = (updatedReport: MockExamReport) => {
    setState((prev) => ({
      ...prev,
      mockExamHistory: (prev.mockExamHistory ?? []).map((r) =>
        r.id === updatedReport.id ? updatedReport : r
      ),
    }));
  };

  const handleInspectCLine = (topic: CTopic, lineNumber: number) => {
    applyWithBadges((prev) => recordCAnatomyLine(prev, topic, lineNumber));
  };

  const handleCDryRunStep = (topic: CTopic, stepNumber: number) => {
    applyWithBadges((prev) => recordCDryRunProgress(prev, topic, stepNumber));
  };

  const handleClearCPrediction = (topic: CTopic, stepNumber: number) => {
    applyWithBadges((prev) => clearCMidRunPrediction(prev, topic, stepNumber));
  };

  const handlePassCQuizQuestion = (topic: CTopic, questionId: string) => {
    applyWithBadges((prev) => recordCTraceQuizPass(prev, topic, questionId));
  };

  const handleSaveCDraft = (topicId: string, draft: string) => {
    setState((prev) => saveCExplanationDraft(prev, topicId, draft));
  };

  const handleRecordCAiCheck = (
    topic: CTopic,
    result: CMasteryCheckResponse,
    draft: string
  ) => {
    applyWithBadges((prev) => recordCAiConceptCheck(prev, topic, result, draft));
  };

  const handlePassCFallbackCheck = (topic: CTopic, checkId: string) => {
    applyWithBadges((prev) => recordCFallbackCheckPass(prev, topic, checkId));
  };

  const handleResetProgress = () => {
    const fresh = createInitialState();
    setState(fresh);
    setActiveLessonId(SYLLABUS_LESSONS[0].id);
    setActiveCTopicId(C_MASTERY_TOPICS[0].id);
  };

  const handleImportProgress = (importedState: LearnerState) => {
    const { nextState } = syncUnlockedBadges(importedState);
    setState(nextState);
    setActiveLessonId(getNextRecommendedLesson(nextState).id);
    setActiveCTopicId(getNextUnlockedCTopic(nextState).id);
  };

  const navItems: { id: Exclude<AppView, 'lesson' | 'c-topic'>; label: string }[] = [
    { id: 'home', label: HOME_COPY[lang].navHome },
    { id: 'dashboard', label: t.nav.dashboard },
    { id: 'path', label: t.nav.path },
    { id: 'visualizer', label: t.nav.visualizer },
    { id: 'pyq', label: t.nav.pyq },
    { id: 'progress', label: t.nav.progress },
  ];

  const hasStartedAny = Object.keys(state.lessons).length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Top Navigation Bar */}
      <header className="no-print sticky top-0 z-30 bg-background/95 backdrop-blur-xs border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 lg:gap-8">
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigateTo('dashboard')}
            className="px-1.5 font-heading text-base font-semibold tracking-tight text-foreground hover:bg-transparent whitespace-nowrap shrink-0 cursor-pointer"
          >
            DSA Mentor
          </Button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const isActive =
                view === item.id ||
                ((view === 'lesson' || view === 'c-topic') && item.id === 'path');
              return (
                <Button
                  key={item.id}
                  type="button"
                  variant={isActive ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => navigateTo(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className="whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {item.label}
                </Button>
              );
            })}
          </nav>

          {/* Actions: Language Tabs, Theme Toggle, Primary CTA, Mobile Sheet */}
          <div className="flex items-center gap-2 shrink-0">
            <Tabs
              value={lang}
              onValueChange={(val) => setLang(val as typeof lang)}
              className="hidden sm:flex"
            >
              <TabsList aria-label={t.nav.languageLabel} className="h-8">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <TabsTrigger
                    key={opt.code}
                    value={opt.code}
                    title={opt.nativeLabel}
                    className="px-2 text-xs cursor-pointer"
                  >
                    {opt.shortLabel}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>

            <Button
              type="button"
              size="sm"
              onClick={() => openLesson(recommendedLesson.id)}
              className="whitespace-nowrap shrink-0 cursor-pointer"
            >
              {hasStartedAny ? t.nav.continueLesson : t.nav.startLesson}
            </Button>

            {/* Mobile Navigation Sheet */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    aria-label="Open navigation menu"
                    className="md:hidden cursor-pointer"
                  />
                }
              >
                <Menu className="size-4" />
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle>DSA Mentor</SheetTitle>
                  <SheetDescription>{t.footer.left}</SheetDescription>
                </SheetHeader>
                <Separator />
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-1 px-4"
                >
                  {navItems.map((item) => {
                    const isActive =
                      view === item.id ||
                      ((view === 'lesson' || view === 'c-topic') && item.id === 'path');
                    return (
                      <Button
                        key={item.id}
                        type="button"
                        variant={isActive ? 'secondary' : 'ghost'}
                        onClick={() => navigateTo(item.id)}
                        className="justify-start cursor-pointer"
                      >
                        {item.label}
                      </Button>
                    );
                  })}
                </nav>
                <Separator />
                <div className="px-4 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Globe className="size-3.5" />
                    <span>{t.nav.languageLabel}</span>
                  </div>
                  <Tabs
                    value={lang}
                    onValueChange={(val) => setLang(val as typeof lang)}
                  >
                    <TabsList className="w-full">
                      {LANGUAGE_OPTIONS.map((opt) => (
                        <TabsTrigger
                          key={opt.code}
                          value={opt.code}
                          className="flex-1 text-xs cursor-pointer"
                        >
                          {opt.shortLabel}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main
        className={
          view === 'home'
            ? 'print-reset-pad flex-1 w-full'
            : 'print-reset-pad flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10'
        }
      >
        {view === 'home' && (
          <HomeView
            hasStartedAny={hasStartedAny}
            theme={theme}
            onStart={() => openLesson(recommendedLesson.id)}
            onOpenPath={() => {
              setPathTrack('dsa');
              navigateTo('path');
            }}
            onOpenDashboard={() => navigateTo('dashboard')}
          />
        )}

        {view === 'dashboard' && (
          <DashboardView
            state={state}
            onOpenLesson={openLesson}
            onOpenPath={() => {
              setPathTrack('dsa');
              navigateTo('path');
            }}
            onOpenCMastery={openCMastery}
            onOpenVisualizer={() => navigateTo('visualizer')}
            onOpenPyqPrep={() => openPyq()}
            onOpenReview={() => openProgress('review')}
            onOpenAchievements={() => openProgress('achievements')}
          />
        )}

        {view === 'path' && (
          <LearningPathView
            state={state}
            activeTrack={pathTrack}
            onChangeTrack={setPathTrack}
            onOpenLesson={openLesson}
            onOpenCTopic={openCTopic}
            onOpenVisualizerTemplate={(tplId) => {
              setVisualizerTemplateId(tplId);
              navigateTo('visualizer');
            }}
          />
        )}

        {view === 'lesson' && (
          <LessonWorkspace
            lesson={activeLesson}
            nextLesson={nextLesson}
            state={state}
            onRecordAttempt={handleRecordAttempt}
            onCompleteStep={handleCompleteStep}
            onChangeStepIndex={handleChangeStepIndex}
            onSaveCodeDraft={handleSaveCodeDraft}
            onRecordHint={handleRecordHint}
            onBackToPath={() => {
              setPathTrack('dsa');
              navigateTo('path');
            }}
            onOpenLesson={openLesson}
            onOpenVisualizer={() => navigateTo('visualizer')}
            onOpenReview={() => openProgress('review')}
            onOpenPyq={(pyqId) => openPyq(pyqId)}
          />
        )}

        {view === 'c-topic' && (
          <CTopicWorkspace
            topic={activeCTopic}
            state={state}
            onBackToRoadmap={() => {
              setPathTrack('c-mastery');
              navigateTo('path');
            }}
            onOpenCTopic={openCTopic}
            onInspectLine={handleInspectCLine}
            onDryRunStep={handleCDryRunStep}
            onClearPrediction={handleClearCPrediction}
            onPassQuizQuestion={handlePassCQuizQuestion}
            onSaveDraft={handleSaveCDraft}
            onRecordAiCheck={handleRecordCAiCheck}
            onPassFallbackCheck={handlePassCFallbackCheck}
          />
        )}

        {view === 'visualizer' && (
          <VisualizerLabView
            selectedTemplateId={visualizerTemplateId}
            onSelectTemplate={setVisualizerTemplateId}
            onOpenCramSheet={openCramSheet}
          />
        )}

        {view === 'pyq' && (
          <PyqPrepView
            state={state}
            activeMode={pyqMode}
            onChangeMode={setPyqMode}
            cramFocusId={cramFocusId}
            onClearCramFocus={() => setCramFocusId(null)}
            selectedPyqId={selectedPyqId}
            onSelectPyq={setSelectedPyqId}
            onRecordMcq={handleRecordPyqMcq}
            onSaveDraft={handleSavePyqDraft}
            onRecordSubjectiveGrade={handleRecordPyqGrade}
            onSetStatus={handleSetPyqStatus}
            onUpdateActiveMock={handleUpdateActiveMock}
            onCompleteMockExam={handleCompleteMockExam}
            onUpdateMockHistoryReport={handleUpdateMockHistoryReport}
            onOpenLesson={openLesson}
            onOpenVisualizerTemplate={(tplId) => {
              setVisualizerTemplateId(tplId);
              navigateTo('visualizer');
            }}
          />
        )}

        {view === 'progress' && (
          <ProgressHubView
            state={state}
            activeSubtab={progressSubtab}
            onChangeSubtab={setProgressSubtab}
            onRecordReview={handleRecordReview}
            onOpenLesson={openLesson}
            onOpenPyq={() => openPyq(undefined, 'bank')}
            onOpenMockExam={() => openPyq(undefined, 'mock')}
            onOpenCMastery={() => openCMastery()}
            onResetProgress={handleResetProgress}
            onImportProgress={handleImportProgress}
          />
        )}
      </main>

      <Toaster theme={theme} position="bottom-right" richColors />

      {/* Footer */}
      <footer className="no-print border-t border-border bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>{t.footer.left}</span>
          <span>{t.footer.right}</span>
        </div>
      </footer>
    </div>
  );
}
