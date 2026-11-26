import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  BadgeCategory,
  computeStreakStats,
  evaluateBadges,
} from '../lib/achievements';
import { useLanguage } from '../context/LanguageContext';
import { LearnerState } from '../types/curriculum';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { BadgeEmblem } from './BadgeEmblem';

interface AchievementsViewProps {
  state: LearnerState;
  onOpenLesson: (lessonId: string) => void;
  onOpenReview: () => void;
  onOpenPyq?: () => void;
  onOpenMockExam?: () => void;
  onOpenCMastery?: () => void;
}

type CategoryFilter = 'all' | BadgeCategory;

const CATEGORIES: BadgeCategory[] = ['lessons', 'streaks', 'data_structures', 'mastery'];

function formatShortDay(dateKey: string, htmlLang: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  try {
    return new Intl.DateTimeFormat(htmlLang, { weekday: 'short' }).format(dt);
  } catch {
    return dateKey.slice(5);
  }
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  state,
  onOpenLesson,
  onOpenReview,
  onOpenPyq,
  onOpenMockExam,
  onOpenCMastery,
}) => {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const evaluated = useMemo(() => evaluateBadges(state), [state]);
  const streak = useMemo(() => computeStreakStats(state.activityDates ?? []), [state.activityDates]);

  const earnedCount = evaluated.filter((b) => b.unlocked).length;
  const totalCount = evaluated.length;
  const earnedPct = Math.round((earnedCount / totalCount) * 100);

  const visibleBadges = useMemo(() => {
    const list =
      filter === 'all'
        ? evaluated
        : evaluated.filter((b) => b.definition.category === filter);
    return list.slice().sort((a, b) => {
      if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
      return b.pct - a.pct;
    });
  }, [evaluated, filter]);

  const htmlLang = lang === 'bn' ? 'bn-BD' : lang === 'hinglish' ? 'en-IN' : 'en-US';
  const formatDays = (n: number) =>
    `${n} ${n === 1 ? t.achievements.daySingular : t.achievements.dayPlural}`;

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="space-y-2 max-w-2xl">
        <Badge variant="secondary">{t.achievements.eyebrow}</Badge>
        <h1 className="text-3xl font-semibold text-foreground tracking-tight">
          {t.achievements.title}
        </h1>
        <p className="text-[15.5px] leading-relaxed text-muted-foreground">
          {t.achievements.subtitle}
        </p>
      </header>

      {/* Streak & Mastery Summary Panel */}
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <CardTitle className="text-sm font-semibold">
              {t.achievements.dashboardSectionTitle}
            </CardTitle>
            <Badge variant="outline" className="font-mono tabular-nums">
              {earnedCount} / {totalCount} ({earnedPct}%)
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* 4 Key Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-muted-foreground">{t.achievements.currentStreak}</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-foreground tabular-nums">
                {formatDays(streak.currentStreak)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{t.achievements.longestStreak}</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-foreground tabular-nums">
                {formatDays(streak.longestStreak)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{t.achievements.badgesEarned}</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-foreground tabular-nums">
                {earnedCount} / {totalCount}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{t.achievements.activeDays}</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-foreground tabular-nums">
                {streak.totalActiveDays}
              </p>
            </div>
          </div>

          <Progress value={earnedPct} className="[&_[data-slot=progress-track]]:h-2" />

          <Separator />

          {/* Last 7 Days Cadence Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-foreground">
                {t.achievements.last7DaysLabel}
              </p>
              <p className="text-xs text-muted-foreground">
                {streak.activeToday
                  ? t.achievements.activeTodayLabel
                  : t.achievements.practiceTodayPrompt}
              </p>
            </div>

            <div className="flex items-center gap-2" aria-label={t.achievements.last7DaysLabel}>
              {streak.last7Days.map((day) => {
                const label = formatShortDay(day.dateKey, htmlLang);
                return (
                  <div
                    key={day.dateKey}
                    title={`${day.dateKey}: ${day.active ? t.achievements.activeTodayLabel : '—'}`}
                    className="flex flex-col items-center gap-1"
                  >
                    <div
                      className={`w-8 h-8 rounded-md border flex items-center justify-center text-xs font-mono tabular-nums transition-colors ${
                        day.active
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-muted text-muted-foreground'
                      }`}
                    >
                      {day.active ? <CheckCircle2 className="size-4" /> : '·'}
                    </div>
                    <span className="text-[11px] text-muted-foreground whitespace-nowrap">
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Interactive Category Filter Buttons */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter badges by category"
      >
        <Button
          type="button"
          size="sm"
          variant={filter === 'all' ? 'default' : 'outline'}
          onClick={() => setFilter('all')}
          className="cursor-pointer"
        >
          {t.achievements.filterAll} ({earnedCount}/{totalCount})
        </Button>

        {CATEGORIES.map((cat) => {
          const catItems = evaluated.filter((b) => b.definition.category === cat);
          const catEarned = catItems.filter((b) => b.unlocked).length;
          const active = filter === cat;
          return (
            <Button
              key={cat}
              type="button"
              size="sm"
              variant={active ? 'default' : 'outline'}
              onClick={() => setFilter(cat)}
              className="cursor-pointer"
            >
              {t.achievements.categories[cat]} ({catEarned}/{catItems.length})
            </Button>
          );
        })}
      </div>

      {/* Badges Grid */}
      <section aria-label={t.achievements.title}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleBadges.map((item) => {
            const { definition, current, target, pct, unlocked, nextLessonId } = item;
            const copy = definition.copy[lang];
            const catLabel = t.achievements.categories[definition.category];

            let ctaLabel: string | null = null;
            let ctaAction: (() => void) | null = null;

            if (!unlocked) {
              if (definition.id === 'sharp-recall') {
                ctaLabel = t.achievements.openReviewToUnlock;
                ctaAction = onOpenReview;
              } else if (
                (definition.id === 'pyq-hunter' || definition.id === 'misprint-spotter') &&
                onOpenPyq
              ) {
                ctaLabel =
                  lang === 'bn'
                    ? 'PYQ ব্যাংক খুলুন'
                    : lang === 'hinglish'
                      ? 'PYQ Bank kholo'
                      : 'Open PYQ Bank to unlock';
                ctaAction = onOpenPyq;
              } else if (definition.id === 'mock-finisher' && onOpenMockExam) {
                ctaLabel =
                  lang === 'bn'
                    ? '৭০ নম্বরের মক পরীক্ষা দিন'
                    : lang === 'hinglish'
                      ? '70-mark Mock Exam do'
                      : 'Start Mock Exam to unlock';
                ctaAction = onOpenMockExam;
              } else if (
                (definition.id === 'pointer-architect' ||
                  definition.id === 'c-foundation-master') &&
                onOpenCMastery
              ) {
                ctaLabel =
                  lang === 'bn'
                    ? 'Core C মাস্টারি খুলুন'
                    : lang === 'hinglish'
                      ? 'Core C Mastery kholo'
                      : 'Open Core C Mastery to unlock';
                ctaAction = onOpenCMastery;
              } else if (nextLessonId) {
                ctaLabel = t.achievements.continueToUnlock;
                ctaAction = () => onOpenLesson(nextLessonId);
              }
            }

            return (
              <Card
                key={definition.id}
                className={`flex flex-col justify-between ${!unlocked ? 'opacity-90' : ''}`}
              >
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-3.5">
                    <BadgeEmblem
                      icon={definition.icon}
                      tier={definition.tier}
                      unlocked={unlocked}
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <Badge variant="outline" className="text-[11px]">
                          {catLabel}
                        </Badge>
                        <Badge variant={unlocked ? 'default' : 'secondary'} className="text-[11px]">
                          {unlocked && <CheckCircle2 className="size-3" />}
                          <span>
                            {unlocked
                              ? t.achievements.earnedStatus
                              : t.achievements.lockedStatus}
                          </span>
                        </Badge>
                      </div>
                      <h3 className="text-base font-semibold text-foreground leading-snug">
                        {copy.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {copy.description}
                  </p>
                </CardContent>

                <CardFooter className="flex-col items-stretch gap-3">
                  <div className="space-y-1.5 w-full">
                    <div className="flex items-baseline justify-between text-xs font-mono tabular-nums">
                      <span className="text-muted-foreground">
                        {current} / {target} {copy.unitLabel}
                      </span>
                      <span
                        className={
                          unlocked
                            ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                            : 'text-muted-foreground'
                        }
                      >
                        {pct}%
                      </span>
                    </div>
                    <Progress value={pct} className="[&_[data-slot=progress-track]]:h-1.5" />
                  </div>

                  {ctaLabel && ctaAction && (
                    <Button
                      type="button"
                      variant="link"
                      size="xs"
                      onClick={ctaAction}
                      className="self-start px-0 cursor-pointer"
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight className="size-3.5" />
                    </Button>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
};
