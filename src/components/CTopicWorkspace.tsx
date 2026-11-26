import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  HelpCircle,
  Layers,
  Loader2,
  Lock,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
  XCircle,
} from 'lucide-react';
import { getNextCTopic } from '../content/cMasteryBank';
import {
  getCTopicGateStatus,
  getOrInitCTopicProgress,
  getRequiredAnatomyLines,
} from '../lib/cMasteryEngine';
import { useLanguage } from '../context/LanguageContext';
import { AppLanguage, LearnerState } from '../types/curriculum';
import { CMasteryCheckResponse, CTopic } from '../types/cMastery';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';

interface CTopicWorkspaceProps {
  topic: CTopic;
  state: LearnerState;
  onBackToRoadmap: () => void;
  onOpenCTopic: (topicId: string) => void;
  onInspectLine: (topic: CTopic, lineNumber: number) => void;
  onDryRunStep: (topic: CTopic, stepNumber: number) => void;
  onClearPrediction: (topic: CTopic, stepNumber: number) => void;
  onPassQuizQuestion: (topic: CTopic, questionId: string) => void;
  onSaveDraft: (topicId: string, draft: string) => void;
  onRecordAiCheck: (topic: CTopic, result: CMasteryCheckResponse, draft: string) => void;
  onPassFallbackCheck: (topic: CTopic, checkId: string) => void;
}

type GateTab = 1 | 2 | 3 | 4;

const UI_COPY: Record<
  AppLanguage,
  {
    backToRoadmap: string;
    topicWord: string;
    moduleWord: string;
    minWord: string;
    masteredBadge: string;
    gateNames: Record<GateTab, string>;
    lockedGateNotice: (reqGate: number) => string;
    // Gate 1
    conceptsHeading: string;
    keyRuleLabel: string;
    anatomyHeading: string;
    anatomySub: string;
    lineInspectorHeading: string;
    whatItDoesLabel: string;
    whyItMattersLabel: string;
    keyLineTag: string;
    prevLineBtn: string;
    nextLineBtn: string;
    inspectedProgress: (done: number, total: number) => string;
    anatomyDoneTitle: string;
    proceedGate2Btn: string;
    // Gate 2
    dryRunHeading: string;
    dryRunSub: string;
    resetBtn: string;
    prevStepBtn: string;
    playBtn: string;
    pauseBtn: string;
    nextStepBtn: string;
    stepOf: (cur: number, total: number) => string;
    predictionHeading: string;
    predictionLockedHint: string;
    varsMemoryHeading: string;
    colName: string;
    colType: string;
    colAddr: string;
    colValue: string;
    callStackHeading: string;
    heapHeading: string;
    stdoutHeading: string;
    stdoutEmpty: string;
    traceTableHeading: string;
    dryRunDoneTitle: string;
    dryRunNeedPred: (done: number, total: number) => string;
    proceedGate3Btn: string;
    // Gate 3
    quizHeading: string;
    quizSub: string;
    quizProgress: (done: number, total: number) => string;
    showHintBtn: string;
    hideHintBtn: string;
    verifiedLabel: string;
    tryAgainLabel: string;
    quizDoneTitle: string;
    proceedGate4Btn: string;
    // Gate 4
    gate4Heading: string;
    gate4Sub: string;
    textareaPlaceholder: string;
    charCount: (n: number) => string;
    verifyBtn: string;
    verifyingBtn: string;
    masteryScoreLabel: string;
    coveredLabel: string;
    missingLabel: string;
    socraticLabel: string;
    hintLabel: string;
    passedVerdict: string;
    reviseVerdict: string;
    fallbackTitle: string;
    fallbackSub: string;
    fallbackToggleBtn: string;
    modelIdeaHeading: string;
    masteredBannerTitle: (seq: number) => string;
    masteredBannerSub: string;
    unlockNextBtn: (seq: number, title: string) => string;
    allCompleteBtn: string;
  }
> = {
  en: {
    backToRoadmap: 'Core C Roadmap',
    topicWord: 'Topic',
    moduleWord: 'Module',
    minWord: 'min',
    masteredBadge: 'Mastered',
    gateNames: {
      1: '1. Concept & Lines',
      2: '2. Dry-Run Lab',
      3: '3. Trace Quiz',
      4: '4. Prove Mastery',
    },
    lockedGateNotice: (req) =>
      `Complete Gate ${req} first — every stage must be verified before proceeding.`,
    conceptsHeading: 'Core Mental Model',
    keyRuleLabel: 'Key Rule',
    anatomyHeading: 'Every-Line Code Anatomy',
    anatomySub:
      'Click any line or step through with Next Line to understand what every single line does and what bug happens if it changes.',
    lineInspectorHeading: 'Line Inspector',
    whatItDoesLabel: 'What this line does',
    whyItMattersLabel: 'Why it matters / Bug trap',
    keyLineTag: 'Key line',
    prevLineBtn: 'Prev Line',
    nextLineBtn: 'Inspect & Next Line',
    inspectedProgress: (done, total) => `${done} / ${total} key lines inspected`,
    anatomyDoneTitle: 'Every key line inspected — Dry-Run Lab is now unlocked.',
    proceedGate2Btn: 'Continue to Dry-Run Lab',
    dryRunHeading: 'Step-by-Step Program Dry-Run Debugger',
    dryRunSub:
      'Watch memory addresses, live variable mutations, Call Stack / Heap, and stdout evolve on every line. Answer mid-run checkpoints to unlock the next tick.',
    resetBtn: 'Reset',
    prevStepBtn: 'Prev',
    playBtn: 'Play',
    pauseBtn: 'Pause',
    nextStepBtn: 'Next',
    stepOf: (cur, total) => `Step ${cur} / ${total}`,
    predictionHeading: 'Mid-Run Understanding Pause',
    predictionLockedHint: 'Answer correctly to unlock the next execution step.',
    varsMemoryHeading: 'Variables & Memory Map',
    colName: 'Var',
    colType: 'Type',
    colAddr: 'Address',
    colValue: 'Value',
    callStackHeading: 'Call Stack',
    heapHeading: 'Heap Memory',
    stdoutHeading: 'Stdout Console',
    stdoutEmpty: '(no output printed yet)',
    traceTableHeading: 'Dry-Run Trace Table',
    dryRunDoneTitle: 'Full program dry-run verified — Trace Quiz is now unlocked.',
    dryRunNeedPred: (done, total) =>
      `Complete all mid-run checkpoints (${done}/${total}) to unlock the quiz.`,
    proceedGate3Btn: 'Continue to Trace Quiz',
    quizHeading: 'Trace & Edge-Case Verification Quiz',
    quizSub: 'Pass all 3 deterministic checks (3/3 accuracy) to prove you can trace this C topic without guessing.',
    quizProgress: (done, total) => `${done} / ${total} verified`,
    showHintBtn: 'Show hint',
    hideHintBtn: 'Hide hint',
    verifiedLabel: 'Verified',
    tryAgainLabel: 'Review the explanation and choose again',
    quizDoneTitle: '3/3 trace checks passed — Concept Verification Gate is now unlocked.',
    proceedGate4Btn: 'Continue to Final Mastery Check',
    gate4Heading: 'Prove Your Understanding (Teach It Back)',
    gate4Sub:
      'Explain the concept in your own words (English, Bengali, or Hinglish). You must score at least 80/100 on the strict rubric to unlock the next C topic.',
    textareaPlaceholder:
      'Explain the mechanism clearly in your own words (at least 2–3 sentences covering every part of the prompt)...',
    charCount: (n) => `${n} characters (minimum 15)`,
    verifyBtn: 'Verify Understanding',
    verifyingBtn: 'Evaluating explanation...',
    masteryScoreLabel: 'Mastery Score',
    coveredLabel: 'Covered accurately',
    missingLabel: 'Missing or needs correction',
    socraticLabel: 'Examiner follow-up',
    hintLabel: 'Hint for revision',
    passedVerdict: 'Verified & Mastered',
    reviseVerdict: 'Not Yet Unlocked — Revise & Retry',
    fallbackTitle: 'Built-in Deep Verification Challenge (2/2 Required)',
    fallbackSub:
      'AI verification is currently unavailable. Answer both deep conceptual checks accurately to verify mastery and unlock the next topic.',
    fallbackToggleBtn: 'Use Built-in 2-Question Verification instead',
    modelIdeaHeading: 'Verified Mental Model Summary',
    masteredBannerTitle: (seq) => `Topic ${String(seq).padStart(2, '0')} Mastered`,
    masteredBannerSub:
      'You cleared every line walkthrough, dry-run checkpoint, trace quiz, and conceptual verification.',
    unlockNextBtn: (seq, title) => `Continue to Topic ${String(seq).padStart(2, '0')}: ${title}`,
    allCompleteBtn: 'All 12 Core C Topics Mastered · Back to Roadmap',
  },
  bn: {
    backToRoadmap: 'Core C রোডম্যাপ',
    topicWord: 'টপিক',
    moduleWord: 'মডিউল',
    minWord: 'মিনিট',
    masteredBadge: 'আয়ত্ত হয়েছে',
    gateNames: {
      1: '১. কনসেপ্ট ও লাইন',
      2: '২. ড্রাই-রান ল্যাব',
      3: '৩. ট্রেস কুইজ',
      4: '৪. যাচাইকরণ',
    },
    lockedGateNotice: (req) =>
      `আগে ধাপ ${req} সম্পূর্ণ করুন — প্রতিটি ধাপ যাচাই না হলে পরের ধাপ খুলবে না।`,
    conceptsHeading: 'মূল ধারণা',
    keyRuleLabel: 'মূল নিয়ম',
    anatomyHeading: 'প্রতিটি লাইনের কোড বিশ্লেষণ',
    anatomySub:
      'যেকোনো লাইনে ক্লিক করুন বা "পরের লাইন" চাপুন — প্রতিটি লাইন কী করে এবং বদলালে কী বাগ হয় তা জানুন।',
    lineInspectorHeading: 'লাইন ইন্সপেক্টর',
    whatItDoesLabel: 'এই লাইনটি কী করে',
    whyItMattersLabel: 'কেন জরুরি / সম্ভাব্য বাগ',
    keyLineTag: 'মূল লাইন',
    prevLineBtn: 'আগের লাইন',
    nextLineBtn: 'পরীক্ষা ও পরের লাইন',
    inspectedProgress: (done, total) => `${done} / ${total} মূল লাইন পরীক্ষা করা হয়েছে`,
    anatomyDoneTitle: 'সব মূল লাইন দেখা হয়েছে — ড্রাই-রান ল্যাব এখন আনলক।',
    proceedGate2Btn: 'ড্রাই-রান ল্যাবে যান',
    dryRunHeading: 'ধাপে ধাপে প্রোগ্রাম ড্রাই-রান ডিবাগার',
    dryRunSub:
      'প্রতিটি লাইনে মেমোরি ঠিকানা, ভেরিয়েবলের পরিবর্তন, Call Stack / Heap এবং আউটপুট দেখুন। পরের ধাপে যেতে মাঝপথের প্রশ্নের সঠিক উত্তর দিন।',
    resetBtn: 'রিসেট',
    prevStepBtn: 'আগে',
    playBtn: 'চালান',
    pauseBtn: 'বিরতি',
    nextStepBtn: 'পরে',
    stepOf: (cur, total) => `ধাপ ${cur} / ${total}`,
    predictionHeading: 'মাঝপথের বোঝাপড়া যাচাই',
    predictionLockedHint: 'পরের ধাপ আনলক করতে সঠিক উত্তর নির্বাচন করুন।',
    varsMemoryHeading: 'ভেরিয়েবল ও মেমোরি ম্যাপ',
    colName: 'নাম',
    colType: 'টাইপ',
    colAddr: 'ঠিকানা',
    colValue: 'মান',
    callStackHeading: 'Call Stack',
    heapHeading: 'Heap মেমোরি',
    stdoutHeading: 'Stdout কনসোল',
    stdoutEmpty: '(এখনো কোনো আউটপুট প্রিন্ট হয়নি)',
    traceTableHeading: 'ড্রাই-রান ট্রেস টেবিল',
    dryRunDoneTitle: 'সম্পূর্ণ ড্রাই-রান যাচাই সম্পন্ন — ট্রেস কুইজ এখন আনলক।',
    dryRunNeedPred: (done, total) =>
      `কুইজ আনলক করতে মাঝপথের সব প্রশ্ন (${done}/${total}) সম্পন্ন করুন।`,
    proceedGate3Btn: 'ট্রেস কুইজে যান',
    quizHeading: 'ট্রেস ও এজ-কেস কুইজ',
    quizSub: 'অন্যান্য ধাপে যাওয়ার আগে ৩টি প্রশ্নেরই (৩/৩) সঠিক উত্তর দিন।',
    quizProgress: (done, total) => `${done} / ${total} যাচাই সম্পন্ন`,
    showHintBtn: 'হিন্ট দেখুন',
    hideHintBtn: 'হিন্ট লুকান',
    verifiedLabel: 'যাচাইকৃত',
    tryAgainLabel: 'ব্যাখ্যাটি পড়ে আবার চেষ্টা করুন',
    quizDoneTitle: '৩/৩ ট্রেস প্রশ্ন সঠিক — চূড়ান্ত কনসেপ্ট যাচাই এখন আনলক।',
    proceedGate4Btn: 'চূড়ান্ত যাচাই ধাপে যান',
    gate4Heading: 'নিজের ভাষায় বোঝাপড়া প্রমাণ করুন',
    gate4Sub:
      'বাংলা, ইংরেজি বা হিংলিশে নিজের ভাষায় ব্যাখ্যা লিখুন। পরের টপিক আনলক করতে কমপক্ষে ৮০/১০০ স্কোর প্রয়োজন।',
    textareaPlaceholder:
      'নিজের ভাষায় স্পষ্টভাবে ব্যাখ্যা লিখুন (অন্তত ২–৩ বাক্যে প্রতিটি অংশ কভার করুন)...',
    charCount: (n) => `${n} অক্ষর (সর্বনিম্ন ১৫)`,
    verifyBtn: 'বোঝাপড়া যাচাই করুন',
    verifyingBtn: 'মূল্যায়ন চলছে...',
    masteryScoreLabel: 'মাস্টারি স্কোর',
    coveredLabel: 'সঠিকভাবে ব্যাখ্যা করা হয়েছে',
    missingLabel: 'বাদ পড়েছে বা সংশোধন দরকার',
    socraticLabel: 'পরীক্ষকের ফলো-আপ প্রশ্ন',
    hintLabel: 'সংশোধনের হিন্ট',
    passedVerdict: 'যাচাই ও আয়ত্ত সম্পন্ন',
    reviseVerdict: 'এখনো আনলক হয়নি — সংশোধন করে আবার দিন',
    fallbackTitle: 'বিল্ট-ইন গভীর যাচাই চ্যালেঞ্জ (২/২ আবশ্যিক)',
    fallbackSub:
      'AI যাচাই এখন অনুপলব্ধ। পরের টপিক আনলক করতে নিচের দুটি গভীর প্রশ্নের সঠিক উত্তর দিন।',
    fallbackToggleBtn: 'এর বদলে ২-প্রশ্নের বিল্ট-ইন যাচাই ব্যবহার করুন',
    modelIdeaHeading: 'যাচাইকৃত মূল সারাংশ',
    masteredBannerTitle: (seq) => `টপিক ${String(seq).padStart(2, '0')} আয়ত্ত হয়েছে`,
    masteredBannerSub:
      'আপনি প্রতিটি লাইনের ব্যাখ্যা, ড্রাই-রান, ট্রেস কুইজ এবং কনসেপ্ট যাচাই সম্পন্ন করেছেন।',
    unlockNextBtn: (seq, title) => `টপিক ${String(seq).padStart(2, '0')}-এ যান: ${title}`,
    allCompleteBtn: 'সব ১২টি Core C টপিক সম্পন্ন · রোডম্যাপে ফিরুন',
  },
  hinglish: {
    backToRoadmap: 'Core C Roadmap',
    topicWord: 'Topic',
    moduleWord: 'Module',
    minWord: 'min',
    masteredBadge: 'Mastered',
    gateNames: {
      1: '1. Concept & Lines',
      2: '2. Dry-Run Lab',
      3: '3. Trace Quiz',
      4: '4. Prove Mastery',
    },
    lockedGateNotice: (req) =>
      `Pehle Gate ${req} clear karo — bina verify kiye aage nahi badh sakte.`,
    conceptsHeading: 'Core Mental Model',
    keyRuleLabel: 'Key Rule',
    anatomyHeading: 'Har Line Ka Code Anatomy',
    anatomySub:
      'Kisi bhi line par click karo ya Next Line dabao — samjho har single line kya karti hai aur badalne par kya bug aayega.',
    lineInspectorHeading: 'Line Inspector',
    whatItDoesLabel: 'Yeh line kya karti hai',
    whyItMattersLabel: 'Kyun zaroori hai / Bug trap',
    keyLineTag: 'Key line',
    prevLineBtn: 'Pichli Line',
    nextLineBtn: 'Inspect & Agli Line',
    inspectedProgress: (done, total) => `${done} / ${total} key lines inspect hui`,
    anatomyDoneTitle: 'Saari key lines inspect ho gayi — Dry-Run Lab ab unlocked hai.',
    proceedGate2Btn: 'Dry-Run Lab mein jao',
    dryRunHeading: 'Step-by-Step Program Dry-Run Debugger',
    dryRunSub:
      'Har line par memory addresses, variables, Call Stack / Heap aur stdout live badalte dekho. Aage badhne ke liye beech ke checkpoints solve karo.',
    resetBtn: 'Reset',
    prevStepBtn: 'Prev',
    playBtn: 'Play',
    pauseBtn: 'Pause',
    nextStepBtn: 'Next',
    stepOf: (cur, total) => `Step ${cur} / ${total}`,
    predictionHeading: 'Mid-Run Samajh Check',
    predictionLockedHint: 'Agla step unlock karne ke liye sahi jawab chuno.',
    varsMemoryHeading: 'Variables & Memory Map',
    colName: 'Var',
    colType: 'Type',
    colAddr: 'Address',
    colValue: 'Value',
    callStackHeading: 'Call Stack',
    heapHeading: 'Heap Memory',
    stdoutHeading: 'Stdout Console',
    stdoutEmpty: '(abhi koi output print nahi hua)',
    traceTableHeading: 'Dry-Run Trace Table',
    dryRunDoneTitle: 'Poora dry-run verify ho gaya — Trace Quiz ab unlocked hai.',
    dryRunNeedPred: (done, total) =>
      `Quiz unlock karne ke liye saare mid-run checkpoints (${done}/${total}) clear karo.`,
    proceedGate3Btn: 'Trace Quiz par jao',
    quizHeading: 'Trace & Edge-Case Quiz',
    quizSub: 'Teeno questions (3/3) sahi solve karo taaki bina tukke ke C tracing prove ho sake.',
    quizProgress: (done, total) => `${done} / ${total} verified`,
    showHintBtn: 'Hint dekho',
    hideHintBtn: 'Hint chhupao',
    verifiedLabel: 'Verified',
    tryAgainLabel: 'Explanation padhkar phir se try karo',
    quizDoneTitle: '3/3 trace checks pass — Final Concept Verification ab unlocked hai.',
    proceedGate4Btn: 'Final Mastery Check par jao',
    gate4Heading: 'Apni Samajh Prove Karo (Teach It Back)',
    gate4Sub:
      'Apne shabdon mein samjhao (English, Bengali ya Hinglish mein). Agla C topic unlock karne ke liye kam se kam 80/100 score chahiye.',
    textareaPlaceholder:
      'Apne shabdon mein mechanism clearly explain karo (kam se kam 2–3 sentences)...',
    charCount: (n) => `${n} characters (minimum 15)`,
    verifyBtn: 'Samajh Verify Karo',
    verifyingBtn: 'Evaluate ho raha hai...',
    masteryScoreLabel: 'Mastery Score',
    coveredLabel: 'Sahi samjhaya',
    missingLabel: 'Missing ya galat points',
    socraticLabel: 'Examiner follow-up',
    hintLabel: 'Revision hint',
    passedVerdict: 'Verified & Mastered',
    reviseVerdict: 'Abhi Unlock Nahi Hua — Improve Karke Phir Bhejo',
    fallbackTitle: 'Built-in Deep Verification Challenge (2/2 Required)',
    fallbackSub:
      'AI verification abhi unavailable hai. Agla topic unlock karne ke liye dono deep concept checks sahi solve karo.',
    fallbackToggleBtn: 'Built-in 2-Question Verification use karo',
    modelIdeaHeading: 'Verified Mental Model Summary',
    masteredBannerTitle: (seq) => `Topic ${String(seq).padStart(2, '0')} Mastered`,
    masteredBannerSub:
      'Aapne har line walkthrough, dry-run checkpoint, trace quiz aur concept check clear kar liya.',
    unlockNextBtn: (seq, title) => `Topic ${String(seq).padStart(2, '0')} par jao: ${title}`,
    allCompleteBtn: 'Saare 12 Core C Topics Mastered · Roadmap par jao',
  },
};

export const CTopicWorkspace: React.FC<CTopicWorkspaceProps> = ({
  topic,
  state,
  onBackToRoadmap,
  onOpenCTopic,
  onInspectLine,
  onDryRunStep,
  onClearPrediction,
  onPassQuizQuestion,
  onSaveDraft,
  onRecordAiCheck,
  onPassFallbackCheck,
}) => {
  const { lang } = useLanguage();
  const c = UI_COPY[lang];

  const progress = getOrInitCTopicProgress(state, topic.id);
  const gate = getCTopicGateStatus(topic, progress);
  const nextTopic = getNextCTopic(topic.id);

  const codeLines = useMemo(() => topic.programCode.split('\n'), [topic.programCode]);
  const explainedLines = useMemo(
    () => topic.lineExplanations.slice().sort((a, b) => a.line - b.line),
    [topic.lineExplanations]
  );
  const explanationByLine = useMemo(() => {
    const map = new Map<number, (typeof topic.lineExplanations)[number]>();
    for (const item of topic.lineExplanations) {
      map.set(item.line, item);
    }
    return map;
  }, [topic.lineExplanations]);
  const requiredLineSet = useMemo(
    () => new Set(getRequiredAnatomyLines(topic)),
    [topic]
  );

  const [activeGate, setActiveGate] = useState<GateTab>(gate.activeGate);
  const [lockedGateBanner, setLockedGateBanner] = useState<number | null>(null);

  // Gate 1 state
  const [selectedLine, setSelectedLine] = useState<number>(
    explainedLines[0]?.line ?? 1
  );

  // Gate 2 state
  const [frameIndex, setFrameIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [predictionChoice, setPredictionChoice] = useState<Record<number, string>>({});

  // Gate 3 state
  const [quizChoices, setQuizChoices] = useState<Record<string, string>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  // Gate 4 state
  const [draft, setDraft] = useState<string>(progress.lastExplanationDraft);
  const [isCheckingAi, setIsCheckingAi] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [showFallback, setShowFallback] = useState<boolean>(false);
  const [fallbackChoices, setFallbackChoices] = useState<Record<string, string>>({});

  // Reset local workspace state when switching topics
  useEffect(() => {
    const freshProg = getOrInitCTopicProgress(state, topic.id);
    const freshGate = getCTopicGateStatus(topic, freshProg);
    setActiveGate(freshGate.activeGate);
    setLockedGateBanner(null);
    setSelectedLine(explainedLines[0]?.line ?? 1);
    setFrameIndex(0);
    setIsPlaying(false);
    setPredictionChoice({});
    setQuizChoices({});
    setOpenHints({});
    setDraft(freshProg.lastExplanationDraft);
    setAiError(null);
    setShowFallback(false);
    setFallbackChoices({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic.id]);

  // Record initial displayed line when entering Gate 1
  useEffect(() => {
    if (activeGate === 1 && explainedLines.length > 0) {
      const firstLine = explainedLines[0].line;
      if (!progress.inspectedLines.includes(firstLine)) {
        onInspectLine(topic, firstLine);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeGate, topic.id]);

  // Record step 1 progress when entering Gate 2
  useEffect(() => {
    if (activeGate === 2 && gate.gate2Unlocked) {
      const currentFrame = topic.dryRunFrames[frameIndex];
      if (currentFrame) {
        onDryRunStep(topic, currentFrame.stepNumber);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeGate, frameIndex, topic.id]);

  const currentFrame = topic.dryRunFrames[frameIndex] ?? topic.dryRunFrames[0];
  const currentPredictionPending =
    Boolean(currentFrame?.predictionCheck) &&
    !progress.clearedPredictionSteps.includes(currentFrame.stepNumber);

  // Autoplay timer for Gate 2 (auto-pauses on prediction checkpoint or last step)
  useEffect(() => {
    if (!isPlaying || activeGate !== 2) return;
    if (currentPredictionPending || frameIndex >= topic.dryRunFrames.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setFrameIndex((idx) => Math.min(topic.dryRunFrames.length - 1, idx + 1));
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [isPlaying, activeGate, currentPredictionPending, frameIndex, topic.dryRunFrames.length]);

  const handleSelectGate = (target: GateTab) => {
    if (target === 2 && !gate.gate2Unlocked) {
      setLockedGateBanner(1);
      return;
    }
    if (target === 3 && !gate.gate3Unlocked) {
      setLockedGateBanner(2);
      return;
    }
    if (target === 4 && !gate.gate4Unlocked) {
      setLockedGateBanner(3);
      return;
    }
    setLockedGateBanner(null);
    setIsPlaying(false);
    setActiveGate(target);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Gate 1 handlers
  const handleSelectCodeLine = (lineNum: number) => {
    if (!explanationByLine.has(lineNum)) return;
    if (explanationByLine.has(selectedLine) && !progress.inspectedLines.includes(selectedLine)) {
      onInspectLine(topic, selectedLine);
    }
    setSelectedLine(lineNum);
    onInspectLine(topic, lineNum);
  };

  const currentExplainIdx = explainedLines.findIndex((e) => e.line === selectedLine);
  const handleStepLine = (dir: -1 | 1) => {
    if (explainedLines.length === 0) return;
    // Always mark current line inspected when stepping forward
    if (dir === 1 && explanationByLine.has(selectedLine)) {
      onInspectLine(topic, selectedLine);
    }
    if (dir === 1 && currentExplainIdx >= explainedLines.length - 1) {
      const nextUninspected = explainedLines.find(
        (item) =>
          requiredLineSet.has(item.line) &&
          item.line !== selectedLine &&
          !progress.inspectedLines.includes(item.line)
      );
      if (nextUninspected) {
        setSelectedLine(nextUninspected.line);
        onInspectLine(topic, nextUninspected.line);
      } else if (gate.gate1Done) {
        handleSelectGate(2);
      }
      return;
    }
    const nextIdx = Math.max(
      0,
      Math.min(explainedLines.length - 1, (currentExplainIdx < 0 ? 0 : currentExplainIdx) + dir)
    );
    const nextLine = explainedLines[nextIdx].line;
    setSelectedLine(nextLine);
    onInspectLine(topic, nextLine);
  };

  // Gate 2 handlers
  const handleSelectPrediction = (stepNumber: number, optionId: string, isCorrect: boolean) => {
    setPredictionChoice((prev) => ({ ...prev, [stepNumber]: optionId }));
    if (isCorrect) {
      onClearPrediction(topic, stepNumber);
    }
  };

  // Gate 3 handlers
  const handleSelectQuizOption = (questionId: string, optionId: string, isCorrect: boolean) => {
    setQuizChoices((prev) => ({ ...prev, [questionId]: optionId }));
    if (isCorrect) {
      onPassQuizQuestion(topic, questionId);
    }
  };

  // Gate 4 handlers
  const handleVerifyConcept = async () => {
    const trimmed = draft.trim();
    if (trimmed.length < 15) return;
    setIsCheckingAi(true);
    setAiError(null);
    onSaveDraft(topic.id, trimmed);

    try {
      const res = await fetch('/api/c-mastery-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topicId: topic.id,
          learnerExplanation: trimmed,
          language: lang,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg =
          typeof data?.error === 'string'
            ? data.error
            : 'Unable to reach AI verification right now. Complete the Built-in Verification Challenge below.';
        setAiError(msg);
        if (res.status >= 500 || res.status === 429) {
          setShowFallback(true);
        }
        return;
      }
      onRecordAiCheck(topic, data as CMasteryCheckResponse, trimmed);
    } catch {
      setAiError(
        'Network error while reaching AI verifier. Complete the Built-in 2-Question Verification Challenge below.'
      );
      setShowFallback(true);
    } finally {
      setIsCheckingAi(false);
    }
  };

  const handleSelectFallbackOption = (checkId: string, optionId: string, isCorrect: boolean) => {
    setFallbackChoices((prev) => ({ ...prev, [checkId]: optionId }));
    if (isCorrect) {
      onPassFallbackCheck(topic, checkId);
    }
  };

  const activeLineInfo = explanationByLine.get(selectedLine) ?? explainedLines[0];
  const visibleTraceFrames = topic.dryRunFrames.slice(0, frameIndex + 1);

  return (
    <div className="space-y-6">
      {/* Top Mastery Rail */}
      <Card>
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onBackToRoadmap}
              className="-ml-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{c.backToRoadmap}</span>
            </Button>

            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground tabular-nums">
              <Badge variant="outline" className="font-mono text-[11px]">
                {c.topicWord} {String(topic.sequence).padStart(2, '0')} / 12
              </Badge>
              <span>
                {c.moduleWord} {topic.moduleNumber}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {topic.estimatedMinutes} {c.minWord}
              </span>
              {gate.isMastered && (
                <Badge
                  variant="secondary"
                  className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {c.masteredBadge}
                </Badge>
              )}
            </div>
          </div>

          <div className="space-y-1">
            <CardTitle className="text-xl sm:text-2xl font-semibold tracking-tight">
              {String(topic.sequence).padStart(2, '0')}. {topic.title[lang]}
            </CardTitle>
            <CardDescription className="text-sm leading-relaxed">
              {topic.summary[lang]}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          <Separator />

          {/* 4-Gate Stepper */}
          <div
            className="grid grid-cols-2 lg:grid-cols-4 gap-2 pt-1"
            role="tablist"
            aria-label="Topic mastery gates"
          >
            {([1, 2, 3, 4] as GateTab[]).map((g) => {
              const unlocked =
                g === 1
                  ? true
                  : g === 2
                    ? gate.gate2Unlocked
                    : g === 3
                      ? gate.gate3Unlocked
                      : gate.gate4Unlocked;
              const done =
                g === 1
                  ? gate.gate1Done
                  : g === 2
                    ? gate.gate2Done
                    : g === 3
                      ? gate.gate3Done
                      : gate.gate4Done;
              const active = activeGate === g;

              return (
                <button
                  key={g}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectGate(g)}
                  className={`px-3 py-2.5 rounded-lg border text-left transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                    active
                      ? 'border-primary bg-primary/10 text-primary'
                      : done
                        ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15'
                        : unlocked
                          ? 'border-border bg-card text-foreground hover:bg-muted/50'
                          : 'border-border bg-muted/40 text-muted-foreground'
                  }`}
                >
                  <span className="text-xs font-semibold truncate">{c.gateNames[g]}</span>
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : !unlocked ? (
                    <Lock className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  ) : null}
                </button>
              );
            })}
          </div>

          {lockedGateBanner !== null && (
            <Alert className="border-amber-500/40 bg-amber-500/10 py-2.5">
              <Lock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <AlertDescription className="text-xs text-amber-900 dark:text-amber-200">
                {c.lockedGateNotice(lockedGateBanner)}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* ===================================================================== */}
      {/* GATE 1: CONCEPT & EVERY-LINE CODE ANATOMY                             */}
      {/* ===================================================================== */}
      {activeGate === 1 && (
        <div className="space-y-6">
          {/* Concept Blocks */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-semibold text-foreground">{c.conceptsHeading}</h2>
              <p className="text-xs text-muted-foreground">
                {topic.keyConcepts.map((kc) => kc[lang]).join(' · ')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topic.conceptBlocks.map((block, idx) => (
                <Card key={idx}>
                  <CardContent className="space-y-3">
                    <h3 className="text-base font-semibold text-foreground">
                      {block.heading[lang]}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {block.body[lang]}
                    </p>
                    <div className="rounded-md bg-muted/50 border border-border px-3.5 py-2.5 text-xs text-foreground/85 leading-relaxed">
                      <span className="font-semibold text-foreground">{c.keyRuleLabel}: </span>
                      {block.keyRule[lang]}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Interactive Every-Line Code Anatomy */}
          <Card className="py-0 gap-0 overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  {c.anatomyHeading} · {topic.programTitle[lang]}
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">{c.anatomySub}</p>
              </div>
              <Badge variant="outline" className="font-mono text-xs tabular-nums whitespace-nowrap">
                {c.inspectedProgress(gate.inspectedRequiredCount, gate.totalRequiredLines)}
              </Badge>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
              {/* Left: Clickable Line-by-Line C Source */}
              <div className="lg:col-span-7 flex flex-col justify-between bg-muted/25">
                <div className="p-3 sm:p-4 overflow-x-auto">
                  <div className="font-mono text-xs sm:text-[13px] leading-6 min-w-[340px]">
                    {codeLines.map((lineText, idx) => {
                      const lineNum = idx + 1;
                      const explain = explanationByLine.get(lineNum);
                      const isSelected = selectedLine === lineNum;
                      const isInspected = progress.inspectedLines.includes(lineNum);
                      const isKey = requiredLineSet.has(lineNum);

                      if (!explain) {
                        return (
                          <div
                            key={lineNum}
                            className="flex items-center gap-3 px-2.5 py-0.5 text-muted-foreground/40 select-none"
                          >
                            <span className="w-6 text-right tabular-nums text-[11px]">
                              {lineNum}
                            </span>
                            <span>&nbsp;</span>
                          </div>
                        );
                      }

                      return (
                        <button
                          key={lineNum}
                          type="button"
                          onClick={() => handleSelectCodeLine(lineNum)}
                          className={`w-full text-left flex items-center gap-3 px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-primary/15 text-primary ring-1 ring-primary/30'
                              : 'text-foreground hover:bg-muted'
                          }`}
                        >
                          <span className="w-6 text-right tabular-nums text-[11px] text-muted-foreground shrink-0">
                            {lineNum}
                          </span>
                          <span className="w-4 shrink-0 flex items-center justify-center">
                            {isInspected ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            ) : isKey ? (
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-amber-500"
                                title={c.keyLineTag}
                              />
                            ) : null}
                          </span>
                          <code className="whitespace-pre flex-1">{lineText}</code>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Line Navigation Toolbar */}
                <div className="px-4 py-3 border-t border-border bg-card flex items-center justify-between gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={() => handleStepLine(-1)}
                    disabled={currentExplainIdx <= 0}
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>{c.prevLineBtn}</span>
                  </Button>
                  <Button
                    type="button"
                    size="xs"
                    onClick={() =>
                      gate.gate1Done && currentExplainIdx >= explainedLines.length - 1
                        ? handleSelectGate(2)
                        : handleStepLine(1)
                    }
                  >
                    <span>
                      {gate.gate1Done && currentExplainIdx >= explainedLines.length - 1
                        ? c.proceedGate2Btn
                        : c.nextLineBtn}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              {/* Right: Line Inspector */}
              <div className="lg:col-span-5 p-5 space-y-4 bg-card">
                {activeLineInfo && (
                  <>
                    <div className="space-y-1 pb-3 border-b border-border">
                      <p className="text-xs font-mono font-semibold text-primary tabular-nums">
                        Line {activeLineInfo.line} · {activeLineInfo.role[lang]}
                        {activeLineInfo.isKeyLine ? ` · ${c.keyLineTag}` : ''}
                      </p>
                      <pre className="mt-2 rounded-md bg-muted/60 border border-border px-3 py-2 font-mono text-xs text-foreground overflow-x-auto">
                        {codeLines[activeLineInfo.line - 1]?.trim()}
                      </pre>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        {c.whatItDoesLabel}
                      </p>
                      <p className="text-sm text-foreground/90 leading-relaxed">
                        {activeLineInfo.whatItDoes[lang]}
                      </p>
                    </div>

                    <div className="rounded-md border border-amber-500/35 bg-amber-500/10 p-3.5 space-y-1">
                      <p className="text-xs font-semibold text-amber-900 dark:text-amber-200">
                        {c.whyItMattersLabel}
                      </p>
                      <p className="text-xs sm:text-sm text-amber-950/90 dark:text-amber-100/90 leading-relaxed">
                        {activeLineInfo.whyItMatters[lang]}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </Card>

          {/* Gate 1 -> Gate 2 Unlock Banner */}
          {gate.gate1Done && (
            <Card className="border-emerald-500/40 bg-emerald-500/10" size="sm">
              <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-900 dark:text-emerald-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{c.anatomyDoneTitle}</span>
                </div>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => handleSelectGate(2)}
                  className="whitespace-nowrap"
                >
                  <span>{c.proceedGate2Btn}</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* GATE 2: INTERACTIVE DRY-RUN DEBUGGER (TWO-ZONE SANDBOX)               */}
      {/* ===================================================================== */}
      {activeGate === 2 && currentFrame && (
        <div className="space-y-6">
          <Card className="py-0 gap-0 overflow-hidden">
            {/* Debugger Header & Controls */}
            <div className="px-5 py-4 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-foreground">{c.dryRunHeading}</h2>
                <p className="text-xs text-muted-foreground mt-0.5">{c.dryRunSub}</p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => {
                    setIsPlaying(false);
                    setFrameIndex(0);
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{c.resetBtn}</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => {
                    setIsPlaying(false);
                    setFrameIndex((idx) => Math.max(0, idx - 1));
                  }}
                  disabled={frameIndex <= 0}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>{c.prevStepBtn}</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => setIsPlaying((p) => !p)}
                  disabled={
                    currentPredictionPending || frameIndex >= topic.dryRunFrames.length - 1
                  }
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? c.pauseBtn : c.playBtn}</span>
                </Button>
                <Button
                  type="button"
                  size="xs"
                  onClick={() => {
                    setIsPlaying(false);
                    setFrameIndex((idx) => Math.min(topic.dryRunFrames.length - 1, idx + 1));
                  }}
                  disabled={
                    currentPredictionPending || frameIndex >= topic.dryRunFrames.length - 1
                  }
                >
                  {currentPredictionPending && <Lock className="w-3 h-3" />}
                  <span>{c.nextStepBtn}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>

            {/* Two-Zone Sandbox Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
              {/* Left Zone (~58%): Executing Code + Active Narration + Prediction Pause */}
              <div className="lg:col-span-7 flex flex-col bg-muted/25">
                <div className="px-4 py-2.5 border-b border-border bg-card flex items-center justify-between text-xs font-mono text-muted-foreground tabular-nums">
                  <span>
                    {c.stepOf(currentFrame.stepNumber, topic.dryRunFrames.length)} · Line{' '}
                    {currentFrame.activeLine}
                  </span>
                  <Badge variant="secondary" className="font-sans text-primary">
                    {currentFrame.phase[lang]}
                  </Badge>
                </div>

                {/* Source with active line highlight */}
                <div className="p-3 sm:p-4 overflow-x-auto">
                  <div className="font-mono text-xs sm:text-[13px] leading-6 min-w-[340px]">
                    {codeLines.map((lineText, idx) => {
                      const lineNum = idx + 1;
                      const isActive = currentFrame.activeLine === lineNum;
                      return (
                        <div
                          key={lineNum}
                          className={`flex items-center gap-3 px-2.5 py-0.5 rounded-md transition-colors ${
                            isActive
                              ? 'bg-primary/15 text-primary font-semibold ring-1 ring-primary/30'
                              : 'text-foreground/85'
                          }`}
                        >
                          <span className="w-6 text-right tabular-nums text-[11px] text-muted-foreground shrink-0">
                            {lineNum}
                          </span>
                          <span className="w-3 text-[10px] text-primary shrink-0">
                            {isActive ? '▶' : ''}
                          </span>
                          <code className="whitespace-pre flex-1">{lineText || ' '}</code>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Step Narration */}
                <div className="px-5 py-4 border-t border-border bg-card space-y-3">
                  <p className="text-sm text-foreground leading-relaxed">
                    {currentFrame.narration[lang]}
                  </p>

                  {/* Mid-Run Prediction Pause */}
                  {currentFrame.predictionCheck && (
                    <div
                      className={`rounded-lg border p-4 space-y-3 ${
                        currentPredictionPending
                          ? 'border-amber-500/45 bg-amber-500/10'
                          : 'border-emerald-500/40 bg-emerald-500/10'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs font-semibold">
                          {currentPredictionPending ? (
                            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          )}
                          <span
                            className={
                              currentPredictionPending
                                ? 'text-amber-900 dark:text-amber-200'
                                : 'text-emerald-800 dark:text-emerald-300'
                            }
                          >
                            {c.predictionHeading}
                          </span>
                        </div>
                        {currentPredictionPending && (
                          <span className="text-[11px] font-medium text-amber-800 dark:text-amber-300">
                            {c.predictionLockedHint}
                          </span>
                        )}
                      </div>

                      <p className="text-sm font-medium text-foreground">
                        {currentFrame.predictionCheck.prompt[lang]}
                      </p>

                      <div className="space-y-2">
                        {currentFrame.predictionCheck.options.map((opt) => {
                          const chosenId = predictionChoice[currentFrame.stepNumber];
                          const isChosen = chosenId === opt.id;
                          const cleared = !currentPredictionPending;
                          return (
                            <div key={opt.id} className="space-y-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  handleSelectPrediction(
                                    currentFrame.stepNumber,
                                    opt.id,
                                    opt.isCorrect
                                  )
                                }
                                className={`w-full text-left px-3.5 py-2.5 rounded-md border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                                  (isChosen && opt.isCorrect) || (cleared && opt.isCorrect)
                                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200'
                                    : isChosen && !opt.isCorrect
                                      ? 'border-destructive bg-destructive/10 text-destructive'
                                      : 'border-border bg-card text-foreground hover:bg-muted/50'
                                }`}
                              >
                                <span className="font-mono uppercase mr-2 text-muted-foreground">
                                  ({opt.id})
                                </span>
                                {opt.label}
                              </button>
                              {isChosen && (
                                <p
                                  className={`text-xs px-2 leading-relaxed ${
                                    opt.isCorrect
                                      ? 'text-emerald-700 dark:text-emerald-300'
                                      : 'text-destructive'
                                  }`}
                                >
                                  {opt.feedback[lang]}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Zone (~42%): Live Variable & Memory Inspector + Stack/Heap + Stdout */}
              <div className="lg:col-span-5 p-5 space-y-5 bg-card">
                {/* Variables & Memory Map */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                    <Cpu className="w-3.5 h-3.5 text-primary" />
                    <span>{c.varsMemoryHeading}</span>
                  </div>
                  <div className="rounded-md border border-border overflow-hidden">
                    <Table className="font-mono text-xs tabular-nums">
                      <TableHeader>
                        <TableRow className="bg-muted/50 hover:bg-muted/50">
                          <TableHead className="px-2.5 h-8">{c.colName}</TableHead>
                          <TableHead className="px-2.5 h-8">{c.colType}</TableHead>
                          <TableHead className="px-2.5 h-8">{c.colAddr}</TableHead>
                          <TableHead className="px-2.5 h-8">{c.colValue}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {currentFrame.variables.map((v, i) => (
                          <TableRow
                            key={`${v.name}-${i}`}
                            className={v.changed ? 'bg-emerald-500/10' : ''}
                          >
                            <TableCell className="px-2.5 py-2 font-semibold text-foreground">
                              {v.name}
                            </TableCell>
                            <TableCell className="px-2.5 py-2 text-muted-foreground">
                              {v.type}
                            </TableCell>
                            <TableCell className="px-2.5 py-2 text-muted-foreground">
                              {v.address}
                            </TableCell>
                            <TableCell
                              className={`px-2.5 py-2 font-semibold whitespace-normal ${
                                v.changed
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-foreground'
                              }`}
                            >
                              {v.value}
                              {v.note ? (
                                <span className="block font-sans text-[11px] font-normal text-muted-foreground">
                                  {v.note}
                                </span>
                              ) : null}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>

                {/* Call Stack (when present) */}
                {currentFrame.callStack && currentFrame.callStack.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                      <Layers className="w-3.5 h-3.5 text-primary" />
                      <span>{c.callStackHeading}</span>
                    </div>
                    <div className="space-y-1.5">
                      {currentFrame.callStack.map((sf, idx) => (
                        <div
                          key={`${sf.fnName}-${idx}`}
                          className={`rounded-md border px-3 py-2 text-xs font-mono flex items-center justify-between gap-2 ${
                            sf.status === 'active'
                              ? 'border-primary/40 bg-primary/10 text-primary'
                              : sf.status === 'returning'
                                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                                : 'border-border bg-muted/40 text-muted-foreground'
                          }`}
                        >
                          <span className="font-semibold">{sf.fnName}</span>
                          <span className="text-[11px] truncate">{sf.locals}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Heap Memory (when present) */}
                {currentFrame.heapBlocks && currentFrame.heapBlocks.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                      <Cpu className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{c.heapHeading}</span>
                    </div>
                    <div className="space-y-1.5">
                      {currentFrame.heapBlocks.map((hb, idx) => (
                        <div
                          key={`${hb.address}-${idx}`}
                          className={`rounded-md border px-3 py-2 text-xs font-mono space-y-1 ${
                            hb.status === 'allocated'
                              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
                              : 'border-destructive/40 bg-destructive/10 text-destructive'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold">{hb.address}</span>
                            <span className="text-[11px]">{hb.label}</span>
                          </div>
                          <div className="text-xs font-semibold">{hb.values}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Stdout Console */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                    <Terminal className="w-3.5 h-3.5 text-muted-foreground" />
                    <span>{c.stdoutHeading}</span>
                  </div>
                  <div className="rounded-md border border-border bg-zinc-950 text-zinc-100 p-3 font-mono text-xs min-h-[54px] space-y-1">
                    {currentFrame.stdout.length === 0 ? (
                      <span className="text-zinc-400">{c.stdoutEmpty}</span>
                    ) : (
                      currentFrame.stdout.map((line, i) => <div key={i}>{line}</div>)
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Growing Dry-Run Trace Table */}
          <Card className="py-0 gap-0 overflow-hidden">
            <div className="px-5 py-3 border-b border-border">
              <h3 className="text-sm font-semibold text-foreground">{c.traceTableHeading}</h3>
            </div>
            <Table className="font-mono text-xs tabular-nums">
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="px-4 h-9">#</TableHead>
                  {topic.traceColumns.map((col) => (
                    <TableHead key={col} className="px-4 h-9 whitespace-nowrap">
                      {col}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {visibleTraceFrames.map((fr) => {
                  const isCurrent = fr.stepNumber === currentFrame.stepNumber;
                  return (
                    <TableRow
                      key={fr.stepNumber}
                      className={
                        isCurrent ? 'bg-primary/10 font-semibold text-foreground' : 'text-foreground/80'
                      }
                    >
                      <TableCell className="px-4 py-2 text-muted-foreground">{fr.stepNumber}</TableCell>
                      {topic.traceColumns.map((col) => (
                        <TableCell key={col} className="px-4 py-2 whitespace-nowrap">
                          {fr.traceRow[col] ?? '—'}
                        </TableCell>
                      ))}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>

          {/* Gate 2 Completion Status */}
          {gate.gate2Done ? (
            <Card className="border-emerald-500/40 bg-emerald-500/10" size="sm">
              <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-900 dark:text-emerald-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{c.dryRunDoneTitle}</span>
                </div>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => handleSelectGate(3)}
                  className="whitespace-nowrap"
                >
                  <span>{c.proceedGate3Btn}</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ) : (
            frameIndex === topic.dryRunFrames.length - 1 &&
            gate.clearedPredictionsCount < gate.totalPredictions && (
              <Alert className="border-amber-500/40 bg-amber-500/10">
                <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <AlertDescription className="text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                  {c.dryRunNeedPred(gate.clearedPredictionsCount, gate.totalPredictions)}
                </AlertDescription>
              </Alert>
            )
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* GATE 3: TRACE & EDGE-CASE QUIZ (3/3 REQUIRED)                         */}
      {/* ===================================================================== */}
      {activeGate === 3 && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-foreground">{c.quizHeading}</h2>
              <p className="text-sm text-muted-foreground">{c.quizSub}</p>
            </div>
            <Badge variant="outline" className="font-mono text-xs tabular-nums">
              {c.quizProgress(gate.passedQuizCount, gate.totalQuizCount)}
            </Badge>
          </div>

          <div className="space-y-4">
            {topic.traceQuiz.map((q, qIdx) => {
              const passed = progress.passedQuizIds.includes(q.id);
              const selectedOptId = quizChoices[q.id];
              const selectedOpt = q.options.find((o) => o.id === selectedOptId);
              const hintOpen = Boolean(openHints[q.id]);

              return (
                <Card
                  key={q.id}
                  className={passed ? 'border-emerald-500/40' : ''}
                >
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm sm:text-[15px] font-semibold text-foreground">
                        <span className="font-mono text-xs text-muted-foreground mr-2">
                          Q{qIdx + 1}.
                        </span>
                        {q.prompt[lang]}
                      </p>
                      {passed && (
                        <Badge
                          variant="secondary"
                          className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 shrink-0"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {c.verifiedLabel}
                        </Badge>
                      )}
                    </div>

                    {q.codeSnippet && (
                      <pre className="rounded-md bg-muted/50 border border-border p-3.5 font-mono text-xs text-foreground overflow-x-auto">
                        {q.codeSnippet}
                      </pre>
                    )}

                    <div className="space-y-2">
                      {q.options.map((opt) => {
                        const isChosen = selectedOptId === opt.id;
                        const showCorrect = (passed && opt.isCorrect) || (isChosen && opt.isCorrect);
                        const showWrong = isChosen && !opt.isCorrect;

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleSelectQuizOption(q.id, opt.id, opt.isCorrect)}
                            className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${
                              showCorrect
                                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200 font-medium'
                                : showWrong
                                  ? 'border-destructive bg-destructive/10 text-destructive'
                                  : 'border-border bg-card text-foreground hover:bg-muted/50'
                            }`}
                          >
                            <span className="font-mono text-xs uppercase text-muted-foreground mt-0.5 shrink-0">
                              ({opt.id})
                            </span>
                            <span className="flex-1">{opt.label}</span>
                            {showCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            )}
                            {showWrong && (
                              <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {selectedOpt && (
                      <Alert
                        variant={selectedOpt.isCorrect ? 'default' : 'destructive'}
                        className={
                          selectedOpt.isCorrect
                            ? 'border-emerald-500/40 bg-emerald-500/10'
                            : ''
                        }
                      >
                        <AlertDescription
                          className={
                            selectedOpt.isCorrect
                              ? 'text-emerald-900 dark:text-emerald-200 leading-relaxed'
                              : 'leading-relaxed'
                          }
                        >
                          <p>{selectedOpt.feedback[lang]}</p>
                          {!selectedOpt.isCorrect && (
                            <p className="mt-1 font-medium">{c.tryAgainLabel}</p>
                          )}
                        </AlertDescription>
                      </Alert>
                    )}

                    <div>
                      <Button
                        type="button"
                        variant="link"
                        size="xs"
                        onClick={() =>
                          setOpenHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className="px-0"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>{hintOpen ? c.hideHintBtn : c.showHintBtn}</span>
                      </Button>
                      {hintOpen && (
                        <p className="mt-2 rounded-md bg-muted/50 border border-border px-3 py-2 text-xs text-muted-foreground leading-relaxed">
                          {q.hint[lang]}
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {gate.gate3Done && (
            <Card className="border-emerald-500/40 bg-emerald-500/10" size="sm">
              <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-900 dark:text-emerald-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{c.quizDoneTitle}</span>
                </div>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => handleSelectGate(4)}
                  className="whitespace-nowrap"
                >
                  <span>{c.proceedGate4Btn}</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* GATE 4: AI CONCEPT VERIFICATION ("TEACH IT BACK") + STRICT FALLBACK   */}
      {/* ===================================================================== */}
      {activeGate === 4 && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                <ShieldCheck className="w-4 h-4" />
                <span>{c.gate4Heading}</span>
              </div>
              <CardDescription className="text-sm leading-relaxed">{c.gate4Sub}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              {/* Teach-Back Prompt */}
              <div className="rounded-md bg-muted/50 border border-border p-4 text-sm font-medium text-foreground leading-relaxed">
                {topic.conceptGate.prompt[lang]}
              </div>

              {/* Learner Explanation Form */}
              <div className="space-y-2.5">
                <Textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onBlur={() => onSaveDraft(topic.id, draft)}
                  rows={5}
                  maxLength={1800}
                  placeholder={c.textareaPlaceholder}
                  className="leading-relaxed"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-mono text-muted-foreground tabular-nums">
                    {c.charCount(draft.trim().length)}
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    {!showFallback && !gate.isMastered && (
                      <Button
                        type="button"
                        variant="link"
                        size="xs"
                        onClick={() => setShowFallback(true)}
                        className="text-muted-foreground"
                      >
                        {c.fallbackToggleBtn}
                      </Button>
                    )}
                    <Button
                      type="button"
                      onClick={handleVerifyConcept}
                      disabled={isCheckingAi || draft.trim().length < 15}
                      className="whitespace-nowrap"
                    >
                      {isCheckingAi ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{c.verifyingBtn}</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="w-4 h-4" />
                          <span>{c.verifyBtn}</span>
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* AI Service Error Banner */}
              {aiError && (
                <Alert className="border-amber-500/45 bg-amber-500/10">
                  <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <AlertDescription className="text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                    {aiError}
                  </AlertDescription>
                </Alert>
              )}

              {/* Structured AI Feedback */}
              {progress.lastAiFeedback && (
                <div
                  className={`rounded-lg border p-4 sm:p-5 space-y-4 ${
                    progress.lastAiFeedback.understood
                      ? 'border-emerald-500/40 bg-emerald-500/10'
                      : 'border-amber-500/40 bg-amber-500/10'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
                    <span
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                        progress.lastAiFeedback.understood
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-amber-800 dark:text-amber-300'
                      }`}
                    >
                      {progress.lastAiFeedback.understood ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <AlertTriangle className="w-4 h-4" />
                      )}
                      {progress.lastAiFeedback.understood ? c.passedVerdict : c.reviseVerdict}
                    </span>
                    <Badge variant="secondary" className="font-mono text-xs tabular-nums">
                      {c.masteryScoreLabel}: {progress.lastAiFeedback.masteryScore} / 100
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                    {progress.lastAiFeedback.coveredConcepts.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="font-semibold text-emerald-700 dark:text-emerald-400">
                          {c.coveredLabel}
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-foreground/85">
                          {progress.lastAiFeedback.coveredConcepts.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {progress.lastAiFeedback.missingOrWrongConcepts.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="font-semibold text-destructive">{c.missingLabel}</p>
                        <ul className="list-disc pl-4 space-y-1 text-foreground/85">
                          {progress.lastAiFeedback.missingOrWrongConcepts.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5 text-xs sm:text-sm">
                    <p className="font-semibold text-foreground">{c.socraticLabel}</p>
                    <p className="text-foreground/85 leading-relaxed">
                      {progress.lastAiFeedback.socraticFollowUp}
                    </p>
                  </div>

                  {progress.lastAiFeedback.nextHint && !progress.lastAiFeedback.understood && (
                    <div className="rounded-md bg-card border border-amber-500/35 px-3.5 py-2.5 text-xs text-foreground/85">
                      <span className="font-semibold text-amber-800 dark:text-amber-300">
                        {c.hintLabel}:{' '}
                      </span>
                      {progress.lastAiFeedback.nextHint}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Strict 2-Question Fallback Verification Challenge */}
          {showFallback && !gate.isMastered && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{c.fallbackTitle}</CardTitle>
                <CardDescription className="text-xs sm:text-sm">{c.fallbackSub}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {topic.conceptGate.fallbackChecks.map((fc, idx) => {
                  const passed = progress.passedFallbackIds.includes(fc.id);
                  const chosenId = fallbackChoices[fc.id];
                  const chosenOpt = fc.options.find((o) => o.id === chosenId);

                  return (
                    <div
                      key={fc.id}
                      className={`rounded-lg border p-4 space-y-3 ${
                        passed ? 'border-emerald-500/40 bg-emerald-500/10' : 'border-border'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-foreground">
                          <span className="font-mono text-xs text-muted-foreground mr-2">
                            #{idx + 1}
                          </span>
                          {fc.prompt[lang]}
                        </p>
                        {passed && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        )}
                      </div>

                      <div className="space-y-2">
                        {fc.options.map((opt) => {
                          const isChosen = chosenId === opt.id;
                          const showOk = (passed && opt.isCorrect) || (isChosen && opt.isCorrect);
                          const showBad = isChosen && !opt.isCorrect;

                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                handleSelectFallbackOption(fc.id, opt.id, opt.isCorrect)
                              }
                              className={`w-full text-left px-3.5 py-2.5 rounded-md border text-xs sm:text-sm transition-colors cursor-pointer ${
                                showOk
                                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200 font-medium'
                                  : showBad
                                    ? 'border-destructive bg-destructive/10 text-destructive'
                                    : 'border-border bg-card text-foreground hover:bg-muted/50'
                              }`}
                            >
                              <span className="font-mono uppercase text-muted-foreground mr-2">
                                ({opt.id})
                              </span>
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>

                      {chosenOpt && (
                        <p
                          className={`text-xs leading-relaxed ${
                            chosenOpt.isCorrect
                              ? 'text-emerald-700 dark:text-emerald-300'
                              : 'text-destructive'
                          }`}
                        >
                          {chosenOpt.feedback[lang]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          )}

          {/* Mastered Celebration & Unlock Next Topic CTA */}
          {gate.isMastered && (
            <Card className="border-emerald-500/45 bg-emerald-500/10">
              <CardContent className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-emerald-900 dark:text-emerald-200">
                        {c.masteredBannerTitle(topic.sequence)}
                      </h3>
                      <p className="text-sm text-emerald-800 dark:text-emerald-300">
                        {c.masteredBannerSub}
                      </p>
                    </div>
                  </div>

                  {nextTopic ? (
                    <Button
                      type="button"
                      onClick={() => onOpenCTopic(nextTopic.id)}
                      className="whitespace-nowrap shrink-0"
                    >
                      <span>{c.unlockNextBtn(nextTopic.sequence, nextTopic.title[lang])}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      onClick={onBackToRoadmap}
                      className="whitespace-nowrap shrink-0"
                    >
                      <span>{c.allCompleteBtn}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  )}
                </div>

                <div className="rounded-md bg-card border border-emerald-500/30 p-4 space-y-1">
                  <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    {c.modelIdeaHeading}
                  </p>
                  <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
                    {topic.conceptGate.modelIdea[lang]}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
};
