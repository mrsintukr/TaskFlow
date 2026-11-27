import { SYLLABUS_LESSONS } from '../content/curriculum';
import { MAKAUT_PYQS } from '../content/pyqBank';
import { C_MASTERY_TOPICS } from '../content/cMasteryBank';
import { AppLanguage, LearnerState } from '../types/curriculum';

export type BadgeCategory = 'lessons' | 'streaks' | 'data_structures' | 'mastery';

export type BadgeIconId =
  | 'first-step'
  | 'momentum'
  | 'scholar'
  | 'champion'
  | 'streak-3'
  | 'streak-7'
  | 'streak-14'
  | 'arrays'
  | 'stacks'
  | 'queues'
  | 'linked-lists'
  | 'trees'
  | 'graphs'
  | 'c-coder'
  | 'recall'
  | 'pyq-hunter'
  | 'misprint-spotter'
  | 'mock-finisher'
  | 'pointer-architect'
  | 'c-foundation-master';

export interface LocalizedBadgeCopy {
  title: string;
  description: string;
  unitLabel: string;
}

export interface BadgeDefinition {
  id: string;
  category: BadgeCategory;
  icon: BadgeIconId;
  tier: 'core' | 'milestone' | 'mastery';
  target: number;
  requiredLessonIds?: string[];
  copy: Record<AppLanguage, LocalizedBadgeCopy>;
}

export interface StreakDayCell {
  dateKey: string;
  active: boolean;
}

export interface StreakStats {
  currentStreak: number;
  longestStreak: number;
  totalActiveDays: number;
  activeToday: boolean;
  last7Days: StreakDayCell[];
}

export interface EvaluatedBadge {
  definition: BadgeDefinition;
  current: number;
  target: number;
  pct: number;
  unlocked: boolean;
  unlockedAt: string | null;
  nextLessonId: string | null;
}

const DATE_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;

export function toLocalDateKey(input: string | Date = new Date()): string {
  if (typeof input === 'string' && DATE_KEY_RE.test(input)) {
    return input;
  }
  const d = typeof input === 'string' ? new Date(input) : input;
  if (Number.isNaN(d.getTime())) {
    const fallback = new Date();
    const fy = fallback.getFullYear();
    const fm = String(fallback.getMonth() + 1).padStart(2, '0');
    const fd = String(fallback.getDate()).padStart(2, '0');
    return `${fy}-${fm}-${fd}`;
  }
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function shiftDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d + deltaDays));
  const ny = utc.getUTCFullYear();
  const nm = String(utc.getUTCMonth() + 1).padStart(2, '0');
  const nd = String(utc.getUTCDate()).padStart(2, '0');
  return `${ny}-${nm}-${nd}`;
}

function diffDaysBetweenKeys(earlierKey: string, laterKey: string): number {
  const [y1, m1, d1] = earlierKey.split('-').map(Number);
  const [y2, m2, d2] = laterKey.split('-').map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((t2 - t1) / 86_400_000);
}

export function recordActivityDate(dates: string[], dateKey: string): string[] {
  const valid = dates.filter((d) => DATE_KEY_RE.test(d));
  if (valid.includes(dateKey)) {
    return valid.slice().sort();
  }
  return [...valid, dateKey].sort().slice(-365);
}

export function computeStreakStats(
  activityDates: string[],
  todayKey: string = toLocalDateKey(new Date())
): StreakStats {
  const uniqueSorted = Array.from(
    new Set(activityDates.filter((d) => DATE_KEY_RE.test(d)))
  ).sort();
  const dateSet = new Set(uniqueSorted);

  // Longest streak across all historical sorted dates
  let longestStreak = 0;
  let run = 0;
  for (let i = 0; i < uniqueSorted.length; i++) {
    if (i === 0) {
      run = 1;
    } else {
      const gap = diffDaysBetweenKeys(uniqueSorted[i - 1], uniqueSorted[i]);
      run = gap === 1 ? run + 1 : 1;
    }
    if (run > longestStreak) longestStreak = run;
  }

  // Current streak: alive if active today OR yesterday (grace window)
  const activeToday = dateSet.has(todayKey);
  const yesterdayKey = shiftDateKey(todayKey, -1);
  let currentStreak = 0;
  let cursor = activeToday ? todayKey : dateSet.has(yesterdayKey) ? yesterdayKey : null;

  while (cursor && dateSet.has(cursor)) {
    currentStreak += 1;
    cursor = shiftDateKey(cursor, -1);
  }

  // Last 7 days ending today (oldest -> newest)
  const last7Days: StreakDayCell[] = [];
  for (let offset = -6; offset <= 0; offset++) {
    const key = shiftDateKey(todayKey, offset);
    last7Days.push({ dateKey: key, active: dateSet.has(key) });
  }

  return {
    currentStreak,
    longestStreak,
    totalActiveDays: uniqueSorted.length,
    activeToday,
    last7Days,
  };
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  // Lesson Milestones (4)
  {
    id: 'first-step',
    category: 'lessons',
    icon: 'first-step',
    tier: 'core',
    target: 1,
    copy: {
      en: {
        title: 'First Footstep',
        description: 'Complete your first syllabus lesson in PCC-CS301.',
        unitLabel: 'lessons',
      },
      bn: {
        title: 'প্রথম পদক্ষেপ',
        description: 'PCC-CS301 সিলেবাসের প্রথম পাঠ সম্পন্ন করুন।',
        unitLabel: 'পাঠ',
      },
      hinglish: {
        title: 'Pehla Kadam',
        description: 'PCC-CS301 syllabus ka apna pehla lesson complete karo.',
        unitLabel: 'lessons',
      },
    },
  },
  {
    id: 'five-lessons',
    category: 'lessons',
    icon: 'momentum',
    tier: 'milestone',
    target: 5,
    copy: {
      en: {
        title: 'Momentum Builder',
        description: 'Complete 5 interactive lessons across any syllabus units.',
        unitLabel: 'lessons',
      },
      bn: {
        title: 'ধারাবাহিক শিক্ষার্থী',
        description: 'যেকোনো ইউনিট মিলিয়ে ৫টি ইন্টারঅ্যাক্টিভ পাঠ সম্পন্ন করুন।',
        unitLabel: 'পাঠ',
      },
      hinglish: {
        title: 'Momentum Builder',
        description: 'Kisi bhi unit se total 5 interactive lessons complete karo.',
        unitLabel: 'lessons',
      },
    },
  },
  {
    id: 'halfway-scholar',
    category: 'lessons',
    icon: 'scholar',
    tier: 'milestone',
    target: 11,
    copy: {
      en: {
        title: 'Halfway Scholar',
        description: 'Reach the midpoint by completing 11 of 21 syllabus lessons.',
        unitLabel: 'lessons',
      },
      bn: {
        title: 'অর্ধপথ অতিক্রম',
        description: '২১টি সিলেবাস পাঠের মধ্যে ১১টি সম্পন্ন করে অর্ধপথ পেরিয়ে যান।',
        unitLabel: 'পাঠ',
      },
      hinglish: {
        title: 'Halfway Scholar',
        description: '21 mein se 11 syllabus lessons complete karke aadha safar poora karo.',
        unitLabel: 'lessons',
      },
    },
  },
  {
    id: 'syllabus-champion',
    category: 'lessons',
    icon: 'champion',
    tier: 'mastery',
    target: 21,
    copy: {
      en: {
        title: 'PCC-CS301 Finisher',
        description: 'Complete every single lesson across all 4 units of the syllabus.',
        unitLabel: 'lessons',
      },
      bn: {
        title: 'PCC-CS301 সম্পূর্ণকারী',
        description: 'সিলেবাসের ৪টি ইউনিটের সব ২১টি পাঠ সফলভাবে সম্পন্ন করুন।',
        unitLabel: 'পাঠ',
      },
      hinglish: {
        title: 'PCC-CS301 Finisher',
        description: 'Syllabus ke chaaron units ke saare 21 lessons complete karo.',
        unitLabel: 'lessons',
      },
    },
  },

  // Streaks (3)
  {
    id: 'streak-3',
    category: 'streaks',
    icon: 'streak-3',
    tier: 'core',
    target: 3,
    copy: {
      en: {
        title: '3-Day Streak',
        description: 'Study or solve a check on 3 consecutive calendar days.',
        unitLabel: 'days',
      },
      bn: {
        title: '৩ দিনের ধারা',
        description: 'টানা ৩ দিন অনুশীলন বা রিভিউ প্রশ্ন সমাধান করুন।',
        unitLabel: 'দিন',
      },
      hinglish: {
        title: '3-Day Streak',
        description: 'Lagataar 3 din practice ya recall check solve karo.',
        unitLabel: 'din',
      },
    },
  },
  {
    id: 'streak-7',
    category: 'streaks',
    icon: 'streak-7',
    tier: 'milestone',
    target: 7,
    copy: {
      en: {
        title: '7-Day Rhythm',
        description: 'Maintain an unbroken 7-day DSA study streak.',
        unitLabel: 'days',
      },
      bn: {
        title: '৭ দিনের ছন্দ',
        description: 'টানা ৭ দিন বিরতিহীনভাবে DSA অনুশীলন চালিয়ে যান।',
        unitLabel: 'দিন',
      },
      hinglish: {
        title: '7-Day Rhythm',
        description: 'Bina break liye lagataar 7 din DSA practice maintain karo.',
        unitLabel: 'din',
      },
    },
  },
  {
    id: 'streak-14',
    category: 'streaks',
    icon: 'streak-14',
    tier: 'mastery',
    target: 14,
    copy: {
      en: {
        title: '14-Day Cadence',
        description: 'Sustain a two-week daily learning streak.',
        unitLabel: 'days',
      },
      bn: {
        title: '১৪ দিনের অধ্যবসায়',
        description: 'টানা দুই সপ্তাহ প্রতিদিন নিয়মিত অনুশীলন বজায় রাখুন।',
        unitLabel: 'দিন',
      },
      hinglish: {
        title: '14-Day Cadence',
        description: 'Do hafte tak rozana DSA practice streak banaye rakho.',
        unitLabel: 'din',
      },
    },
  },

  // Data Structure Mastery (6)
  {
    id: 'ds-arrays-searching',
    category: 'data_structures',
    icon: 'arrays',
    tier: 'mastery',
    target: 5,
    requiredLessonIds: [
      'u1-01-terminologies-org',
      'u1-02-ds-operations',
      'u1-03-asymptotic-tradeoff',
      'u1-04-linear-search',
      'u1-05-binary-search',
    ],
    copy: {
      en: {
        title: 'Arrays & Searching',
        description: 'Master Unit 1: ADTs, Array ops, Asymptotic analysis, Linear & Binary Search.',
        unitLabel: 'lessons',
      },
      bn: {
        title: 'অ্যারে ও সার্চিং দক্ষতা',
        description: 'ইউনিট ১ সম্পন্ন করুন: ADT, অ্যারে অপারেশন, Asymptotic বিশ্লেষণ, Linear ও Binary Search।',
        unitLabel: 'পাঠ',
      },
      hinglish: {
        title: 'Arrays & Searching',
        description: 'Unit 1 poora karo: ADTs, Array ops, Asymptotic analysis, Linear aur Binary Search.',
        unitLabel: 'lessons',
      },
    },
  },
  {
    id: 'ds-stacks',
    category: 'data_structures',
    icon: 'stacks',
    tier: 'mastery',
    target: 3,
    requiredLessonIds: [
      'u2-01-adt-stack',
      'u2-02-infix-to-postfix',
      'u2-03-postfix-evaluation',
    ],
    copy: {
      en: {
        title: 'Stack Architect',
        description: 'Master ADT Stack, Infix-to-Postfix conversion, and Postfix evaluation.',
        unitLabel: 'lessons',
      },
      bn: {
        title: 'স্ট্যাক আর্কিটেক্ট',
        description: 'ADT Stack, Infix থেকে Postfix রূপান্তর এবং Postfix মূল্যায়ন সম্পন্ন করুন।',
        unitLabel: 'পাঠ',
      },
      hinglish: {
        title: 'Stack Architect',
        description: 'ADT Stack, Infix-to-Postfix conversion aur Postfix evaluation master karo.',
        unitLabel: 'lessons',
      },
    },
  },
  {
    id: 'ds-queues',
    category: 'data_structures',
    icon: 'queues',
    tier: 'mastery',
    target: 2,
    requiredLessonIds: ['u2-04-adt-simple-queue', 'u2-05-circular-priority-queue'],
    copy: {
      en: {
        title: 'Queue Dispatcher',
        description: 'Master Simple Queue, Circular Queue wrap-around, and Priority Queue.',
        unitLabel: 'lessons',
      },
      bn: {
        title: 'কিউ মাস্টার',
        description: 'Simple Queue, Circular Queue এবং Priority Queue-এর সব পাঠ সম্পন্ন করুন।',
        unitLabel: 'পাঠ',
      },
      hinglish: {
        title: 'Queue Dispatcher',
        description: 'Simple Queue, Circular Queue wrap-around aur Priority Queue master karo.',
        unitLabel: 'lessons',
      },
    },
  },
  {
    id: 'ds-linked-lists',
    category: 'data_structures',
    icon: 'linked-lists',
    tier: 'mastery',
    target: 3,
    requiredLessonIds: [
      'u3-01-singly-linked-list',
      'u3-02-sll-ops-linked-stack-queue',
      'u3-03-header-doubly-circular-ll',
    ],
    copy: {
      en: {
        title: 'Pointer Navigator',
        description: 'Master Singly, Doubly, Circular, Header, and Linked Stack/Queue lists.',
        unitLabel: 'lessons',
      },
      bn: {
        title: 'পয়েন্টার নেভিগেটর',
        description: 'Singly, Doubly, Circular, Header Node এবং Linked Stack/Queue সম্পন্ন করুন।',
        unitLabel: 'পাঠ',
      },
      hinglish: {
        title: 'Pointer Navigator',
        description: 'Singly, Doubly, Circular, Header aur Linked Stack/Queue master karo.',
        unitLabel: 'lessons',
      },
    },
  },
  {
    id: 'ds-trees',
    category: 'data_structures',
    icon: 'trees',
    tier: 'mastery',
    target: 3,
    requiredLessonIds: [
      'u3-04-trees-binary-threaded',
      'u3-05-bst-operations',
      'u3-06-avl-btree-bplustree',
    ],
    copy: {
      en: {
        title: 'Tree Balancer',
        description: 'Master Binary Trees, Threaded Trees, BSTs, AVL rotations, B & B+ Trees.',
        unitLabel: 'lessons',
      },
      bn: {
        title: 'ট্রি ব্যালেন্সার',
        description: 'Binary Tree, Threaded Tree, BST, AVL রোটেশন, B Tree ও B+ Tree সম্পন্ন করুন।',
        unitLabel: 'পাঠ',
      },
      hinglish: {
        title: 'Tree Balancer',
        description: 'Binary Trees, Threaded Trees, BST, AVL rotations, B aur B+ Trees master karo.',
        unitLabel: 'lessons',
      },
    },
  },
  {
    id: 'ds-sorting-hashing-graphs',
    category: 'data_structures',
    icon: 'graphs',
    tier: 'mastery',
    target: 5,
    requiredLessonIds: [
      'u4-01-elementary-sorts',
      'u4-02-advanced-sorts-comparison',
      'u4-03-hashing',
      'u4-04-graphs-representations',
      'u4-05-graph-bfs-dfs',
    ],
    copy: {
      en: {
        title: 'Algorithms & Graphs',
        description: 'Master Unit 4: All 6 sorting algorithms, Hashing, and Graph BFS/DFS.',
        unitLabel: 'lessons',
      },
      bn: {
        title: 'সর্টিং, হ্যাশিং ও গ্রাফ',
        description: 'ইউনিট ৪ সম্পন্ন করুন: ৬টি সর্টিং অ্যালগরিদম, হ্যাশিং এবং গ্রাফ BFS/DFS।',
        unitLabel: 'পাঠ',
      },
      hinglish: {
        title: 'Algorithms & Graphs',
        description: 'Unit 4 poora karo: Saare 6 sorting algorithms, Hashing aur Graph BFS/DFS.',
        unitLabel: 'lessons',
      },
    },
  },

  // Practice Craft & Recall Mastery (2)
  {
    id: 'c-coder',
    category: 'mastery',
    icon: 'c-coder',
    tier: 'milestone',
    target: 3,
    copy: {
      en: {
        title: 'C Implementer',
        description: 'Pass 3 C coding exercises in the built-in test runner.',
        unitLabel: 'exercises',
      },
      bn: {
        title: 'C কোডার',
        description: 'বিল্ট-ইন টেস্ট রানারে ৩টি C কোডিং অনুশীলনী সফলভাবে পাস করুন।',
        unitLabel: 'অনুশীলনী',
      },
      hinglish: {
        title: 'C Implementer',
        description: 'Built-in test runner mein 3 C coding exercises pass karo.',
        unitLabel: 'exercises',
      },
    },
  },
  {
    id: 'sharp-recall',
    category: 'mastery',
    icon: 'recall',
    tier: 'milestone',
    target: 5,
    copy: {
      en: {
        title: 'Sharp Recall',
        description: 'Answer 5 delayed-recall checks correctly in Review.',
        unitLabel: 'checks',
      },
      bn: {
        title: 'তীক্ষ্ণ স্মৃতিশক্তি',
        description: 'রিভিউ সেকশনে ৫টি রিকল প্রশ্ন সঠিকভাবে উত্তর দিন।',
        unitLabel: 'প্রশ্ন',
      },
      hinglish: {
        title: 'Sharp Recall',
        description: 'Review queue mein 5 recall checks sahi solve karo.',
        unitLabel: 'checks',
      },
    },
  },
  {
    id: 'pyq-hunter',
    category: 'mastery',
    icon: 'pyq-hunter',
    tier: 'milestone',
    target: 5,
    copy: {
      en: {
        title: 'MAKAUT PYQ Hunter',
        description: 'Master 5 past MAKAUT PCC-CS301 exam questions across Groups A, B, or C.',
        unitLabel: 'PYQs',
      },
      bn: {
        title: 'MAKAUT PYQ দক্ষ',
        description: 'গ্রুপ A, B বা C থেকে ৫টি MAKAUT বিগত বছরের প্রশ্ন আয়ত্ত করুন।',
        unitLabel: 'প্রশ্ন',
      },
      hinglish: {
        title: 'MAKAUT PYQ Hunter',
        description: 'Groups A, B ya C se 5 MAKAUT past-year exam questions master karo.',
        unitLabel: 'PYQs',
      },
    },
  },
  {
    id: 'misprint-spotter',
    category: 'mastery',
    icon: 'misprint-spotter',
    tier: 'mastery',
    target: 3,
    copy: {
      en: {
        title: 'Answer-Key Fact-Checker',
        description: 'Master 3 MAKAUT PYQs flagged with Exam Guide Answer-Key Corrections.',
        unitLabel: 'fixes mastered',
      },
      bn: {
        title: 'ভুল-সংশোধনকারী',
        description: 'Exam Guide ভুল-উত্তর সংশোধনী চিহ্নিত ৩টি MAKAUT PYQ আয়ত্ত করুন।',
        unitLabel: 'সংশোধন',
      },
      hinglish: {
        title: 'Answer-Key Fact-Checker',
        description: 'Exam Guide Answer-Key Correction wale 3 MAKAUT PYQs master karo.',
        unitLabel: 'fixes mastered',
      },
    },
  },
  {
    id: 'mock-finisher',
    category: 'mastery',
    icon: 'mock-finisher',
    tier: 'mastery',
    target: 1,
    copy: {
      en: {
        title: 'Mock Exam Finisher',
        description: 'Complete and submit your first timed MAKAUT Mock Exam paper.',
        unitLabel: 'exams',
      },
      bn: {
        title: 'মক পরীক্ষা সম্পূর্ণকারী',
        description: 'আপনার প্রথম সময়-নির্ধারিত MAKAUT মক পরীক্ষা সম্পন্ন ও জমা দিন।',
        unitLabel: 'পরীক্ষা',
      },
      hinglish: {
        title: 'Mock Exam Finisher',
        description: 'Apna pehla timed MAKAUT Mock Exam paper complete aur submit karo.',
        unitLabel: 'exams',
      },
    },
  },
  {
    id: 'pointer-architect',
    category: 'mastery',
    icon: 'pointer-architect',
    tier: 'milestone',
    target: 3,
    copy: {
      en: {
        title: 'Pointer Architect',
        description: 'Master all 3 Core C Pointer & Dynamic Memory topics (Topics 08–10).',
        unitLabel: 'topics',
      },
      bn: {
        title: 'পয়েন্টার আর্কিটেক্ট',
        description: 'Core C-এর পয়েন্টার ও ডায়নামিক মেমোরির সব ৩টি টপিক (০৮–১০) আয়ত্ত করুন।',
        unitLabel: 'টপিক',
      },
      hinglish: {
        title: 'Pointer Architect',
        description: 'Core C ke Pointers aur Dynamic Memory ke teeno topics (08–10) master karo.',
        unitLabel: 'topics',
      },
    },
  },
  {
    id: 'c-foundation-master',
    category: 'mastery',
    icon: 'c-foundation-master',
    tier: 'mastery',
    target: 12,
    copy: {
      en: {
        title: 'C Foundation Master',
        description: 'Clear every line walkthrough, dry-run, quiz, and concept gate across all 12 Core C topics.',
        unitLabel: 'topics',
      },
      bn: {
        title: 'C ফাউন্ডেশন মাস্টার',
        description: 'সব ১২টি Core C টপিকের লাইন বিশ্লেষণ, ড্রাই-রান, কুইজ ও কনসেপ্ট যাচাই সম্পন্ন করুন।',
        unitLabel: 'টপিক',
      },
      hinglish: {
        title: 'C Foundation Master',
        description: 'Saare 12 Core C topics ke line walkthroughs, dry-runs, quizzes aur concept checks pass karo.',
        unitLabel: 'topics',
      },
    },
  },
];

function isLessonFinished(state: LearnerState, lessonId: string): boolean {
  const status = state.lessons[lessonId]?.status;
  return status === 'completed' || status === 'needs_review';
}

export function evaluateBadges(
  state: LearnerState,
  todayKey: string = toLocalDateKey(new Date())
): EvaluatedBadge[] {
  const syllabusIds = SYLLABUS_LESSONS.map((l) => l.id);
  const completedSyllabusCount = syllabusIds.filter((id) => isLessonFinished(state, id)).length;
  const firstUnfinishedSyllabus =
    syllabusIds.find((id) => !isLessonFinished(state, id)) ?? SYLLABUS_LESSONS[0]?.id ?? null;

  const streakStats = computeStreakStats(state.activityDates ?? [], todayKey);
  const bestStreak = Math.max(streakStats.currentStreak, streakStats.longestStreak);

  const exercisesPassed = Object.values(state.lessons).filter((p) => p.exercisePassed).length;
  const reviewsCorrect = Object.values(state.reviews).filter(
    (r) => r.attempts > 0 && r.lastCorrect === true
  ).length;
  const pyqMap = state.pyqProgress ?? {};
  const pyqsMastered = MAKAUT_PYQS.filter((q) => pyqMap[q.id]?.status === 'mastered').length;
  const misprintsMastered = MAKAUT_PYQS.filter(
    (q) => Boolean(q.organizerCorrection) && pyqMap[q.id]?.status === 'mastered'
  ).length;
  const mockExamsCompleted = (state.mockExamHistory ?? []).length;
  const cMasteryMap = state.cMastery ?? {};
  const pointerTopicIds = ['c-08-pointers-basics', 'c-09-pointer-arith-double', 'c-10-dynamic-memory'];
  const pointerTopicsMastered = pointerTopicIds.filter((id) =>
    Boolean(cMasteryMap[id]?.conceptVerified)
  ).length;
  const cTopicsMastered = C_MASTERY_TOPICS.filter((t) =>
    Boolean(cMasteryMap[t.id]?.conceptVerified)
  ).length;

  const unlockedMap = state.unlockedBadges ?? {};

  return BADGE_DEFINITIONS.map((def) => {
    let rawCurrent = 0;
    let nextLessonId: string | null = null;

    if (def.category === 'lessons') {
      rawCurrent = completedSyllabusCount;
      nextLessonId = firstUnfinishedSyllabus;
    } else if (def.category === 'streaks') {
      rawCurrent = bestStreak;
      nextLessonId = firstUnfinishedSyllabus;
    } else if (def.category === 'data_structures' && def.requiredLessonIds) {
      rawCurrent = def.requiredLessonIds.filter((id) => isLessonFinished(state, id)).length;
      nextLessonId =
        def.requiredLessonIds.find((id) => !isLessonFinished(state, id)) ??
        def.requiredLessonIds[0] ??
        null;
    } else if (def.id === 'c-coder') {
      rawCurrent = exercisesPassed;
      nextLessonId =
        ['u1-04-linear-search', 'u1-05-binary-search', 'u4-01-elementary-sorts'].find(
          (id) => !state.lessons[id]?.exercisePassed
        ) ?? 'u1-04-linear-search';
    } else if (def.id === 'sharp-recall') {
      rawCurrent = reviewsCorrect;
      nextLessonId = null;
    } else if (def.id === 'pyq-hunter') {
      rawCurrent = pyqsMastered;
      nextLessonId = null;
    } else if (def.id === 'misprint-spotter') {
      rawCurrent = misprintsMastered;
      nextLessonId = null;
    } else if (def.id === 'mock-finisher') {
      rawCurrent = mockExamsCompleted;
      nextLessonId = null;
    } else if (def.id === 'pointer-architect') {
      rawCurrent = pointerTopicsMastered;
      nextLessonId = null;
    } else if (def.id === 'c-foundation-master') {
      rawCurrent = cTopicsMastered;
      nextLessonId = null;
    }

    const unlockedAt = unlockedMap[def.id] ?? null;
    const conditionMet = rawCurrent >= def.target;
    const unlocked = conditionMet || Boolean(unlockedAt);
    const current = unlocked ? Math.max(rawCurrent, def.target) : Math.min(rawCurrent, def.target);
    const pct = Math.min(100, Math.round((current / def.target) * 100));

    return {
      definition: def,
      current,
      target: def.target,
      pct,
      unlocked,
      unlockedAt,
      nextLessonId: unlocked ? null : nextLessonId,
    };
  });
}

export function syncUnlockedBadges(
  state: LearnerState,
  nowIso: string = new Date().toISOString()
): { nextState: LearnerState; newlyUnlocked: BadgeDefinition[] } {
  const todayKey = toLocalDateKey(nowIso);
  const evaluated = evaluateBadges(state, todayKey);
  const existingUnlocked = state.unlockedBadges ?? {};
  const newlyUnlocked: BadgeDefinition[] = [];
  const nextUnlocked: Record<string, string> = { ...existingUnlocked };

  for (const item of evaluated) {
    if (item.unlocked && !existingUnlocked[item.definition.id]) {
      nextUnlocked[item.definition.id] = nowIso;
      newlyUnlocked.push(item.definition);
    }
  }

  if (newlyUnlocked.length === 0) {
    return { nextState: state, newlyUnlocked: [] };
  }

  const badgeActivities = newlyUnlocked.map((badge) => ({
    id: `bdg-${badge.id}-${Date.now()}`,
    label: 'Badge unlocked',
    detail: `Earned "${badge.copy.en.title}"`,
    timestamp: nowIso,
  }));

  return {
    nextState: {
      ...state,
      unlockedBadges: nextUnlocked,
      recentActivity: [...badgeActivities, ...state.recentActivity].slice(0, 12),
    },
    newlyUnlocked,
  };
}
