import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Download,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { toast } from 'sonner';
import { getAllReviewQuestions, getLessonById } from '../content/curriculum';
import { getLocalizedLesson } from '../content/localizedContent';
import { computeLearningMetrics, getDueReviewQuestions } from '../lib/engine';
import {
  BackupSummary,
  MAX_BACKUP_BYTES,
  buildBackupFilename,
  parseProgressBackup,
  serializeProgressBackup,
  summarizeLearnerState,
} from '../lib/progressBackup';
import { useLanguage } from '../context/LanguageContext';
import { AppLanguage, LearnerState, ReviewQuestion } from '../types/curriculum';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CodeBlock } from './CodeBlock';

interface BackupUiCopy {
  exportBtn: string;
  importBtn: string;
  exportSuccess: (filename: string, lessons: number, cTopics: number, mocks: number) => string;
  importPreviewTitle: string;
  importPreviewNote: string;
  confirmImportBtn: string;
  importSuccess: string;
  errSize: string;
  errJson: string;
  errSchema: string;
  lessonsLabel: string;
  cTopicsLabel: string;
  pyqsLabel: string;
  mocksLabel: string;
  badgesLabel: string;
}

const BACKUP_COPY: Record<AppLanguage, BackupUiCopy> = {
  en: {
    exportBtn: 'Export Backup',
    importBtn: 'Import Backup',
    exportSuccess: (filename, lessons, cTopics, mocks) =>
      `Downloaded ${filename} (${lessons} lessons · ${cTopics} Core C topics · ${mocks} mock exams).`,
    importPreviewTitle: 'Backup file verified — review before replacing browser progress',
    importPreviewNote: 'Confirming will replace your current local progress in this browser.',
    confirmImportBtn: 'Replace Progress',
    importSuccess: 'Progress backup restored successfully in this browser.',
    errSize: 'Backup file is too large (maximum 512 KB). Existing progress was not changed.',
    errJson: 'This file is not valid JSON. Existing progress was not changed.',
    errSchema: 'This JSON file is not a valid DSA Mentor backup. Existing progress was not changed.',
    lessonsLabel: 'DSA Lessons',
    cTopicsLabel: 'Core C Mastered',
    pyqsLabel: 'PYQs Practiced',
    mocksLabel: 'Mock Exams',
    badgesLabel: 'Badges',
  },
  bn: {
    exportBtn: 'ব্যাকআপ এক্সপোর্ট',
    importBtn: 'ব্যাকআপ ইম্পোর্ট',
    exportSuccess: (filename, lessons, cTopics, mocks) =>
      `${filename} ডাউনলোড হয়েছে (${lessons}টি লেসন · ${cTopics}টি Core C টপিক · ${mocks}টি মক পরীক্ষা)।`,
    importPreviewTitle: 'ব্যাকআপ ফাইল যাচাই হয়েছে — প্রতিস্থাপনের আগে দেখে নিন',
    importPreviewNote: 'নিশ্চিত করলে এই ব্রাউজারের বর্তমান লোকাল অগ্রগতি প্রতিস্থাপিত হবে।',
    confirmImportBtn: 'অগ্রগতি প্রতিস্থাপন করুন',
    importSuccess: 'এই ব্রাউজারে অগ্রগতির ব্যাকআপ সফলভাবে পুনরুদ্ধার করা হয়েছে।',
    errSize: 'ব্যাকআপ ফাইলটি খুব বড় (সর্বোচ্চ 512 KB)। বর্তমান অগ্রগতি অপরিবর্তিত আছে।',
    errJson: 'এই ফাইলটি সঠিক JSON নয়। বর্তমান অগ্রগতি অপরিবর্তিত আছে।',
    errSchema: 'এই JSON ফাইলটি বৈধ DSA Mentor ব্যাকআপ নয়। বর্তমান অগ্রগতি অপরিবর্তিত আছে।',
    lessonsLabel: 'DSA লেসন',
    cTopicsLabel: 'Core C মাস্টার্ড',
    pyqsLabel: 'PYQ অনুশীলন',
    mocksLabel: 'মক পরীক্ষা',
    badgesLabel: 'ব্যাজ',
  },
  hinglish: {
    exportBtn: 'Export Backup',
    importBtn: 'Import Backup',
    exportSuccess: (filename, lessons, cTopics, mocks) =>
      `${filename} download ho gaya (${lessons} lessons · ${cTopics} Core C topics · ${mocks} mock exams).`,
    importPreviewTitle: 'Backup file verified hai — replace karne se pehle check kar lo',
    importPreviewNote: 'Confirm karne par is browser ka current local progress replace ho jayega.',
    confirmImportBtn: 'Progress Replace Karo',
    importSuccess: 'Progress backup is browser mein successfully restore ho gaya.',
    errSize: 'Backup file bahut badi hai (max 512 KB). Current progress safe hai.',
    errJson: 'Yeh file valid JSON nahi hai. Current progress safe hai.',
    errSchema: 'Yeh valid DSA Mentor backup file nahi hai. Current progress safe hai.',
    lessonsLabel: 'DSA Lessons',
    cTopicsLabel: 'Core C Mastered',
    pyqsLabel: 'PYQs Practiced',
    mocksLabel: 'Mock Exams',
    badgesLabel: 'Badges',
  },
};

interface ReviewQueueViewProps {
  state: LearnerState;
  onRecordReview: (question: ReviewQuestion, isCorrect: boolean) => void;
  onOpenLesson: (lessonId: string) => void;
  onResetProgress: () => void;
  onImportProgress: (importedState: LearnerState) => void;
}

export const ReviewQueueView: React.FC<ReviewQueueViewProps> = ({
  state,
  onRecordReview,
  onOpenLesson,
  onResetProgress,
  onImportProgress,
}) => {
  const { lang, t } = useLanguage();
  const backupCopy = BACKUP_COPY[lang];
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const dueQuestions = getDueReviewQuestions(state);
  const allQuestions = getAllReviewQuestions();
  const metrics = computeLearningMetrics(state);

  const [mode, setMode] = useState<'due' | 'all'>(dueQuestions.length > 0 ? 'due' : 'all');
  const [unitFilter, setUnitFilter] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [checkedMap, setCheckedMap] = useState<
    Record<string, { isCorrect: boolean; explanation: string }>
  >({});
  const [confirmReset, setConfirmReset] = useState(false);
  const [pendingImport, setPendingImport] = useState<{
    state: LearnerState;
    summary: BackupSummary;
  } | null>(null);

  const handleExportBackup = () => {
    const filename = buildBackupFilename();
    const json = serializeProgressBackup(state);
    const summary = summarizeLearnerState(state);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setPendingImport(null);
    toast.success(
      backupCopy.exportSuccess(
        filename,
        summary.completedLessons,
        summary.masteredCTopics,
        summary.mockExamsCount
      )
    );
  };

  const handleFileSelected = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (file.size > MAX_BACKUP_BYTES) {
      setPendingImport(null);
      toast.error(backupCopy.errSize);
      return;
    }

    try {
      const text = await file.text();
      const parsed = parseProgressBackup(text, file.size);
      if (!parsed.ok) {
        setPendingImport(null);
        const msg =
          parsed.reason === 'size_exceeded'
            ? backupCopy.errSize
            : parsed.reason === 'invalid_json'
              ? backupCopy.errJson
              : backupCopy.errSchema;
        toast.error(msg);
        return;
      }
      setConfirmReset(false);
      setPendingImport({ state: parsed.state, summary: parsed.summary });
    } catch {
      setPendingImport(null);
      toast.error(backupCopy.errJson);
    }
  };

  const handleConfirmImport = () => {
    if (!pendingImport) return;
    onImportProgress(pendingImport.state);
    setCheckedMap({});
    setSelectedAnswers({});
    setPendingImport(null);
    toast.success(backupCopy.importSuccess);
  };

  const visibleQuestions = useMemo(() => {
    const base = mode === 'due' ? dueQuestions : allQuestions;
    if (unitFilter === 0) return base;
    return base.filter((q) => getLessonById(q.lessonId)?.unitNumber === unitFilter);
  }, [mode, dueQuestions, allQuestions, unitFilter]);

  const handleCheck = (q: ReviewQuestion) => {
    const picked = selectedAnswers[q.id];
    if (!picked) return;
    const opt = q.options.find((o) => o.option === picked);
    if (!opt) return;
    setCheckedMap((prev) => ({
      ...prev,
      [q.id]: { isCorrect: opt.isCorrect, explanation: opt.explanation },
    }));
    onRecordReview(q, opt.isCorrect);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2 max-w-2xl">
        <Badge variant="secondary">{t.review.eyebrow}</Badge>
        <h1 className="text-3xl font-semibold text-foreground tracking-tight">
          {t.review.title}
        </h1>
        <p className="text-[15.5px] leading-relaxed text-muted-foreground">
          {t.review.subtitle}
        </p>
      </header>

      {/* Learning Metrics Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">{t.review.learningSignals}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            <div>
              <p className="text-xs text-muted-foreground">{t.review.lessonsFinished}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-foreground tabular-nums">
                {metrics.completedLessons} / {metrics.totalJourneyLessons}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{t.review.firstAttemptAccuracy}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-foreground tabular-nums">
                {metrics.firstAttemptAccuracyPct !== null
                  ? `${metrics.firstAttemptAccuracyPct}%`
                  : '—'}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{t.review.retryRecoveries}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-foreground tabular-nums">
                {metrics.retryRecoveredCount}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{t.review.exercisesSolved}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-foreground tabular-nums">
                {metrics.exercisesPassed}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{t.review.recallAccuracy}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-foreground tabular-nums">
                {metrics.delayedReviewAccuracyPct !== null
                  ? `${metrics.delayedReviewAccuracyPct}%`
                  : '—'}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{t.review.hintsRequested}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-foreground tabular-nums">
                {metrics.hintsUsed}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filter Bar: Queue Mode + Unit Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Tabs value={mode} onValueChange={(val) => setMode(val as 'due' | 'all')}>
          <TabsList>
            <TabsTrigger value="due" className="text-xs cursor-pointer">
              {t.review.dueTab(dueQuestions.length)}
            </TabsTrigger>
            <TabsTrigger value="all" className="text-xs cursor-pointer">
              {t.review.allTab(allQuestions.length)}
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter recall checks by unit"
        >
          {[0, 1, 2, 3, 4].map((u) => {
            const active = unitFilter === u;
            return (
              <Button
                key={u}
                type="button"
                size="xs"
                variant={active ? 'default' : 'outline'}
                onClick={() => setUnitFilter(u)}
                aria-pressed={active}
                className="cursor-pointer"
              >
                {u === 0 ? t.units.allUnits : `${t.units.unitWord} ${u}`}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Review Questions List */}
      {visibleQuestions.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center space-y-3">
            <p className="text-base font-semibold text-foreground">
              {t.review.nothingOverdue}
            </p>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              {t.review.nothingOverdueDesc}
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setMode('all');
                setUnitFilter(0);
              }}
              className="cursor-pointer"
            >
              <span>{t.review.practiceAllBtn}</span>
              <ArrowRight className="size-4" />
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-5">
          {visibleQuestions.map((q) => {
            const outcome = state.reviews[q.id];
            const result = checkedMap[q.id];
            const picked = selectedAnswers[q.id] ?? '';
            const lessonMeta = getLessonById(q.lessonId);
            const lessonTitleLoc = lessonMeta
              ? getLocalizedLesson(lessonMeta, lang).title
              : q.lessonTitle;

            return (
              <Card key={q.id}>
                <CardHeader className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {lessonMeta && lessonMeta.unitNumber > 0 && (
                        <Badge variant="secondary">
                          {t.units.unitWord} {lessonMeta.unitNumber}
                        </Badge>
                      )}
                      <span className="text-xs text-muted-foreground">
                        {q.concept} · {lessonTitleLoc}
                      </span>
                    </div>

                    {outcome?.lastCorrect !== null && outcome?.lastCorrect !== undefined && (
                      <Badge variant={outcome.lastCorrect ? 'default' : 'outline'}>
                        {outcome.lastCorrect
                          ? t.review.recalledPreviously
                          : t.review.needsAnotherPass}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-base font-semibold">{q.prompt}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  {q.code && <CodeBlock code={q.code} />}

                  <RadioGroup
                    value={picked}
                    onValueChange={(val) => {
                      setSelectedAnswers((prev) => ({ ...prev, [q.id]: String(val) }));
                      setCheckedMap((prev) => {
                        const copy = { ...prev };
                        delete copy[q.id];
                        return copy;
                      });
                    }}
                    aria-label={`${q.concept} choices`}
                    className="gap-2"
                  >
                    {q.options.map((opt, idx) => {
                      const optId = `rev-${q.id}-${idx}`;
                      return (
                        <Label
                          key={opt.option}
                          htmlFor={optId}
                          className={`flex items-start gap-3 p-3 rounded-lg border transition-colors cursor-pointer ${
                            picked === opt.option
                              ? 'border-primary bg-accent/60'
                              : 'border-border bg-card hover:bg-muted/50'
                          }`}
                        >
                          <RadioGroupItem id={optId} value={opt.option} className="mt-0.5" />
                          <span className="text-sm text-foreground font-mono font-normal">
                            {opt.option}
                          </span>
                        </Label>
                      );
                    })}
                  </RadioGroup>

                  {result && (
                    <Alert
                      role="status"
                      className={
                        result.isCorrect
                          ? 'border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/25'
                          : 'border-amber-500/40 bg-amber-50/60 dark:bg-amber-950/25'
                      }
                    >
                      {result.isCorrect ? (
                        <CheckCircle2 className="size-4 text-emerald-700 dark:text-emerald-400" />
                      ) : (
                        <AlertCircle className="size-4 text-amber-700 dark:text-amber-400" />
                      )}
                      <AlertTitle>
                        {result.isCorrect
                          ? t.review.recalledAccurately
                          : t.review.worthRevisiting}
                      </AlertTitle>
                      <AlertDescription className="text-foreground/90">
                        {result.explanation}
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>

                <CardFooter className="flex flex-wrap items-center justify-between gap-3">
                  <Button
                    type="button"
                    disabled={!picked}
                    onClick={() => handleCheck(q)}
                    className="cursor-pointer"
                  >
                    {t.review.checkRecall}
                  </Button>

                  <Button
                    type="button"
                    variant="link"
                    size="xs"
                    onClick={() => onOpenLesson(q.lessonId)}
                    className="px-0 cursor-pointer"
                  >
                    {t.review.revisitLessonPrefix} {lessonTitleLoc}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}

      <Separator />

      {/* Local Progress Backup & Reset */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <h2 className="text-sm font-semibold text-foreground">
              {t.review.savedProgressTitle}
            </h2>
            <p className="text-xs text-muted-foreground">{t.review.savedProgressDesc}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileSelected}
              className="sr-only"
              aria-label={backupCopy.importBtn}
            />

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleExportBackup}
              className="cursor-pointer"
            >
              <Download className="size-3.5" />
              <span>{backupCopy.exportBtn}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer"
            >
              <Upload className="size-3.5" />
              <span>{backupCopy.importBtn}</span>
            </Button>

            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={() => {
                setPendingImport(null);
                setConfirmReset(true);
              }}
              className="cursor-pointer"
            >
              <RotateCcw className="size-3.5" />
              <span>{t.review.resetProgress}</span>
            </Button>
          </div>
        </div>

        {/* Confirm Reset Dialog */}
        <Dialog open={confirmReset} onOpenChange={setConfirmReset}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t.review.resetProgress}</DialogTitle>
              <DialogDescription>{t.review.confirmClearQuestion}</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setConfirmReset(false)}
                className="cursor-pointer"
              >
                {t.review.cancel}
              </Button>
              <Button
                type="button"
                variant="destructive"
                onClick={() => {
                  onResetProgress();
                  setCheckedMap({});
                  setSelectedAnswers({});
                  setConfirmReset(false);
                  toast.success(t.review.resetProgress);
                }}
                className="cursor-pointer"
              >
                {t.review.confirmReset}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Confirm Import Backup Dialog */}
        <Dialog
          open={Boolean(pendingImport)}
          onOpenChange={(open) => {
            if (!open) setPendingImport(null);
          }}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{backupCopy.importPreviewTitle}</DialogTitle>
              <DialogDescription>{backupCopy.importPreviewNote}</DialogDescription>
            </DialogHeader>
            {pendingImport && (
              <div className="grid grid-cols-2 gap-2.5 text-xs font-mono tabular-nums py-2">
                <div className="flex justify-between rounded-md border border-border px-2.5 py-2">
                  <span className="text-muted-foreground">{backupCopy.lessonsLabel}</span>
                  <strong className="text-foreground">{pendingImport.summary.completedLessons}</strong>
                </div>
                <div className="flex justify-between rounded-md border border-border px-2.5 py-2">
                  <span className="text-muted-foreground">{backupCopy.cTopicsLabel}</span>
                  <strong className="text-foreground">{pendingImport.summary.masteredCTopics}</strong>
                </div>
                <div className="flex justify-between rounded-md border border-border px-2.5 py-2">
                  <span className="text-muted-foreground">{backupCopy.pyqsLabel}</span>
                  <strong className="text-foreground">{pendingImport.summary.solvedPyqs}</strong>
                </div>
                <div className="flex justify-between rounded-md border border-border px-2.5 py-2">
                  <span className="text-muted-foreground">{backupCopy.mocksLabel}</span>
                  <strong className="text-foreground">{pendingImport.summary.mockExamsCount}</strong>
                </div>
                <div className="flex justify-between rounded-md border border-border px-2.5 py-2 col-span-2">
                  <span className="text-muted-foreground">{backupCopy.badgesLabel}</span>
                  <strong className="text-foreground">{pendingImport.summary.unlockedBadgesCount}</strong>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setPendingImport(null)}
                className="cursor-pointer"
              >
                {t.review.cancel}
              </Button>
              <Button
                type="button"
                onClick={handleConfirmImport}
                className="cursor-pointer"
              >
                {backupCopy.confirmImportBtn}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>
    </div>
  );
};
