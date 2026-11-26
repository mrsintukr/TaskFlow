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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
    <Tabs
      value={activeTrack}
      onValueChange={(val) => onChangeTrack(val as LearningPathTrack)}
      className="space-y-8"
    >
      <TabsList aria-label={trackCopy.switcherAria} className="h-9">
        <TabsTrigger value="dsa" className="px-3.5 text-xs sm:text-sm cursor-pointer">
          {trackCopy.dsaTrack}
        </TabsTrigger>
        <TabsTrigger
          value="c-mastery"
          className="px-3.5 text-xs sm:text-sm tabular-nums cursor-pointer"
        >
          {trackCopy.cTrack(cStats.masteredCount, cStats.totalTopics)}
        </TabsTrigger>
      </TabsList>

      <TabsContent value="c-mastery">
        <CMasteryRoadmap state={state} onOpenCTopic={onOpenCTopic} />
      </TabsContent>

      <TabsContent value="dsa" className="space-y-9">
        {/* Syllabus Header */}
        <header className="space-y-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="tabular-nums">
                {courseMeta.code}
              </Badge>
              <span className="text-xs text-muted-foreground tabular-nums">
                {courseMeta.semester} · {courseMeta.credits} {t.path.creditsLabel} ·{' '}
                {courseMeta.totalHours} {t.path.totalHoursLabel}
              </span>
            </div>
            <h1 className="text-3xl font-semibold text-foreground tracking-tight">
              {t.path.pageTitle}
            </h1>
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              {t.path.pageSubtitle}
            </p>
          </div>

          <Separator />

          {/* Compact Prerequisites & Objectives Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground">
            <div className="space-y-1">
              <p className="font-semibold text-foreground">{t.path.prerequisites}</p>
              <p>{courseMeta.prerequisites.join(' · ')}</p>
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-foreground">{t.path.objectives}</p>
              <p>{courseMeta.objectives.join(' ')}</p>
            </div>
          </div>
        </header>

        {/* Unit Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 pb-3 border-b border-border"
          role="group"
          aria-label="Filter syllabus by unit"
        >
          <Button
            type="button"
            size="sm"
            variant={selectedUnit === 0 ? 'default' : 'outline'}
            onClick={() => setSelectedUnit(0)}
            className="cursor-pointer"
          >
            {t.path.allUnitsCount(SYLLABUS_UNITS.length)}
          </Button>
          {SYLLABUS_UNITS.map((unit) => {
            const active = selectedUnit === unit.number;
            return (
              <Button
                key={unit.id}
                type="button"
                size="sm"
                variant={active ? 'default' : 'outline'}
                onClick={() => setSelectedUnit(unit.number)}
                className="tabular-nums cursor-pointer"
              >
                {t.units.unitWord} {unit.number} · {unit.hours} {t.units.hoursShort}
              </Button>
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
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="tabular-nums">
                        {t.units.unitWord} {unit.number}
                      </Badge>
                      <span className="text-xs text-muted-foreground tabular-nums">
                        {unit.hours} {t.units.hoursLong} · {unitLessons.length}{' '}
                        {t.units.lessonsWord}
                      </span>
                    </div>
                    <h2
                      id={`unit-${unit.number}-heading`}
                      className="text-2xl font-semibold text-foreground"
                    >
                      {unitLoc.title}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {unitLoc.description}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
                    <span className="text-xs font-mono text-muted-foreground tabular-nums">
                      {t.path.completedCount(unitProg.completed, unitProg.total, unitProg.pct)}
                    </span>
                    <div className="w-40">
                      <Progress
                        value={unitProg.pct}
                        className="[&_[data-slot=progress-track]]:h-1.5"
                      />
                    </div>
                    {unitVisualizer && unitVisLoc && (
                      <Button
                        type="button"
                        variant="link"
                        size="xs"
                        onClick={() => onOpenVisualizerTemplate(unitVisualizer.id)}
                        className="px-0 cursor-pointer"
                      >
                        <PlayCircle className="size-3.5" />
                        <span>
                          {t.path.tracePrefix} {unitVisLoc.title}
                        </span>
                      </Button>
                    )}
                  </div>
                </div>

                <Card className="py-0">
                  <div className="divide-y divide-border">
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
                              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                                {seqLabel}.
                              </span>
                              <h3 className="text-base font-semibold text-foreground">
                                {loc.title}
                              </h3>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed pl-7">
                              {loc.learningObjective}
                            </p>
                            <div className="pl-7 flex flex-wrap items-center gap-2 text-xs text-muted-foreground tabular-nums pt-0.5">
                              <span>
                                {lesson.estimatedMinutes} {t.units.minWord}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{t.path.stepsDone(doneSteps, lesson.steps.length)}</span>
                              <Badge
                                variant={
                                  status === 'completed'
                                    ? 'default'
                                    : status === 'in_progress'
                                      ? 'secondary'
                                      : 'outline'
                                }
                              >
                                {status === 'completed' && <CheckCircle2 className="size-3" />}
                                <span>{t.status[status]}</span>
                              </Badge>
                            </div>
                          </div>

                          <div className="pl-7 sm:pl-0 shrink-0">
                            <Button
                              type="button"
                              variant={status === 'in_progress' ? 'default' : 'outline'}
                              onClick={() => onOpenLesson(lesson.id)}
                              className="cursor-pointer"
                            >
                              <span>
                                {status === 'completed'
                                  ? t.path.reviewLessonBtn
                                  : status === 'in_progress'
                                    ? t.path.resumeBtn
                                    : t.path.startBtn}
                              </span>
                              <ArrowRight className="size-4" />
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </section>
            );
          })}
        </div>

        {/* Optional Prerequisite Refresher: Stage 0 */}
        {refresher && refresherLoc && (
          <section aria-labelledby="stage-0-heading" className="space-y-3">
            <Separator />
            <p className="text-xs font-semibold text-muted-foreground pt-2">
              {t.path.refresherEyebrow}
            </p>
            <Card>
              <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 id="stage-0-heading" className="text-base font-semibold text-foreground">
                    {refresherLoc.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">{refresherLoc.learningObjective}</p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenLesson(refresher.id)}
                  className="shrink-0 cursor-pointer"
                >
                  <span>{t.path.openRefresherBtn}</span>
                  <ArrowRight className="size-4" />
                </Button>
              </CardContent>
            </Card>
          </section>
        )}
      </TabsContent>
    </Tabs>
  );
};
