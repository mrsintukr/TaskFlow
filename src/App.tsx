/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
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
import { BadgeDefinition, syncUnlockedBadges } from './lib/achievements';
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
import { DashboardView } from './components/DashboardView';
import { LearningPathTrack, LearningPathView } from './components/LearningPathView';
import { LessonWorkspace } from './components/LessonWorkspace';
import { CTopicWorkspace } from './components/CTopicWorkspace';
import { VisualizerLabView } from './components/VisualizerLabView';
import { PyqPrepMode, PyqPrepView } from './components/PyqPrepView';
import { ProgressHubView, ProgressSubtab } from './components/ProgressHubView';
import { BadgeUnlockToast } from './components/BadgeUnlockToast';

type AppView = 'dashboard' | 'path' | 'lesson' | 'c-topic' | 'visualizer' | 'pyq' | 'progress';

export default function App() {
  const { lang, setLang, t } = useLanguage();
  const [state, setState] = useState<LearnerState>(() => loadLearnerState());
  const [view, setView] = useState<AppView>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'lesson';
      }
    }
    return 'dashboard';
  });
  const [activeLessonId, setActiveLessonId] = useState<string>(() => {
    const loaded = loadLearnerState();
    return getNextRecommendedLesson(loaded).id;
  });
  const [pathTrack, setPathTrack] = useState<LearningPathTrack>('dsa');
  const [activeCTopicId, setActiveCTopicId] = useState<string>(() => {
    const loaded = loadLearnerState();
    return getNextUnlockedCTopic(loaded).id;
  });
  const [visualizerTemplateId, setVisualizerTemplateId] = useState<string>('array-traversal');
  const [selectedPyqId, setSelectedPyqId] = useState<string | null>(null);
  const [pyqMode, setPyqMode] = useState<PyqPrepMode>('bank');
  const [cramFocusId, setCramFocusId] = useState<string | null>(null);
  const [progressSubtab, setProgressSubtab] = useState<ProgressSubtab>('review');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastQueue, setToastQueue] = useState<BadgeDefinition[]>([]);

  // Persist learner progress automatically
  useEffect(() => {
    saveLearnerState(state);
  }, [state]);

  // Auto-dismiss active unlock toast after 7 seconds
  const activeToastBadge = toastQueue[0] ?? null;
  useEffect(() => {
    if (!activeToastBadge) return;
    const timer = window.setTimeout(() => {
      setToastQueue((prev) => prev.slice(1));
    }, 7000);
    return () => window.clearTimeout(timer);
  }, [activeToastBadge]);

  const applyWithBadges = (updater: (prev: LearnerState) => LearnerState) => {
    setState((prev) => {
      const updated = updater(prev);
      const { nextState, newlyUnlocked } = syncUnlockedBadges(updated);
      if (newlyUnlocked.length > 0) {
        setToastQueue((q) => [...q, ...newlyUnlocked]);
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

  const openProgress = (subtab: ProgressSubtab) => {
    setProgressSubtab(subtab);
    setView('progress');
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
    setToastQueue([]);
    setActiveLessonId(SYLLABUS_LESSONS[0].id);
    setActiveCTopicId(C_MASTERY_TOPICS[0].id);
  };

  const handleImportProgress = (importedState: LearnerState) => {
    const { nextState } = syncUnlockedBadges(importedState);
    setState(nextState);
    setToastQueue([]);
    setActiveLessonId(getNextRecommendedLesson(nextState).id);
    setActiveCTopicId(getNextUnlockedCTopic(nextState).id);
  };

  const navItems: { id: Exclude<AppView, 'lesson' | 'c-topic'>; label: string }[] = [
    { id: 'dashboard', label: t.nav.dashboard },
    { id: 'path', label: t.nav.path },
    { id: 'visualizer', label: t.nav.visualizer },
    { id: 'pyq', label: t.nav.pyq },
    { id: 'progress', label: t.nav.progress },
  ];

  const hasStartedAny = Object.keys(state.lessons).length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single-element Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('dashboard')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8] rounded-xs"
          >
            DSA Mentor
          </button>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive =
                view === item.id ||
                ((view === 'lesson' || view === 'c-topic') && item.id === 'path');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#1D4ED8] text-slate-900'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language selector + 1 primary action + mobile menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div
              className="hidden sm:inline-flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200/80"
              role="group"
              aria-label={t.nav.languageLabel}
            >
              {LANGUAGE_OPTIONS.map((opt) => {
                const active = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    aria-pressed={active}
                    title={opt.nativeLabel}
                    className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => openLesson(recommendedLesson.id)}
              className="px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg bg-[#0F172A] text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {hasStartedAny ? t.nav.continueLesson : t.nav.startLesson}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-3"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = view === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-md cursor-pointer ${
                      isActive
                        ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 px-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <Globe className="w-3.5 h-3.5" />
                <span>{t.nav.languageLabel}</span>
              </span>
              <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200/80">
                {LANGUAGE_OPTIONS.map((opt) => {
                  const active = lang === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLang(opt.code)}
                      aria-pressed={active}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {opt.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content Area */}
      <main className="print-reset-pad flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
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

      <BadgeUnlockToast
        badge={activeToastBadge}
        onViewAll={() => openProgress('achievements')}
        onDismiss={() => setToastQueue((prev) => prev.slice(1))}
      />

      {/* Quiet Footer */}
      <footer className="no-print border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>{t.footer.left}</span>
          <span>{t.footer.right}</span>
        </div>
      </footer>
    </div>
  );
}
