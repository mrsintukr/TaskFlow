import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileCheck2,
  Flag,
  History,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';
import { getPyqById } from '../content/pyqBank';
import { useLanguage } from '../context/LanguageContext';
import {
  MOCK_PRESET_CONFIG,
  SubjectiveGradeInput,
  applySelfScoreToReport,
  calculateMakautGrade,
  evaluateMockExamReport,
  formatCountdown,
  generateMockExam,
  resolveSubmittedGroupIds,
  setMockMcqAnswer,
  toggleMockFlag,
  toggleMockSelectedQuestion,
  updateMockWrittenAnswer,
} from '../lib/mockExamEngine';
import { AppLanguage, LearnerState } from '../types/curriculum';
import {
  ActiveMockExam,
  MockExamPreset,
  MockExamReport,
  MockGradeResponse,
  MockPaperMix,
} from '../types/mockExam';
import { PyqGroup, PyqQuestion } from '../types/pyq';
import { CodeBlock } from './CodeBlock';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';

interface MockExamViewProps {
  state: LearnerState;
  onUpdateActiveMock: (exam: ActiveMockExam | null) => void;
  onCompleteMockExam: (report: MockExamReport) => void;
  onUpdateHistoryReport: (report: MockExamReport) => void;
  onOpenLesson: (lessonId: string) => void;
}

const COPY: Record<
  AppLanguage,
  {
    lobbyTitle: string;
    lobbySubtitle: string;
    resumeBannerTitle: string;
    resumeBtn: string;
    discardBtn: string;
    confirmDiscard: string;
    cancel: string;
    presetHeading: string;
    fullTitle: string;
    fullMeta: string;
    fullBreakdown: string;
    sprintTitle: string;
    sprintMeta: string;
    sprintBreakdown: string;
    mixHeading: string;
    mixBalanced: string;
    mixBalancedDesc: string;
    mixHighYield: string;
    mixHighYieldDesc: string;
    startBtn: string;
    historyTitle: string;
    historyEmpty: string;
    colDate: string;
    colPaper: string;
    colScore: string;
    colGrade: string;
    colTime: string;
    viewReport: string;
    groupA: string;
    groupB: string;
    groupC: string;
    groupARule: string;
    groupBRule: (choose: number, offered: number) => string;
    groupCRule: (choose: number, offered: number) => string;
    timeRemaining: string;
    lowTimeWarn: string;
    pausedLabel: string;
    pauseBtn: string;
    resumeTimerBtn: string;
    markReview: string;
    markedReview: string;
    includeInSubmit: (count: number, cap: number) => string;
    includedLabel: string;
    capReachedNote: (cap: number) => string;
    clearMcq: string;
    writtenPlaceholder: string;
    prevBtn: string;
    nextBtn: string;
    submitPaperBtn: string;
    submittingLabel: string;
    confirmTitle: string;
    confirmBody: string;
    confirmSubmitBtn: string;
    returnExamBtn: string;
    paletteTitle: string;
    legendAnswered: string;
    legendMarked: string;
    legendUnseen: string;
    progressA: string;
    progressB: string;
    progressC: string;
    reportTitle: string;
    gradePointLabel: string;
    timeUsedLabel: string;
    takeAnotherBtn: string;
    backLobbyBtn: string;
    offlineBannerTitle: string;
    offlineBannerBody: string;
    examinerSummaryTitle: string;
    unitBreakdownTitle: string;
    studyWeakLesson: string;
    reviewHeading: string;
    filterAll: string;
    countedLabel: string;
    notCountedLabel: string;
    yourAnswer: string;
    noAnswerWritten: string;
    verifiedAnswer: string;
    selfScoreTitle: string;
    selfScoreHint: string;
    strengthsLabel: string;
    missingLabel: string;
    modelSolutionLabel: string;
    misprintTitle: string;
    printedLabel: string;
    verifiedTruthLabel: string;
    openLessonBtn: string;
    unitLabel: (u: number) => string;
    marksLabel: (m: number) => string;
    questionOf: (idx: number, total: number) => string;
  }
> = {
  en: {
    lobbyTitle: 'MAKAUT PCC-CS301 Timed Mock Exam Simulator',
    lobbySubtitle:
      'Practice under real MAKAUT exam rules: mandatory Group A MCQs, choose-any-N Group B & C subjective questions, live countdown timer, and instant MAKAUT grade card.',
    resumeBannerTitle: 'Unfinished Mock Paper Saved',
    resumeBtn: 'Resume Exam',
    discardBtn: 'Discard Paper',
    confirmDiscard: 'Confirm Discard',
    cancel: 'Cancel',
    presetHeading: '1. Select Exam Format',
    fullTitle: 'Full MAKAUT Paper (70 Marks)',
    fullMeta: '180 min · 20 questions offered',
    fullBreakdown: 'Group A: 10×1M (All) · Group B: Choose 3 of 5 (15M) · Group C: Choose 3 of 5 (45M)',
    sprintTitle: 'Express Exam Sprint (35 Marks)',
    sprintMeta: '45 min · 15 questions offered',
    sprintBreakdown: 'Group A: 10×1M (All) · Group B: Choose 2 of 3 (10M) · Group C: Choose 1 of 2 (15M)',
    mixHeading: '2. Question Selection Mix',
    mixBalanced: 'Balanced All-Units (U1–U4)',
    mixBalancedDesc: 'Evenly distributed across Arrays, Stacks/Queues, Trees/Lists, and Sorting/Graphs.',
    mixHighYield: 'High-Yield Repeats Only',
    mixHighYieldDesc: 'Prioritizes the most frequently repeated MAKAUT exam questions across years.',
    startBtn: 'Start Timed Mock Exam',
    historyTitle: 'Past Mock Exam Attempts',
    historyEmpty: 'No completed mock papers yet. Finish your first paper to earn the Mock Exam Finisher badge.',
    colDate: 'Date',
    colPaper: 'Paper',
    colScore: 'Score',
    colGrade: 'MAKAUT Grade',
    colTime: 'Time Used',
    viewReport: 'View Report',
    groupA: 'Group A (1M)',
    groupB: 'Group B (5M)',
    groupC: 'Group C (15M)',
    groupARule: 'All 10 questions are mandatory (1 mark each).',
    groupBRule: (choose, offered) => `Choose any ${choose} of ${offered} questions (5 marks each).`,
    groupCRule: (choose, offered) => `Choose any ${choose} of ${offered} questions (15 marks each).`,
    timeRemaining: 'Time Remaining',
    lowTimeWarn: 'Under 15 minutes left — finalize your selected answers.',
    pausedLabel: 'Timer Paused',
    pauseBtn: 'Pause',
    resumeTimerBtn: 'Resume',
    markReview: 'Mark for Review',
    markedReview: 'Marked for Review',
    includeInSubmit: (count, cap) => `Select for Grading (${count}/${cap})`,
    includedLabel: 'Selected for Grading',
    capReachedNote: (cap) =>
      `Choice cap (${cap}) reached for this group. Deselect another question to include this one.`,
    clearMcq: 'Clear Choice',
    writtenPlaceholder:
      'Write your exam answer here: include definition/formula, dry-run steps or C algorithm, and time/space complexity...',
    prevBtn: 'Previous',
    nextBtn: 'Next',
    submitPaperBtn: 'Submit & Grade Paper',
    submittingLabel: 'Grading Paper...',
    confirmTitle: 'Submit Mock Paper for Grading?',
    confirmBody: 'Once submitted, the timer stops and your MAKAUT Grade Report Card is generated.',
    confirmSubmitBtn: 'Confirm & Grade',
    returnExamBtn: 'Back to Paper',
    paletteTitle: 'Question Palette',
    legendAnswered: 'Answered',
    legendMarked: 'Marked',
    legendUnseen: 'Unseen',
    progressA: 'Group A MCQs',
    progressB: 'Group B Selected',
    progressC: 'Group C Selected',
    reportTitle: 'MAKAUT Mock Exam Grade Card',
    gradePointLabel: 'Grade Point',
    timeUsedLabel: 'Time Used',
    takeAnotherBtn: 'Start New Mock',
    backLobbyBtn: 'Mock Lobby',
    offlineBannerTitle: 'AI Examiner Unavailable — Self-Score Rubric Active',
    offlineBannerBody:
      'Group A MCQs were auto-graded instantly. Compare each written Group B/C answer against the official Model Solution & Rubric below and click a score to update your MAKAUT grade live.',
    examinerSummaryTitle: 'Examiner Summary & Action Plan',
    unitBreakdownTitle: 'Unit 1–4 Performance Breakdown',
    studyWeakLesson: 'Study Weakest Lesson',
    reviewHeading: 'Question-by-Question Review',
    filterAll: 'All Questions',
    countedLabel: 'Counted',
    notCountedLabel: 'Not Selected',
    yourAnswer: 'Your Submitted Answer',
    noAnswerWritten: 'No answer written.',
    verifiedAnswer: 'Verified Answer',
    selfScoreTitle: 'Self-Score against Official Rubric',
    selfScoreHint: 'Select marks earned based on rubric points covered:',
    strengthsLabel: 'Earned Marks For',
    missingLabel: 'Missing Rubric Points',
    modelSolutionLabel: 'Official Model Solution & Rubric',
    misprintTitle: 'Exam Guide Answer-Key Correction',
    printedLabel: 'Common Guide Answer (Incorrect)',
    verifiedTruthLabel: 'Verified Truth',
    openLessonBtn: 'Open Lesson',
    unitLabel: (u) => `Unit ${u}`,
    marksLabel: (m) => (m === 1 ? '1 Mark' : `${m} Marks`),
    questionOf: (idx, total) => `Q${idx} of ${total}`,
  },
  bn: {
    lobbyTitle: 'MAKAUT PCC-CS301 সময়-নির্ধারিত মক পরীক্ষা',
    lobbySubtitle:
      'আসল MAKAUT পরীক্ষার নিয়মে অনুশীলন করুন: বাধ্যতামূলক গ্রুপ A MCQ, গ্রুপ B ও C বাছাই প্রশ্ন, লাইভ টাইমার এবং তাৎক্ষণিক MAKAUT গ্রেড কার্ড।',
    resumeBannerTitle: 'অসমাপ্ত মক পরীক্ষা সংরক্ষিত আছে',
    resumeBtn: 'পরীক্ষা চালু করুন',
    discardBtn: 'বাতিল করুন',
    confirmDiscard: 'নিশ্চিত বাতিল',
    cancel: 'থাকুন',
    presetHeading: '১. পরীক্ষার ধরন নির্বাচন করুন',
    fullTitle: 'পূর্ণাঙ্গ MAKAUT প্রশ্নপত্র (৭০ নম্বর)',
    fullMeta: '১৮০ মিনিট · ২০টি প্রশ্ন দেওয়া হবে',
    fullBreakdown: 'গ্রুপ A: ১০×১ (সব বাধ্যতামূলক) · গ্রুপ B: ৫টির মধ্যে ৩টি (১৫) · গ্রুপ C: ৫টির মধ্যে ৩টি (৪৫)',
    sprintTitle: 'দ্রুত মক স্প্রিন্ট (৩৫ নম্বর)',
    sprintMeta: '৪৫ মিনিট · ১৫টি প্রশ্ন দেওয়া হবে',
    sprintBreakdown: 'গ্রুপ A: ১০×১ (সব বাধ্যতামূলক) · গ্রুপ B: ৩টির মধ্যে ২টি (১০) · গ্রুপ C: ২টির মধ্যে ১টি (১৫)',
    mixHeading: '২. প্রশ্ন বাছাইয়ের ধরন',
    mixBalanced: 'সুষম সব ইউনিট (U1–U4)',
    mixBalancedDesc: 'অ্যারে, স্ট্যাক/কিউ, ট্রি/লিস্ট এবং সর্টিং/গ্রাফ জুড়ে সমান বণ্টন।',
    mixHighYield: 'শুধুমাত্র হাই-ইল্ড রিপিট প্রশ্ন',
    mixHighYieldDesc: 'বিগত বছরগুলোতে সবচেয়ে বেশি বার আসা MAKAUT প্রশ্নগুলোকে অগ্রাধিকার দেয়।',
    startBtn: 'মক পরীক্ষা শুরু করুন',
    historyTitle: 'পূর্ববর্তী মক পরীক্ষার ফলাফল',
    historyEmpty: 'এখনও কোনো মক পরীক্ষা সম্পন্ন হয়নি। প্রথম পরীক্ষা জমা দিয়ে Mock Exam Finisher ব্যাজ অর্জন করুন।',
    colDate: 'তারিখ',
    colPaper: 'প্রশ্নপত্র',
    colScore: 'নম্বর',
    colGrade: 'MAKAUT গ্রেড',
    colTime: 'ব্যয়িত সময়',
    viewReport: 'রিপোর্ট দেখুন',
    groupA: 'গ্রুপ A (১ নম্বর)',
    groupB: 'গ্রুপ B (৫ নম্বর)',
    groupC: 'গ্রুপ C (১৫ নম্বর)',
    groupARule: 'সব ১০টি MCQ বাধ্যতামূলক (প্রতিটি ১ নম্বর)।',
    groupBRule: (choose, offered) => `${offered}টির মধ্যে যেকোনো ${choose}টি প্রশ্ন নির্বাচন করুন (প্রতিটি ৫ নম্বর)।`,
    groupCRule: (choose, offered) => `${offered}টির মধ্যে যেকোনো ${choose}টি প্রশ্ন নির্বাচন করুন (প্রতিটি ১৫ নম্বর)।`,
    timeRemaining: 'অবশিষ্ট সময়',
    lowTimeWarn: '১৫ মিনিটের কম সময় বাকি — বাছাই করা উত্তরগুলো চূড়ান্ত করুন।',
    pausedLabel: 'টাইমার বিরতিতে আছে',
    pauseBtn: 'বিরতি',
    resumeTimerBtn: 'চালু',
    markReview: 'রিভিউ চিহ্নিত করুন',
    markedReview: 'রিভিউয়ের জন্য চিহ্নিত',
    includeInSubmit: (count, cap) => `মূল্যায়নে রাখুন (${count}/${cap})`,
    includedLabel: 'মূল্যায়নের জন্য নির্বাচিত',
    capReachedNote: (cap) =>
      `এই গ্রুপে সর্বোচ্চ ${cap}টি প্রশ্ন নির্বাচিত হয়েছে। এটি যোগ করতে অন্য একটি বাদ দিন।`,
    clearMcq: 'উত্তর মুছুন',
    writtenPlaceholder:
      'এখানে পরীক্ষার উত্তর লিখুন: সংজ্ঞা/সূত্র, ড্রাই-রান ধাপ বা C কোড এবং Time/Space Complexity উল্লেখ করুন...',
    prevBtn: 'পূর্ববর্তী',
    nextBtn: 'পরবর্তী',
    submitPaperBtn: 'প্রশ্নপত্র জমা দিন',
    submittingLabel: 'মূল্যায়ন চলছে...',
    confirmTitle: 'মক পরীক্ষা জমা দেবেন কি?',
    confirmBody: 'জমা দেওয়ার পর টাইমার বন্ধ হবে এবং আপনার MAKAUT গ্রেড কার্ড তৈরি হবে।',
    confirmSubmitBtn: 'জমা দিন ও নম্বর দেখুন',
    returnExamBtn: 'পরীক্ষায় ফিরুন',
    paletteTitle: 'প্রশ্ন প্যালেট',
    legendAnswered: 'উত্তরিত',
    legendMarked: 'চিহ্নিত',
    legendUnseen: 'বাকি',
    progressA: 'গ্রুপ A MCQ',
    progressB: 'গ্রুপ B নির্বাচিত',
    progressC: 'গ্রুপ C নির্বাচিত',
    reportTitle: 'MAKAUT মক পরীক্ষা গ্রেড কার্ড',
    gradePointLabel: 'গ্রেড পয়েন্ট',
    timeUsedLabel: 'ব্যয়িত সময়',
    takeAnotherBtn: 'নতুন মক পরীক্ষা',
    backLobbyBtn: 'মক লবি',
    offlineBannerTitle: 'AI পরীক্ষক উপলব্ধ নয় — স্ব-মূল্যায়ন রুব্রিক সক্রিয়',
    offlineBannerBody:
      'গ্রুপ A MCQ স্বয়ংক্রিয়ভাবে মূল্যায়ন হয়েছে। নিচে গ্রুপ B ও C উত্তরের সাথে মডেল সমাধান মিলিয়ে নম্বর নির্বাচন করুন — আপনার MAKAUT গ্রেড সঙ্গে সঙ্গে আপডেট হবে।',
    examinerSummaryTitle: 'পরীক্ষকের সারসংক্ষেপ ও পরামর্শ',
    unitBreakdownTitle: 'ইউনিট ১–৪ পারফরম্যান্স বিশ্লেষণ',
    studyWeakLesson: 'দুর্বল পাঠ অনুশীলন করুন',
    reviewHeading: 'প্রতিটি প্রশ্নের বিস্তারিত পর্যালোচনা',
    filterAll: 'সব প্রশ্ন',
    countedLabel: 'গণনাভুক্ত',
    notCountedLabel: 'অনির্বাচিত',
    yourAnswer: 'আপনার উত্তর',
    noAnswerWritten: 'কোনো উত্তর লেখা হয়নি।',
    verifiedAnswer: 'সঠিক উত্তর',
    selfScoreTitle: 'অফিশিয়াল রুব্রিক অনুযায়ী স্ব-মূল্যায়ন',
    selfScoreHint: 'কভার করা রুব্রিক পয়েন্ট অনুযায়ী নম্বর দিন:',
    strengthsLabel: 'যার জন্য নম্বর পেয়েছেন',
    missingLabel: 'বাদ পড়া রুব্রিক পয়েন্ট',
    modelSolutionLabel: 'অফিশিয়াল মডেল সমাধান ও রুব্রিক',
    misprintTitle: 'Exam Guide ভুল-উত্তর সংশোধন',
    printedLabel: 'প্রচলিত গাইডের উত্তর',
    verifiedTruthLabel: 'সঠিক প্রমাণিত উত্তর',
    openLessonBtn: 'পাঠ খুলুন',
    unitLabel: (u) => `ইউনিট ${u}`,
    marksLabel: (m) => `${m} নম্বর`,
    questionOf: (idx, total) => `প্রশ্ন ${idx} / ${total}`,
  },
  hinglish: {
    lobbyTitle: 'MAKAUT PCC-CS301 Timed Mock Exam Simulator',
    lobbySubtitle:
      'Asli MAKAUT exam rules mein practice karo: mandatory Group A MCQs, choose-any-N Group B & C subjective sawal, live timer aur instant MAKAUT Grade Card.',
    resumeBannerTitle: 'Adhoora Mock Paper Saved Hai',
    resumeBtn: 'Exam Resume Karo',
    discardBtn: 'Discard Paper',
    confirmDiscard: 'Haan, Discard Karo',
    cancel: 'Cancel',
    presetHeading: '1. Exam Format Chuno',
    fullTitle: 'Full MAKAUT Paper (70 Marks)',
    fullMeta: '180 min · 20 questions offered',
    fullBreakdown: 'Group A: 10×1M (All) · Group B: 5 mein se 3 (15M) · Group C: 5 mein se 3 (45M)',
    sprintTitle: 'Express Exam Sprint (35 Marks)',
    sprintMeta: '45 min · 15 questions offered',
    sprintBreakdown: 'Group A: 10×1M (All) · Group B: 3 mein se 2 (10M) · Group C: 2 mein se 1 (15M)',
    mixHeading: '2. Question Selection Mix',
    mixBalanced: 'Balanced All-Units (U1–U4)',
    mixBalancedDesc: 'Arrays, Stacks/Queues, Trees/Lists aur Sorting/Graphs sabhi units se balanced mix.',
    mixHighYield: 'High-Yield Repeats Only',
    mixHighYieldDesc: 'Sirf sabse zyada repeat hone wale MAKAUT exam questions ko priority deta hai.',
    startBtn: 'Timed Mock Exam Shuru Karo',
    historyTitle: 'Pichle Mock Exam Attempts',
    historyEmpty: 'Abhi koi mock paper complete nahi hua. Pehla paper submit karke Mock Exam Finisher badge unlock karo.',
    colDate: 'Date',
    colPaper: 'Paper',
    colScore: 'Score',
    colGrade: 'MAKAUT Grade',
    colTime: 'Time Used',
    viewReport: 'Report Dekho',
    groupA: 'Group A (1M)',
    groupB: 'Group B (5M)',
    groupC: 'Group C (15M)',
    groupARule: 'Saare 10 MCQs mandatory hain (1 mark each).',
    groupBRule: (choose, offered) => `${offered} mein se koi bhi ${choose} questions chuno (5 marks each).`,
    groupCRule: (choose, offered) => `${offered} mein se koi bhi ${choose} questions chuno (15 marks each).`,
    timeRemaining: 'Time Remaining',
    lowTimeWarn: '15 minute se kam bacha hai — apne selected answers final karo.',
    pausedLabel: 'Timer Paused',
    pauseBtn: 'Pause',
    resumeTimerBtn: 'Resume',
    markReview: 'Mark for Review',
    markedReview: 'Marked for Review',
    includeInSubmit: (count, cap) => `Grading ke liye Select (${count}/${cap})`,
    includedLabel: 'Selected for Grading',
    capReachedNote: (cap) =>
      `Is group ki ${cap} question limit poori ho gayi. Ise add karne ke liye pehle koi doosra deselect karo.`,
    clearMcq: 'Choice Clear Karo',
    writtenPlaceholder:
      'Apna exam answer yahan likho: definition/formula, dry-run steps ya C algorithm aur time/space complexity add karo...',
    prevBtn: 'Previous',
    nextBtn: 'Next',
    submitPaperBtn: 'Submit & Grade Paper',
    submittingLabel: 'Paper Grade Ho Raha Hai...',
    confirmTitle: 'Mock Paper Submit Karein?',
    confirmBody: 'Submit karne par timer ruk jayega aur aapka MAKAUT Grade Report Card ban jayega.',
    confirmSubmitBtn: 'Confirm & Grade',
    returnExamBtn: 'Paper Par Wapas',
    paletteTitle: 'Question Palette',
    legendAnswered: 'Answered',
    legendMarked: 'Marked',
    legendUnseen: 'Unseen',
    progressA: 'Group A MCQs',
    progressB: 'Group B Selected',
    progressC: 'Group C Selected',
    reportTitle: 'MAKAUT Mock Exam Grade Card',
    gradePointLabel: 'Grade Point',
    timeUsedLabel: 'Time Used',
    takeAnotherBtn: 'Naya Mock Shuru Karo',
    backLobbyBtn: 'Mock Lobby',
    offlineBannerTitle: 'AI Examiner Offline — Self-Score Rubric Active',
    offlineBannerBody:
      'Group A MCQs auto-grade ho chuke hain. Neeche har written Group B/C answer ko Model Solution & Rubric se match karke score click karo — MAKAUT grade live update hoga.',
    examinerSummaryTitle: 'Examiner Summary & Action Plan',
    unitBreakdownTitle: 'Unit 1–4 Performance Breakdown',
    studyWeakLesson: 'Weak Lesson Padho',
    reviewHeading: 'Question-by-Question Review',
    filterAll: 'All Questions',
    countedLabel: 'Counted',
    notCountedLabel: 'Not Selected',
    yourAnswer: 'Aapka Submitted Answer',
    noAnswerWritten: 'Koi answer nahi likha gaya.',
    verifiedAnswer: 'Verified Answer',
    selfScoreTitle: 'Official Rubric se Self-Score Karo',
    selfScoreHint: 'Rubric points ke hisaab se marks select karo:',
    strengthsLabel: 'Marks Mile For',
    missingLabel: 'Missing Rubric Points',
    modelSolutionLabel: 'Official Model Solution & Rubric',
    misprintTitle: 'Exam Guide Answer-Key Correction',
    printedLabel: 'Common Guide Answer',
    verifiedTruthLabel: 'Verified Truth',
    openLessonBtn: 'Lesson Kholo',
    unitLabel: (u) => `Unit ${u}`,
    marksLabel: (m) => (m === 1 ? '1 Mark' : `${m} Marks`),
    questionOf: (idx, total) => `Q${idx} of ${total}`,
  },
};

function getOrderedExamQuestionIds(exam: ActiveMockExam): { id: string; group: PyqGroup; indexInGroup: number }[] {
  return [
    ...exam.groupAIds.map((id, i) => ({ id, group: 'A' as PyqGroup, indexInGroup: i + 1 })),
    ...exam.groupBIds.map((id, i) => ({ id, group: 'B' as PyqGroup, indexInGroup: i + 1 })),
    ...exam.groupCIds.map((id, i) => ({ id, group: 'C' as PyqGroup, indexInGroup: i + 1 })),
  ];
}

function getDefaultLessonForUnit(unit: 1 | 2 | 3 | 4): string {
  switch (unit) {
    case 1:
      return 'u1-03-asymptotic-tradeoff';
    case 2:
      return 'u2-02-infix-to-postfix';
    case 3:
      return 'u3-05-bst-operations';
    case 4:
      return 'u4-02-advanced-sorts-comparison';
  }
}

export const MockExamView: React.FC<MockExamViewProps> = ({
  state,
  onUpdateActiveMock,
  onCompleteMockExam,
  onUpdateHistoryReport,
  onOpenLesson,
}) => {
  const { lang } = useLanguage();
  const c = COPY[lang];

  const [selectedPreset, setSelectedPreset] = useState<MockExamPreset>('full_70');
  const [selectedMix, setSelectedMix] = useState<MockPaperMix>('balanced');
  const [inExamHall, setInExamHall] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [confirmDiscardOpen, setConfirmDiscardOpen] = useState<boolean>(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [activeReport, setActiveReport] = useState<MockExamReport | null>(null);
  const [reportFilter, setReportFilter] = useState<'ALL' | PyqGroup>('ALL');
  const [expandedResultIds, setExpandedResultIds] = useState<Record<string, boolean>>({});

  const exam = state.activeMockExam;
  const examRef = useRef<ActiveMockExam | null>(exam);
  examRef.current = exam;

  const autoSubmitTriggeredRef = useRef(false);

  const handleSubmitPaper = useCallback(async () => {
    const currentExam = examRef.current;
    if (!currentExam || isSubmitting) return;

    setIsSubmitting(true);
    setConfirmSubmitOpen(false);

    const submittedB = resolveSubmittedGroupIds(currentExam, 'B');
    const submittedC = resolveSubmittedGroupIds(currentExam, 'C');
    const writtenItemsToGrade = [...submittedB, ...submittedC]
      .map((pyqId) => ({
        pyqId,
        learnerAnswer: (currentExam.writtenAnswers[pyqId] ?? '').trim(),
      }))
      .filter((item) => item.learnerAnswer.length > 0);

    const subjectiveGrades: Record<string, SubjectiveGradeInput> = {};
    let aiGradingUnavailable = false;
    let overallAdvice: string | undefined;

    if (writtenItemsToGrade.length > 0) {
      try {
        const resp = await fetch('/api/mock-grade', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            preset: currentExam.preset,
            language: lang,
            items: writtenItemsToGrade,
          }),
        });

        if (resp.ok) {
          const data = (await resp.json().catch(() => null)) as MockGradeResponse | null;
          if (data && Array.isArray(data.grades)) {
            overallAdvice = data.overallAdvice;
            for (const g of data.grades) {
              subjectiveGrades[g.pyqId] = {
                awardedMarks: g.awardedMarks,
                gradingSource: 'ai_rubric',
                feedback: g.feedback,
                strengths: g.strengths,
                missingPoints: g.missingPoints,
              };
            }
            // If AI missed any item, enable self-score banner as safety net
            if (data.grades.length < writtenItemsToGrade.length) {
              aiGradingUnavailable = true;
            }
          } else {
            aiGradingUnavailable = true;
          }
        } else {
          aiGradingUnavailable = true;
        }
      } catch {
        aiGradingUnavailable = true;
      }
    }

    const report = evaluateMockExamReport(currentExam, subjectiveGrades, {
      aiGradingUnavailable,
      overallAdvice,
    });

    onCompleteMockExam(report);
    setActiveReport(report);
    setInExamHall(false);
    setIsSubmitting(false);
    setReportFilter('ALL');

    // Auto-expand written questions or misprint Group A questions so learner sees key feedback right away
    const initialExpanded: Record<string, boolean> = {};
    for (const r of report.results) {
      if (r.countedInTotal && (r.group !== 'A' || r.awardedMarks === 0)) {
        initialExpanded[r.pyqId] = true;
      }
    }
    setExpandedResultIds(initialExpanded);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [isSubmitting, lang, onCompleteMockExam]);

  const onUpdateActiveMockRef = useRef(onUpdateActiveMock);
  onUpdateActiveMockRef.current = onUpdateActiveMock;
  const handleSubmitPaperRef = useRef(handleSubmitPaper);
  handleSubmitPaperRef.current = handleSubmitPaper;

  // Countdown tick when inside Exam Hall and not paused (never resets on keystrokes)
  useEffect(() => {
    if (!inExamHall || !exam || exam.isPaused || isSubmitting) return;

    const timer = window.setInterval(() => {
      const latest = examRef.current;
      if (!latest || latest.isPaused || latest.remainingSeconds <= 0) return;
      const nextRemaining = Math.max(0, latest.remainingSeconds - 1);
      onUpdateActiveMockRef.current({ ...latest, remainingSeconds: nextRemaining });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [inExamHall, exam?.id, exam?.isPaused, isSubmitting]);

  // Auto-submit once when countdown reaches 0
  useEffect(() => {
    if (!inExamHall || !exam || exam.isPaused || isSubmitting) return;
    if (exam.remainingSeconds <= 0 && !autoSubmitTriggeredRef.current) {
      autoSubmitTriggeredRef.current = true;
      void handleSubmitPaperRef.current();
    }
  }, [inExamHall, exam?.id, exam?.isPaused, exam?.remainingSeconds, isSubmitting]);

  // Auto-pause if learner navigates away from Mock Exam tab so clock never drains unseen
  useEffect(() => {
    return () => {
      const latest = examRef.current;
      if (latest && !latest.isPaused && latest.remainingSeconds > 0) {
        onUpdateActiveMockRef.current({ ...latest, isPaused: true });
      }
    };
  }, []);

  const handleStartNewExam = () => {
    const fresh = generateMockExam(selectedPreset, selectedMix);
    autoSubmitTriggeredRef.current = false;
    onUpdateActiveMock(fresh);
    setActiveReport(null);
    setActiveIndex(0);
    setInExamHall(true);
    setConfirmSubmitOpen(false);
    setConfirmDiscardOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleResumeSavedExam = () => {
    if (!exam) return;
    autoSubmitTriggeredRef.current = false;
    onUpdateActiveMock({ ...exam, isPaused: false });
    setActiveReport(null);
    setInExamHall(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelfScore = (pyqId: string, score: number) => {
    if (!activeReport) return;
    const updated = applySelfScoreToReport(activeReport, pyqId, score);
    setActiveReport(updated);
    onUpdateHistoryReport(updated);
  };

  // =========================================================================
  // VIEW 3: MAKAUT GRADE REPORT CARD
  // =========================================================================
  if (activeReport) {
    const gradeMeta = calculateMakautGrade(activeReport.totalScore, activeReport.maxMarks);
    const filteredResults =
      reportFilter === 'ALL'
        ? activeReport.results
        : activeReport.results.filter((r) => r.group === reportFilter);

    const hasWrittenUnscored = activeReport.results.some(
      (r) => r.countedInTotal && r.group !== 'A' && r.writtenAnswer && r.gradingSource === 'unattempted'
    );

    const gradeColor =
      activeReport.grade === 'O' || activeReport.grade === 'E'
        ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/30'
        : activeReport.grade === 'A' || activeReport.grade === 'B'
          ? 'text-primary bg-primary/10 border-primary/30'
          : activeReport.grade === 'C' || activeReport.grade === 'D'
            ? 'text-amber-800 dark:text-amber-300 bg-amber-500/10 border-amber-500/30'
            : 'text-destructive bg-destructive/10 border-destructive/30';

    return (
      <div className="space-y-6">
        {/* Report Card Hero */}
        <Card>
          <CardHeader className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-border pb-5">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                {activeReport.preset === 'full_70' ? c.fullTitle : c.sprintTitle} ·{' '}
                {new Date(activeReport.completedAt).toLocaleDateString()}
              </p>
              <CardTitle className="text-xl sm:text-2xl font-semibold tracking-tight">
                {c.reportTitle}
              </CardTitle>
              <CardDescription className="text-sm">{gradeMeta.remark[lang]}</CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setActiveReport(null)}
                className="whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{c.backLobbyBtn}</span>
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={handleStartNewExam}
                className="whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{c.takeAnotherBtn}</span>
              </Button>
            </div>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-lg border border-border bg-muted/40 p-4">
                <p className="text-xs text-muted-foreground">{c.colScore}</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-foreground tabular-nums">
                  {activeReport.totalScore} / {activeReport.maxMarks}
                </p>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground tabular-nums">
                  {activeReport.percentage}%
                </p>
              </div>

              <div className={`rounded-lg border p-4 ${gradeColor}`}>
                <p className="text-xs opacity-80">{c.colGrade}</p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="text-3xl font-bold tabular-nums">
                    {activeReport.grade}
                  </span>
                  <span className="font-mono text-xs font-medium tabular-nums">
                    {c.gradePointLabel}: {activeReport.gradePoint} / 10
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-muted/40 p-4">
                <p className="text-xs text-muted-foreground">{c.groupA}</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-foreground tabular-nums">
                  {activeReport.results
                    .filter((r) => r.group === 'A')
                    .reduce((s, r) => s + r.awardedMarks, 0)}{' '}
                  / 10
                </p>
              </div>

              <div className="rounded-lg border border-border bg-muted/40 p-4">
                <p className="text-xs text-muted-foreground">{c.timeUsedLabel}</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-foreground tabular-nums">
                  {formatCountdown(activeReport.durationUsedSeconds)}
                </p>
              </div>
            </div>

            {/* Offline / Self-Score Banner */}
            {(activeReport.aiGradingUnavailable || hasWrittenUnscored) && (
              <Alert className="border-amber-500/40 bg-amber-500/10">
                <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <AlertTitle className="text-amber-900 dark:text-amber-200">
                  {c.offlineBannerTitle}
                </AlertTitle>
                <AlertDescription className="text-amber-900/90 dark:text-amber-100/90 leading-relaxed">
                  {c.offlineBannerBody}
                </AlertDescription>
              </Alert>
            )}

            {/* AI Examiner Overall Advice */}
            {activeReport.overallAdvice && (
              <Alert className="border-primary/30 bg-primary/5">
                <Sparkles className="h-4 w-4 text-primary" />
                <AlertTitle>{c.examinerSummaryTitle}</AlertTitle>
                <AlertDescription className="leading-relaxed">
                  {activeReport.overallAdvice}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Unit 1-4 Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{c.unitBreakdownTitle}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {activeReport.unitBreakdown.map((u) => {
                const pct = u.percentage ?? 0;
                const isWeak = u.possible > 0 && pct < 65;
                const weakResult = activeReport.results.find(
                  (r) => r.unit === u.unit && r.countedInTotal && r.awardedMarks < r.maxMarks
                );
                const weakPyq = weakResult ? getPyqById(weakResult.pyqId) : undefined;
                const targetLessonId = weakPyq?.lessonId ?? getDefaultLessonForUnit(u.unit);

                return (
                  <div
                    key={u.unit}
                    className="rounded-lg border border-border bg-muted/30 p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs font-semibold text-foreground">
                          {c.unitLabel(u.unit)}
                        </span>
                        <span className="font-mono text-xs font-semibold text-foreground tabular-nums">
                          {u.possible > 0 ? `${u.earned}/${u.possible}` : '—'}
                        </span>
                      </div>
                      <Progress
                        value={u.possible > 0 ? pct : 0}
                        className="[&_[data-slot=progress-track]]:h-1.5"
                      />
                    </div>

                    {isWeak && (
                      <Button
                        type="button"
                        variant="link"
                        size="xs"
                        onClick={() => onOpenLesson(targetLessonId)}
                        className="justify-start px-0"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{c.studyWeakLesson}</span>
                      </Button>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Question-by-Question Review */}
        <Card className="py-0 gap-0 overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-semibold text-foreground">{c.reviewHeading}</h3>
            <Tabs
              value={reportFilter}
              onValueChange={(val) => setReportFilter(val as 'ALL' | PyqGroup)}
            >
              <TabsList>
                <TabsTrigger value="ALL">{c.filterAll}</TabsTrigger>
                <TabsTrigger value="A">{c.groupA}</TabsTrigger>
                <TabsTrigger value="B">{c.groupB}</TabsTrigger>
                <TabsTrigger value="C">{c.groupC}</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="divide-y divide-border">
            {filteredResults.map((res, idx) => {
              const q = getPyqById(res.pyqId);
              if (!q) return null;
              const isOpen = Boolean(expandedResultIds[res.pyqId]);
              const scoreOptions =
                res.maxMarks === 5
                  ? [0, 1, 2, 3, 4, 5]
                  : [0, 3, 6, 9, 12, 15];

              const statusIcon = !res.countedInTotal ? (
                <Badge variant="outline" className="text-muted-foreground font-normal">
                  {c.notCountedLabel}
                </Badge>
              ) : res.awardedMarks >= res.maxMarks * 0.7 ? (
                <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {res.awardedMarks}/{res.maxMarks}
                  </span>
                </span>
              ) : res.awardedMarks > 0 ? (
                <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
                  <AlertTriangle className="w-4 h-4" />
                  <span>
                    {res.awardedMarks}/{res.maxMarks}
                  </span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-destructive tabular-nums">
                  <XCircle className="w-4 h-4" />
                  <span>
                    0/{res.maxMarks}
                  </span>
                </span>
              );

              return (
                <div key={res.pyqId} className="bg-card">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedResultIds((prev) => ({
                        ...prev,
                        [res.pyqId]: !prev[res.pyqId],
                      }))
                    }
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-start justify-between gap-4 hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground font-mono tabular-nums">
                        <span className="font-semibold text-foreground">
                          {res.group}
                          {idx + 1}
                        </span>
                        <span>·</span>
                        <span>{c.unitLabel(res.unit)}</span>
                        <span>·</span>
                        <span>{c.marksLabel(res.maxMarks)}</span>
                        {q.organizerCorrection && (
                          <>
                            <span>·</span>
                            <span className="text-amber-600 dark:text-amber-400 font-sans font-medium inline-flex items-center gap-1">
                              <ShieldAlert className="w-3.5 h-3.5" />
                              {c.misprintTitle}
                            </span>
                          </>
                        )}
                      </div>
                      <p className="text-sm font-medium text-foreground line-clamp-2">
                        {q.prompt[lang]}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 pt-0.5">
                      {statusIcon}
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 space-y-4 bg-muted/30 border-t border-border">
                      {/* Group A Option Comparison */}
                      {res.group === 'A' && q.options && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {q.options.map((opt, oIdx) => {
                            const isCorrect = oIdx === q.correctOptionIndex;
                            const isSelected = oIdx === res.selectedOptionIndex;
                            return (
                              <div
                                key={opt.label}
                                className={`rounded-md border px-3 py-2 text-xs sm:text-sm flex items-start gap-2 ${
                                  isCorrect
                                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 font-medium'
                                    : isSelected
                                      ? 'border-destructive/40 bg-destructive/10 text-destructive'
                                      : 'border-border bg-card text-muted-foreground'
                                }`}
                              >
                                <span className="font-mono font-semibold shrink-0">
                                  ({opt.label})
                                </span>
                                <span className="flex-1">{opt.text}</span>
                                {isCorrect && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                                )}
                                {!isCorrect && isSelected && (
                                  <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Organizer Misprint Guard */}
                      {q.organizerCorrection && (
                        <Alert className="border-amber-500/40 bg-amber-500/10">
                          <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                          <AlertTitle className="text-amber-900 dark:text-amber-200">
                            {c.misprintTitle} ({q.organizerCorrection.citation})
                          </AlertTitle>
                          <AlertDescription className="space-y-1.5 text-xs sm:text-sm">
                            <p className="text-foreground/90">
                              <span className="font-medium text-destructive">{c.printedLabel}: </span>
                              <span className="line-through">
                                {q.organizerCorrection.printedAnswer[lang]}
                              </span>
                            </p>
                            <p className="text-foreground">
                              <span className="font-medium text-emerald-700 dark:text-emerald-400">
                                {c.verifiedTruthLabel}:{' '}
                              </span>
                              <span>{q.organizerCorrection.verifiedAnswer[lang]}</span>
                            </p>
                            <p className="text-muted-foreground leading-relaxed">
                              {q.organizerCorrection.explanation[lang]}
                            </p>
                          </AlertDescription>
                        </Alert>
                      )}

                      {/* Written Answer + AI Feedback / Self-Score Controls */}
                      {res.group !== 'A' && (
                        <div className="space-y-3">
                          <div className="rounded-lg border border-border bg-card p-3.5 space-y-1">
                            <p className="text-xs font-semibold text-muted-foreground">{c.yourAnswer}</p>
                            <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                              {res.writtenAnswer || c.noAnswerWritten}
                            </p>
                          </div>

                          {res.feedback && (
                            <div className="rounded-lg border border-primary/30 bg-primary/5 p-3.5 space-y-2.5 text-sm">
                              <p className="text-foreground leading-relaxed">{res.feedback}</p>
                              {res.strengths && res.strengths.length > 0 && (
                                <div>
                                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                                    {c.strengthsLabel}
                                  </p>
                                  <ul className="mt-1 list-disc list-inside text-xs sm:text-sm text-foreground/85 space-y-0.5">
                                    {res.strengths.map((s, i) => (
                                      <li key={i}>{s}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {res.missingPoints && res.missingPoints.length > 0 && (
                                <div>
                                  <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                                    {c.missingLabel}
                                  </p>
                                  <ul className="mt-1 list-disc list-inside text-xs sm:text-sm text-foreground/85 space-y-0.5">
                                    {res.missingPoints.map((m, i) => (
                                      <li key={i}>{m}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Self-Score Rubric Controls */}
                          {res.countedInTotal && (
                            <div className="rounded-lg border border-border bg-card p-3.5 space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="text-xs font-semibold text-foreground">
                                  {c.selfScoreTitle}
                                </p>
                                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                                  {res.awardedMarks} / {res.maxMarks}
                                </span>
                              </div>
                              <p className="text-xs text-muted-foreground">{c.selfScoreHint}</p>
                              <div className="flex flex-wrap items-center gap-1.5">
                                {scoreOptions.map((val) => {
                                  const active = res.awardedMarks === val;
                                  return (
                                    <Button
                                      key={val}
                                      type="button"
                                      size="xs"
                                      variant={active ? 'default' : 'outline'}
                                      onClick={() => handleSelfScore(res.pyqId, val)}
                                      className="font-mono tabular-nums"
                                    >
                                      {val}/{res.maxMarks}
                                    </Button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Verified Model Solution & Rubric */}
                      <div className="rounded-lg border border-border bg-card p-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-foreground">
                            {c.modelSolutionLabel}
                          </p>
                          <Button
                            type="button"
                            variant="link"
                            size="xs"
                            onClick={() => onOpenLesson(q.lessonId)}
                            className="px-0"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>{c.openLessonBtn}</span>
                          </Button>
                        </div>

                        <p className="text-sm text-foreground/90 leading-relaxed">
                          {q.modelAnswerSummary[lang]}
                        </p>

                        <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {q.workedSteps[lang].map((step, sIdx) => (
                            <li key={sIdx}>{step}</li>
                          ))}
                        </ol>

                        {q.cCodeSolution && (
                          <div className="pt-1">
                            <CodeBlock code={q.cCodeSolution} />
                          </div>
                        )}

                        {q.rubricPoints.length > 0 && (
                          <>
                            <Separator />
                            <ul className="space-y-1 text-xs text-muted-foreground">
                              {q.rubricPoints.map((pt, rIdx) => (
                                <li key={rIdx} className="flex items-start gap-2">
                                  <span className="font-mono text-primary shrink-0">•</span>
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: ACTIVE TIMED EXAM HALL
  // =========================================================================
  if (inExamHall && exam) {
    const config = MOCK_PRESET_CONFIG[exam.preset];
    const orderedItems = getOrderedExamQuestionIds(exam);
    const safeIdx = Math.max(0, Math.min(activeIndex, orderedItems.length - 1));
    const currentItem = orderedItems[safeIdx];
    const currentQ: PyqQuestion | undefined = currentItem
      ? getPyqById(currentItem.id)
      : undefined;

    const isLowTime = exam.remainingSeconds <= 900;
    const answeredGroupACount = exam.groupAIds.filter(
      (id) => exam.mcqAnswers[id] !== undefined
    ).length;
    const submittedBIds = resolveSubmittedGroupIds(exam, 'B');
    const submittedCIds = resolveSubmittedGroupIds(exam, 'C');

    const isFlagged = currentItem ? exam.flaggedIds.includes(currentItem.id) : false;
    const isGroupBC = currentItem?.group === 'B' || currentItem?.group === 'C';
    const currentGroupCap =
      currentItem?.group === 'B' ? config.groupBChoose : config.groupCChoose;
    const currentSelectedList =
      currentItem?.group === 'B'
        ? exam.selectedGroupBIds
        : currentItem?.group === 'C'
          ? exam.selectedGroupCIds
          : [];
    const isSelectedForGrading = currentItem
      ? currentSelectedList.includes(currentItem.id)
      : false;
    const capReachedForOthers =
      isGroupBC && !isSelectedForGrading && currentSelectedList.length >= currentGroupCap;

    const groupStartIdx = {
      A: 0,
      B: exam.groupAIds.length,
      C: exam.groupAIds.length + exam.groupBIds.length,
    };

    const isItemAnswered = (id: string, group: PyqGroup): boolean => {
      if (group === 'A') return exam.mcqAnswers[id] !== undefined;
      return (exam.writtenAnswers[id] ?? '').trim().length > 0;
    };

    return (
      <div className="space-y-5">
        {/* Group Quick-Switch Bar */}
        <Card size="sm">
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <Tabs
              value={currentItem?.group ?? 'A'}
              onValueChange={(val) => {
                const g = val as PyqGroup;
                setActiveIndex(groupStartIdx[g]);
              }}
            >
              <TabsList>
                <TabsTrigger value="A">{c.groupA}</TabsTrigger>
                <TabsTrigger value="B">{c.groupB}</TabsTrigger>
                <TabsTrigger value="C">{c.groupC}</TabsTrigger>
              </TabsList>
            </Tabs>

            <p className="text-xs text-muted-foreground">
              {currentItem?.group === 'A'
                ? c.groupARule
                : currentItem?.group === 'B'
                  ? c.groupBRule(config.groupBChoose, config.groupBOffered)
                  : c.groupCRule(config.groupCChoose, config.groupCOffered)}
            </p>
          </CardContent>
        </Card>

        {/* Two-Zone Exam Hall */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_310px] gap-5 items-start">
          {/* Left: Question Stage */}
          <Card>
            <CardContent className="space-y-5">
              {currentQ && currentItem && (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted-foreground tabular-nums">
                      <Badge variant="secondary" className="font-mono text-primary">
                        {c.questionOf(safeIdx + 1, orderedItems.length)}
                      </Badge>
                      <span>
                        Group {currentItem.group} #{currentItem.indexInGroup}
                      </span>
                      <span>·</span>
                      <span>{c.unitLabel(currentQ.unit)}</span>
                      <span>·</span>
                      <span className="font-semibold text-foreground">
                        {c.marksLabel(currentQ.marks)}
                      </span>
                      {currentQ.years.length > 0 && (
                        <>
                          <span>·</span>
                          <span>MAKAUT {currentQ.years.slice(0, 3).join(', ')}</span>
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {isGroupBC && (
                        <Button
                          type="button"
                          size="xs"
                          variant={isSelectedForGrading ? 'secondary' : 'outline'}
                          onClick={() =>
                            onUpdateActiveMock(
                              toggleMockSelectedQuestion(exam, currentItem.group as 'B' | 'C', currentQ.id)
                            )
                          }
                          disabled={capReachedForOthers}
                          className={
                            isSelectedForGrading
                              ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                              : ''
                          }
                        >
                          <FileCheck2 className="w-3.5 h-3.5" />
                          <span>
                            {isSelectedForGrading
                              ? c.includedLabel
                              : c.includeInSubmit(currentSelectedList.length, currentGroupCap)}
                          </span>
                        </Button>
                      )}

                      <Button
                        type="button"
                        size="xs"
                        variant={isFlagged ? 'secondary' : 'outline'}
                        onClick={() => onUpdateActiveMock(toggleMockFlag(exam, currentQ.id))}
                        aria-pressed={isFlagged}
                        className={
                          isFlagged
                            ? 'border-amber-500/40 bg-amber-500/15 text-amber-800 dark:text-amber-300'
                            : ''
                        }
                      >
                        <Flag className="w-3.5 h-3.5" />
                        <span>{isFlagged ? c.markedReview : c.markReview}</span>
                      </Button>
                    </div>
                  </div>

                  {capReachedForOthers && (
                    <Alert className="border-amber-500/40 bg-amber-500/10 py-2.5">
                      <AlertDescription className="text-xs text-amber-900 dark:text-amber-200">
                        {c.capReachedNote(currentGroupCap)}
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* Question Prompt */}
                  <div className="space-y-3">
                    <h2 className="text-base sm:text-lg font-medium text-foreground leading-relaxed whitespace-pre-line">
                      {currentQ.prompt[lang]}
                    </h2>
                    {currentQ.codeSnippet && <CodeBlock code={currentQ.codeSnippet} />}
                  </div>

                  {/* Group A MCQ Options */}
                  {currentItem.group === 'A' && currentQ.options && (
                    <div className="space-y-2.5">
                      <RadioGroup
                        value={
                          exam.mcqAnswers[currentQ.id] !== undefined
                            ? String(exam.mcqAnswers[currentQ.id])
                            : ''
                        }
                        onValueChange={(val) =>
                          onUpdateActiveMock(setMockMcqAnswer(exam, currentQ.id, Number(val)))
                        }
                        aria-label="Answer choices"
                        className="space-y-2.5"
                      >
                        {currentQ.options.map((opt, oIdx) => {
                          const checked = exam.mcqAnswers[currentQ.id] === oIdx;
                          const optId = `mock-mcq-${currentQ.id}-${oIdx}`;
                          return (
                            <Label
                              key={opt.label}
                              htmlFor={optId}
                              className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm transition-colors cursor-pointer font-normal ${
                                checked
                                  ? 'border-primary bg-primary/10 text-foreground font-medium'
                                  : 'border-border bg-card text-foreground/90 hover:bg-muted/50'
                              }`}
                            >
                              <RadioGroupItem id={optId} value={String(oIdx)} className="mt-0.5 shrink-0" />
                              <span className="font-mono font-semibold text-muted-foreground shrink-0">
                                ({opt.label})
                              </span>
                              <span className="leading-relaxed">{opt.text}</span>
                            </Label>
                          );
                        })}
                      </RadioGroup>

                      {exam.mcqAnswers[currentQ.id] !== undefined && (
                        <div className="pt-1">
                          <Button
                            type="button"
                            variant="link"
                            size="xs"
                            onClick={() => {
                              const nextMcq = { ...exam.mcqAnswers };
                              delete nextMcq[currentQ.id];
                              onUpdateActiveMock({ ...exam, mcqAnswers: nextMcq });
                            }}
                            className="px-0 text-muted-foreground"
                          >
                            {c.clearMcq}
                          </Button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Group B / C Subjective Answer Sheet */}
                  {isGroupBC && (
                    <div className="space-y-2">
                      <Textarea
                        value={exam.writtenAnswers[currentQ.id] ?? ''}
                        onChange={(e) =>
                          onUpdateActiveMock(
                            updateMockWrittenAnswer(
                              exam,
                              currentItem.group as 'B' | 'C',
                              currentQ.id,
                              e.target.value
                            )
                          )
                        }
                        rows={currentItem.group === 'C' ? 11 : 7}
                        maxLength={3000}
                        placeholder={c.writtenPlaceholder}
                        className="leading-relaxed"
                      />
                      <div className="flex items-center justify-between text-xs text-muted-foreground font-mono tabular-nums">
                        <span className="text-emerald-600 dark:text-emerald-400">
                          {isSelectedForGrading ? c.includedLabel : ''}
                        </span>
                        <span>{(exam.writtenAnswers[currentQ.id] ?? '').length} / 3000</span>
                      </div>
                    </div>
                  )}

                  {/* Prev / Next Footer */}
                  <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                      disabled={safeIdx === 0}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>{c.prevBtn}</span>
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      onClick={() =>
                        setActiveIndex((i) => Math.min(orderedItems.length - 1, i + 1))
                      }
                      disabled={safeIdx === orderedItems.length - 1}
                    >
                      <span>{c.nextBtn}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Right: Sticky Exam Control Deck */}
          <aside className="space-y-4 lg:sticky lg:top-20">
            {/* Timer Card */}
            <Card
              size="sm"
              className={
                isLowTime ? 'border-amber-500/45 bg-amber-500/10' : ''
              }
            >
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Clock className={`w-4 h-4 ${isLowTime ? 'text-amber-600 dark:text-amber-400' : 'text-primary'}`} />
                    <span>{exam.isPaused ? c.pausedLabel : c.timeRemaining}</span>
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={() =>
                      onUpdateActiveMock({ ...exam, isPaused: !exam.isPaused })
                    }
                  >
                    {exam.isPaused ? (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>{c.resumeTimerBtn}</span>
                      </>
                    ) : (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>{c.pauseBtn}</span>
                      </>
                    )}
                  </Button>
                </div>

                <p
                  className={`font-mono text-3xl font-semibold tracking-tight tabular-nums ${
                    isLowTime ? 'text-amber-900 dark:text-amber-200' : 'text-foreground'
                  }`}
                >
                  {formatCountdown(exam.remainingSeconds)}
                </p>

                {isLowTime && (
                  <p className="text-xs text-amber-900 dark:text-amber-200 leading-snug">
                    {c.lowTimeWarn}
                  </p>
                )}

                <Separator />

                {/* Compact Section Progress */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between tabular-nums">
                    <span className="text-muted-foreground">{c.progressA}</span>
                    <span className="font-mono font-semibold text-foreground">
                      {answeredGroupACount} / {config.groupACount}
                    </span>
                  </div>
                  <div className="flex items-center justify-between tabular-nums">
                    <span className="text-muted-foreground">{c.progressB}</span>
                    <span className="font-mono font-semibold text-foreground">
                      {submittedBIds.length} / {config.groupBChoose}
                    </span>
                  </div>
                  <div className="flex items-center justify-between tabular-nums">
                    <span className="text-muted-foreground">{c.progressC}</span>
                    <span className="font-mono font-semibold text-foreground">
                      {submittedCIds.length} / {config.groupCChoose}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Question Palette */}
            <Card size="sm">
              <CardContent className="space-y-3.5">
                <p className="text-xs font-semibold text-foreground">{c.paletteTitle}</p>

                {(
                  [
                    { label: c.groupA, ids: exam.groupAIds, group: 'A' as PyqGroup, offset: 0 },
                    {
                      label: c.groupB,
                      ids: exam.groupBIds,
                      group: 'B' as PyqGroup,
                      offset: exam.groupAIds.length,
                    },
                    {
                      label: c.groupC,
                      ids: exam.groupCIds,
                      group: 'C' as PyqGroup,
                      offset: exam.groupAIds.length + exam.groupBIds.length,
                    },
                  ]
                ).map((sec) => (
                  <div key={sec.group} className="space-y-1.5">
                    <p className="text-[11px] font-medium text-muted-foreground">{sec.label}</p>
                    <div className="grid grid-cols-5 gap-1.5">
                      {sec.ids.map((id, i) => {
                        const globalIdx = sec.offset + i;
                        const isCurrent = globalIdx === safeIdx;
                        const answered = isItemAnswered(id, sec.group);
                        const flagged = exam.flaggedIds.includes(id);

                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setActiveIndex(globalIdx)}
                            aria-label={`Group ${sec.group} Question ${i + 1}${answered ? ' answered' : ''}${flagged ? ' marked' : ''}`}
                            className={`relative h-8 rounded-md border font-mono text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                              isCurrent
                                ? 'border-primary bg-primary text-primary-foreground'
                                : flagged
                                  ? 'border-amber-500/45 bg-amber-500/15 text-amber-900 dark:text-amber-200'
                                  : answered
                                    ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                                    : 'border-border bg-muted/40 text-muted-foreground hover:bg-muted'
                            }`}
                          >
                            {i + 1}
                            {flagged && !isCurrent && (
                              <span
                                aria-hidden="true"
                                className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-amber-500"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                <Separator />

                {/* Dual-coded legend */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500/20 border border-emerald-500/50" />
                    {c.legendAnswered}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-xs bg-amber-500/20 border border-amber-500/50" />
                    {c.legendMarked}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-xs bg-muted border border-border" />
                    {c.legendUnseen}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Submit Button + Confirm Dialog */}
            <Button
              type="button"
              onClick={() => setConfirmSubmitOpen(true)}
              disabled={isSubmitting}
              className="w-full"
            >
              {isSubmitting ? c.submittingLabel : c.submitPaperBtn}
            </Button>

            <Dialog open={confirmSubmitOpen} onOpenChange={setConfirmSubmitOpen}>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{c.confirmTitle}</DialogTitle>
                  <DialogDescription>{c.confirmBody}</DialogDescription>
                </DialogHeader>
                <div className="rounded-md border border-border bg-muted/40 p-3 text-xs font-mono text-foreground space-y-1 tabular-nums">
                  <p>
                    {c.progressA}: {answeredGroupACount}/{config.groupACount}
                  </p>
                  <p>
                    {c.progressB}: {submittedBIds.length}/{config.groupBChoose}
                  </p>
                  <p>
                    {c.progressC}: {submittedCIds.length}/{config.groupCChoose}
                  </p>
                </div>
                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setConfirmSubmitOpen(false)}
                    disabled={isSubmitting}
                  >
                    {c.returnExamBtn}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => void handleSubmitPaper()}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? c.submittingLabel : c.confirmSubmitBtn}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </aside>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 1: MOCK EXAM SETUP LOBBY & PAST HISTORY
  // =========================================================================
  const history = state.mockExamHistory ?? [];

  return (
    <div className="space-y-6">
      {/* Resume Saved Paper Banner */}
      {exam && (
        <Card className="border-primary/35 bg-primary/5" size="sm">
          <CardContent className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-medium text-primary">
                <Clock className="w-4 h-4" />
                <span>{c.resumeBannerTitle}</span>
              </div>
              <p className="text-base font-semibold text-foreground">
                {exam.preset === 'full_70' ? c.fullTitle : c.sprintTitle}
              </p>
              <p className="text-xs font-mono text-muted-foreground tabular-nums">
                {c.timeRemaining}: {formatCountdown(exam.remainingSeconds)} ·{' '}
                {c.progressA}: {Object.keys(exam.mcqAnswers).length}/
                {MOCK_PRESET_CONFIG[exam.preset].groupACount}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                onClick={handleResumeSavedExam}
                className="whitespace-nowrap"
              >
                <Play className="w-4 h-4" />
                <span>{c.resumeBtn}</span>
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setConfirmDiscardOpen(true)}
                className="whitespace-nowrap"
              >
                <Trash2 className="w-4 h-4" />
                <span>{c.discardBtn}</span>
              </Button>

              <Dialog open={confirmDiscardOpen} onOpenChange={setConfirmDiscardOpen}>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{c.discardBtn}</DialogTitle>
                    <DialogDescription>{c.resumeBannerTitle}</DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setConfirmDiscardOpen(false)}
                    >
                      {c.cancel}
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      onClick={() => {
                        onUpdateActiveMock(null);
                        setConfirmDiscardOpen(false);
                      }}
                    >
                      {c.confirmDiscard}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Setup Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold tracking-tight">
            {c.lobbyTitle}
          </CardTitle>
          <CardDescription className="text-sm leading-relaxed max-w-3xl">
            {c.lobbySubtitle}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Preset Picker */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {c.presetHeading}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {(
                [
                  {
                    id: 'full_70' as MockExamPreset,
                    title: c.fullTitle,
                    meta: c.fullMeta,
                    breakdown: c.fullBreakdown,
                  },
                  {
                    id: 'sprint_35' as MockExamPreset,
                    title: c.sprintTitle,
                    meta: c.sprintMeta,
                    breakdown: c.sprintBreakdown,
                  },
                ]
              ).map((opt) => {
                const active = selectedPreset === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedPreset(opt.id)}
                    aria-pressed={active}
                    className={`text-left rounded-lg border p-4 transition-colors cursor-pointer ${
                      active
                        ? 'border-primary bg-primary/10'
                        : 'border-border bg-card hover:bg-muted/50'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-base font-semibold text-foreground">{opt.title}</span>
                      <span className="font-mono text-xs text-primary tabular-nums">
                        {opt.meta}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      {opt.breakdown}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Paper Mix Picker */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {c.mixHeading}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {(
                [
                  {
                    id: 'balanced' as MockPaperMix,
                    title: c.mixBalanced,
                    desc: c.mixBalancedDesc,
                  },
                  {
                    id: 'high_yield' as MockPaperMix,
                    title: c.mixHighYield,
                    desc: c.mixHighYieldDesc,
                  },
                ]
              ).map((opt) => {
                const active = selectedMix === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedMix(opt.id)}
                    aria-pressed={active}
                    className={`text-left rounded-lg border p-4 transition-colors cursor-pointer ${
                      active
                        ? 'border-primary bg-primary/10'
                        : 'border-border bg-card hover:bg-muted/50'
                    }`}
                  >
                    <p className="text-sm font-semibold text-foreground">{opt.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="button"
              size="lg"
              onClick={handleStartNewExam}
            >
              <Clock className="w-4 h-4" />
              <span>{c.startBtn}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Past Mock Exam History */}
      <Card className="py-0 gap-0 overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center gap-2">
          <History className="w-4 h-4 text-muted-foreground" />
          <h3 className="text-base font-semibold text-foreground">{c.historyTitle}</h3>
        </div>

        {history.length === 0 ? (
          <p className="px-5 py-6 text-sm text-muted-foreground">{c.historyEmpty}</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="px-4">{c.colDate}</TableHead>
                <TableHead className="px-4">{c.colPaper}</TableHead>
                <TableHead className="px-4">{c.colScore}</TableHead>
                <TableHead className="px-4">{c.colGrade}</TableHead>
                <TableHead className="px-4">{c.colTime}</TableHead>
                <TableHead className="px-4 text-right" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.map((rep) => (
                <TableRow key={rep.id}>
                  <TableCell className="py-3 px-4 font-mono text-xs text-muted-foreground tabular-nums whitespace-nowrap">
                    {new Date(rep.completedAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="py-3 px-4 text-foreground font-medium whitespace-nowrap">
                    {rep.preset === 'full_70' ? '70M Full' : '35M Sprint'}
                  </TableCell>
                  <TableCell className="py-3 px-4 font-mono font-semibold text-foreground tabular-nums whitespace-nowrap">
                    {rep.totalScore}/{rep.maxMarks} ({rep.percentage}%)
                  </TableCell>
                  <TableCell className="py-3 px-4 font-mono font-semibold text-primary tabular-nums whitespace-nowrap">
                    {rep.grade} · GP {rep.gradePoint}
                  </TableCell>
                  <TableCell className="py-3 px-4 font-mono text-xs text-muted-foreground tabular-nums whitespace-nowrap">
                    {formatCountdown(rep.durationUsedSeconds)}
                  </TableCell>
                  <TableCell className="py-3 px-4 text-right whitespace-nowrap">
                    <Button
                      type="button"
                      variant="link"
                      size="xs"
                      onClick={() => {
                        setActiveReport(rep);
                        setExpandedResultIds({});
                        window.scrollTo({ top: 0, behavior: 'auto' });
                      }}
                    >
                      {c.viewReport}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  );
};
