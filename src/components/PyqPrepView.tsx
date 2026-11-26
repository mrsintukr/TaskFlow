import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  Flag,
  PlayCircle,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { getLessonById } from '../content/curriculum';
import { getLocalizedLesson } from '../content/localizedContent';
import { ALL_PYQ_YEARS, MAKAUT_PYQS, PYQ_PDF_SOURCES } from '../content/pyqBank';
import { useLanguage } from '../context/LanguageContext';
import {
  DEFAULT_PYQ_FILTERS,
  PyqFilters,
  computeHighYieldTopics,
  computePyqStats,
  filterPyqs,
  isHighYieldPyq,
} from '../lib/pyqEngine';
import { LearnerState } from '../types/curriculum';
import {
  PyqAssistResponse,
  PyqGroup,
  PyqQuestion,
  PyqStatus,
  PyqUnit,
} from '../types/pyq';
import { ActiveMockExam, MockExamReport } from '../types/mockExam';
import { CodeBlock } from './CodeBlock';
import { MockExamView } from './MockExamView';
import { CramSheetView } from './CramSheetView';

export type PyqPrepMode = 'bank' | 'mock' | 'cram';

interface PyqPrepViewProps {
  state: LearnerState;
  activeMode: PyqPrepMode;
  onChangeMode: (mode: PyqPrepMode) => void;
  cramFocusId: string | null;
  onClearCramFocus: () => void;
  selectedPyqId: string | null;
  onSelectPyq: (pyqId: string) => void;
  onRecordMcq: (question: PyqQuestion, selectedOptionIndex: number) => void;
  onSaveDraft: (pyqId: string, draft: string) => void;
  onRecordSubjectiveGrade: (
    question: PyqQuestion,
    draft: string,
    scoreOutOf: number | null,
    maxMarks: number
  ) => void;
  onSetStatus: (question: PyqQuestion, status: PyqStatus) => void;
  onUpdateActiveMock: (exam: ActiveMockExam | null) => void;
  onCompleteMockExam: (report: MockExamReport) => void;
  onUpdateMockHistoryReport: (report: MockExamReport) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenVisualizerTemplate: (templateId: string) => void;
}

export const PyqPrepView: React.FC<PyqPrepViewProps> = ({
  state,
  activeMode,
  onChangeMode,
  cramFocusId,
  onClearCramFocus,
  selectedPyqId,
  onSelectPyq,
  onRecordMcq,
  onSaveDraft,
  onRecordSubjectiveGrade,
  onSetStatus,
  onUpdateActiveMock,
  onCompleteMockExam,
  onUpdateMockHistoryReport,
  onOpenLesson,
  onOpenVisualizerTemplate,
}) => {
  const { lang, t } = useLanguage();
  const [filters, setFilters] = useState<PyqFilters>(DEFAULT_PYQ_FILTERS);
  const [showHighYieldPanel, setShowHighYieldPanel] = useState(true);
  const [mobileDetailOpen, setMobileDetailOpen] = useState(Boolean(selectedPyqId));

  // Per-question practice studio local state
  const [mcqChoice, setMcqChoice] = useState<number | null>(null);
  const [mcqChecked, setMcqChecked] = useState(false);
  const [showModelSolution, setShowModelSolution] = useState(false);
  const [draftText, setDraftText] = useState('');
  const [aiLoadingMode, setAiLoadingMode] = useState<'grade' | 'explain' | null>(null);
  const [aiResult, setAiResult] = useState<PyqAssistResponse | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const stats = useMemo(() => computePyqStats(state), [state]);
  const highYieldTopics = useMemo(() => computeHighYieldTopics(state), [state]);
  const filteredQuestions = useMemo(
    () => filterPyqs(MAKAUT_PYQS, filters, lang),
    [filters, lang]
  );

  // Resolve active question from selectedPyqId or first matching filtered item
  const activeQuestion: PyqQuestion | null = useMemo(() => {
    if (selectedPyqId) {
      const inFiltered = filteredQuestions.find((q) => q.id === selectedPyqId);
      if (inFiltered) return inFiltered;
    }
    return filteredQuestions[0] ?? null;
  }, [filteredQuestions, selectedPyqId]);

  const activeEntry = activeQuestion ? state.pyqProgress?.[activeQuestion.id] : undefined;

  // Sync studio inputs whenever active question changes
  useEffect(() => {
    if (!activeQuestion) return;
    const saved = state.pyqProgress?.[activeQuestion.id];
    setMcqChoice(saved?.selectedOptionIndex ?? null);
    setMcqChecked(Boolean(saved && saved.attempts > 0 && activeQuestion.group === 'A'));
    setDraftText(saved?.lastDraft ?? '');
    setShowModelSolution(false);
    setAiResult(null);
    setAiError(null);
    setAiLoadingMode(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeQuestion?.id]);

  // If parent deep-links a specific PYQ that might be hidden by current filters, reset filters so it's visible
  useEffect(() => {
    if (!selectedPyqId) return;
    const existsInFiltered = filteredQuestions.some((q) => q.id === selectedPyqId);
    if (!existsInFiltered) {
      setFilters(DEFAULT_PYQ_FILTERS);
    }
    setMobileDetailOpen(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPyqId]);

  const hasActiveFilters =
    filters.group !== 'ALL' ||
    filters.unit !== 0 ||
    filters.year !== null ||
    filters.highYieldOnly ||
    filters.misprintOnly ||
    filters.topicKey !== null ||
    filters.search.trim().length > 0;

  const handleSelectQuestion = (pyqId: string) => {
    onSelectPyq(pyqId);
    setMobileDetailOpen(true);
  };

  const handleCheckMcq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeQuestion || mcqChoice === null) return;
    onRecordMcq(activeQuestion, mcqChoice);
    setMcqChecked(true);
  };

  const handleAiAssist = async (mode: 'grade' | 'explain') => {
    if (!activeQuestion) return;
    if (mode === 'grade' && draftText.trim().length < 8) {
      setAiError(
        lang === 'bn'
          ? 'মূল্যায়নের আগে অন্তত একটি সংক্ষিপ্ত উত্তর, ধাপ বা C কোড লিখুন।'
          : lang === 'hinglish'
            ? 'Grade karwane se pehle kam se kam ek chhota explanation, trace ya C code likho.'
            : 'Write at least a brief explanation, trace, or C snippet before requesting AI grading.'
      );
      return;
    }

    setAiLoadingMode(mode);
    setAiError(null);

    try {
      const res = await fetch('/api/pyq-assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pyqId: activeQuestion.id,
          mode,
          language: lang,
          learnerAnswer: mode === 'grade' ? draftText.trim() : undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAiError(
          typeof data?.error === 'string'
            ? data.error
            : 'Unable to grade answer right now. Use the Model Solution below.'
        );
        return;
      }
      const typed = data as PyqAssistResponse;
      setAiResult(typed);
      onRecordSubjectiveGrade(
        activeQuestion,
        draftText,
        typed.scoreOutOf,
        typed.maxMarks
      );
    } catch {
      setAiError(
        lang === 'bn'
          ? 'নেটওয়ার্ক সমস্যার কারণে AI সার্ভিসে সংযোগ করা যায়নি। নিচের মডেল সমাধান দেখুন বা আবার চেষ্টা করুন।'
          : lang === 'hinglish'
            ? 'Network error ki wajah se AI grader connect nahi hua. Neeche Model Solution dekho ya phir try karo.'
            : 'Network error reaching the AI grader. Try again or inspect the verified Model Solution below.'
      );
    } finally {
      setAiLoadingMode(null);
    }
  };

  const activeLesson = activeQuestion ? getLessonById(activeQuestion.lessonId) : undefined;
  const activeLessonLoc = activeLesson ? getLocalizedLesson(activeLesson, lang) : null;

  const modeTabs: { id: PyqPrepMode; label: string }[] = [
    {
      id: 'bank',
      label:
        lang === 'bn'
          ? `PYQ ব্যাংক · ${stats.totalQuestions}`
          : lang === 'hinglish'
            ? `PYQ Bank · ${stats.totalQuestions}`
            : `PYQ Bank · ${stats.totalQuestions}`,
    },
    {
      id: 'mock',
      label:
        lang === 'bn'
          ? 'মক পরীক্ষা · ৭০ নম্বর'
          : lang === 'hinglish'
            ? 'Mock Exam · 70M'
            : 'Mock Exam · 70M',
    },
    {
      id: 'cram',
      label:
        lang === 'bn'
          ? 'Cram Sheet ও Big-O'
          : lang === 'hinglish'
            ? 'Cram Sheet & Big-O'
            : 'Cram Sheet & Big-O',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header + Exam Readiness Telemetry */}
      <header className="no-print space-y-5 pb-6 border-b border-slate-200">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-medium text-[#1D4ED8]">{t.pyq.eyebrow}</p>
            <h1 className="text-3xl font-semibold text-slate-900 tracking-tight">
              {t.pyq.title}
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
              {t.pyq.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span className="font-medium text-slate-500">{t.pyq.pdfSourcesLabel}</span>
            {PYQ_PDF_SOURCES.map((pdf) => (
              <a
                key={pdf.id}
                href={pdf.path}
                target="_blank"
                rel="noopener noreferrer"
                title={pdf.label}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-[#1D4ED8]" />
                <span>{pdf.shortLabel}</span>
              </a>
            ))}
          </div>
        </div>

        {/* 3-Way PYQ Prep Workspace Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200/80"
            role="tablist"
            aria-label="PYQ Prep workspace modes"
          >
            {modeTabs.map((tab) => {
              const isSelected = activeMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChangeMode(tab.id)}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Four Compact Readiness Metrics (shown in PYQ Bank mode) */}
        {activeMode === 'bank' && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-2">
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">{t.pyq.statMastered}</p>
              <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
                {stats.masteredCount} / {stats.totalQuestions}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">{t.pyq.statHighYield}</p>
              <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
                {stats.highYieldMastered} / {stats.highYieldTotal}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">{t.pyq.statGroupAAcc}</p>
              <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
                {stats.groupAAccuracyPct !== null ? `${stats.groupAAccuracyPct}%` : '—'}
              </p>
            </div>
            <div className="rounded-lg border border-amber-200/80 bg-amber-50/40 p-4">
              <p className="text-xs text-amber-900">{t.pyq.statMisprints}</p>
              <p className="mt-1 font-mono text-xl font-semibold text-amber-950 tabular-nums">
                {stats.misprintReviewed} / {stats.misprintTotal}
              </p>
            </div>
          </div>
        )}
      </header>

      {activeMode === 'mock' && (
        <MockExamView
          state={state}
          onUpdateActiveMock={onUpdateActiveMock}
          onCompleteMockExam={onCompleteMockExam}
          onUpdateHistoryReport={onUpdateMockHistoryReport}
          onOpenLesson={onOpenLesson}
        />
      )}

      {activeMode === 'cram' && (
        <CramSheetView
          focusId={cramFocusId}
          onClearFocus={onClearCramFocus}
          onOpenLesson={onOpenLesson}
          onOpenVisualizerTemplate={onOpenVisualizerTemplate}
          onPracticePyq={(pyqId) => {
            onSelectPyq(pyqId);
            onChangeMode('bank');
          }}
        />
      )}

      {activeMode === 'bank' && (
      <>
      {/* High-Yield Repeat Frequency & Unit Readiness Tracker */}
      <section aria-labelledby="high-yield-heading" className="rounded-lg border border-slate-200 bg-white">
        <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100">
          <div>
            <h2 id="high-yield-heading" className="text-base font-semibold text-slate-900">
              {t.pyq.highYieldTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.pyq.highYieldSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowHighYieldPanel((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
          >
            <span>{showHighYieldPanel ? t.pyq.hideHighYield : t.pyq.showHighYield}</span>
            {showHighYieldPanel ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {showHighYieldPanel && (
          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {highYieldTopics.slice(0, 6).map((topic) => {
              const isSelected = filters.topicKey === topic.topicKey;
              return (
                <button
                  key={topic.topicKey}
                  type="button"
                  onClick={() =>
                    setFilters((prev) => ({
                      ...prev,
                      topicKey: prev.topicKey === topic.topicKey ? null : topic.topicKey,
                    }))
                  }
                  className={`text-left rounded-lg border p-3.5 transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#1D4ED8] bg-[#EFF6FF]/50'
                      : 'border-slate-200 bg-slate-50/40 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2 text-xs text-slate-500 tabular-nums">
                    <span className="font-medium text-slate-600">
                      {t.units.unitWord} {topic.unit}
                    </span>
                    <span className="font-mono font-semibold text-[#1D4ED8]">
                      {t.pyq.appearancesLabel(topic.appearances)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900 truncate">
                    {topic.label[lang]}
                  </p>
                  <div className="mt-2.5 space-y-1">
                    <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 transition-all duration-300"
                        style={{ width: `${topic.masteryPct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 tabular-nums">
                      <span>
                        {topic.masteredCount}/{topic.questionCount} {t.pyq.masteredLabel}
                      </span>
                      <span>{topic.distinctYears.slice(0, 3).join(', ')}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Filter Bar */}
      <section aria-label="PYQ filters" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Group Tabs */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200/80"
            role="tablist"
            aria-label="Filter by MAKAUT exam group"
          >
            {(
              [
                { id: 'ALL', label: t.pyq.groupAll },
                { id: 'A', label: t.pyq.groupA },
                { id: 'B', label: t.pyq.groupB },
                { id: 'C', label: t.pyq.groupC },
              ] as { id: 'ALL' | PyqGroup; label: string }[]
            ).map((tab) => {
              const active = filters.group === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilters((prev) => ({ ...prev, group: tab.id }))}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-mono text-slate-500 tabular-nums">
            {t.pyq.matchingCount(filteredQuestions.length)}
          </span>
        </div>

        {/* Secondary Filters Row */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Unit selector */}
          <select
            aria-label="Filter by syllabus unit"
            value={filters.unit}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                unit: Number(e.target.value) as 0 | PyqUnit,
              }))
            }
            className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-[#1D4ED8] cursor-pointer"
          >
            <option value={0}>{t.units.allUnits}</option>
            <option value={1}>{t.units.unitWord} 1 · Intro & Searching</option>
            <option value={2}>{t.units.unitWord} 2 · Stacks & Queues</option>
            <option value={3}>{t.units.unitWord} 3 · Lists & Trees</option>
            <option value={4}>{t.units.unitWord} 4 · Sort, Hash & Graph</option>
          </select>

          {/* Exam Year selector */}
          <select
            aria-label="Filter by exam year"
            value={filters.year ?? ''}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                year: e.target.value ? Number(e.target.value) : null,
              }))
            }
            className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-[#1D4ED8] cursor-pointer font-mono tabular-nums"
          >
            <option value="">{t.pyq.allYears}</option>
            {ALL_PYQ_YEARS.map((yr) => (
              <option key={yr} value={yr}>
                MAKAUT {yr}
              </option>
            ))}
          </select>

          {/* High-Yield Toggle */}
          <button
            type="button"
            aria-pressed={filters.highYieldOnly}
            onClick={() =>
              setFilters((prev) => ({ ...prev, highYieldOnly: !prev.highYieldOnly }))
            }
            className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              filters.highYieldOnly
                ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t.pyq.highYieldToggle}
          </button>

          {/* Misprint Guard Toggle */}
          <button
            type="button"
            aria-pressed={filters.misprintOnly}
            onClick={() =>
              setFilters((prev) => ({ ...prev, misprintOnly: !prev.misprintOnly }))
            }
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              filters.misprintOnly
                ? 'border-amber-400 bg-amber-50 text-amber-950'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
            <span>{t.pyq.misprintToggle}</span>
          </button>

          {/* Search input */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={filters.search}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, search: e.target.value }))
              }
              placeholder={t.pyq.searchPlaceholder}
              className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => setFilters(DEFAULT_PYQ_FILTERS)}
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.pyq.resetFilters}</span>
            </button>
          )}
        </div>
      </section>

      {/* Main Split Workspace */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-10 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900">{t.pyq.emptyFilterTitle}</p>
          <p className="text-sm text-slate-600 max-w-md mx-auto">{t.pyq.emptyFilterDesc}</p>
          <button
            type="button"
            onClick={() => setFilters(DEFAULT_PYQ_FILTERS)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-[#0F172A] text-white hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.pyq.resetFilters}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Question Bank List */}
          <div
            className={`lg:col-span-5 space-y-2 ${
              mobileDetailOpen ? 'hidden lg:block' : 'block'
            }`}
          >
            <div className="rounded-lg border border-slate-200 bg-white divide-y divide-slate-200 lg:max-h-[78vh] lg:overflow-y-auto">
              {filteredQuestions.map((q) => {
                const isSelected = activeQuestion?.id === q.id;
                const entry = state.pyqProgress?.[q.id];
                const status = entry?.status ?? 'unseen';
                const highYield = isHighYieldPyq(q);

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleSelectQuestion(q.id)}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`w-full text-left p-4 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#EFF6FF]/60 border-l-2 border-l-[#1D4ED8]'
                        : 'hover:bg-slate-50 border-l-2 border-l-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-slate-500">
                      <span>
                        Group {q.group} · {t.pyq.marksShort(q.marks)} · U{q.unit} ·{' '}
                        <span className={highYield ? 'text-[#1D4ED8] font-semibold' : ''}>
                          {t.pyq.repeatedTimes(q.years.length)}
                        </span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 shrink-0">
                        {q.organizerCorrection && (
                          <ShieldAlert
                            className="w-3.5 h-3.5 text-amber-700"
                            aria-label="Organizer Misprint Guard"
                          />
                        )}
                        {status === 'mastered' && (
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-emerald-700"
                            aria-label={t.pyq.masteredLabel}
                          />
                        )}
                        {status === 'needs_review' && (
                          <Flag
                            className="w-3.5 h-3.5 text-amber-700"
                            aria-label={t.pyq.needsReviewLabel}
                          />
                        )}
                      </span>
                    </div>

                    <p className="mt-1.5 text-sm font-medium text-slate-900 line-clamp-2 leading-snug">
                      {q.prompt[lang]}
                    </p>

                    <p className="mt-1.5 text-[11px] text-slate-500 truncate font-mono tabular-nums">
                      {q.topicLabel[lang]} · {q.years.slice(-4).join(', ')}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Practice Studio */}
          {activeQuestion && (
            <div
              className={`lg:col-span-7 space-y-5 ${
                mobileDetailOpen ? 'block' : 'hidden lg:block'
              }`}
            >
              {/* Mobile back button */}
              <button
                type="button"
                onClick={() => setMobileDetailOpen(false)}
                className="lg:hidden inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t.pyq.backToList}</span>
              </button>

              <article className="rounded-lg border border-slate-200 bg-white p-5 sm:p-7 space-y-6">
                {/* Question Metadata Header (Zero-pill typographic strip) */}
                <header className="space-y-2.5 pb-4 border-b border-slate-200">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums text-slate-500">
                    <span>
                      <strong className="text-slate-900 font-semibold">
                        Group {activeQuestion.group}
                      </strong>{' '}
                      · {t.pyq.marksShort(activeQuestion.marks)} · {t.units.unitWord}{' '}
                      {activeQuestion.unit} ·{' '}
                      <span className="text-[#1D4ED8] font-semibold">
                        {t.pyq.repeatedTimes(activeQuestion.years.length)}
                      </span>
                    </span>

                    <span
                      className={`font-sans font-medium ${
                        activeEntry?.status === 'mastered'
                          ? 'text-emerald-700'
                          : activeEntry?.status === 'needs_review'
                            ? 'text-amber-800'
                            : 'text-slate-400'
                      }`}
                    >
                      {activeEntry?.status === 'mastered'
                        ? t.pyq.masteredLabel
                        : activeEntry?.status === 'needs_review'
                          ? t.pyq.needsReviewLabel
                          : t.pyq.unseenLabel}
                      {activeEntry?.bestScore !== undefined && activeQuestion.group !== 'A'
                        ? ` (${activeEntry.bestScore}/${activeQuestion.marks})`
                        : ''}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-semibold text-slate-900 leading-snug whitespace-pre-line">
                    {activeQuestion.prompt[lang]}
                  </h2>

                  <p className="text-xs text-slate-500 font-mono tabular-nums">
                    MAKAUT Years: {activeQuestion.years.join(', ')} · {activeQuestion.sourceRef}
                  </p>
                </header>

                {activeQuestion.codeSnippet && (
                  <CodeBlock code={activeQuestion.codeSnippet} />
                )}

                {/* GROUP A: Interactive 1-Mark MCQ Flow */}
                {activeQuestion.group === 'A' && activeQuestion.options && (
                  <form onSubmit={handleCheckMcq} className="space-y-4">
                    {activeQuestion.organizerCorrection && !mcqChecked && (
                      <div className="rounded-lg border border-amber-200 bg-amber-50/50 px-3.5 py-2.5 flex items-center gap-2 text-xs text-amber-950">
                        <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
                        <span>
                          {lang === 'bn'
                            ? 'Exam Misprint Guard সক্রিয়: আগে নিজে উত্তর দিন, তারপর Organizer বইয়ের ভুল-উত্তর সংশোধন দেখুন।'
                            : lang === 'hinglish'
                              ? 'Exam Misprint Guard active: pehle khud attempt karo, check karne ke baad Organizer ka printed typo dikhega.'
                              : 'Exam Misprint Guard attached: attempt the MCQ first to see the Organizer answer-key correction.'}
                        </span>
                      </div>
                    )}

                    <fieldset className="space-y-2">
                      <legend className="sr-only">MAKAUT Group A options</legend>
                      {activeQuestion.options.map((opt, idx) => {
                        const selected = mcqChoice === idx;
                        const isRight = activeQuestion.correctOptionIndex === idx;
                        let style = 'border-slate-200 bg-white hover:bg-slate-50';
                        if (mcqChecked) {
                          if (isRight) {
                            style = 'border-emerald-300 bg-emerald-50/60';
                          } else if (selected && !isRight) {
                            style = 'border-rose-300 bg-rose-50/60';
                          }
                        } else if (selected) {
                          style = 'border-[#1D4ED8] bg-[#EFF6FF]/60';
                        }

                        return (
                          <label
                            key={opt.label}
                            className={`flex items-start gap-3 p-3.5 rounded-lg border transition-colors cursor-pointer ${style}`}
                          >
                            <input
                              type="radio"
                              name={`pyq-mcq-${activeQuestion.id}`}
                              checked={selected}
                              onChange={() => {
                                setMcqChoice(idx);
                                setMcqChecked(false);
                              }}
                              className="mt-1 h-4 w-4 accent-[#1D4ED8] shrink-0"
                            />
                            <span className="text-sm text-slate-900 leading-relaxed">
                              <span className="font-mono font-semibold text-slate-500 mr-2">
                                ({opt.label})
                              </span>
                              {opt.text}
                            </span>
                          </label>
                        );
                      })}
                    </fieldset>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="submit"
                        disabled={mcqChoice === null}
                        className="px-4 py-2 text-sm font-medium rounded-lg bg-[#0F172A] text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        {t.pyq.checkMcqBtn}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAiAssist('explain')}
                        disabled={aiLoadingMode !== null}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#1D4ED8]" />
                        <span>{t.pyq.explainAiBtn}</span>
                      </button>
                    </div>

                    {mcqChecked && (
                      <div
                        role="status"
                        aria-live="polite"
                        className={`rounded-lg border p-4 space-y-2 ${
                          mcqChoice === activeQuestion.correctOptionIndex
                            ? 'border-emerald-200 bg-emerald-50/50'
                            : 'border-rose-200 bg-rose-50/50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {mcqChoice === activeQuestion.correctOptionIndex ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                          ) : (
                            <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" />
                          )}
                          <span
                            className={`text-sm font-semibold ${
                              mcqChoice === activeQuestion.correctOptionIndex
                                ? 'text-emerald-900'
                                : 'text-rose-900'
                            }`}
                          >
                            {mcqChoice === activeQuestion.correctOptionIndex
                              ? t.pyq.correctMcq
                              : t.pyq.incorrectMcq}
                          </span>
                        </div>
                        <p className="text-sm text-slate-800 leading-relaxed">
                          {activeQuestion.modelAnswerSummary[lang]}
                        </p>
                      </div>
                    )}
                  </form>
                )}

                {/* GROUP B & C: Subjective Exam Answer Composer + AI Grader */}
                {activeQuestion.group !== 'A' && (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={`pyq-answer-${activeQuestion.id}`}
                          className="text-xs font-semibold text-slate-700"
                        >
                          {t.pyq.yourAnswerLabel}
                        </label>
                        <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                          {t.pyq.charCount(draftText.length, 3000)}
                        </span>
                      </div>
                      <textarea
                        id={`pyq-answer-${activeQuestion.id}`}
                        rows={7}
                        maxLength={3000}
                        value={draftText}
                        onChange={(e) => {
                          setDraftText(e.target.value);
                          onSaveDraft(activeQuestion.id, e.target.value);
                          setAiError(null);
                        }}
                        placeholder={t.pyq.answerPlaceholder}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 leading-relaxed focus:outline-none focus:border-[#1D4ED8] font-sans"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleAiAssist('grade')}
                        disabled={aiLoadingMode !== null}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] disabled:opacity-50 transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>{t.pyq.gradeAiBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAiAssist('explain')}
                        disabled={aiLoadingMode !== null}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition-colors cursor-pointer"
                      >
                        <span>{t.pyq.explainAiBtn}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* AI Loading State */}
                {aiLoadingMode && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2.5 animate-pulse"
                  >
                    <p className="text-xs font-medium text-[#1D4ED8]">
                      {aiLoadingMode === 'grade' ? t.pyq.gradingBusy : t.pyq.explainingBusy}
                    </p>
                    <div className="h-3 w-3/4 rounded bg-slate-200" />
                    <div className="h-3 w-1/2 rounded bg-slate-200" />
                  </div>
                )}

                {/* AI Error Recovery Banner */}
                {aiError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-rose-200 bg-rose-50/60 p-3.5 flex items-start gap-2.5 text-xs text-rose-900"
                  >
                    <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{aiError}</span>
                  </div>
                )}

                {/* Structured AI Rubric Evaluation / Step-by-Step Walkthrough */}
                {aiResult && (
                  <section
                    aria-label="AI Evaluation"
                    className="rounded-lg border border-blue-200 bg-[#EFF6FF]/40 p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-blue-200/70">
                      <h3 className="text-sm font-semibold text-slate-900">
                        {aiResult.scoreOutOf !== null
                          ? t.pyq.aiResultHeading
                          : t.pyq.aiWalkthroughHeading}
                      </h3>
                      <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
                        {aiResult.scoreOutOf !== null && (
                          <span className="font-semibold text-[#1D4ED8] text-sm">
                            {aiResult.scoreOutOf} / {aiResult.maxMarks}
                          </span>
                        )}
                        <span className="text-slate-600 font-sans font-medium">
                          · {t.pyq.verdicts[aiResult.verdict]}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      {aiResult.strengths.length > 0 && (
                        <div className="space-y-1.5">
                          <p className="font-semibold text-emerald-800">{t.pyq.aiStrengths}</p>
                          <ul className="space-y-1 list-disc pl-4 text-slate-700 leading-relaxed">
                            {aiResult.strengths.map((s, idx) => (
                              <li key={idx}>{s}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {aiResult.missingPoints.length > 0 && (
                        <div className="space-y-1.5">
                          <p className="font-semibold text-rose-800">
                            {aiResult.scoreOutOf !== null ? t.pyq.aiMissing : t.pyq.aiPitfalls}
                          </p>
                          <ul className="space-y-1 list-disc pl-4 text-slate-700 leading-relaxed">
                            {aiResult.missingPoints.map((m, idx) => (
                              <li key={idx}>{m}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="space-y-1.5 text-sm">
                      <p className="text-xs font-semibold text-slate-700">
                        {t.pyq.aiStepFeedback}
                      </p>
                      <p className="text-slate-800 leading-relaxed whitespace-pre-line">
                        {aiResult.stepByStepFeedback}
                      </p>
                    </div>

                    <div className="rounded-md border border-slate-200 bg-white p-3.5 space-y-1">
                      <p className="text-xs font-semibold text-slate-700">{t.pyq.aiOutline}</p>
                      <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                        {aiResult.modelAnswerOutline}
                      </p>
                    </div>

                    <p className="text-xs text-slate-700">
                      <strong className="text-slate-900">{t.pyq.aiExamTip}:</strong>{' '}
                      {aiResult.examTip}
                    </p>
                  </section>
                )}

                {/* Exam Misprint Guard Callout (Always visible on Group B/C or after checking/opening solution on Group A) */}
                {activeQuestion.organizerCorrection &&
                  (activeQuestion.group !== 'A' || mcqChecked || showModelSolution) && (
                    <aside
                      aria-label={t.pyq.misprintGuardTitle}
                      className="rounded-lg border border-amber-300 bg-[#FFFBEB] p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <ShieldAlert className="w-4 h-4 text-amber-800 shrink-0" />
                          <h3 className="text-xs font-semibold text-amber-950">
                            {t.pyq.misprintGuardTitle}
                          </h3>
                        </div>
                        <span className="text-[11px] font-mono text-amber-800">
                          {activeQuestion.organizerCorrection.citation}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                        <div className="rounded-md border border-amber-200/80 bg-white/80 p-2.5">
                          <p className="font-medium text-rose-800">{t.pyq.misprintPrinted}</p>
                          <p className="mt-0.5 text-slate-800">
                            {activeQuestion.organizerCorrection.printedAnswer[lang]}
                          </p>
                        </div>
                        <div className="rounded-md border border-emerald-200 bg-white/80 p-2.5">
                          <p className="font-medium text-emerald-800">
                            {t.pyq.misprintVerified}
                          </p>
                          <p className="mt-0.5 text-slate-900 font-medium">
                            {activeQuestion.organizerCorrection.verifiedAnswer[lang]}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs leading-relaxed text-amber-950">
                        {activeQuestion.organizerCorrection.explanation[lang]}
                      </p>
                    </aside>
                  )}

                {/* Toggleable Verified Model Solution & Marking Scheme */}
                <div className="pt-2 border-t border-slate-200 space-y-4">
                  <button
                    type="button"
                    onClick={() => setShowModelSolution((v) => !v)}
                    aria-expanded={showModelSolution}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                  >
                    <span>
                      {showModelSolution
                        ? t.pyq.hideModelSolution
                        : t.pyq.showModelSolution}
                    </span>
                    {showModelSolution ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  {showModelSolution && (
                    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wide">
                            {t.pyq.modelSolutionHeading}
                          </h3>
                          {activeQuestion.complexityNote && (
                            <span className="text-xs font-mono text-[#1D4ED8]">
                              {activeQuestion.complexityNote}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-800 leading-relaxed">
                          {activeQuestion.modelAnswerSummary[lang]}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold text-slate-700">
                          {t.pyq.workedStepsHeading}
                        </p>
                        <ol className="space-y-1.5 list-decimal pl-5 text-sm text-slate-800 leading-relaxed">
                          {activeQuestion.workedSteps[lang].map((stepText, idx) => (
                            <li key={idx}>{stepText}</li>
                          ))}
                        </ol>
                      </div>

                      {activeQuestion.cCodeSolution && (
                        <div className="space-y-1.5">
                          <p className="text-xs font-semibold text-slate-700">
                            {t.pyq.cSolutionHeading}
                          </p>
                          <CodeBlock code={activeQuestion.cCodeSolution} />
                        </div>
                      )}

                      <div className="space-y-1.5 pt-2 border-t border-slate-200/80">
                        <p className="text-xs font-semibold text-slate-700">
                          {t.pyq.rubricHeading} ({activeQuestion.marks}M)
                        </p>
                        <ul className="space-y-1 list-disc pl-5 text-xs text-slate-700">
                          {activeQuestion.rubricPoints.map((pt, idx) => (
                            <li key={idx}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mastery Controls + Concept Deep-Links Footer */}
                <footer className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSetStatus(activeQuestion, 'mastered')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        activeEntry?.status === 'mastered'
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{t.pyq.markMasteredBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onSetStatus(activeQuestion, 'needs_review')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        activeEntry?.status === 'needs_review'
                          ? 'border-amber-300 bg-amber-50 text-amber-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" />
                      <span>{t.pyq.flagRevisionBtn}</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    {activeLessonLoc && (
                      <button
                        type="button"
                        onClick={() => onOpenLesson(activeQuestion.lessonId)}
                        className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>
                          {t.pyq.openLessonBtn}: {activeLessonLoc.shortTitle}
                        </span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}

                    {activeQuestion.visualizerId && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenVisualizerTemplate(activeQuestion.visualizerId!)
                        }
                        className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-slate-900 hover:underline cursor-pointer"
                      >
                        <PlayCircle className="w-3.5 h-3.5 text-[#1D4ED8]" />
                        <span>{t.pyq.openVisualizerBtn}</span>
                      </button>
                    )}
                  </div>
                </footer>
              </article>
            </div>
          )}
        </div>
      )}
      </>
      )}
    </div>
  );
};
