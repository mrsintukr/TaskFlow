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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
    <div className="space-y-8">
      {/* Focused Header */}
      <header className="space-y-2 max-w-2xl">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="tabular-nums">
            {courseMeta.code}
          </Badge>
          <span className="text-xs text-muted-foreground tabular-nums">
            {courseMeta.title} · {courseMeta.semester} · {courseMeta.totalHours} {t.units.hoursLong}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight leading-tight">
          {t.dashboard.heroTitle}
        </h1>
        <p className="text-[15.5px] leading-relaxed text-muted-foreground">
          {t.dashboard.heroSubtitle}
        </p>
      </header>

      {/* Primary Focal Anchor: What should I learn next? */}
      <section aria-labelledby="continue-heading">
        <Card>
          <CardContent className="p-2 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge id="continue-heading" variant="default">
                  {isResuming ? t.dashboard.continueLabel : t.dashboard.upNextLabel}
                </Badge>
                <Badge variant="outline">
                  {nextLesson.unitNumber > 0
                    ? `${t.units.unitWord} ${nextLesson.unitNumber}`
                    : t.units.refresher}
                </Badge>
              </div>
              <h2 className="text-2xl font-semibold text-foreground">
                {nextLesson.sequence > 0 ? `${nextLesson.sequence}. ` : ''}
                {nextLessonLoc.title}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {nextLessonLoc.learningObjective}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground pt-1 tabular-nums">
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

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Button
                type="button"
                size="lg"
                onClick={() => onOpenLesson(nextLesson.id)}
                className="cursor-pointer"
              >
                <span>
                  {isResuming ? t.dashboard.resumeLessonBtn : t.dashboard.startLessonBtn}
                </span>
                <ArrowRight className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={onOpenPath}
                className="cursor-pointer"
              >
                {t.dashboard.fullSyllabusBtn}
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Where am I? Overall + Unit-wise Progress */}
      <section aria-labelledby="where-am-i-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="where-am-i-heading" className="text-lg font-semibold text-foreground">
            {t.dashboard.unitWiseProgress}
          </h2>
          <span className="text-xs text-muted-foreground font-mono tabular-nums">
            {t.dashboard.lessonsCompletedOf(
              metrics.completedLessons,
              metrics.totalJourneyLessons,
              completionPct
            )}
          </span>
        </div>

        <Progress value={completionPct} className="[&_[data-slot=progress-track]]:h-2" />

        {/* 4-Unit Progress Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SYLLABUS_UNITS.map((unit) => {
            const uProg = getUnitProgress(state, unit.number);
            const uLoc = getLocalizedUnit(unit, lang);
            const isSelected = selectedUnit === unit.number;

            return (
              <Card
                key={unit.id}
                size="sm"
                role="button"
                tabIndex={0}
                onClick={() => setSelectedUnit(unit.number)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedUnit(unit.number);
                  }
                }}
                className={`text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'ring-2 ring-primary bg-accent/40'
                    : 'hover:bg-accent/30'
                }`}
              >
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground tabular-nums">
                    <Badge variant={isSelected ? 'default' : 'secondary'}>
                      {t.units.unitWord} {unit.number}
                    </Badge>
                    <span>
                      {unit.hours} {t.units.hoursShort}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-foreground truncate">
                    {uLoc.title}
                  </p>
                  <div className="space-y-1.5">
                    <Progress value={uProg.pct} className="[&_[data-slot=progress-track]]:h-1.5" />
                    <p className="text-xs font-mono text-muted-foreground tabular-nums">
                      {uProg.completed} / {uProg.total} {t.units.lessonsWord}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Learning Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card size="sm">
            <CardContent className="space-y-1">
              <p className="text-xs text-muted-foreground">{t.dashboard.metricFirstAttempt}</p>
              <p className="font-mono text-xl font-semibold text-foreground tabular-nums">
                {metrics.firstAttemptAccuracyPct !== null
                  ? `${metrics.firstAttemptAccuracyPct}%`
                  : '—'}
              </p>
            </CardContent>
          </Card>
          <Card size="sm">
            <CardContent className="space-y-1">
              <p className="text-xs text-muted-foreground">{t.dashboard.metricRecovered}</p>
              <p className="font-mono text-xl font-semibold text-foreground tabular-nums">
                {metrics.retryRecoveredCount}
              </p>
            </CardContent>
          </Card>
          <Card size="sm">
            <CardContent className="space-y-1">
              <p className="text-xs text-muted-foreground">{t.dashboard.metricExercises}</p>
              <p className="font-mono text-xl font-semibold text-foreground tabular-nums">
                {metrics.exercisesPassed}
              </p>
            </CardContent>
          </Card>
          <Card size="sm">
            <CardContent className="space-y-1">
              <p className="text-xs text-muted-foreground">{t.dashboard.metricDueRecall}</p>
              <p className="font-mono text-xl font-semibold text-foreground tabular-nums">
                {dueReviews.length}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Two-column lower section: Selected Unit Lessons + Review & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Unit-wise Lesson Sequence */}
        <section className="lg:col-span-7 space-y-4" aria-labelledby="journey-list-heading">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 id="journey-list-heading" className="text-lg font-semibold text-foreground">
                {t.units.unitWord} {selectedUnitMeta.number}: {selectedUnitLoc.title}
              </h2>
              <p className="text-xs text-muted-foreground tabular-nums">
                {selectedUnitMeta.hours} {t.units.hoursLong} · {selectedUnitLessons.length}{' '}
                {t.units.interactiveLessons}
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onOpenVisualizer}
              className="cursor-pointer"
            >
              <PlayCircle className="size-3.5" />
              <span>{t.dashboard.openVisualizer}</span>
            </Button>
          </div>

          {/* Unit Tabs */}
          <Tabs
            value={String(selectedUnit)}
            onValueChange={(val) => setSelectedUnit(Number(val))}
          >
            <TabsList aria-label="Select syllabus unit">
              {SYLLABUS_UNITS.map((unit) => (
                <TabsTrigger
                  key={unit.id}
                  value={String(unit.number)}
                  className="text-xs cursor-pointer"
                >
                  {t.units.unitWord} {unit.number}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <Card className="py-0">
            <ol className="divide-y divide-border">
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
                      className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-4 hover:bg-muted/60 transition-colors cursor-pointer ${
                        isCurrent ? 'bg-accent/50' : ''
                      }`}
                    >
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="font-mono text-xs text-muted-foreground tabular-nums w-6 shrink-0">
                          {seqLabel}.
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">
                            {loc.title}
                          </p>
                          <p className="text-xs text-muted-foreground truncate mt-0.5 tabular-nums">
                            {lesson.estimatedMinutes} {t.units.minWord} · {lesson.steps.length}{' '}
                            {t.units.stepsWord}
                          </p>
                        </div>
                      </div>

                      <Badge
                        variant={
                          status === 'completed'
                            ? 'default'
                            : status === 'in_progress'
                              ? 'secondary'
                              : 'outline'
                        }
                        className="shrink-0"
                      >
                        {status === 'completed' && <CheckCircle2 className="size-3" />}
                        <span>{t.status[status]}</span>
                      </Badge>
                    </button>
                  </li>
                );
              })}
            </ol>
          </Card>
        </section>

        {/* Right: Core C Mastery + PYQ Readiness + Review Queue + Badges + Recent Activity */}
        <div className="lg:col-span-5 space-y-6">
          {/* Core C Mastery Card */}
          <Card>
            <CardHeader>
              <CardTitle>{cCopy.title}</CardTitle>
              <CardAction>
                <Button
                  type="button"
                  variant="link"
                  size="xs"
                  onClick={() => onOpenCMastery()}
                  className="cursor-pointer"
                >
                  {cCopy.roadmapLink}
                </Button>
              </CardAction>
              <CardDescription>{cCopy.strictTag}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs text-muted-foreground">{cCopy.masteredLabel}</span>
                <span className="font-mono text-sm font-semibold text-foreground tabular-nums">
                  {cStats.masteredCount} / {cStats.totalTopics} ({cStats.pct}%)
                </span>
              </div>
              <Progress value={cStats.pct} className="[&_[data-slot=progress-track]]:h-1.5" />
              <div className="space-y-0.5 pt-1">
                <p className="text-[11px] font-medium text-muted-foreground">{cCopy.nextUpLabel}</p>
                <p className="text-sm font-medium text-foreground truncate">
                  {String(nextCTopic.sequence).padStart(2, '0')}. {nextCTopic.title[lang]}
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                type="button"
                size="sm"
                onClick={() => onOpenCMastery(nextCTopic.id)}
                className="w-full cursor-pointer"
              >
                <span>{cCopy.startBtn(nextCTopic.sequence)}</span>
                <ArrowRight className="size-3.5" />
              </Button>
            </CardFooter>
          </Card>

          {/* MAKAUT PYQ Exam Prep Card */}
          <Card>
            <CardHeader>
              <CardTitle>{t.pyq.dashboardCardTitle}</CardTitle>
              <CardAction>
                <Button
                  type="button"
                  variant="link"
                  size="xs"
                  onClick={onOpenPyqPrep}
                  className="cursor-pointer"
                >
                  {t.pyq.dashboardCardBtn}
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent className="space-y-3.5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">{t.pyq.statMastered}</p>
                  <p className="mt-0.5 font-mono text-lg font-semibold text-foreground tabular-nums">
                    {pyqStats.masteredCount} / {pyqStats.totalQuestions}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{t.pyq.statHighYield}</p>
                  <p className="mt-0.5 font-mono text-lg font-semibold text-foreground tabular-nums">
                    {pyqStats.highYieldMastered} / {pyqStats.highYieldTotal}
                  </p>
                </div>
              </div>
              <Separator />
              <div className="flex items-center gap-2 text-xs text-amber-700 dark:text-amber-400">
                <ShieldAlert className="size-3.5 shrink-0" />
                <span>{t.pyq.dashboardMisprintNote(pyqStats.misprintTotal)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onOpenPyqPrep}
                className="w-full cursor-pointer"
              >
                <span>{t.pyq.dashboardCardBtn}</span>
                <ArrowRight className="size-3.5" />
              </Button>
            </CardFooter>
          </Card>

          {/* Review Concepts Card */}
          <Card>
            <CardHeader>
              <CardTitle>{t.dashboard.reviewConcepts}</CardTitle>
              <CardAction>
                <Button
                  type="button"
                  variant="link"
                  size="xs"
                  onClick={onOpenReview}
                  className="cursor-pointer"
                >
                  {t.dashboard.openReview}
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              {dueReviews.length === 0 ? (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">
                    {t.dashboard.noReviewTitle}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {t.dashboard.noReviewDesc}
                  </p>
                  <Button
                    type="button"
                    variant="link"
                    size="xs"
                    onClick={() => onOpenLesson('refresher-loops')}
                    className="px-0 cursor-pointer"
                  >
                    <BookOpen className="size-3.5" />
                    <span>{t.dashboard.loopsRefresherLink}</span>
                  </Button>
                </div>
              ) : (
                <div className="divide-y divide-border -mx-4">
                  {dueReviews.slice(0, 3).map((q) => {
                    const sourceLesson = getLessonById(q.lessonId);
                    const sourceTitle = sourceLesson
                      ? getLocalizedLesson(sourceLesson, lang).shortTitle
                      : q.lessonTitle;
                    return (
                      <div
                        key={q.id}
                        className="px-4 py-3 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">
                            {q.concept}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {t.dashboard.fromLesson} {sourceTitle}
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="xs"
                          onClick={onOpenReview}
                          className="shrink-0 cursor-pointer"
                        >
                          <RotateCcw className="size-3" />
                          <span>{t.dashboard.practiceBtn}</span>
                        </Button>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Badges & Streaks Card */}
          <Card>
            <CardHeader>
              <CardTitle>{t.achievements.dashboardSectionTitle}</CardTitle>
              <CardAction>
                <Button
                  type="button"
                  variant="link"
                  size="xs"
                  onClick={onOpenAchievements}
                  className="cursor-pointer"
                >
                  {t.achievements.viewAllBtn}
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">{t.achievements.currentStreak}</p>
                  <p className="mt-0.5 font-mono text-lg font-semibold text-foreground tabular-nums">
                    {streak.currentStreak}{' '}
                    {streak.currentStreak === 1
                      ? t.achievements.daySingular
                      : t.achievements.dayPlural}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{t.achievements.badgesEarned}</p>
                  <p className="mt-0.5 font-mono text-lg font-semibold text-foreground tabular-nums">
                    {earnedBadges.length} / {badges.length}
                  </p>
                </div>
              </div>

              <Separator />

              {earnedBadges.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {earnedBadges.slice(0, 5).map((b) => (
                    <button
                      key={b.definition.id}
                      type="button"
                      onClick={onOpenAchievements}
                      title={b.definition.copy[lang].title}
                      aria-label={b.definition.copy[lang].title}
                      className="cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-ring"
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
                    <span className="text-muted-foreground">
                      {t.achievements.nextMilestoneLabel}
                    </span>
                    <span className="font-mono text-muted-foreground tabular-nums">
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
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <p className="text-sm font-medium text-foreground truncate">
                        {nextLockedBadge.definition.copy[lang].title}
                      </p>
                      <Progress
                        value={nextLockedBadge.pct}
                        className="[&_[data-slot=progress-track]]:h-1.5"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {t.achievements.allEarnedNote}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>{t.dashboard.recentActivity}</CardTitle>
            </CardHeader>
            <CardContent>
              {state.recentActivity.length === 0 ? (
                <p className="text-xs text-muted-foreground">{t.dashboard.noActivity}</p>
              ) : (
                <ul className="divide-y divide-border">
                  {state.recentActivity.slice(0, 5).map((item) => (
                    <li key={item.id} className="py-2.5 first:pt-0 last:pb-0">
                      <p className="text-sm text-foreground truncate">{item.detail}</p>
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
