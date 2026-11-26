import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  PlayCircle,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import {
  SYLLABUS_UNITS,
  getLessonById,
  getLessonsByUnit,
} from '../content/curriculum';
import {
  getLocalizedCourseMeta,
  getLocalizedLesson,
  getLocalizedUnit,
} from '../content/localizedContent';
import {
  computeLearningMetrics,
  getDueReviewQuestions,
  getNextRecommendedLesson,
  getUnitProgress,
} from '../lib/engine';
import { computeStreakStats, evaluateBadges } from '../lib/achievements';
import { computePyqStats } from '../lib/pyqEngine';
import { computeCMasteryStats, getNextUnlockedCTopic } from '../lib/cMasteryEngine';
import { useLanguage } from '../context/LanguageContext';
import { AppLanguage, LearnerState } from '../types/curriculum';
import { BadgeEmblem } from './BadgeEmblem';

const C_CARD_COPY: Record<
  AppLanguage,
  {
    title: string;
    roadmapLink: string;
    masteredLabel: string;
    nextUpLabel: string;
    strictTag: string;
    startBtn: (seq: number) => string;
  }
> = {
  en: {
    title: 'Core C Programming Mastery',
    roadmapLink: 'Open track',
    masteredLabel: 'Topics mastered',
    nextUpLabel: 'Next unlocked',
    strictTag: 'Line-by-line anatomy · Dry-run debugger · Strict mastery gate',
    startBtn: (seq) => `Practice Topic ${String(seq).padStart(2, '0')}`,
  },
  bn: {
    title: 'Core C প্রোগ্রামিং মাস্টারি',
    roadmapLink: 'ট্র্যাক খুলুন',
    masteredLabel: 'আয়ত্ত টপিক',
    nextUpLabel: 'পরবর্তী টপিক',
    strictTag: 'প্রতিটি লাইনের ব্যাখ্যা · ড্রাই-রান · কঠোর যাচাই ধাপ',
    startBtn: (seq) => `টপিক ${String(seq).padStart(2, '0')} শুরু করুন`,
  },
  hinglish: {
    title: 'Core C Programming Mastery',
    roadmapLink: 'Track kholo',
    masteredLabel: 'Topics mastered',
    nextUpLabel: 'Agla unlocked',
    strictTag: 'Line-by-line explanation · Dry-run debugger · Strict mastery gate',
    startBtn: (seq) => `Topic ${String(seq).padStart(2, '0')} Practice Karo`,
  },
};

interface DashboardViewProps {
  state: LearnerState;
  onOpenLesson: (lessonId: string) => void;
  onOpenPath: () => void;
  onOpenCMastery: (topicId?: string) => void;
  onOpenVisualizer: () => void;
  onOpenPyqPrep: () => void;
  onOpenReview: () => void;
  onOpenAchievements: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  state,
  onOpenLesson,
  onOpenPath,
  onOpenCMastery,
  onOpenVisualizer,
  onOpenPyqPrep,
  onOpenReview,
  onOpenAchievements,
}) => {
  const { lang, t } = useLanguage();
  const courseMeta = getLocalizedCourseMeta(lang);
  const cStats = computeCMasteryStats(state);
  const nextCTopic = getNextUnlockedCTopic(state);
  const cCopy = C_CARD_COPY[lang];

  const nextLesson = getNextRecommendedLesson(state);
  const nextLessonLoc = getLocalizedLesson(nextLesson, lang);
  const nextProgress = state.lessons[nextLesson.id];
  const metrics = computeLearningMetrics(state);
  const dueReviews = getDueReviewQuestions(state);
  const badges = evaluateBadges(state);
  const earnedBadges = badges.filter((b) => b.unlocked);
  const nextLockedBadge =
    badges
      .filter((b) => !b.unlocked)
      .sort((a, b) => b.pct - a.pct)[0] ?? null;
  const streak = computeStreakStats(state.activityDates ?? []);
  const pyqStats = computePyqStats(state);

  const [selectedUnit, setSelectedUnit] = useState<number>(
    nextLesson.unitNumber >= 1 ? nextLesson.unitNumber : 1
  );

  const isResuming = nextProgress && nextProgress.status === 'in_progress';
  const completionPct = Math.round(
    (metrics.completedLessons / metrics.totalJourneyLessons) * 100
  );

  const selectedUnitMeta =
    SYLLABUS_UNITS.find((u) => u.number === selectedUnit) ?? SYLLABUS_UNITS[0];
  const selectedUnitLoc = getLocalizedUnit(selectedUnitMeta, lang);
  const selectedUnitLessons = getLessonsByUnit(selectedUnitMeta.number);

  return (
    <div className="space-y-10">
      {/* Focused Header */}
      <header className="space-y-2 max-w-2xl">
        <p className="text-xs font-medium text-slate-500 tabular-nums">
          {courseMeta.code} · {courseMeta.title} · {courseMeta.semester} · {courseMeta.totalHours} {t.units.hoursLong}
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight leading-tight">
          {t.dashboard.heroTitle}
        </h1>
        <p className="text-[15.5px] leading-relaxed text-slate-600">
          {t.dashboard.heroSubtitle}
        </p>
      </header>

      {/* Primary Focal Anchor: What should I learn next? */}
      <section aria-labelledby="continue-heading">
        <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p
              id="continue-heading"
              className="text-xs font-semibold text-[#1D4ED8]"
            >
              {isResuming ? t.dashboard.continueLabel : t.dashboard.upNextLabel} ·{' '}
              {nextLesson.unitNumber > 0
                ? `${t.units.unitWord} ${nextLesson.unitNumber}`
                : t.units.refresher}
            </p>
            <h2 className="text-2xl font-semibold text-slate-900">
              {nextLesson.sequence > 0 ? `${nextLesson.sequence}. ` : ''}
              {nextLessonLoc.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {nextLessonLoc.learningObjective}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 pt-1 tabular-nums">
              <span>{nextLessonLoc.unitTitle}</span>
              <span aria-hidden="true">·</span>
              <span>
                {nextLesson.estimatedMinutes} {t.units.minWord}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {isResuming
                  ? t.dashboard.stepOf(nextProgress.currentStepIndex + 1, nextLesson.steps.length)
                  : t.dashboard.interactiveStepsCount(nextLesson.steps.length)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenLesson(nextLesson.id)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-[#0F172A] text-white hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>
                {isResuming ? t.dashboard.resumeLessonBtn : t.dashboard.startLessonBtn}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenPath}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{t.dashboard.fullSyllabusBtn}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Where am I? Overall + Unit-wise Progress */}
      <section aria-labelledby="where-am-i-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="where-am-i-heading" className="text-lg font-semibold text-slate-900">
            {t.dashboard.unitWiseProgress}
          </h2>
          <span className="text-xs text-slate-500 font-mono tabular-nums">
            {t.dashboard.lessonsCompletedOf(
              metrics.completedLessons,
              metrics.totalJourneyLessons,
              completionPct
            )}
          </span>
        </div>

        <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full bg-[#1D4ED8] transition-all duration-300"
            style={{ width: `${completionPct}%` }}
          />
        </div>

        {/* 4-Unit Progress Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SYLLABUS_UNITS.map((unit) => {
            const uProg = getUnitProgress(state, unit.number);
            const uLoc = getLocalizedUnit(unit, lang);
            const isSelected = selectedUnit === unit.number;

            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => setSelectedUnit(unit.number)}
                className={`text-left rounded-lg border p-4 transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#1D4ED8] bg-[#EFF6FF]/40'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2 text-xs text-slate-500 tabular-nums">
                  <span
                    className={
                      isSelected ? 'font-semibold text-[#1D4ED8]' : 'font-medium text-slate-600'
                    }
                  >
                    {t.units.unitWord} {unit.number}
                  </span>
                  <span>
                    {unit.hours} {t.units.hoursShort}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-900 truncate">
                  {uLoc.title}
                </p>
                <div className="mt-3 space-y-1.5">
                  <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full bg-[#1D4ED8] transition-all duration-300"
                      style={{ width: `${uProg.pct}%` }}
                    />
                  </div>
                  <p className="text-xs font-mono text-slate-500 tabular-nums">
                    {uProg.completed} / {uProg.total} {t.units.lessonsWord}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Learning Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-slate-200">
          <div>
            <p className="text-xs text-slate-500">{t.dashboard.metricFirstAttempt}</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
              {metrics.firstAttemptAccuracyPct !== null
                ? `${metrics.firstAttemptAccuracyPct}%`
                : '—'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{t.dashboard.metricRecovered}</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
              {metrics.retryRecoveredCount}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{t.dashboard.metricExercises}</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
              {metrics.exercisesPassed}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{t.dashboard.metricDueRecall}</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
              {dueReviews.length}
            </p>
          </div>
        </div>
      </section>

      {/* Two-column lower section: Selected Unit Lessons + Review & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2 border-t border-slate-200">
        {/* Left: Unit-wise Lesson Sequence */}
        <section className="lg:col-span-7 space-y-4 pt-4" aria-labelledby="journey-list-heading">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 id="journey-list-heading" className="text-lg font-semibold text-slate-900">
                {t.units.unitWord} {selectedUnitMeta.number}: {selectedUnitLoc.title}
              </h2>
              <p className="text-xs text-slate-500 tabular-nums">
                {selectedUnitMeta.hours} {t.units.hoursLong} · {selectedUnitLessons.length}{' '}
                {t.units.interactiveLessons}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenVisualizer}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
            >
              <PlayCircle className="w-3.5 h-3.5" />
              <span>{t.dashboard.openVisualizer}</span>
            </button>
          </div>

          {/* Unit Tabs */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100"
            role="tablist"
            aria-label="Select syllabus unit"
          >
            {SYLLABUS_UNITS.map((unit) => {
              const active = selectedUnit === unit.number;
              return (
                <button
                  key={unit.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedUnit(unit.number)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.units.unitWord} {unit.number}
                </button>
              );
            })}
          </div>

          <ol className="divide-y divide-slate-200 border border-slate-200 bg-white rounded-lg overflow-hidden">
            {selectedUnitLessons.map((lesson) => {
              const prog = state.lessons[lesson.id];
              const status = prog?.status ?? 'not_started';
              const isCurrent = lesson.id === nextLesson.id;
              const seqLabel = String(lesson.sequence).padStart(2, '0');
              const loc = getLocalizedLesson(lesson, lang);

              return (
                <li key={lesson.id}>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson.id)}
                    className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer ${
                      isCurrent ? 'bg-[#EFF6FF]/40' : ''
                    }`}
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="font-mono text-xs text-slate-400 tabular-nums w-6 shrink-0">
                        {seqLabel}.
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {loc.title}
                        </p>
                        <p className="text-xs text-slate-500 truncate mt-0.5 tabular-nums">
                          {lesson.estimatedMinutes} {t.units.minWord} · {lesson.steps.length}{' '}
                          {t.units.stepsWord}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`text-xs font-medium shrink-0 inline-flex items-center gap-1 ${
                        status === 'completed'
                          ? 'text-emerald-700'
                          : status === 'needs_review'
                            ? 'text-amber-800'
                            : status === 'in_progress'
                              ? 'text-[#1D4ED8]'
                              : 'text-slate-400'
                      }`}
                    >
                      {status === 'completed' && <CheckCircle2 className="w-3.5 h-3.5" />}
                      <span>{t.status[status]}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Right: Core C Mastery + PYQ Readiness + Review Queue + Badges + Recent Activity */}
        <div className="lg:col-span-5 space-y-8 pt-4">
          {/* Core C Mastery Compact Card */}
          <section aria-labelledby="c-mastery-dashboard-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2
                id="c-mastery-dashboard-heading"
                className="text-lg font-semibold text-slate-900"
              >
                {cCopy.title}
              </h2>
              <button
                type="button"
                onClick={() => onOpenCMastery()}
                className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
              >
                {cCopy.roadmapLink}
              </button>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs text-slate-500">{cCopy.masteredLabel}</span>
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {cStats.masteredCount} / {cStats.totalTopics} ({cStats.pct}%)
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-[#1D4ED8] transition-all duration-300"
                  style={{ width: `${cStats.pct}%` }}
                />
              </div>
              <div className="space-y-0.5 pt-1">
                <p className="text-[11px] font-medium text-slate-500">{cCopy.nextUpLabel}</p>
                <p className="text-sm font-medium text-slate-900 truncate">
                  {String(nextCTopic.sequence).padStart(2, '0')}. {nextCTopic.title[lang]}
                </p>
                <p className="text-xs text-slate-500">{cCopy.strictTag}</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenCMastery(nextCTopic.id)}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#0F172A] text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <span>{cCopy.startBtn(nextCTopic.sequence)}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </section>

          {/* MAKAUT PYQ Exam Prep Compact Card */}
          <section aria-labelledby="pyq-dashboard-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 id="pyq-dashboard-heading" className="text-lg font-semibold text-slate-900">
                {t.pyq.dashboardCardTitle}
              </h2>
              <button
                type="button"
                onClick={onOpenPyqPrep}
                className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
              >
                {t.pyq.dashboardCardBtn}
              </button>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3.5">
              <div className="grid grid-cols-2 gap-4 pb-3 border-b border-slate-100">
                <div>
                  <p className="text-xs text-slate-500">{t.pyq.statMastered}</p>
                  <p className="mt-0.5 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    {pyqStats.masteredCount} / {pyqStats.totalQuestions}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">{t.pyq.statHighYield}</p>
                  <p className="mt-0.5 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    {pyqStats.highYieldMastered} / {pyqStats.highYieldTotal}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-amber-900">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>{t.pyq.dashboardMisprintNote(pyqStats.misprintTotal)}</span>
                </span>
              </div>

              <button
                type="button"
                onClick={onOpenPyqPrep}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span>{t.pyq.dashboardCardBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </section>

          {/* What should I revisit? */}
          <section aria-labelledby="revisit-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 id="revisit-heading" className="text-lg font-semibold text-slate-900">
                {t.dashboard.reviewConcepts}
              </h2>
              <button
                type="button"
                onClick={onOpenReview}
                className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
              >
                {t.dashboard.openReview}
              </button>
            </div>

            {dueReviews.length === 0 ? (
              <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-2">
                <p className="text-sm font-medium text-slate-800">
                  {t.dashboard.noReviewTitle}
                </p>
                <p className="text-xs leading-relaxed text-slate-600">
                  {t.dashboard.noReviewDesc}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenLesson('refresher-loops')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline pt-1 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{t.dashboard.loopsRefresherLink}</span>
                </button>
              </div>
            ) : (
              <div className="rounded-lg border border-slate-200 bg-white divide-y divide-slate-100">
                {dueReviews.slice(0, 3).map((q) => {
                  const sourceLesson = getLessonById(q.lessonId);
                  const sourceTitle = sourceLesson
                    ? getLocalizedLesson(sourceLesson, lang).shortTitle
                    : q.lessonTitle;
                  return (
                    <div
                      key={q.id}
                      className="p-4 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {q.concept}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {t.dashboard.fromLesson} {sourceTitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={onOpenReview}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>{t.dashboard.practiceBtn}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Badges & Streaks Compact Card */}
          <section aria-labelledby="badges-summary-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 id="badges-summary-heading" className="text-lg font-semibold text-slate-900">
                {t.achievements.dashboardSectionTitle}
              </h2>
              <button
                type="button"
                onClick={onOpenAchievements}
                className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
              >
                {t.achievements.viewAllBtn}
              </button>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4 pb-3 border-b border-slate-100">
                <div>
                  <p className="text-xs text-slate-500">{t.achievements.currentStreak}</p>
                  <p className="mt-0.5 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    {streak.currentStreak}{' '}
                    {streak.currentStreak === 1
                      ? t.achievements.daySingular
                      : t.achievements.dayPlural}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">{t.achievements.badgesEarned}</p>
                  <p className="mt-0.5 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    {earnedBadges.length} / {badges.length}
                  </p>
                </div>
              </div>

              {earnedBadges.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {earnedBadges.slice(0, 5).map((b) => (
                    <button
                      key={b.definition.id}
                      type="button"
                      onClick={onOpenAchievements}
                      title={b.definition.copy[lang].title}
                      aria-label={b.definition.copy[lang].title}
                      className="cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
                    >
                      <BadgeEmblem
                        icon={b.definition.icon}
                        tier={b.definition.tier}
                        unlocked={true}
                        size="sm"
                      />
                    </button>
                  ))}
                </div>
              )}

              {nextLockedBadge ? (
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="text-slate-500">{t.achievements.nextMilestoneLabel}</span>
                    <span className="font-mono text-slate-600 tabular-nums">
                      {nextLockedBadge.current} / {nextLockedBadge.target}{' '}
                      {nextLockedBadge.definition.copy[lang].unitLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <BadgeEmblem
                      icon={nextLockedBadge.definition.icon}
                      tier={nextLockedBadge.definition.tier}
                      unlocked={false}
                      size="sm"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {nextLockedBadge.definition.copy[lang].title}
                      </p>
                      <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full bg-[#1D4ED8] transition-all duration-300"
                          style={{ width: `${nextLockedBadge.pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-xs font-medium text-emerald-700">
                  {t.achievements.allEarnedNote}
                </p>
              )}
            </div>
          </section>

          {/* Recent Activity */}
          <section aria-labelledby="activity-heading" className="space-y-3">
            <h2 id="activity-heading" className="text-lg font-semibold text-slate-900">
              {t.dashboard.recentActivity}
            </h2>
            {state.recentActivity.length === 0 ? (
              <p className="text-xs text-slate-500">{t.dashboard.noActivity}</p>
            ) : (
              <ul className="divide-y divide-slate-200 border-t border-slate-200">
                {state.recentActivity.slice(0, 5).map((item) => (
                  <li key={item.id} className="py-2.5 flex items-baseline justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm text-slate-800 truncate">{item.detail}</p>
                      <p className="text-xs text-slate-500">{item.label}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
