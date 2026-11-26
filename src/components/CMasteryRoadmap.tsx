import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Lock,
  PlayCircle,
  ShieldCheck,
} from 'lucide-react';
import { C_MASTERY_TOPICS, C_MODULES, getPrevCTopic } from '../content/cMasteryBank';
import {
  computeCMasteryStats,
  getCTopicGateStatus,
  getNextUnlockedCTopic,
  isCTopicUnlocked,
} from '../lib/cMasteryEngine';
import { useLanguage } from '../context/LanguageContext';
import { AppLanguage, LearnerState } from '../types/curriculum';
import { CModuleNumber } from '../types/cMastery';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface CMasteryRoadmapProps {
  state: LearnerState;
  onOpenCTopic: (topicId: string) => void;
}

const COPY: Record<
  AppLanguage,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    strictRule: string;
    masteredOf: (m: number, t: number, pct: number) => string;
    continueBtn: (seq: number) => string;
    startFirstBtn: string;
    reviewFinalBtn: string;
    allModules: (count: number) => string;
    moduleWord: string;
    topicsWord: string;
    minWord: string;
    gatesLabel: (done: number) => string;
    statusMastered: string;
    statusInProgress: string;
    statusReady: string;
    statusLocked: (prevSeq: number) => string;
    lockedBannerTitle: (seq: number) => string;
    lockedBannerBody: (prevSeq: number, prevTitle: string) => string;
    jumpToPrereqBtn: (prevSeq: number) => string;
    dismissBtn: string;
    actionReview: string;
    actionContinue: string;
    actionStart: string;
    actionLocked: string;
  }
> = {
  en: {
    eyebrow: 'Core C Programming Mastery Track · 4 Modules · 12 Sequential Topics',
    title: 'Master C Programming Line by Line',
    subtitle:
      'Learn every core C concept from first principles — every line of code explained, step-by-step memory dry runs, trace quizzes, and strict concept verification before advancing.',
    strictRule:
      'Strict Mastery Gate: Topic N+1 stays locked until you inspect the code anatomy, finish the dry run, pass 3/3 trace checks, and prove conceptual understanding on Topic N.',
    masteredOf: (m, t, pct) => `${m} / ${t} topics mastered (${pct}%)`,
    continueBtn: (seq) => `Continue Topic ${String(seq).padStart(2, '0')}`,
    startFirstBtn: 'Start Topic 01',
    reviewFinalBtn: 'Review Topic 12',
    allModules: (count) => `All Modules (${count})`,
    moduleWord: 'Module',
    topicsWord: 'topics',
    minWord: 'min',
    gatesLabel: (done) => `${done}/4 gates cleared`,
    statusMastered: 'Mastered',
    statusInProgress: 'In progress',
    statusReady: 'Ready to start',
    statusLocked: (prevSeq) => `Locked · Master Topic ${String(prevSeq).padStart(2, '0')} first`,
    lockedBannerTitle: (seq) => `Topic ${String(seq).padStart(2, '0')} is locked`,
    lockedBannerBody: (prevSeq, prevTitle) =>
      `To guarantee zero knowledge gaps, complete all 4 mastery gates in Topic ${String(prevSeq).padStart(2, '0')} (${prevTitle}) first.`,
    jumpToPrereqBtn: (prevSeq) => `Jump to Topic ${String(prevSeq).padStart(2, '0')}`,
    dismissBtn: 'Dismiss',
    actionReview: 'Review',
    actionContinue: 'Continue',
    actionStart: 'Start',
    actionLocked: 'Locked',
  },
  bn: {
    eyebrow: 'Core C প্রোগ্রামিং মাস্টারি ট্র্যাক · ৪টি মডিউল · ১২টি ধারাবাহিক টপিক',
    title: 'প্রতিটি লাইন বুঝে C প্রোগ্রামিং আয়ত্ত করুন',
    subtitle:
      'শুরু থেকে পয়েন্টার ও ফাইল পর্যন্ত প্রতিটি C কনসেপ্ট শিখুন — প্রতিটি কোড লাইনের ব্যাখ্যা, ধাপে ধাপে মেমোরি ড্রাই-রান, ট্রেস কুইজ এবং সম্পূর্ণ না বোঝা পর্যন্ত পরের ধাপে না যাওয়ার নিশ্চয়তা।',
    strictRule:
      'কঠোর মাস্টারি নিয়ম: টপিক N-এর লাইন বিশ্লেষণ, ড্রাই-রান, ৩/৩ কুইজ এবং কনসেপ্ট যাচাই সম্পন্ন না হওয়া পর্যন্ত টপিক N+1 লক থাকবে।',
    masteredOf: (m, t, pct) => `${m} / ${t} টপিক আয়ত্ত (${pct}%)`,
    continueBtn: (seq) => `টপিক ${String(seq).padStart(2, '0')} চালিয়ে যান`,
    startFirstBtn: 'টপিক ০১ শুরু করুন',
    reviewFinalBtn: 'টপিক ১২ রিভিউ করুন',
    allModules: (count) => `সব মডিউল (${count})`,
    moduleWord: 'মডিউল',
    topicsWord: 'টপিক',
    minWord: 'মিনিট',
    gatesLabel: (done) => `${done}/4 ধাপ সম্পন্ন`,
    statusMastered: 'আয়ত্ত হয়েছে',
    statusInProgress: 'চলমান',
    statusReady: 'শুরুর জন্য প্রস্তুত',
    statusLocked: (prevSeq) => `লক · আগে টপিক ${String(prevSeq).padStart(2, '0')} সম্পন্ন করুন`,
    lockedBannerTitle: (seq) => `টপিক ${String(seq).padStart(2, '0')} এখনো লক আছে`,
    lockedBannerBody: (prevSeq, prevTitle) =>
      `কোনো দুর্বলতা না রাখতে আগে টপিক ${String(prevSeq).padStart(2, '0')} (${prevTitle})-এর সব ৪টি ধাপ সম্পন্ন করুন।`,
    jumpToPrereqBtn: (prevSeq) => `টপিক ${String(prevSeq).padStart(2, '0')}-এ যান`,
    dismissBtn: 'বন্ধ করুন',
    actionReview: 'রিভিউ',
    actionContinue: 'চালিয়ে যান',
    actionStart: 'শুরু করুন',
    actionLocked: 'লক',
  },
  hinglish: {
    eyebrow: 'Core C Programming Mastery Track · 4 Modules · 12 Sequential Topics',
    title: 'Har Line Samajhkar C Programming Master Karo',
    subtitle:
      'Basics se pointers aur files tak har C topic seekho — har code line ka explanation, step-by-step memory dry-run, trace quizzes, aur bina poori samajh ke aage nahi badhne ka strict gate.',
    strictRule:
      'Strict Mastery Rule: Topic N+1 tab tak locked rahega jab tak aap Topic N ka line anatomy, dry-run, 3/3 quiz aur concept verification clear nahi kar lete.',
    masteredOf: (m, t, pct) => `${m} / ${t} topics mastered (${pct}%)`,
    continueBtn: (seq) => `Topic ${String(seq).padStart(2, '0')} Continue Karo`,
    startFirstBtn: 'Topic 01 Start Karo',
    reviewFinalBtn: 'Topic 12 Review Karo',
    allModules: (count) => `Saare Modules (${count})`,
    moduleWord: 'Module',
    topicsWord: 'topics',
    minWord: 'min',
    gatesLabel: (done) => `${done}/4 gates cleared`,
    statusMastered: 'Mastered',
    statusInProgress: 'In progress',
    statusReady: 'Start karne ke liye ready',
    statusLocked: (prevSeq) => `Locked · Pehle Topic ${String(prevSeq).padStart(2, '0')} master karo`,
    lockedBannerTitle: (seq) => `Topic ${String(seq).padStart(2, '0')} abhi locked hai`,
    lockedBannerBody: (prevSeq, prevTitle) =>
      `Strong foundation ke liye pehle Topic ${String(prevSeq).padStart(2, '0')} (${prevTitle}) ke chaaron mastery gates clear karo.`,
    jumpToPrereqBtn: (prevSeq) => `Topic ${String(prevSeq).padStart(2, '0')} par jao`,
    dismissBtn: 'Band karo',
    actionReview: 'Review',
    actionContinue: 'Continue',
    actionStart: 'Start',
    actionLocked: 'Locked',
  },
};

export const CMasteryRoadmap: React.FC<CMasteryRoadmapProps> = ({
  state,
  onOpenCTopic,
}) => {
  const { lang } = useLanguage();
  const c = COPY[lang];

  const [selectedModule, setSelectedModule] = useState<0 | CModuleNumber>(0);
  const [lockedNotice, setLockedNotice] = useState<{
    targetSeq: number;
    prereqId: string;
    prereqSeq: number;
    prereqTitle: string;
  } | null>(null);

  const stats = computeCMasteryStats(state);
  const nextTopic = getNextUnlockedCTopic(state);
  const allMastered = stats.masteredCount === stats.totalTopics;

  const visibleModules =
    selectedModule === 0
      ? C_MODULES
      : C_MODULES.filter((m) => m.number === selectedModule);

  const handleTopicClick = (topicId: string, seq: number) => {
    if (isCTopicUnlocked(state, topicId)) {
      setLockedNotice(null);
      onOpenCTopic(topicId);
      return;
    }
    const prev = getPrevCTopic(topicId);
    if (prev) {
      setLockedNotice({
        targetSeq: seq,
        prereqId: prev.id,
        prereqSeq: prev.sequence,
        prereqTitle: prev.title[lang],
      });
    }
  };

  return (
    <div className="space-y-8">
      {/* Header & Overall Mastery Card */}
      <Card>
        <CardContent className="p-2 sm:p-3 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
            <div className="space-y-2 max-w-3xl">
              <Badge variant="secondary" className="tabular-nums">
                {c.eyebrow}
              </Badge>
              <h1 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                {c.title}
              </h1>
              <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                {c.subtitle}
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:items-end gap-2">
              <Button
                type="button"
                size="lg"
                onClick={() => onOpenCTopic(nextTopic.id)}
                className="cursor-pointer"
              >
                <PlayCircle className="size-4" />
                <span>
                  {allMastered
                    ? c.reviewFinalBtn
                    : stats.masteredCount === 0 && stats.inProgressCount === 0
                      ? c.startFirstBtn
                      : c.continueBtn(nextTopic.sequence)}
                </span>
                <ArrowRight className="size-4" />
              </Button>
              <span className="text-xs font-mono text-muted-foreground tabular-nums">
                {c.masteredOf(stats.masteredCount, stats.totalTopics, stats.pct)}
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <Progress value={stats.pct} className="[&_[data-slot=progress-track]]:h-2" />
            <div className="flex items-start gap-2 text-xs text-muted-foreground pt-1">
              <ShieldCheck className="size-4 text-primary shrink-0 mt-0.5" />
              <span>{c.strictRule}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Inline Lock Alert */}
      {lockedNotice && (
        <Alert className="border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/30">
          <Lock className="size-4 text-amber-700 dark:text-amber-400" />
          <AlertTitle className="text-amber-950 dark:text-amber-200">
            {c.lockedBannerTitle(lockedNotice.targetSeq)}
          </AlertTitle>
          <AlertDescription className="space-y-3 text-amber-900 dark:text-amber-300">
            <p>{c.lockedBannerBody(lockedNotice.prereqSeq, lockedNotice.prereqTitle)}</p>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  const target = lockedNotice.prereqId;
                  setLockedNotice(null);
                  onOpenCTopic(target);
                }}
                className="cursor-pointer"
              >
                <span>{c.jumpToPrereqBtn(lockedNotice.prereqSeq)}</span>
                <ArrowRight className="size-3.5" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setLockedNotice(null)}
                className="cursor-pointer"
              >
                {c.dismissBtn}
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Module Filter Buttons */}
      <div
        className="flex flex-wrap items-center gap-2 border-b border-border pb-3"
        role="group"
        aria-label="Filter Core C modules"
      >
        <Button
          type="button"
          size="sm"
          variant={selectedModule === 0 ? 'default' : 'outline'}
          onClick={() => setSelectedModule(0)}
          className="cursor-pointer"
        >
          {c.allModules(C_MODULES.length)}
        </Button>
        {C_MODULES.map((mod) => {
          const active = selectedModule === mod.number;
          const mStat = stats.moduleStats.find((s) => s.moduleNumber === mod.number);
          return (
            <Button
              key={mod.number}
              type="button"
              size="sm"
              variant={active ? 'default' : 'outline'}
              onClick={() => setSelectedModule(mod.number)}
              className="tabular-nums cursor-pointer"
            >
              {c.moduleWord} {mod.number} · {mStat?.mastered ?? 0}/{mStat?.total ?? 0}
            </Button>
          );
        })}
      </div>

      {/* Sequential Module Sections */}
      <div className="space-y-10">
        {visibleModules.map((mod) => {
          const modTopics = C_MASTERY_TOPICS.filter((t) => t.moduleNumber === mod.number);
          const mStat = stats.moduleStats.find((s) => s.moduleNumber === mod.number) ?? {
            mastered: 0,
            total: modTopics.length,
            pct: 0,
          };

          return (
            <section
              key={mod.number}
              aria-labelledby={`c-mod-${mod.number}-heading`}
              className="space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1 max-w-3xl">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="tabular-nums">
                      {c.moduleWord} {mod.number}
                    </Badge>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {modTopics.length} {c.topicsWord}
                    </span>
                  </div>
                  <h2
                    id={`c-mod-${mod.number}-heading`}
                    className="text-2xl font-semibold text-foreground"
                  >
                    {mod.title[lang]}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {mod.subtitle[lang]}
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
                  <span className="text-xs font-mono text-muted-foreground tabular-nums">
                    {mStat.mastered} / {mStat.total} ({mStat.pct}%)
                  </span>
                  <div className="w-40">
                    <Progress
                      value={mStat.pct}
                      className="[&_[data-slot=progress-track]]:h-1.5"
                    />
                  </div>
                </div>
              </div>

              <Card className="py-0">
                <div className="divide-y divide-border">
                  {modTopics.map((topic) => {
                    const unlocked = isCTopicUnlocked(state, topic.id);
                    const prog = state.cMastery?.[topic.id];
                    const gate = getCTopicGateStatus(topic, prog);
                    const gatesCleared =
                      (gate.gate1Done ? 1 : 0) +
                      (gate.gate2Done ? 1 : 0) +
                      (gate.gate3Done ? 1 : 0) +
                      (gate.gate4Done ? 1 : 0);
                    const hasStarted =
                      Boolean(prog) &&
                      (prog.inspectedLines.length > 0 ||
                        prog.maxDryRunStepReached > 0 ||
                        prog.passedQuizIds.length > 0 ||
                        prog.attempts > 0);
                    const seqLabel = String(topic.sequence).padStart(2, '0');

                    return (
                      <div
                        key={topic.id}
                        className={`p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                          !unlocked ? 'bg-muted/40' : ''
                        }`}
                      >
                        <div className="space-y-1.5 max-w-2xl">
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-mono text-xs text-muted-foreground tabular-nums">
                              {seqLabel}.
                            </span>
                            <h3
                              className={`text-base font-semibold ${
                                unlocked ? 'text-foreground' : 'text-muted-foreground'
                              }`}
                            >
                              {topic.title[lang]}
                            </h3>
                          </div>
                          <p className="text-sm leading-relaxed pl-7 text-muted-foreground">
                            {topic.summary[lang]}
                          </p>
                          <div className="pl-7 flex flex-wrap items-center gap-2 text-xs text-muted-foreground tabular-nums pt-0.5">
                            <span className="inline-flex items-center gap-1">
                              <Code2 className="size-3.5" />
                              {topic.estimatedMinutes} {c.minWord}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{c.gatesLabel(gatesCleared)}</span>
                            {gate.isMastered ? (
                              <Badge variant="default">
                                <CheckCircle2 className="size-3" />
                                {c.statusMastered}
                              </Badge>
                            ) : !unlocked ? (
                              <Badge variant="outline">
                                <Lock className="size-3" />
                                {c.statusLocked(topic.sequence - 1)}
                              </Badge>
                            ) : hasStarted ? (
                              <Badge variant="secondary">{c.statusInProgress}</Badge>
                            ) : (
                              <Badge variant="outline">{c.statusReady}</Badge>
                            )}
                          </div>
                        </div>

                        <div className="pl-7 sm:pl-0 shrink-0">
                          <Button
                            type="button"
                            variant={
                              !unlocked
                                ? 'secondary'
                                : gate.isMastered
                                  ? 'outline'
                                  : 'default'
                            }
                            onClick={() => handleTopicClick(topic.id, topic.sequence)}
                            className="cursor-pointer"
                          >
                            {!unlocked && <Lock className="size-3.5" />}
                            <span>
                              {!unlocked
                                ? c.actionLocked
                                : gate.isMastered
                                  ? c.actionReview
                                  : hasStarted
                                    ? c.actionContinue
                                    : c.actionStart}
                            </span>
                            {unlocked && <ArrowRight className="size-4" />}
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
    </div>
  );
};
