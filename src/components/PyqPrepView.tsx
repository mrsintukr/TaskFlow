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
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';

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
      <header className="no-print space-y-5 pb-6 border-b border-border">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-medium text-primary">{t.pyq.eyebrow}</p>
            <h1 className="text-3xl font-semibold text-foreground tracking-tight">
              {t.pyq.title}
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
              {t.pyq.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="font-medium text-muted-foreground">{t.pyq.pdfSourcesLabel}</span>
            {PYQ_PDF_SOURCES.map((pdf) => (
              <a
                key={pdf.id}
                href={pdf.path}
                target="_blank"
                rel="noopener noreferrer"
                title={pdf.label}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-border bg-card text-foreground hover:bg-muted transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-primary" />
                <span>{pdf.shortLabel}</span>
              </a>
            ))}
          </div>
        </div>

        {/* 3-Way PYQ Prep Workspace Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <Tabs
            value={activeMode}
            onValueChange={(val) => onChangeMode(val as PyqPrepMode)}
          >
            <TabsList>
              {modeTabs.map((tab) => (
                <TabsTrigger key={tab.id} value={tab.id}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Four Compact Readiness Metrics (shown in PYQ Bank mode) */}
        {activeMode === 'bank' && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 pt-2">
            <Card size="sm">
              <CardContent className="space-y-1">
                <p className="text-xs text-muted-foreground">{t.pyq.statMastered}</p>
                <p className="font-mono text-xl font-semibold text-foreground tabular-nums">
                  {stats.masteredCount} / {stats.totalQuestions}
                </p>
              </CardContent>
            </Card>
            <Card size="sm">
              <CardContent className="space-y-1">
                <p className="text-xs text-muted-foreground">{t.pyq.statHighYield}</p>
                <p className="font-mono text-xl font-semibold text-foreground tabular-nums">
                  {stats.highYieldMastered} / {stats.highYieldTotal}
                </p>
              </CardContent>
            </Card>
            <Card size="sm">
              <CardContent className="space-y-1">
                <p className="text-xs text-muted-foreground">{t.pyq.statGroupAAcc}</p>
                <p className="font-mono text-xl font-semibold text-foreground tabular-nums">
                  {stats.groupAAccuracyPct !== null ? `${stats.groupAAccuracyPct}%` : '—'}
                </p>
              </CardContent>
            </Card>
            <Card size="sm" className="border-amber-500/35 bg-amber-500/5">
              <CardContent className="space-y-1">
                <p className="text-xs text-amber-800 dark:text-amber-300">{t.pyq.statMisprints}</p>
                <p className="font-mono text-xl font-semibold text-amber-900 dark:text-amber-200 tabular-nums">
                  {stats.misprintReviewed} / {stats.misprintTotal}
                </p>
              </CardContent>
            </Card>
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
      <Card className="py-0 gap-0">
        <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-border">
          <div>
            <h2 id="high-yield-heading" className="text-base font-semibold text-foreground">
              {t.pyq.highYieldTitle}
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">{t.pyq.highYieldSubtitle}</p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShowHighYieldPanel((v) => !v)}
          >
            <span>{showHighYieldPanel ? t.pyq.hideHighYield : t.pyq.showHighYield}</span>
            {showHighYieldPanel ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </Button>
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
                      ? 'border-primary bg-primary/10'
                      : 'border-border bg-muted/30 hover:bg-muted/60'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2 text-xs text-muted-foreground tabular-nums">
                    <span className="font-medium">
                      {t.units.unitWord} {topic.unit}
                    </span>
                    <span className="font-mono font-semibold text-primary">
                      {t.pyq.appearancesLabel(topic.appearances)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-foreground truncate">
                    {topic.label[lang]}
                  </p>
                  <div className="mt-2.5 space-y-1.5">
                    <Progress
                      value={topic.masteryPct}
                      className="[&_[data-slot=progress-track]]:h-1.5"
                    />
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground tabular-nums">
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
      </Card>

      {/* Filter Bar */}
      <section aria-label="PYQ filters" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Group Tabs */}
          <Tabs
            value={filters.group}
            onValueChange={(val) =>
              setFilters((prev) => ({ ...prev, group: val as 'ALL' | PyqGroup }))
            }
          >
            <TabsList>
              <TabsTrigger value="ALL">{t.pyq.groupAll}</TabsTrigger>
              <TabsTrigger value="A">{t.pyq.groupA}</TabsTrigger>
              <TabsTrigger value="B">{t.pyq.groupB}</TabsTrigger>
              <TabsTrigger value="C">{t.pyq.groupC}</TabsTrigger>
            </TabsList>
          </Tabs>

          <span className="text-xs font-mono text-muted-foreground tabular-nums">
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
            className="h-8 px-2.5 text-xs font-medium rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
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
            className="h-8 px-2.5 text-xs font-medium rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer font-mono tabular-nums"
          >
            <option value="">{t.pyq.allYears}</option>
            {ALL_PYQ_YEARS.map((yr) => (
              <option key={yr} value={yr}>
                MAKAUT {yr}
              </option>
            ))}
          </select>

          {/* High-Yield Toggle */}
          <Button
            type="button"
            size="sm"
            variant={filters.highYieldOnly ? 'default' : 'outline'}
            aria-pressed={filters.highYieldOnly}
            onClick={() =>
              setFilters((prev) => ({ ...prev, highYieldOnly: !prev.highYieldOnly }))
            }
          >
            {t.pyq.highYieldToggle}
          </Button>

          {/* Misprint Guard Toggle */}
          <Button
            type="button"
            size="sm"
            variant={filters.misprintOnly ? 'secondary' : 'outline'}
            aria-pressed={filters.misprintOnly}
            onClick={() =>
              setFilters((prev) => ({ ...prev, misprintOnly: !prev.misprintOnly }))
            }
            className={
              filters.misprintOnly
                ? 'border-amber-500/50 bg-amber-500/15 text-amber-900 dark:text-amber-200 hover:bg-amber-500/20'
                : ''
            }
          >
            <ShieldAlert className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>{t.pyq.misprintToggle}</span>
          </Button>

          {/* Search input */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <Input
              type="search"
              value={filters.search}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, search: e.target.value }))
              }
              placeholder={t.pyq.searchPlaceholder}
              className="pl-8 h-8 text-xs"
            />
          </div>

          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setFilters(DEFAULT_PYQ_FILTERS)}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.pyq.resetFilters}</span>
            </Button>
          )}
        </div>
      </section>

      {/* Main Split Workspace */}
      {filteredQuestions.length === 0 ? (
        <Card>
          <CardContent className="p-10 text-center space-y-3">
            <p className="text-base font-semibold text-foreground">{t.pyq.emptyFilterTitle}</p>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">{t.pyq.emptyFilterDesc}</p>
            <Button
              type="button"
              size="sm"
              onClick={() => setFilters(DEFAULT_PYQ_FILTERS)}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.pyq.resetFilters}</span>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Question Bank List */}
          <div
            className={`lg:col-span-5 space-y-2 ${
              mobileDetailOpen ? 'hidden lg:block' : 'block'
            }`}
          >
            <Card className="py-0 gap-0 divide-y divide-border lg:max-h-[78vh] lg:overflow-y-auto overflow-hidden">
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
                        ? 'bg-primary/10 border-l-2 border-l-primary'
                        : 'hover:bg-muted/50 border-l-2 border-l-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-muted-foreground">
                      <span>
                        Group {q.group} · {t.pyq.marksShort(q.marks)} · U{q.unit} ·{' '}
                        <span className={highYield ? 'text-primary font-semibold' : ''}>
                          {t.pyq.repeatedTimes(q.years.length)}
                        </span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 shrink-0">
                        {q.organizerCorrection && (
                          <ShieldAlert
                            className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400"
                            aria-label="Organizer Misprint Guard"
                          />
                        )}
                        {status === 'mastered' && (
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"
                            aria-label={t.pyq.masteredLabel}
                          />
                        )}
                        {status === 'needs_review' && (
                          <Flag
                            className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400"
                            aria-label={t.pyq.needsReviewLabel}
                          />
                        )}
                      </span>
                    </div>

                    <p className="mt-1.5 text-sm font-medium text-foreground line-clamp-2 leading-snug">
                      {q.prompt[lang]}
                    </p>

                    <p className="mt-1.5 text-[11px] text-muted-foreground truncate font-mono tabular-nums">
                      {q.topicLabel[lang]} · {q.years.slice(-4).join(', ')}
                    </p>
                  </button>
                );
              })}
            </Card>
          </div>

          {/* Right Column: Practice Studio */}
          {activeQuestion && (
            <div
              className={`lg:col-span-7 space-y-5 ${
                mobileDetailOpen ? 'block' : 'hidden lg:block'
              }`}
            >
              {/* Mobile back button */}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setMobileDetailOpen(false)}
                className="lg:hidden"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t.pyq.backToList}</span>
              </Button>

              <Card>
                {/* Question Metadata Header */}
                <CardHeader className="space-y-2.5 pb-4 border-b border-border">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums text-muted-foreground">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary" className="font-mono text-[11px]">
                        Group {activeQuestion.group} · {t.pyq.marksShort(activeQuestion.marks)}
                      </Badge>
                      <span>
                        {t.units.unitWord} {activeQuestion.unit}
                      </span>
                      <span>·</span>
                      <span className="text-primary font-semibold">
                        {t.pyq.repeatedTimes(activeQuestion.years.length)}
                      </span>
                    </div>

                    <Badge
                      variant={
                        activeEntry?.status === 'mastered'
                          ? 'secondary'
                          : activeEntry?.status === 'needs_review'
                            ? 'outline'
                            : 'outline'
                      }
                      className={
                        activeEntry?.status === 'mastered'
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                          : activeEntry?.status === 'needs_review'
                            ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30'
                            : 'text-muted-foreground'
                      }
                    >
                      {activeEntry?.status === 'mastered'
                        ? t.pyq.masteredLabel
                        : activeEntry?.status === 'needs_review'
                          ? t.pyq.needsReviewLabel
                          : t.pyq.unseenLabel}
                      {activeEntry?.bestScore !== undefined && activeQuestion.group !== 'A'
                        ? ` (${activeEntry.bestScore}/${activeQuestion.marks})`
                        : ''}
                    </Badge>
                  </div>

                  <CardTitle className="text-lg sm:text-xl font-semibold leading-snug whitespace-pre-line">
                    {activeQuestion.prompt[lang]}
                  </CardTitle>

                  <CardDescription className="text-xs font-mono tabular-nums">
                    MAKAUT Years: {activeQuestion.years.join(', ')} · {activeQuestion.sourceRef}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  {activeQuestion.codeSnippet && (
                    <CodeBlock code={activeQuestion.codeSnippet} />
                  )}

                  {/* GROUP A: Interactive 1-Mark MCQ Flow */}
                  {activeQuestion.group === 'A' && activeQuestion.options && (
                    <form onSubmit={handleCheckMcq} className="space-y-4">
                      {activeQuestion.organizerCorrection && !mcqChecked && (
                        <Alert className="border-amber-500/35 bg-amber-500/10 text-amber-900 dark:text-amber-200">
                          <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                          <AlertDescription className="text-xs text-amber-900 dark:text-amber-200">
                            {lang === 'bn'
                              ? 'Exam Misprint Guard সক্রিয়: আগে নিজে উত্তর দিন, তারপর Organizer বইয়ের ভুল-উত্তর সংশোধন দেখুন।'
                              : lang === 'hinglish'
                                ? 'Exam Misprint Guard active: pehle khud attempt karo, check karne ke baad Organizer ka printed typo dikhega.'
                                : 'Exam Misprint Guard attached: attempt the MCQ first to see the Organizer answer-key correction.'}
                          </AlertDescription>
                        </Alert>
                      )}

                      <RadioGroup
                        value={mcqChoice !== null ? String(mcqChoice) : ''}
                        onValueChange={(val) => {
                          setMcqChoice(Number(val));
                          setMcqChecked(false);
                        }}
                        className="space-y-2"
                        aria-label="MAKAUT Group A options"
                      >
                        {activeQuestion.options.map((opt, idx) => {
                          const selected = mcqChoice === idx;
                          const isRight = activeQuestion.correctOptionIndex === idx;
                          const itemId = `pyq-mcq-${activeQuestion.id}-${idx}`;
                          let style = 'border-border bg-card hover:bg-muted/50';
                          if (mcqChecked) {
                            if (isRight) {
                              style = 'border-emerald-500/50 bg-emerald-500/10';
                            } else if (selected && !isRight) {
                              style = 'border-destructive/50 bg-destructive/10';
                            }
                          } else if (selected) {
                            style = 'border-primary bg-primary/10';
                          }

                          return (
                            <Label
                              key={opt.label}
                              htmlFor={itemId}
                              className={`flex items-start gap-3 p-3.5 rounded-lg border transition-colors cursor-pointer font-normal ${style}`}
                            >
                              <RadioGroupItem
                                id={itemId}
                                value={String(idx)}
                                className="mt-0.5 shrink-0"
                              />
                              <span className="text-sm text-foreground leading-relaxed">
                                <span className="font-mono font-semibold text-muted-foreground mr-2">
                                  ({opt.label})
                                </span>
                                {opt.text}
                              </span>
                            </Label>
                          );
                        })}
                      </RadioGroup>

                      <div className="flex flex-wrap items-center gap-3">
                        <Button
                          type="submit"
                          disabled={mcqChoice === null}
                        >
                          {t.pyq.checkMcqBtn}
                        </Button>

                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleAiAssist('explain')}
                          disabled={aiLoadingMode !== null}
                        >
                          <Sparkles className="w-3.5 h-3.5 text-primary" />
                          <span>{t.pyq.explainAiBtn}</span>
                        </Button>
                      </div>

                      {mcqChecked && (
                        <Alert
                          variant={
                            mcqChoice === activeQuestion.correctOptionIndex
                              ? 'default'
                              : 'destructive'
                          }
                          className={
                            mcqChoice === activeQuestion.correctOptionIndex
                              ? 'border-emerald-500/40 bg-emerald-500/10'
                              : ''
                          }
                        >
                          {mcqChoice === activeQuestion.correctOptionIndex ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <AlertCircle className="h-4 w-4" />
                          )}
                          <AlertTitle
                            className={
                              mcqChoice === activeQuestion.correctOptionIndex
                                ? 'text-emerald-800 dark:text-emerald-300'
                                : ''
                            }
                          >
                            {mcqChoice === activeQuestion.correctOptionIndex
                              ? t.pyq.correctMcq
                              : t.pyq.incorrectMcq}
                          </AlertTitle>
                          <AlertDescription className="text-foreground/90 leading-relaxed">
                            {activeQuestion.modelAnswerSummary[lang]}
                          </AlertDescription>
                        </Alert>
                      )}
                    </form>
                  )}

                  {/* GROUP B & C: Subjective Exam Answer Composer + AI Grader */}
                  {activeQuestion.group !== 'A' && (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <Label
                            htmlFor={`pyq-answer-${activeQuestion.id}`}
                            className="text-xs font-semibold"
                          >
                            {t.pyq.yourAnswerLabel}
                          </Label>
                          <span className="text-[11px] font-mono text-muted-foreground tabular-nums">
                            {t.pyq.charCount(draftText.length, 3000)}
                          </span>
                        </div>
                        <Textarea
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
                          className="leading-relaxed"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <Button
                          type="button"
                          onClick={() => handleAiAssist('grade')}
                          disabled={aiLoadingMode !== null}
                        >
                          <Sparkles className="w-4 h-4" />
                          <span>{t.pyq.gradeAiBtn}</span>
                        </Button>

                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => handleAiAssist('explain')}
                          disabled={aiLoadingMode !== null}
                        >
                          <span>{t.pyq.explainAiBtn}</span>
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* AI Loading State */}
                  {aiLoadingMode && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="rounded-lg border border-border bg-muted/50 p-4 space-y-2.5 animate-pulse"
                    >
                      <p className="text-xs font-medium text-primary">
                        {aiLoadingMode === 'grade' ? t.pyq.gradingBusy : t.pyq.explainingBusy}
                      </p>
                      <div className="h-3 w-3/4 rounded bg-muted" />
                      <div className="h-3 w-1/2 rounded bg-muted" />
                    </div>
                  )}

                  {/* AI Error Recovery Banner */}
                  {aiError && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription className="text-xs leading-relaxed">
                        {aiError}
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* Structured AI Rubric Evaluation / Step-by-Step Walkthrough */}
                  {aiResult && (
                    <Card
                      aria-label="AI Evaluation"
                      className="border-primary/30 bg-primary/5"
                      size="sm"
                    >
                      <CardContent className="space-y-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-primary/20">
                          <h3 className="text-sm font-semibold text-foreground">
                            {aiResult.scoreOutOf !== null
                              ? t.pyq.aiResultHeading
                              : t.pyq.aiWalkthroughHeading}
                          </h3>
                          <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
                            {aiResult.scoreOutOf !== null && (
                              <span className="font-semibold text-primary text-sm">
                                {aiResult.scoreOutOf} / {aiResult.maxMarks}
                              </span>
                            )}
                            <Badge variant="secondary" className="font-sans">
                              {t.pyq.verdicts[aiResult.verdict]}
                            </Badge>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                          {aiResult.strengths.length > 0 && (
                            <div className="space-y-1.5">
                              <p className="font-semibold text-emerald-700 dark:text-emerald-400">
                                {t.pyq.aiStrengths}
                              </p>
                              <ul className="space-y-1 list-disc pl-4 text-foreground/85 leading-relaxed">
                                {aiResult.strengths.map((s, idx) => (
                                  <li key={idx}>{s}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {aiResult.missingPoints.length > 0 && (
                            <div className="space-y-1.5">
                              <p className="font-semibold text-destructive">
                                {aiResult.scoreOutOf !== null ? t.pyq.aiMissing : t.pyq.aiPitfalls}
                              </p>
                              <ul className="space-y-1 list-disc pl-4 text-foreground/85 leading-relaxed">
                                {aiResult.missingPoints.map((m, idx) => (
                                  <li key={idx}>{m}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        <div className="space-y-1.5 text-sm">
                          <p className="text-xs font-semibold text-muted-foreground">
                            {t.pyq.aiStepFeedback}
                          </p>
                          <p className="text-foreground leading-relaxed whitespace-pre-line">
                            {aiResult.stepByStepFeedback}
                          </p>
                        </div>

                        <div className="rounded-md border border-border bg-card p-3.5 space-y-1">
                          <p className="text-xs font-semibold text-foreground">{t.pyq.aiOutline}</p>
                          <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-line">
                            {aiResult.modelAnswerOutline}
                          </p>
                        </div>

                        <p className="text-xs text-muted-foreground">
                          <strong className="text-foreground">{t.pyq.aiExamTip}:</strong>{' '}
                          {aiResult.examTip}
                        </p>
                      </CardContent>
                    </Card>
                  )}

                  {/* Exam Misprint Guard Callout */}
                  {activeQuestion.organizerCorrection &&
                    (activeQuestion.group !== 'A' || mcqChecked || showModelSolution) && (
                      <Card
                        aria-label={t.pyq.misprintGuardTitle}
                        className="border-amber-500/40 bg-amber-500/10"
                        size="sm"
                      >
                        <CardContent className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                              <h3 className="text-xs font-semibold text-amber-900 dark:text-amber-200">
                                {t.pyq.misprintGuardTitle}
                              </h3>
                            </div>
                            <span className="text-[11px] font-mono text-amber-800 dark:text-amber-300">
                              {activeQuestion.organizerCorrection.citation}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                            <div className="rounded-md border border-amber-500/30 bg-card p-2.5">
                              <p className="font-medium text-destructive">{t.pyq.misprintPrinted}</p>
                              <p className="mt-0.5 text-foreground">
                                {activeQuestion.organizerCorrection.printedAnswer[lang]}
                              </p>
                            </div>
                            <div className="rounded-md border border-emerald-500/30 bg-card p-2.5">
                              <p className="font-medium text-emerald-700 dark:text-emerald-400">
                                {t.pyq.misprintVerified}
                              </p>
                              <p className="mt-0.5 text-foreground font-medium">
                                {activeQuestion.organizerCorrection.verifiedAnswer[lang]}
                              </p>
                            </div>
                          </div>

                          <p className="text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                            {activeQuestion.organizerCorrection.explanation[lang]}
                          </p>
                        </CardContent>
                      </Card>
                    )}

                  {/* Toggleable Verified Model Solution & Marking Scheme */}
                  <div className="pt-2 border-t border-border space-y-4">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowModelSolution((v) => !v)}
                      aria-expanded={showModelSolution}
                      className="text-primary px-0 hover:bg-transparent hover:underline"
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
                    </Button>

                    {showModelSolution && (
                      <div className="rounded-lg border border-border bg-muted/40 p-4 sm:p-5 space-y-4">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="text-xs font-semibold text-foreground uppercase tracking-wide">
                              {t.pyq.modelSolutionHeading}
                            </h3>
                            {activeQuestion.complexityNote && (
                              <Badge variant="outline" className="font-mono text-xs text-primary">
                                {activeQuestion.complexityNote}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-foreground/90 leading-relaxed">
                            {activeQuestion.modelAnswerSummary[lang]}
                          </p>
                        </div>

                        <div className="space-y-1.5">
                          <p className="text-xs font-semibold text-muted-foreground">
                            {t.pyq.workedStepsHeading}
                          </p>
                          <ol className="space-y-1.5 list-decimal pl-5 text-sm text-foreground/90 leading-relaxed">
                            {activeQuestion.workedSteps[lang].map((stepText, idx) => (
                              <li key={idx}>{stepText}</li>
                            ))}
                          </ol>
                        </div>

                        {activeQuestion.cCodeSolution && (
                          <div className="space-y-1.5">
                            <p className="text-xs font-semibold text-muted-foreground">
                              {t.pyq.cSolutionHeading}
                            </p>
                            <CodeBlock code={activeQuestion.cCodeSolution} />
                          </div>
                        )}

                        <Separator />
                        <div className="space-y-1.5">
                          <p className="text-xs font-semibold text-muted-foreground">
                            {t.pyq.rubricHeading} ({activeQuestion.marks}M)
                          </p>
                          <ul className="space-y-1 list-disc pl-5 text-xs text-muted-foreground">
                            {activeQuestion.rubricPoints.map((pt, idx) => (
                              <li key={idx}>{pt}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Mastery Controls + Concept Deep-Links Footer */}
                  <footer className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant={activeEntry?.status === 'mastered' ? 'secondary' : 'outline'}
                        onClick={() => onSetStatus(activeQuestion, 'mastered')}
                        className={
                          activeEntry?.status === 'mastered'
                            ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : ''
                        }
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{t.pyq.markMasteredBtn}</span>
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        variant={activeEntry?.status === 'needs_review' ? 'secondary' : 'outline'}
                        onClick={() => onSetStatus(activeQuestion, 'needs_review')}
                        className={
                          activeEntry?.status === 'needs_review'
                            ? 'border-amber-500/40 bg-amber-500/15 text-amber-800 dark:text-amber-300'
                            : ''
                        }
                      >
                        <Flag className="w-3.5 h-3.5" />
                        <span>{t.pyq.flagRevisionBtn}</span>
                      </Button>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      {activeLessonLoc && (
                        <Button
                          type="button"
                          variant="link"
                          size="xs"
                          onClick={() => onOpenLesson(activeQuestion.lessonId)}
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>
                            {t.pyq.openLessonBtn}: {activeLessonLoc.shortTitle}
                          </span>
                          <ArrowRight className="w-3 h-3" />
                        </Button>
                      )}

                      {activeQuestion.visualizerId && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="xs"
                          onClick={() =>
                            onOpenVisualizerTemplate(activeQuestion.visualizerId!)
                          }
                        >
                          <PlayCircle className="w-3.5 h-3.5 text-primary" />
                          <span>{t.pyq.openVisualizerBtn}</span>
                        </Button>
                      )}
                    </div>
                  </footer>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      )}
      </>
      )}
    </div>
  );
};
