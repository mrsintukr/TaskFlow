import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  HelpCircle,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import {
  LearnerState,
  Lesson,
  LessonStep,
} from '../types/curriculum';
import {
  AnswerCheckResult,
  checkStepAnswer,
  getOrInitLessonProgress,
} from '../lib/engine';
import { localizeStageLabel } from '../lib/i18n';
import { getVisualizerById } from '../content/visualizers';
import { getPyqsByLessonId } from '../content/pyqBank';
import {
  getLocalizedLesson,
  getLocalizedStepOverlay,
} from '../content/localizedContent';
import { useLanguage } from '../context/LanguageContext';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { CodeBlock } from './CodeBlock';
import { ArrayVisualizer } from './ArrayVisualizer';
import { CodingPractice } from './CodingPractice';
import { MentorPanel } from './MentorPanel';

interface LessonWorkspaceProps {
  lesson: Lesson;
  nextLesson: Lesson | null;
  state: LearnerState;
  onRecordAttempt: (lesson: Lesson, step: LessonStep, answer: string, isCorrect: boolean) => void;
  onCompleteStep: (
    lesson: Lesson,
    stepId: string,
    flags?: { dryRunCompleted?: boolean; exercisePassed?: boolean }
  ) => void;
  onChangeStepIndex: (lesson: Lesson, nextIndex: number) => void;
  onSaveCodeDraft: (exerciseId: string, code: string) => void;
  onRecordHint: (lessonId: string) => void;
  onBackToPath: () => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenVisualizer: () => void;
  onOpenReview: () => void;
  onOpenPyq: (pyqId: string) => void;
}

export const LessonWorkspace: React.FC<LessonWorkspaceProps> = ({
  lesson,
  nextLesson,
  state,
  onRecordAttempt,
  onCompleteStep,
  onChangeStepIndex,
  onSaveCodeDraft,
  onRecordHint,
  onBackToPath,
  onOpenLesson,
  onOpenVisualizer,
  onOpenReview,
  onOpenPyq,
}) => {
  const { lang, t } = useLanguage();
  const lessonLoc = getLocalizedLesson(lesson, lang);
  const nextLessonLoc = nextLesson ? getLocalizedLesson(nextLesson, lang) : null;

  const progress = getOrInitLessonProgress(state, lesson.id);
  const stepIndex = Math.min(progress.currentStepIndex, lesson.steps.length - 1);
  const step = lesson.steps[stepIndex];
  const stepOverlay = getLocalizedStepOverlay(step.id, lang);

  const [selectedOption, setSelectedOption] = useState<string>('');
  const [shortInput, setShortInput] = useState<string>('');
  const [feedback, setFeedback] = useState<AnswerCheckResult | null>(null);
  const [wrongCountOnStep, setWrongCountOnStep] = useState(0);
  const [lastWrongAnswer, setLastWrongAnswer] = useState<string | undefined>(undefined);
  const [showHint, setShowHint] = useState(false);
  const [showSmallerExample, setShowSmallerExample] = useState(false);
  const [dryRunVisitedCount, setDryRunVisitedCount] = useState(1);
  const [showLessonComplete, setShowLessonComplete] = useState(false);

  // Reset per-step interactive state when navigating steps or lessons
  useEffect(() => {
    setSelectedOption('');
    setShortInput('');
    setFeedback(null);
    setWrongCountOnStep(0);
    setLastWrongAnswer(undefined);
    setShowHint(false);
    setShowSmallerExample(false);
    setDryRunVisitedCount(1);
    setShowLessonComplete(false);
  }, [lesson.id, step.id]);

  const isStepCompleted = progress.completedStepIds.includes(step.id);
  const isLastStep = stepIndex === lesson.steps.length - 1;

  const isQuestionStep =
    step.type === 'prediction' || step.type === 'checkpoint' || step.type === 'short_answer';
  const isPassiveStep =
    step.type === 'connect' || step.type === 'explain' || step.type === 'code_example';
  const isDryRunReady =
    step.type === 'dry_run' &&
    (isStepCompleted || dryRunVisitedCount >= step.requiredStepsViewed);

  const canProceed =
    isPassiveStep ||
    isStepCompleted ||
    (isQuestionStep && Boolean(feedback?.isCorrect)) ||
    isDryRunReady;

  const handleCheckAnswer = (e?: React.FormEvent) => {
    e?.preventDefault();
    const rawAnswer = step.type === 'short_answer' ? shortInput : selectedOption;
    const result = checkStepAnswer(step, rawAnswer);
    if (!result) return;

    setFeedback(result);
    onRecordAttempt(lesson, step, rawAnswer.trim(), result.isCorrect);

    if (result.isCorrect) {
      onCompleteStep(lesson, step.id);
    } else {
      setWrongCountOnStep((c) => c + 1);
      setLastWrongAnswer(rawAnswer.trim());
    }
  };

  const handleContinue = () => {
    if (isPassiveStep || (step.type === 'dry_run' && isDryRunReady)) {
      onCompleteStep(
        lesson,
        step.id,
        step.type === 'dry_run' ? { dryRunCompleted: true } : undefined
      );
    }

    if (isLastStep) {
      setShowLessonComplete(true);
    } else {
      onChangeStepIndex(lesson, stepIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (showLessonComplete) {
      setShowLessonComplete(false);
      return;
    }
    if (stepIndex > 0) {
      onChangeStepIndex(lesson, stepIndex - 1);
    }
  };

  const lessonAttempts = state.attempts.filter((a) => a.lessonId === lesson.id);
  const relatedPyqs = getPyqsByLessonId(lesson.id);

  if (showLessonComplete) {
    const completedCount = progress.completedStepIds.length;
    const isFullyCompleted = completedCount >= lesson.steps.length;
    const firstIncompleteIndex = lesson.steps.findIndex(
      (s) => !progress.completedStepIds.includes(s.id)
    );
    const accuracy =
      progress.firstAttemptTotalCount > 0
        ? Math.round(
            (progress.firstAttemptCorrectCount / progress.firstAttemptTotalCount) * 100
          )
        : null;

    const incompleteBadgeLabel =
      lang === 'bn'
        ? `${lesson.steps.length - completedCount}টি ধাপ বাকি আছে`
        : lang === 'hinglish'
          ? `${lesson.steps.length - completedCount} step abhi baaki hai`
          : `${lesson.steps.length - completedCount} step${lesson.steps.length - completedCount === 1 ? '' : 's'} remaining`;

    const finishRemainingLabel =
      lang === 'bn'
        ? 'বাকি ধাপ সম্পূর্ণ করুন'
        : lang === 'hinglish'
          ? 'Baaki steps poora karo'
          : 'Finish Remaining Steps';

    return (
      <div className="max-w-3xl mx-auto py-8 space-y-6">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onBackToPath}
          className="cursor-pointer"
        >
          <ArrowLeft className="size-4" />
          <span>{t.lesson.backToPath}</span>
        </Button>

        <Card>
          <CardHeader className="space-y-2">
            <div>
              <Badge variant={isFullyCompleted ? 'default' : 'secondary'}>
                {isFullyCompleted ? (
                  <CheckCircle2 className="size-3" />
                ) : (
                  <AlertCircle className="size-3" />
                )}
                <span>
                  {!isFullyCompleted
                    ? incompleteBadgeLabel
                    : progress.status === 'needs_review'
                      ? t.lesson.finishedReviewBadge
                      : t.lesson.completedBadge}
                </span>
              </Badge>
            </div>
            <CardTitle className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {lessonLoc.title}
            </CardTitle>
            <CardDescription className="max-w-xl">
              {t.lesson.objectiveCovered} {lessonLoc.learningObjective}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Separator className="mb-5" />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">{t.lesson.stepsCompleted}</p>
                <p className="mt-1 font-mono text-lg font-semibold text-foreground tabular-nums">
                  {completedCount} / {lesson.steps.length}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{t.lesson.firstAttemptAccuracy}</p>
                <p className="mt-1 font-mono text-lg font-semibold text-foreground tabular-nums">
                  {accuracy !== null ? `${accuracy}%` : 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{t.lesson.delayedRecall}</p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {!isFullyCompleted
                    ? incompleteBadgeLabel
                    : lesson.reviewQuestion
                      ? t.lesson.addedToReview
                      : t.lesson.completeWord}
                </p>
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex flex-wrap items-center gap-3">
            {!isFullyCompleted && firstIncompleteIndex >= 0 ? (
              <Button
                type="button"
                onClick={() => {
                  setShowLessonComplete(false);
                  onChangeStepIndex(lesson, firstIncompleteIndex);
                }}
                className="cursor-pointer"
              >
                <span>{finishRemainingLabel}</span>
                <ArrowRight className="size-4" />
              </Button>
            ) : nextLesson && nextLessonLoc ? (
              <Button
                type="button"
                onClick={() => onOpenLesson(nextLesson.id)}
                className="cursor-pointer"
              >
                <span>
                  {t.lesson.nextPrefix} {nextLessonLoc.shortTitle}
                </span>
                <ArrowRight className="size-4" />
              </Button>
            ) : (
              <Button
                type="button"
                onClick={onOpenReview}
                className="cursor-pointer"
              >
                <span>{t.lesson.goToReview}</span>
                <ArrowRight className="size-4" />
              </Button>
            )}

            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowLessonComplete(false);
                onChangeStepIndex(lesson, 0);
              }}
              className="cursor-pointer"
            >
              <RotateCcw className="size-4" />
              <span>{t.lesson.revisitLesson}</span>
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Lesson Top Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-border">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={onBackToPath}
              className="px-1.5 cursor-pointer"
            >
              <ArrowLeft className="size-3.5" />
              <span>
                {lesson.unitNumber > 0 ? lessonLoc.unitTitle : t.lesson.learningPath}
              </span>
            </Button>
            <span aria-hidden="true">/</span>
            <span>
              {lesson.sequence > 0
                ? t.lesson.lessonNumber(lesson.sequence)
                : t.units.refresher}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {lesson.estimatedMinutes} {t.units.minWord}
            </span>
          </div>
          <h1 className="text-2xl sm:text-[26px] font-semibold text-foreground tracking-tight">
            {lessonLoc.title}
          </h1>
        </div>

        {/* Compact Step Progress Indicator */}
        <div className="flex flex-col items-start sm:items-end gap-1.5">
          <div className="text-xs text-muted-foreground tabular-nums">
            <span className="font-semibold text-foreground">
              {t.lesson.stepIndicator(stepIndex + 1, lesson.steps.length)}
            </span>
            <span aria-hidden="true"> · </span>
            <span>{localizeStageLabel(step.stageLabel, lang)}</span>
          </div>
          <div
            className="flex items-center gap-1.5"
            role="navigation"
            aria-label="Lesson steps"
          >
            {lesson.steps.map((s, idx) => {
              const done = progress.completedStepIds.includes(s.id);
              const active = idx === stepIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onChangeStepIndex(lesson, idx)}
                  aria-label={`Go to step ${idx + 1}: ${s.title}`}
                  aria-current={active ? 'step' : undefined}
                  className={`h-2 rounded-sm transition-all cursor-pointer ${
                    active
                      ? 'w-7 bg-primary'
                      : done
                        ? 'w-4 bg-emerald-600 hover:bg-emerald-700'
                        : 'w-4 bg-muted hover:bg-muted-foreground/30'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Workspace Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Learning Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Localized Study Summary Strip for Bengali / Hinglish */}
          {lang !== 'en' && lessonLoc.studyNote && (
            <Alert>
              <AlertTitle>{t.lesson.studyGuideHeading}</AlertTitle>
              <AlertDescription>{lessonLoc.studyNote}</AlertDescription>
            </Alert>
          )}

          <Card>
            <CardHeader className="space-y-1.5">
              <div>
                <Badge variant="secondary">{localizeStageLabel(step.stageLabel, lang)}</Badge>
              </div>
              <CardTitle className="text-xl font-semibold">
                {stepOverlay?.title ?? step.title}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* CONNECT STEP */}
              {step.type === 'connect' && (
                <div className="space-y-4 max-w-[65ch]">
                  <p className="text-[15.5px] leading-relaxed text-foreground/90">
                    {stepOverlay?.body ?? step.body}
                  </p>
                  <Separator />
                  <p className="text-xs text-muted-foreground">
                    {t.lesson.connectionPrefix} {step.priorLink}
                  </p>
                </div>
              )}

              {/* EXPLAIN STEP */}
              {step.type === 'explain' && (
                <div className="space-y-6">
                  <p className="text-[15.5px] leading-relaxed text-foreground/90 max-w-[65ch]">
                    {stepOverlay?.body ?? step.body}
                  </p>

                  {step.visualBoxes && (
                    <div className="overflow-x-auto py-2">
                      <div className="flex items-end gap-2.5 min-w-max">
                        {step.visualBoxes.map((box) => (
                          <div
                            key={box.index}
                            className="flex flex-col items-center gap-1.5 min-w-[64px]"
                          >
                            <span className="text-[11px] font-medium text-muted-foreground min-h-[16px]">
                              {box.label ?? ''}
                            </span>
                            <div
                              className={`w-16 h-14 rounded-lg border flex items-center justify-center font-mono text-base font-semibold tabular-nums ${
                                box.highlight
                                  ? 'border-primary bg-primary/10 text-foreground'
                                  : 'border-border bg-muted/40 text-foreground'
                              }`}
                            >
                              {box.value}
                            </div>
                            <span
                              className={`font-mono text-xs tabular-nums ${
                                box.highlight
                                  ? 'text-primary font-semibold'
                                  : 'text-muted-foreground'
                              }`}
                            >
                              [{box.index}]
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <Alert className="max-w-[65ch] bg-muted/40">
                    <AlertTitle className="text-xs font-semibold text-muted-foreground">
                      {t.lesson.keyIdea}
                    </AlertTitle>
                    <AlertDescription className="text-sm text-foreground">
                      {stepOverlay?.keyTakeaway ?? step.keyTakeaway}
                    </AlertDescription>
                  </Alert>
                </div>
              )}

              {/* CODE EXAMPLE STEP */}
              {step.type === 'code_example' && (
                <div className="space-y-4">
                  <p className="text-[15.5px] leading-relaxed text-foreground/90 max-w-[65ch]">
                    {stepOverlay?.body ?? step.body}
                  </p>
                  <CodeBlock
                    code={step.code}
                    annotations={step.annotations}
                    caption={t.lesson.cExample}
                  />
                </div>
              )}

              {/* PREDICTION & CHECKPOINT STEPS */}
              {(step.type === 'prediction' || step.type === 'checkpoint') && (
                <form onSubmit={handleCheckAnswer} className="space-y-5">
                  <p className="text-[15.5px] leading-relaxed text-foreground whitespace-pre-line max-w-[65ch]">
                    {stepOverlay?.prompt ?? step.prompt}
                  </p>

                  {step.code && <CodeBlock code={step.code} />}

                  <RadioGroup
                    value={selectedOption}
                    onValueChange={(val) => {
                      setSelectedOption(String(val));
                      setFeedback(null);
                    }}
                    aria-label={`${step.title} answer choices`}
                    className="gap-2.5"
                  >
                    {step.options.map((opt, idx) => {
                      const optId = `step-${step.id}-opt-${idx}`;
                      const isSelected = selectedOption === opt.option;
                      return (
                        <Label
                          key={opt.option}
                          htmlFor={optId}
                          className={`flex items-start gap-3 p-3.5 rounded-lg border transition-colors cursor-pointer ${
                            isSelected
                              ? 'border-primary bg-accent/60'
                              : 'border-border bg-card hover:bg-muted/50'
                          }`}
                        >
                          <RadioGroupItem id={optId} value={opt.option} className="mt-0.5" />
                          <span className="text-sm text-foreground leading-relaxed font-mono font-normal">
                            {opt.option}
                          </span>
                        </Label>
                      );
                    })}
                  </RadioGroup>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <Button
                      type="submit"
                      disabled={!selectedOption}
                      className="cursor-pointer"
                    >
                      {t.lesson.checkAnswer}
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (!showHint) onRecordHint(lesson.id);
                        setShowHint(true);
                      }}
                      className="cursor-pointer"
                    >
                      <HelpCircle className="size-3.5" />
                      <span>{t.lesson.needHint}</span>
                    </Button>

                    {step.type === 'prediction' && step.smallerExample && wrongCountOnStep >= 1 && (
                      <Button
                        type="button"
                        variant="link"
                        size="sm"
                        onClick={() => setShowSmallerExample((v) => !v)}
                        className="cursor-pointer"
                      >
                        {showSmallerExample ? t.lesson.hideSmaller : t.lesson.showSmaller}
                      </Button>
                    )}
                  </div>

                  {showHint && (
                    <Alert className="border-amber-500/40 bg-amber-50/50 dark:bg-amber-950/20">
                      <HelpCircle className="size-4 text-amber-700 dark:text-amber-400" />
                      <AlertTitle className="text-amber-900 dark:text-amber-200">
                        {t.lesson.hintPrefix}
                      </AlertTitle>
                      <AlertDescription className="text-foreground">
                        {stepOverlay?.hint ?? step.hint}
                      </AlertDescription>
                    </Alert>
                  )}

                  {step.type === 'prediction' && step.smallerExample && showSmallerExample && (
                    <Card size="sm" className="bg-muted/40">
                      <CardHeader>
                        <CardTitle className="text-xs font-semibold">
                          {step.smallerExample.title}
                        </CardTitle>
                        <CardDescription>{step.smallerExample.explanation}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <CodeBlock code={step.smallerExample.code} />
                      </CardContent>
                    </Card>
                  )}

                  {feedback && (
                    <Alert
                      role="status"
                      aria-live="polite"
                      className={
                        feedback.isCorrect
                          ? 'border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/25'
                          : 'border-amber-500/40 bg-amber-50/60 dark:bg-amber-950/25'
                      }
                    >
                      {feedback.isCorrect ? (
                        <CheckCircle2 className="size-4 text-emerald-700 dark:text-emerald-400" />
                      ) : (
                        <AlertCircle className="size-4 text-amber-700 dark:text-amber-400" />
                      )}
                      <AlertTitle>
                        {feedback.isCorrect ? t.lesson.correctReasoning : t.lesson.notQuiteModel}
                      </AlertTitle>
                      <AlertDescription className="space-y-2 text-foreground/90">
                        <p>{feedback.explanation}</p>
                        {feedback.misconception && !feedback.isCorrect && (
                          <p className="text-xs text-muted-foreground">
                            {t.lesson.commonMixup} {feedback.misconception}
                          </p>
                        )}
                        {!feedback.isCorrect && wrongCountOnStep >= 2 && lesson.unitNumber >= 1 && (
                          <div className="pt-2 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span>{t.lesson.loopsFuzzyPrompt}</span>
                            <Button
                              type="button"
                              variant="link"
                              size="xs"
                              onClick={() => onOpenLesson('refresher-loops')}
                              className="px-0 cursor-pointer"
                            >
                              {t.lesson.openLoopsRefresher}
                            </Button>
                          </div>
                        )}
                      </AlertDescription>
                    </Alert>
                  )}
                </form>
              )}

              {/* SHORT ANSWER STEP */}
              {step.type === 'short_answer' && (
                <form onSubmit={handleCheckAnswer} className="space-y-5">
                  <p className="text-[15.5px] leading-relaxed text-foreground max-w-[65ch]">
                    {stepOverlay?.prompt ?? step.prompt}
                  </p>

                  {step.code && <CodeBlock code={step.code} />}

                  <div className="flex flex-wrap items-center gap-2.5">
                    <Label htmlFor={`short-${step.id}`} className="sr-only">
                      Your predicted value
                    </Label>
                    <Input
                      id={`short-${step.id}`}
                      type="text"
                      value={shortInput}
                      onChange={(e) => {
                        setShortInput(e.target.value);
                        setFeedback(null);
                      }}
                      placeholder={step.placeholder}
                      className="w-48 font-mono"
                    />
                    <Button
                      type="submit"
                      disabled={!shortInput.trim()}
                      className="cursor-pointer"
                    >
                      {t.lesson.checkAnswer}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (!showHint) onRecordHint(lesson.id);
                        setShowHint(true);
                      }}
                      className="cursor-pointer"
                    >
                      <HelpCircle className="size-3.5" />
                      <span>{t.lesson.hintBtn}</span>
                    </Button>
                  </div>

                  {showHint && (
                    <Alert className="border-amber-500/40 bg-amber-50/50 dark:bg-amber-950/20">
                      <HelpCircle className="size-4 text-amber-700 dark:text-amber-400" />
                      <AlertTitle>{t.lesson.hintPrefix}</AlertTitle>
                      <AlertDescription className="text-foreground">
                        {stepOverlay?.hint ?? step.hint}
                      </AlertDescription>
                    </Alert>
                  )}

                  {feedback && (
                    <Alert
                      role="status"
                      aria-live="polite"
                      className={
                        feedback.isCorrect
                          ? 'border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/25'
                          : 'border-amber-500/40 bg-amber-50/60 dark:bg-amber-950/25'
                      }
                    >
                      {feedback.isCorrect ? (
                        <CheckCircle2 className="size-4 text-emerald-700 dark:text-emerald-400" />
                      ) : (
                        <AlertCircle className="size-4 text-amber-700 dark:text-amber-400" />
                      )}
                      <AlertTitle>
                        {feedback.isCorrect ? t.lesson.correctShort : t.lesson.notQuiteShort}
                      </AlertTitle>
                      <AlertDescription className="space-y-1 text-foreground/90">
                        <p>{feedback.explanation}</p>
                        {!feedback.isCorrect && feedback.misconception && (
                          <p className="text-xs text-muted-foreground">{feedback.misconception}</p>
                        )}
                      </AlertDescription>
                    </Alert>
                  )}
                </form>
              )}

              {/* DRY RUN STEP */}
              {step.type === 'dry_run' && (() => {
                const template = getVisualizerById(step.templateId);
                if (!template) return null;
                return (
                  <div className="space-y-4">
                    <p className="text-[15px] leading-relaxed text-foreground/90 max-w-[65ch]">
                      {stepOverlay?.prompt ?? step.prompt}
                    </p>
                    <div>
                      {isDryRunReady ? (
                        <Badge variant="default">
                          <CheckCircle2 className="size-3" />
                          <span>{t.lesson.dryRunReady}</span>
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="tabular-nums">
                          {t.lesson.dryRunLocked(dryRunVisitedCount, step.requiredStepsViewed)}
                        </Badge>
                      )}
                    </div>
                    <ArrayVisualizer
                      template={template}
                      compact
                      onStepsVisitedChange={setDryRunVisitedCount}
                    />
                  </div>
                );
              })()}

              {/* CODING EXERCISE STEP */}
              {step.type === 'coding_exercise' && (
                <CodingPractice
                  step={step}
                  localizedProblemStatement={stepOverlay?.problemStatement}
                  savedCode={state.savedCode[step.exerciseId]}
                  onCodeChange={(code) => onSaveCodeDraft(step.exerciseId, code)}
                  onAllTestsPassed={() =>
                    onCompleteStep(lesson, step.id, { exercisePassed: true })
                  }
                  onHintUsed={() => onRecordHint(lesson.id)}
                />
              )}
            </CardContent>

            {/* Step Footer Controls */}
            <CardFooter className="flex flex-wrap items-center justify-between gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                disabled={stepIndex === 0}
                className="cursor-pointer"
              >
                <ArrowLeft className="size-4" />
                <span>{t.lesson.previous}</span>
              </Button>

              <div className="flex items-center gap-2.5">
                {!canProceed && (isQuestionStep || step.type === 'coding_exercise') && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      if (isLastStep) {
                        setShowLessonComplete(true);
                      } else {
                        onChangeStepIndex(lesson, stepIndex + 1);
                      }
                    }}
                    className="cursor-pointer"
                  >
                    {t.lesson.skipForNow}
                  </Button>
                )}

                <Button
                  type="button"
                  onClick={handleContinue}
                  disabled={!canProceed}
                  className="cursor-pointer"
                >
                  <span>
                    {isLastStep ? t.lesson.completeLessonBtn : t.lesson.continueBtn}
                  </span>
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </CardFooter>
          </Card>

          {/* Contextual MAKAUT Exam PYQs Strip */}
          {relatedPyqs.length > 0 && (
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <CardTitle className="text-sm font-semibold flex items-center gap-1.5">
                      <FileText className="size-4 text-primary" />
                      <span>{t.pyq.lessonStripTitle}</span>
                    </CardTitle>
                    <CardDescription className="text-xs mt-0.5">
                      {t.pyq.lessonStripSubtitle}
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="font-mono tabular-nums">
                    {t.pyq.matchingCount(relatedPyqs.length)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="divide-y divide-border border-t border-border">
                  {relatedPyqs.slice(0, 4).map((q) => {
                    const status = state.pyqProgress?.[q.id]?.status;
                    return (
                      <div
                        key={q.id}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-muted-foreground tabular-nums">
                            <Badge variant="secondary">
                              Group {q.group} · {t.pyq.marksShort(q.marks)}
                            </Badge>
                            <span className="text-foreground/80">
                              {t.pyq.repeatedTimes(q.years.length)} ({q.years.slice(-3).join(', ')})
                            </span>
                            {q.organizerCorrection && (
                              <Badge variant="outline" className="text-amber-700 dark:text-amber-400">
                                <ShieldAlert className="size-3" />
                                <span>{t.pyq.misprintToggle}</span>
                              </Badge>
                            )}
                            {status === 'mastered' && (
                              <Badge variant="default">
                                <CheckCircle2 className="size-3" />
                                <span>{t.pyq.masteredLabel}</span>
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-foreground line-clamp-1">{q.prompt[lang]}</p>
                        </div>

                        <Button
                          type="button"
                          variant="link"
                          size="xs"
                          onClick={() => onOpenPyq(q.id)}
                          className="shrink-0 px-0 cursor-pointer"
                        >
                          <span>{t.pyq.practicePyqBtn}</span>
                          <ArrowRight className="size-3.5" />
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Contextual Side Panel */}
        <div className="lg:col-span-4">
          <MentorPanel
            lesson={lesson}
            step={step}
            recentAttempts={lessonAttempts}
            lastWrongAnswer={lastWrongAnswer}
            currentCode={
              step.type === 'coding_exercise'
                ? state.savedCode[step.exerciseId] ?? step.starterCode
                : undefined
            }
            onHintUsed={() => onRecordHint(lesson.id)}
            onOpenPrerequisite={() => onOpenLesson('refresher-loops')}
            onOpenVisualizer={onOpenVisualizer}
          />
        </div>
      </div>
    </div>
  );
};
