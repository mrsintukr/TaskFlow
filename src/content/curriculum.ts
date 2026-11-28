import type { CurriculumStage, Lesson, ReviewQuestion } from '../types/curriculum.ts';
import { UNIT_1_LESSONS } from './units/unit1.ts';
import { UNIT_2_LESSONS } from './units/unit2.ts';
import { UNIT_3_LESSONS } from './units/unit3.ts';
import { UNIT_4_LESSONS } from './units/unit4.ts';

export interface CourseMeta {
  code: string;
  title: string;
  semester: string;
  credits: number;
  totalHours: number;
  prerequisites: string[];
  objectives: string[];
}

export const COURSE_META: CourseMeta = {
  code: 'PCC-CS301',
  title: 'Data Structure & Algorithm',
  semester: 'Semester III',
  credits: 3,
  totalHours: 38,
  prerequisites: [
    'CS 201 (Basic Computation and Principles of C)',
    'M101 & M201 (Mathematics, basics of set theory)',
  ],
  objectives: [
    'Learn the basics of abstract data types.',
    'Learn the principles of linear and nonlinear data structures.',
    'Build applications using searching and sorting algorithms.',
  ],
};

export const REFRESHER_LESSON: Lesson = {
  id: 'refresher-loops',
  stageId: 'stage-0',
  unitNumber: 0,
  unitTitle: 'Prerequisite Refresher',
  sequence: 0,
  title: 'Refresher: For Loops in C',
  shortTitle: 'For Loops Refresher',
  learningObjective:
    'Trace the start value, stopping condition, and update step of a C for loop.',
  estimatedMinutes: 3,
  prerequisites: ['CS 201: Basic Computation and Principles of C'],
  language: 'c',
  keyTerms: [
    {
      term: 'Loop counter (i)',
      definition: 'An integer variable that tracks which iteration of the loop is running.',
    },
    {
      term: 'Loop condition',
      definition:
        'A true/false check evaluated before every iteration. When false, the loop stops.',
    },
  ],
  referenceCode: `for (int i = 0; i < 3; i++) {
    printf("%d\\n", i);
}`,
  steps: [
    {
      id: 'ref-1',
      type: 'explain',
      stageLabel: 'Refresher',
      title: 'Three parts of a for loop',
      body: 'A C for loop header has three parts separated by semicolons: where the counter starts (int i = 0), when it keeps running (i < 3), and how it changes after each turn (i++).',
      keyTakeaway:
        'The condition is checked before the loop body runs. When i reaches 3, 3 < 3 is false and the loop stops.',
    },
    {
      id: 'ref-2',
      type: 'prediction',
      stageLabel: 'Check',
      title: 'Count the iterations',
      prompt: 'What numbers does this loop print?',
      code: `for (int i = 0; i < 3; i++) {
    printf("%d ", i);
}`,
      options: [
        {
          option: '0 1 2',
          isCorrect: true,
          explanation:
            'i starts at 0, runs for 0, 1, and 2, then increments to 3 where 3 < 3 is false.',
        },
        {
          option: '0 1 2 3',
          isCorrect: false,
          explanation:
            'The condition uses < (strictly less than), not <=. When i becomes 3, 3 < 3 is false so 3 is never printed.',
          misconception: 'Treating < as inclusive (<=).',
        },
        {
          option: '1 2 3',
          isCorrect: false,
          explanation:
            'Look at the initializer: int i = 0. The first value printed is 0, not 1.',
          misconception: 'Assuming loops start at 1.',
        },
      ],
      hint: 'Check the starting value of i and ask whether 3 < 3 is true or false.',
    },
    {
      id: 'ref-3',
      type: 'checkpoint',
      stageLabel: 'Ready',
      title: 'Loop stopping boundary',
      prompt:
        'If you want a loop to visit 5 items numbered 0 through 4, which condition should you write?',
      options: [
        {
          option: 'i < 5',
          isCorrect: true,
          explanation:
            'Starting at i = 0, the condition i < 5 visits 0, 1, 2, 3, and 4 — exactly 5 iterations.',
        },
        {
          option: 'i <= 5',
          isCorrect: false,
          explanation:
            'Starting at 0, i <= 5 runs for 0, 1, 2, 3, 4, and 5 — that is 6 iterations, one too many.',
          misconception: 'Off-by-one boundary error with zero-based counting.',
        },
        {
          option: 'i < 4',
          isCorrect: false,
          explanation: 'i < 4 stops at 3, which skips item 4.',
          misconception: 'Stopping one index before the final element.',
        },
      ],
      hint: 'Count how many integers satisfy 0 <= i < 5.',
    },
  ],
};

export const CURRICULUM_STAGES: CurriculumStage[] = [
  {
    id: 'stage-0',
    number: 0,
    title: 'Prerequisite Refresher: C Loops',
    hours: 1,
    description:
      'Optional 3-minute warmup covering variables, loop conditions, and zero-based boundaries in C (CS 201).',
    prerequisites: ['Basic familiarity with reading simple C statements'],
    status: 'refresher',
    lessonSummaries: [
      {
        id: REFRESHER_LESSON.id,
        title: REFRESHER_LESSON.title,
        implemented: true,
      },
    ],
  },
  {
    id: 'unit-1',
    number: 1,
    title: 'Introduction & Searching',
    hours: 10,
    description:
      'Basic terminologies, elementary data organizations, insertion/deletion/traversal operations, algorithm analysis, asymptotic notations (O, Ω, Θ), time-space trade-off, Linear Search, and Binary Search with complexity analysis.',
    prerequisites: ['CS 201 (Basic C)', 'M101 & M201 (Set Theory)'],
    status: 'available',
    lessonSummaries: UNIT_1_LESSONS.map((l) => ({
      id: l.id,
      title: l.title,
      implemented: true,
    })),
  },
  {
    id: 'unit-2',
    number: 2,
    title: 'Stacks and Queues',
    hours: 9,
    description:
      'ADT Stack operations & complexity, stack applications (Infix-to-Postfix conversion and Postfix evaluation), ADT Queue, Simple Queue, Circular Queue, and Priority Queue algorithms & analysis.',
    prerequisites: ['Unit 1: Introduction & Searching'],
    status: 'available',
    lessonSummaries: UNIT_2_LESSONS.map((l) => ({
      id: l.id,
      title: l.title,
      implemented: true,
    })),
  },
  {
    id: 'unit-3',
    number: 3,
    title: 'Linked Lists & Trees',
    hours: 10,
    description:
      'Singly Linked Lists (memory representation, traversal, search, insert, delete), Linked Stack & Queue, Header nodes, Doubly & Circular Linked Lists; Trees, Binary & Threaded Binary Trees, BST, AVL Trees, Binary Tree applications, B Tree & B+ Tree.',
    prerequisites: ['Unit 2: Stacks and Queues', 'C Structs & Pointers'],
    status: 'available',
    lessonSummaries: UNIT_3_LESSONS.map((l) => ({
      id: l.id,
      title: l.title,
      implemented: true,
    })),
  },
  {
    id: 'unit-4',
    number: 4,
    title: 'Sorting, Hashing & Graphs',
    hours: 9,
    description:
      'Selection, Bubble, Insertion, Quick, Merge, and Heap Sort with performance comparison; Hashing & collision resolution; Graphs (terminologies, Adjacency Matrix & List representations, BFS/DFS traversal & complexity analysis).',
    prerequisites: ['Unit 3: Linked Lists & Trees'],
    status: 'available',
    lessonSummaries: UNIT_4_LESSONS.map((l) => ({
      id: l.id,
      title: l.title,
      implemented: true,
    })),
  },
];

export const SYLLABUS_UNITS: CurriculumStage[] = CURRICULUM_STAGES.filter(
  (stage) => stage.number >= 1
);

export const SYLLABUS_LESSONS: Lesson[] = [
  ...UNIT_1_LESSONS,
  ...UNIT_2_LESSONS,
  ...UNIT_3_LESSONS,
  ...UNIT_4_LESSONS,
].sort((a, b) => a.sequence - b.sequence);

export const LESSONS: Lesson[] = [REFRESHER_LESSON, ...SYLLABUS_LESSONS];

export function getLessonById(lessonId: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === lessonId);
}

export function getLessonsByUnit(unitNumber: number): Lesson[] {
  return SYLLABUS_LESSONS.filter((l) => l.unitNumber === unitNumber);
}

export function getAllReviewQuestions(): ReviewQuestion[] {
  return SYLLABUS_LESSONS.filter((l) => Boolean(l.reviewQuestion)).map(
    (l) => l.reviewQuestion!
  );
}
