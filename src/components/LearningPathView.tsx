import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, PlayCircle } from 'lucide-react';
import {
  SYLLABUS_UNITS,
  getLessonById,
  getLessonsByUnit,
} from '../content/curriculum';
import {
  getLocalizedCourseMeta,
  getLocalizedLesson,
  getLocalizedUnit,
  getLocalizedVisualizer,
} from '../content/localizedContent';
import { VISUALIZER_TEMPLATES } from '../content/visualizers';
import { getUnitProgress } from '../lib/engine';
import { computeCMasteryStats } from '../lib/cMasteryEngine';
import { useLanguage } from '../context/LanguageContext';
import { AppLanguage, LearnerState } from '../types/curriculum';
import { CMasteryRoadmap } from './CMasteryRoadmap';

export type LearningPathTrack = 'dsa' | 'c-mastery';

const TRACK_LABELS: Record<
  AppLanguage,
  {
    switcherAria: string;
    dsaTrack: string;
    cTrack: (mastered: number, total: number) => string;
  }
> = {
  en: {
    switcherAria: 'Select learning track',
    dsaTrack: 'MAKAUT DSA Syllabus (PCC-CS301)',
    cTrack: (m, t) => `Core C Mastery (${m}/${t})`,
  },
  bn: {
    switcherAria: 'লার্নিং ট্র্যাক নির্বাচন করুন',
    dsaTrack: 'MAKAUT DSA সিলেবাস (PCC-CS301)',
    cTrack: (m, t) => `Core C মাস্টারি (${m}/${t})`,
  },
  hinglish: {
    switcherAria: 'Learning track chuno',
    dsaTrack: 'MAKAUT DSA Syllabus (PCC-CS301)',
    cTrack: (m, t) => `Core C Mastery (${m}/${t})`,
  },
};

interface LearningPathViewProps {
  state: LearnerState;
  activeTrack: LearningPathTrack;
  onChangeTrack: (track: LearningPathTrack) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenCTopic: (topicId: string) => void;
  onOpenVisualizerTemplate: (templateId: string) => void;
  initialUnitFilter?: number;
}

export const LearningPathView: React.FC<LearningPathViewProps> = ({
  state,
  activeTrack,
  onChangeTrack,
  onOpenLesson,
  onOpenCTopic,
  onOpenVisualizerTemplate,
  initialUnitFilter = 0,
}) => {
  const { lang, t } = useLanguage();
  const courseMeta = getLocalizedCourseMeta(lang);
  const cStats = computeCMasteryStats(state);
  const trackCopy = TRACK_LABELS[lang];

  const [selectedUnit, setSelectedUnit] = useState<number>(initialUnitFilter);
  const refresher = getLessonById('refresher-loops');
  const refresherLoc = refresher ? getLocalizedLesson(refresher, lang) : null;

  const visibleUnits =
    selectedUnit === 0
      ? SYLLABUS_UNITS
      : SYLLABUS_UNITS.filter((u) => u.number === selectedUnit);

  return (
    <div className="space-y-8">
      {/* 2-Way Learning Track Switcher */}
      <div
        className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200/80"
        role="tablist"
        aria-label={trackCopy.switcherAria}
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTrack === 'dsa'}
          onClick={() => onChangeTrack('dsa')}
          className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
            activeTrack === 'dsa'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {trackCopy.dsaTrack}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTrack === 'c-mastery'}
          onClick={() => onChangeTrack('c-mastery')}
          className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
            activeTrack === 'c-mastery'
              ? 'bg-white text-[#1D4ED8] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {trackCopy.cTrack(cStats.masteredCount, cStats.totalTopics)}
        </button>
      </div>

      {activeTrack === 'c-mastery' ? (
        <CMasteryRoadmap state={state} onOpenCTopic={onOpenCTopic} />
      ) : (
        <div className="space-y-9">
      {/* Syllabus Header */}
      <header className="space-y-3">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-xs font-medium text-slate-500 tabular-nums">
            {courseMeta.code} · {courseMeta.semester} · {courseMeta.credits} {t.path.creditsLabel} ·{' '}
            {courseMeta.totalHours} {t.path.totalHoursLabel}
          </p>
          <h1 className="text-3xl font-semibold text-slate-900 tracking-tight">
            {t.path.pageTitle}
          </h1>
          <p className="text-[15px] leading-relaxed text-slate-600">
            {t.path.pageSubtitle}
          </p>
        </div>

        {/* Compact Prerequisites & Objectives Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-200 text-xs text-slate-600">
          <div className="space-y-1">
            <p className="font-semibold text-slate-800">{t.path.prerequisites}</p>
            <p>{courseMeta.prerequisites.join(' · ')}</p>
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-slate-800">{t.path.objectives}</p>
            <p>{courseMeta.objectives.join(' ')}</p>
          </div>
        </div>
      </header>

      {/* Unit Filter Tabs */}
      <div
        className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3"
        role="tablist"
        aria-label="Filter syllabus by unit"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedUnit === 0}
          onClick={() => setSelectedUnit(0)}
          className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
            selectedUnit === 0
              ? 'bg-[#0F172A] text-white'
              : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          {t.path.allUnitsCount(SYLLABUS_UNITS.length)}
        </button>
        {SYLLABUS_UNITS.map((unit) => {
          const active = selectedUnit === unit.number;
          return (
            <button
              key={unit.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedUnit(unit.number)}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                active
                  ? 'bg-[#0F172A] text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {t.units.unitWord} {unit.number} · {unit.hours} {t.units.hoursShort}
            </button>
          );
        })}
      </div>

      {/* Unit-by-Unit Curriculum Sections */}
      <div className="space-y-10">
        {visibleUnits.map((unit) => {
          const unitLoc = getLocalizedUnit(unit, lang);
          const unitLessons = getLessonsByUnit(unit.number);
          const unitProg = getUnitProgress(state, unit.number);
          const unitVisualizer = VISUALIZER_TEMPLATES.find(
            (v) => v.unitNumber === unit.number
          );
          const unitVisLoc = unitVisualizer
            ? getLocalizedVisualizer(unitVisualizer, lang)
            : null;

          return (
            <section
              key={unit.id}
              aria-labelledby={`unit-${unit.number}-heading`}
              className="space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1 max-w-3xl">
                  <p className="text-xs font-semibold text-[#1D4ED8] tabular-nums">
                    {t.units.unitWord} {unit.number} · {unit.hours} {t.units.hoursLong} ·{' '}
                    {unitLessons.length} {t.units.lessonsWord}
                  </p>
                  <h2
                    id={`unit-${unit.number}-heading`}
                    className="text-2xl font-semibold text-slate-900"
                  >
                    {unitLoc.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {unitLoc.description}
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
                  <span className="text-xs font-mono text-slate-600 tabular-nums">
                    {t.path.completedCount(unitProg.completed, unitProg.total, unitProg.pct)}
                  </span>
                  <div className="w-40 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full bg-[#1D4ED8] transition-all duration-300"
                      style={{ width: `${unitProg.pct}%` }}
                    />
                  </div>
                  {unitVisualizer && unitVisLoc && (
                    <button
                      type="button"
                      onClick={() => onOpenVisualizerTemplate(unitVisualizer.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline pt-0.5 cursor-pointer"
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      <span>
                        {t.path.tracePrefix} {unitVisLoc.title}
                      </span>
                    </button>
                  )}
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white divide-y divide-slate-200">
                {unitLessons.map((lesson) => {
                  const loc = getLocalizedLesson(lesson, lang);
                  const prog = state.lessons[lesson.id];
                  const status = prog?.status ?? 'not_started';
                  const doneSteps = prog?.completedStepIds.length ?? 0;
                  const seqLabel = String(lesson.sequence).padStart(2, '0');

                  return (
                    <div
                      key={lesson.id}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 max-w-2xl">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs text-slate-400 tabular-nums">
                            {seqLabel}.
                          </span>
                          <h3 className="text-base font-semibold text-slate-900">
                            {loc.title}
                          </h3>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed pl-7">
                          {loc.learningObjective}
                        </p>
                        <div className="pl-7 flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums pt-0.5">
                          <span>
                            {lesson.estimatedMinutes} {t.units.minWord}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{t.path.stepsDone(doneSteps, lesson.steps.length)}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              status === 'completed'
                                ? 'text-emerald-700 font-medium inline-flex items-center gap-1'
                                : status === 'needs_review'
                                  ? 'text-amber-800 font-medium'
                                  : status === 'in_progress'
                                    ? 'text-[#1D4ED8] font-medium'
                                    : 'text-slate-500'
                            }
                          >
                            {status === 'completed' && <CheckCircle2 className="w-3.5 h-3.5" />}
                            {t.status[status]}
                          </span>
                        </div>
                      </div>

                      <div className="pl-7 sm:pl-0 shrink-0">
                        <button
                          type="button"
                          onClick={() => onOpenLesson(lesson.id)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                            status === 'in_progress'
                              ? 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
                              : 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                          }`}
                        >
                          <span>
                            {status === 'completed'
                              ? t.path.reviewLessonBtn
                              : status === 'in_progress'
                                ? t.path.resumeBtn
                                : t.path.startBtn}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Optional Prerequisite Refresher: Stage 0 */}
      {refresher && refresherLoc && (
        <section
          aria-labelledby="stage-0-heading"
          className="pt-6 border-t border-slate-200 space-y-3"
        >
          <p className="text-xs font-semibold text-slate-500">
            {t.path.refresherEyebrow}
          </p>
          <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 id="stage-0-heading" className="text-base font-semibold text-slate-900">
                {refresherLoc.title}
              </h2>
              <p className="text-sm text-slate-600">{refresherLoc.learningObjective}</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenLesson(refresher.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.path.openRefresherBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}
        </div>
      )}
    </div>
  );
};
