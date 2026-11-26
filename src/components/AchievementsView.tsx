import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  BadgeCategory,
  computeStreakStats,
  evaluateBadges,
} from '../lib/achievements';
import { useLanguage } from '../context/LanguageContext';
import { LearnerState } from '../types/curriculum';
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
    // Show earned badges first within the chosen view, then highest progress
    return list.slice().sort((a, b) => {
      if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
      return b.pct - a.pct;
    });
  }, [evaluated, filter]);

  const htmlLang = lang === 'bn' ? 'bn-BD' : lang === 'hinglish' ? 'en-IN' : 'en-US';
  const formatDays = (n: number) =>
    `${n} ${n === 1 ? t.achievements.daySingular : t.achievements.dayPlural}`;

  return (
    <div className="space-y-10">
      {/* Header */}
      <header className="space-y-2 max-w-2xl">
        <p className="text-xs font-medium text-slate-500">{t.achievements.eyebrow}</p>
        <h1 className="text-3xl font-semibold text-slate-900 tracking-tight">
          {t.achievements.title}
        </h1>
        <p className="text-[15.5px] leading-relaxed text-slate-600">
          {t.achievements.subtitle}
        </p>
      </header>

      {/* Streak & Mastery Summary Panel */}
      <section
        aria-labelledby="streak-summary-heading"
        className="rounded-lg border border-slate-200 bg-white p-6 space-y-6"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="streak-summary-heading" className="text-sm font-semibold text-slate-900">
            {t.achievements.dashboardSectionTitle}
          </h2>
          <span className="text-xs font-mono text-slate-500 tabular-nums">
            {earnedCount} / {totalCount} ({earnedPct}%)
          </span>
        </div>

        {/* 4 Key Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-slate-500">{t.achievements.currentStreak}</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {formatDays(streak.currentStreak)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{t.achievements.longestStreak}</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {formatDays(streak.longestStreak)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{t.achievements.badgesEarned}</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {earnedCount} / {totalCount}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{t.achievements.activeDays}</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {streak.totalActiveDays}
            </p>
          </div>
        </div>

        {/* Overall Mastery Bar */}
        <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full bg-[#1D4ED8] transition-all duration-300"
            style={{ width: `${earnedPct}%` }}
          />
        </div>

        {/* Last 7 Days Cadence Strip */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-xs font-medium text-slate-700">
              {t.achievements.last7DaysLabel}
            </p>
            <p className="text-xs text-slate-500">
              {streak.activeToday
                ? t.achievements.activeTodayLabel
                : t.achievements.practiceTodayPrompt}
            </p>
          </div>

          <div
            className="flex items-center gap-2"
            aria-label={t.achievements.last7DaysLabel}
          >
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
                        ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-400'
                    }`}
                  >
                    {day.active ? <CheckCircle2 className="w-4 h-4" /> : '·'}
                  </div>
                  <span className="text-[11px] text-slate-500 whitespace-nowrap">
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Category Filter Tabs */}
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="tablist"
        aria-label="Filter badges by category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={filter === 'all'}
          onClick={() => setFilter('all')}
          className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
            filter === 'all'
              ? 'bg-[#0F172A] text-white'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {t.achievements.filterAll} ({earnedCount}/{totalCount})
        </button>

        {CATEGORIES.map((cat) => {
          const catItems = evaluated.filter((b) => b.definition.category === cat);
          const catEarned = catItems.filter((b) => b.unlocked).length;
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#0F172A] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {t.achievements.categories[cat]} ({catEarned}/{catItems.length})
            </button>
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

            return (
              <article
                key={definition.id}
                className={`rounded-lg border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  unlocked
                    ? 'border-slate-300 bg-white'
                    : 'border-slate-200 bg-white/80'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-3.5">
                    <BadgeEmblem
                      icon={definition.icon}
                      tier={definition.tier}
                      unlocked={unlocked}
                    />
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="text-xs text-slate-500 flex items-center gap-1.5 flex-wrap">
                        <span>{catLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            unlocked
                              ? 'font-semibold text-emerald-700 inline-flex items-center gap-1'
                              : 'text-slate-500'
                          }
                        >
                          {unlocked && <CheckCircle2 className="w-3.5 h-3.5" />}
                          <span>
                            {unlocked
                              ? t.achievements.earnedStatus
                              : t.achievements.lockedStatus}
                          </span>
                        </span>
                      </p>
                      <h3 className="text-base font-semibold text-slate-900 leading-snug">
                        {copy.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {copy.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <div className="space-y-1.5">
                    <div className="flex items-baseline justify-between text-xs font-mono tabular-nums">
                      <span className="text-slate-600">
                        {current} / {target} {copy.unitLabel}
                      </span>
                      <span className={unlocked ? 'text-emerald-700 font-semibold' : 'text-slate-500'}>
                        {pct}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          unlocked ? 'bg-emerald-600' : 'bg-[#1D4ED8]'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  {!unlocked && (() => {
                    let ctaLabel: string | null = null;
                    let ctaAction: (() => void) | null = null;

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

                    if (!ctaLabel || !ctaAction) return null;
                    return (
                      <button
                        type="button"
                        onClick={ctaAction}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                      >
                        <span>{ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    );
                  })()}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
