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
      <div className="max-w-3xl mx-auto py-8 space-y-8">
        <button
          type="button"
          onClick={onBackToPath}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.lesson.backToPath}</span>
        </button>

        <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p
              className={`text-xs font-medium flex items-center gap-1.5 ${
                isFullyCompleted ? 'text-emerald-700' : 'text-amber-700'
              }`}
            >
              {isFullyCompleted ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <AlertCircle className="w-4 h-4" />
              )}
              <span>
                {!isFullyCompleted
                  ? incompleteBadgeLabel
                  : progress.status === 'needs_review'
                    ? t.lesson.finishedReviewBadge
                    : t.lesson.completedBadge}
              </span>
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
              {lessonLoc.title}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
              {t.lesson.objectiveCovered} {lessonLoc.learningObjective}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-5 border-y border-slate-200 text-sm">
            <div>
              <p className="text-xs text-slate-500">{t.lesson.stepsCompleted}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                {completedCount} / {lesson.steps.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">{t.lesson.firstAttemptAccuracy}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                {accuracy !== null ? `${accuracy}%` : 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">{t.lesson.delayedRecall}</p>
              <p className="mt-1 text-sm font-medium text-slate-800">
                {!isFullyCompleted
                  ? incompleteBadgeLabel
                  : lesson.reviewQuestion
                    ? t.lesson.addedToReview
                    : t.lesson.completeWord}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!isFullyCompleted && firstIncompleteIndex >= 0 ? (
              <button
                type="button"
                onClick={() => {
                  setShowLessonComplete(false);
                  onChangeStepIndex(lesson, firstIncompleteIndex);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                <span>{finishRemainingLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : nextLesson && nextLessonLoc ? (
              <button
                type="button"
                onClick={() => onOpenLesson(nextLesson.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-[#0F172A] text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <span>
                  {t.lesson.nextPrefix} {nextLessonLoc.shortTitle}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenReview}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-[#0F172A] text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <span>{t.lesson.goToReview}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setShowLessonComplete(false);
                onChangeStepIndex(lesson, 0);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.lesson.revisitLesson}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Lesson Top Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <button
              type="button"
              onClick={onBackToPath}
              className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {lesson.unitNumber > 0 ? lessonLoc.unitTitle : t.lesson.learningPath}
              </span>
            </button>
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
          <h1 className="text-2xl sm:text-[26px] font-semibold text-slate-900 tracking-tight">
            {lessonLoc.title}
          </h1>
        </div>

        {/* Compact Step Progress Indicator */}
        <div className="flex flex-col items-start sm:items-end gap-1.5">
          <div className="text-xs text-slate-600 tabular-nums">
            <span className="font-semibold text-slate-900">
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
                      ? 'w-7 bg-[#1D4ED8]'
                      : done
                        ? 'w-4 bg-emerald-600/80 hover:bg-emerald-700'
                        : 'w-4 bg-slate-200 hover:bg-slate-300'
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
            <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-5 py-4 space-y-1">
              <p className="text-xs font-semibold text-[#1D4ED8]">
                {t.lesson.studyGuideHeading}
              </p>
              <p className="text-sm leading-relaxed text-slate-700">
                {lessonLoc.studyNote}
              </p>
            </div>
          )}

          <article className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
            {/* Step Heading */}
            <header className="space-y-1.5">
              <p className="text-xs font-medium text-[#1D4ED8]">
                {localizeStageLabel(step.stageLabel, lang)}
              </p>
              <h2 className="text-xl font-semibold text-slate-900">
                {stepOverlay?.title ?? step.title}
              </h2>
            </header>

            {/* CONNECT STEP */}
            {step.type === 'connect' && (
              <div className="space-y-4 max-w-[65ch]">
                <p className="text-[15.5px] leading-relaxed text-slate-700">
                  {stepOverlay?.body ?? step.body}
                </p>
                <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                  {t.lesson.connectionPrefix} {step.priorLink}
                </p>
              </div>
            )}

            {/* EXPLAIN STEP */}
            {step.type === 'explain' && (
              <div className="space-y-6">
                <p className="text-[15.5px] leading-relaxed text-slate-700 max-w-[65ch]">
                  {stepOverlay?.body ?? step.body}
                </p>

                {step.visualBoxes && (
                  <div className="overflow-x-auto py-2">
                    <div className="flex items-end gap-2.5 min-w-max">
                      {step.visualBoxes.map((box) => (
                        <div key={box.index} className="flex flex-col items-center gap-1.5 min-w-[64px]">
                          <span className="text-[11px] font-medium text-slate-500 min-h-[16px]">
                            {box.label ?? ''}
                          </span>
                          <div
                            className={`w-16 h-14 rounded-lg border flex items-center justify-center font-mono text-base font-semibold tabular-nums ${
                              box.highlight
                                ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#0F172A]'
                                : 'border-slate-200 bg-slate-50/50 text-slate-900'
                            }`}
                          >
                            {box.value}
                          </div>
                          <span
                            className={`font-mono text-xs tabular-nums ${
                              box.highlight ? 'text-[#1D4ED8] font-semibold' : 'text-slate-500'
                            }`}
                          >
                            [{box.index}]
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 max-w-[65ch]">
                  <p className="text-xs font-semibold text-slate-600 mb-1">
                    {t.lesson.keyIdea}
                  </p>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {stepOverlay?.keyTakeaway ?? step.keyTakeaway}
                  </p>
                </div>
              </div>
            )}

            {/* CODE EXAMPLE STEP */}
            {step.type === 'code_example' && (
              <div className="space-y-4">
                <p className="text-[15.5px] leading-relaxed text-slate-700 max-w-[65ch]">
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
                <p className="text-[15.5px] leading-relaxed text-slate-800 whitespace-pre-line max-w-[65ch]">
                  {stepOverlay?.prompt ?? step.prompt}
                </p>

                {step.code && <CodeBlock code={step.code} />}

                <fieldset className="space-y-2.5">
                  <legend className="sr-only">{step.title} answer choices</legend>
                  {step.options.map((opt) => {
                    const isSelected = selectedOption === opt.option;
                    return (
                      <label
                        key={opt.option}
                        className={`flex items-start gap-3 p-3.5 rounded-lg border transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#1D4ED8] bg-[#EFF6FF]/60'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`step-${step.id}`}
                          value={opt.option}
                          checked={isSelected}
                          onChange={() => {
                            setSelectedOption(opt.option);
                            setFeedback(null);
                          }}
                          className="mt-1 h-4 w-4 accent-[#1D4ED8] shrink-0"
                        />
                        <span className="text-sm text-slate-900 leading-relaxed font-mono">
                          {opt.option}
                        </span>
                      </label>
                    );
                  })}
                </fieldset>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={!selectedOption}
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-[#0F172A] text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    {t.lesson.checkAnswer}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (!showHint) onRecordHint(lesson.id);
                      setShowHint(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{t.lesson.needHint}</span>
                  </button>

                  {step.type === 'prediction' && step.smallerExample && wrongCountOnStep >= 1 && (
                    <button
                      type="button"
                      onClick={() => setShowSmallerExample((v) => !v)}
                      className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                    >
                      {showSmallerExample ? t.lesson.hideSmaller : t.lesson.showSmaller}
                    </button>
                  )}
                </div>

                {showHint && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3.5 text-sm text-slate-800">
                    <span className="font-semibold text-amber-900">{t.lesson.hintPrefix} </span>
                    {stepOverlay?.hint ?? step.hint}
                  </div>
                )}

                {step.type === 'prediction' && step.smallerExample && showSmallerExample && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                    <p className="text-xs font-semibold text-slate-700">
                      {step.smallerExample.title}
                    </p>
                    <p className="text-sm text-slate-700">{step.smallerExample.explanation}</p>
                    <CodeBlock code={step.smallerExample.code} />
                  </div>
                )}

                {feedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-lg border p-4 space-y-2 ${
                      feedback.isCorrect
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-amber-200 bg-amber-50/60'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {feedback.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-amber-800 shrink-0" />
                      )}
                      <span
                        className={`text-sm font-semibold ${
                          feedback.isCorrect ? 'text-emerald-900' : 'text-amber-950'
                        }`}
                      >
                        {feedback.isCorrect ? t.lesson.correctReasoning : t.lesson.notQuiteModel}
                      </span>
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {feedback.explanation}
                    </p>
                    {feedback.misconception && !feedback.isCorrect && (
                      <p className="text-xs text-slate-600 pt-1">
                        {t.lesson.commonMixup} {feedback.misconception}
                      </p>
                    )}
                    {!feedback.isCorrect && wrongCountOnStep >= 2 && lesson.unitNumber >= 1 && (
                      <div className="pt-2 border-t border-amber-200/70 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700">
                        <span>{t.lesson.loopsFuzzyPrompt}</span>
                        <button
                          type="button"
                          onClick={() => onOpenLesson('refresher-loops')}
                          className="font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                        >
                          {t.lesson.openLoopsRefresher}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </form>
            )}

            {/* SHORT ANSWER STEP */}
            {step.type === 'short_answer' && (
              <form onSubmit={handleCheckAnswer} className="space-y-5">
                <p className="text-[15.5px] leading-relaxed text-slate-800 max-w-[65ch]">
                  {stepOverlay?.prompt ?? step.prompt}
                </p>

                {step.code && <CodeBlock code={step.code} />}

                <div className="flex flex-wrap items-center gap-3">
                  <label htmlFor={`short-${step.id}`} className="sr-only">
                    Your predicted value
                  </label>
                  <input
                    id={`short-${step.id}`}
                    type="text"
                    value={shortInput}
                    onChange={(e) => {
                      setShortInput(e.target.value);
                      setFeedback(null);
                    }}
                    placeholder={step.placeholder}
                    className="w-44 px-3.5 py-2 text-sm font-mono rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8]"
                  />
                  <button
                    type="submit"
                    disabled={!shortInput.trim()}
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-[#0F172A] text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    {t.lesson.checkAnswer}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!showHint) onRecordHint(lesson.id);
                      setShowHint(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{t.lesson.hintBtn}</span>
                  </button>
                </div>

                {showHint && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3.5 text-sm text-slate-800">
                    <span className="font-semibold text-amber-900">{t.lesson.hintPrefix} </span>
                    {stepOverlay?.hint ?? step.hint}
                  </div>
                )}

                {feedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-lg border p-4 space-y-1.5 ${
                      feedback.isCorrect
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-amber-200 bg-amber-50/60'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {feedback.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-amber-800" />
                      )}
                      <span
                        className={`text-sm font-semibold ${
                          feedback.isCorrect ? 'text-emerald-900' : 'text-amber-950'
                        }`}
                      >
                        {feedback.isCorrect ? t.lesson.correctShort : t.lesson.notQuiteShort}
                      </span>
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {feedback.explanation}
                    </p>
                    {!feedback.isCorrect && feedback.misconception && (
                      <p className="text-xs text-slate-600">{feedback.misconception}</p>
                    )}
                  </div>
                )}
              </form>
            )}

            {/* DRY RUN STEP */}
            {step.type === 'dry_run' && (() => {
              const template = getVisualizerById(step.templateId);
              if (!template) return null;
              return (
                <div className="space-y-4">
                  <p className="text-[15px] leading-relaxed text-slate-700 max-w-[65ch]">
                    {stepOverlay?.prompt ?? step.prompt}
                  </p>
                  <div className="text-xs text-slate-500 tabular-nums">
                    {isDryRunReady ? (
                      <span className="text-emerald-700 font-medium inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{t.lesson.dryRunReady}</span>
                      </span>
                    ) : (
                      <span>
                        {t.lesson.dryRunLocked(dryRunVisitedCount, step.requiredStepsViewed)}
                      </span>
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

            {/* Step Footer Controls */}
            <footer className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={stepIndex === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t.lesson.previous}</span>
              </button>

              <div className="flex items-center gap-3">
                {!canProceed && (isQuestionStep || step.type === 'coding_exercise') && (
                  <button
                    type="button"
                    onClick={() => {
                      if (isLastStep) {
                        setShowLessonComplete(true);
                      } else {
                        onChangeStepIndex(lesson, stepIndex + 1);
                      }
                    }}
                    className="text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                  >
                    {t.lesson.skipForNow}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleContinue}
                  disabled={!canProceed}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    canProceed
                      ? 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF] cursor-pointer'
                      : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <span>
                    {isLastStep ? t.lesson.completeLessonBtn : t.lesson.continueBtn}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </footer>
          </article>

          {/* Contextual MAKAUT Exam PYQs Strip */}
          {relatedPyqs.length > 0 && (
            <section
              aria-labelledby="lesson-pyq-strip-heading"
              className="rounded-lg border border-slate-200 bg-white p-5 space-y-3.5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3
                    id="lesson-pyq-strip-heading"
                    className="text-sm font-semibold text-slate-900 flex items-center gap-1.5"
                  >
                    <FileText className="w-4 h-4 text-[#1D4ED8]" />
                    <span>{t.pyq.lessonStripTitle}</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{t.pyq.lessonStripSubtitle}</p>
                </div>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  {t.pyq.matchingCount(relatedPyqs.length)}
                </span>
              </div>

              <div className="divide-y divide-slate-100 border-t border-slate-100">
                {relatedPyqs.slice(0, 4).map((q) => {
                  const status = state.pyqProgress?.[q.id]?.status;
                  return (
                    <div
                      key={q.id}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-500 tabular-nums">
                          <span className="font-semibold text-slate-700">
                            Group {q.group} · {t.pyq.marksShort(q.marks)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#1D4ED8]">
                            {t.pyq.repeatedTimes(q.years.length)} ({q.years.slice(-3).join(', ')})
                          </span>
                          {q.organizerCorrection && (
                            <span className="inline-flex items-center gap-0.5 text-amber-800 font-sans font-medium">
                              <ShieldAlert className="w-3 h-3" />
                              <span>{t.pyq.misprintToggle}</span>
                            </span>
                          )}
                          {status === 'mastered' && (
                            <span className="inline-flex items-center gap-0.5 text-emerald-700 font-sans font-medium">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>{t.pyq.masteredLabel}</span>
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-800 line-clamp-1">{q.prompt[lang]}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenPyq(q.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline shrink-0 cursor-pointer"
                      >
                        <span>{t.pyq.practicePyqBtn}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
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
