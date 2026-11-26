import { AppLanguage, CurriculumStage, Lesson, VisualizerTemplate } from '../types/curriculum';
import { COURSE_META, CourseMeta } from './curriculum';

export interface LocalizedUnitText {
  title: string;
  description: string;
}

export interface LocalizedLessonText {
  title: string;
  shortTitle: string;
  unitTitle: string;
  learningObjective: string;
  studyNote: string;
}

export interface LocalizedVisualizerText {
  title: string;
  category: string;
  description: string;
}

export interface LocalizedStepOverlay {
  title?: string;
  body?: string;
  keyTakeaway?: string;
  prompt?: string;
  problemStatement?: string;
  hint?: string;
}

const COURSE_META_TRANSLATIONS: Record<Exclude<AppLanguage, 'en'>, CourseMeta> = {
  bn: {
    code: COURSE_META.code,
    title: 'ডেটা স্ট্রাকচার ও অ্যালগরিদম',
    semester: 'সেমিস্টার III',
    credits: COURSE_META.credits,
    totalHours: COURSE_META.totalHours,
    prerequisites: [
      'CS 201 (বেসিক কম্পিউটেশন ও C প্রোগ্রামিং)',
      'M101 ও M201 (গণিত, সেট থিওরির মৌলিক ধারণা)',
    ],
    objectives: [
      'Abstract Data Type (ADT)-এর মৌলিক ধারণা শেখা।',
      'Linear এবং Non-linear ডেটা স্ট্রাকচারের মূল নীতি বোঝা।',
      'Searching এবং Sorting ব্যবহার করে বাস্তব অ্যাপ্লিকেশন তৈরি করা।',
    ],
  },
  hinglish: {
    code: COURSE_META.code,
    title: 'Data Structure & Algorithm',
    semester: 'Semester III',
    credits: COURSE_META.credits,
    totalHours: COURSE_META.totalHours,
    prerequisites: [
      'CS 201 (Basic Computation aur C Programming)',
      'M101 & M201 (Maths aur Set Theory ke basics)',
    ],
    objectives: [
      'Abstract Data Types (ADT) ke basics seekhna.',
      'Linear aur non-linear data structures ke principles samajhna.',
      'Searching aur sorting use karke practical applications banana.',
    ],
  },
};

const UNIT_TRANSLATIONS: Record<Exclude<AppLanguage, 'en'>, Record<string, LocalizedUnitText>> = {
  bn: {
    'stage-0': {
      title: 'পূর্বশর্ত রিফ্রেশার: C লুপস',
      description:
        'ভেরিয়েবল, শর্ত (condition) এবং C-এর for লুপের শূন্য-ভিত্তিক সীমা ঝালিয়ে নেওয়ার ৩ মিনিটের অনুশীলন।',
    },
    'unit-1': {
      title: 'ভূমিকা ও সার্চিং',
      description:
        'মৌলিক পরিভাষা, এলিমেন্টারি ডেটা অর্গানাইজেশন, ইনসার্শন/ডিলিশন/ট্রাভার্সাল, অ্যালগরিদম বিশ্লেষণ, Asymptotic Notations (O, Ω, Θ), Time-Space Trade-off, Linear Search এবং Binary Search।',
    },
    'unit-2': {
      title: 'স্ট্যাক ও কিউ',
      description:
        'ADT Stack ও এর অপারেশন, Stack-এর প্রয়োগ (Infix থেকে Postfix রূপান্তর ও Postfix মূল্যায়ন), ADT Queue, Simple Queue, Circular Queue এবং Priority Queue-এর অ্যালগরিদম ও জটিলতা বিশ্লেষণ।',
    },
    'unit-3': {
      title: 'লিঙ্কড লিস্ট ও ট্রি',
      description:
        'Singly Linked List (মেমরি রিপ্রেজেন্টেশন, ট্রাভার্সাল, সার্চ, ইনসার্ট, ডিলিট), Linked Stack ও Queue, Header Node, Doubly ও Circular Linked List; Binary Tree, Threaded Binary Tree, BST, AVL Tree, B Tree ও B+ Tree।',
    },
    'unit-4': {
      title: 'সর্টিং, হ্যাশিং ও গ্রাফ',
      description:
        'Selection, Bubble, Insertion, Quick, Merge এবং Heap Sort ও তাদের তুলনামূলক বিশ্লেষণ; Hashing ও Collision Resolution; Graph-এর পরিভাষা, Adjacency Matrix/List এবং BFS/DFS ট্রাভার্সাল।',
    },
  },
  hinglish: {
    'stage-0': {
      title: 'Prerequisite Refresher: C Loops',
      description:
        'Variables, conditions aur C ke for loops ki zero-based indexing revise karne ka quick 3-minute warmup.',
    },
    'unit-1': {
      title: 'Introduction & Searching',
      description:
        'Basic terminologies, elementary data organization, insertion/deletion/traversal, algorithm analysis, Asymptotic Notations (O, Ω, Θ), Time-Space trade-off, Linear Search aur Binary Search complexity ke saath.',
    },
    'unit-2': {
      title: 'Stacks aur Queues',
      description:
        'ADT Stack operations aur complexity, Stack applications (Infix-to-Postfix conversion aur Postfix evaluation), ADT Queue, Simple Queue, Circular Queue aur Priority Queue algorithms aur analysis.',
    },
    'unit-3': {
      title: 'Linked Lists aur Trees',
      description:
        'Singly Linked List (memory representation, traversal, search, insert, delete), Linked Stack & Queue, Header nodes, Doubly & Circular Linked Lists; Binary Tree, Threaded Binary Tree, BST, AVL, B Tree & B+ Tree.',
    },
    'unit-4': {
      title: 'Sorting, Hashing aur Graphs',
      description:
        'Selection, Bubble, Insertion, Quick, Merge aur Heap Sort ka performance comparison; Hashing & collision resolution; Graphs ke terminologies, Adjacency Matrix/List aur BFS/DFS traversal.',
    },
  },
};

const LESSON_TRANSLATIONS: Record<
  Exclude<AppLanguage, 'en'>,
  Record<string, LocalizedLessonText>
> = {
  bn: {
    'refresher-loops': {
      title: 'রিফ্রেশার: C ভাষায় For Loops',
      shortTitle: 'For Loops রিফ্রেশার',
      unitTitle: 'পূর্বশর্ত রিফ্রেশার',
      learningObjective:
        'C for লুপের শুরুর মান, থামার শর্ত এবং ইনক্রিমেন্ট ধাপ সঠিকভাবে ট্রেস করা।',
      studyNote:
        'C-এর for (int i = 0; i < n; i++) লুপটি ০ থেকে শুরু হয়ে n - 1 পর্যন্ত চলে। প্রতিটি ধাপের আগে শর্ত যাচাই হয়; শর্ত মিথ্যা হলেই লুপ থেমে যায়।',
    },
    'u1-01-terminologies-org': {
      title: 'মৌলিক পরিভাষা ও এলিমেন্টারি ডেটা অর্গানাইজেশন',
      shortTitle: 'পরিভাষা ও ডেটা অর্গানাইজেশন',
      unitTitle: 'ইউনিট ১: ভূমিকা ও সার্চিং',
      learningObjective:
        'Field, Record, File, Abstract Data Type (ADT) এবং Linear বনাম Non-linear ডেটা স্ট্রাকচারের পার্থক্য বোঝা।',
      studyNote:
        'ADT কেবল কী অপারেশন করা যাবে তা নির্ধারণ করে, মেমরিতে কীভাবে রাখা হবে তা নয়। Array, Linked List, Stack ও Queue হলো Linear; আর Tree ও Graph হলো Non-linear স্ট্রাকচার।',
    },
    'u1-02-ds-operations': {
      title: 'ডেটা স্ট্রাকচার অপারেশন: ট্রাভার্সাল, ইনসার্শন ও ডিলিশন',
      shortTitle: 'ট্রাভার্সাল, ইনসার্শন ও ডিলিশন',
      unitTitle: 'ইউনিট ১: ভূমিকা ও সার্চিং',
      learningObjective:
        'Array ইনডেক্সিং, লুপ ট্রাভার্সাল এবং অ্যারের মাঝে ইনসার্ট বা ডিলিট করলে কেন এলিমেন্ট শিফট করতে হয় তা ট্রেস করা।',
      studyNote:
        'Array-তে ইনডেক্স দিয়ে মান পড়া O(1), কিন্তু মাঝে নতুন মান বসাতে বা মুছতে হলে পরের এলিমেন্টগুলো ডানে বা বামে সরাতে হয়, তাই সময় লাগে O(n)।',
    },
    'u1-03-asymptotic-tradeoff': {
      title: 'অ্যালগরিদম বিশ্লেষণ, Asymptotic Notations ও Time-Space Trade-off',
      shortTitle: 'Asymptotic Notations ও Trade-off',
      unitTitle: 'ইউনিট ১: ভূমিকা ও সার্চিং',
      learningObjective:
        'Big O (উচ্চ সীমা), Omega Ω (নিম্ন সীমা) এবং Theta Θ (সঠিক সীমা) বিশ্লেষণ করা এবং সময় বনাম মেমরি ট্রেড-অফ বোঝা।',
      studyNote:
        'ইনপুট n বড় হলে Big O সবচেয়ে খারাপ সময়ের বৃদ্ধি দেখায়। অনেক সময় অতিরিক্ত মেমরি (যেমন Hash Table বা Prefix Sum) ব্যবহার করে সময় বাঁচানো যায় — এটাই Time-Space Trade-off।',
    },
    'u1-04-linear-search': {
      title: 'লিনিয়ার সার্চ ও জটিলতা বিশ্লেষণ',
      shortTitle: 'লিনিয়ার সার্চ',
      unitTitle: 'ইউনিট ১: ভূমিকা ও সার্চিং',
      learningObjective:
        'অসজ্জিত অ্যারেতে Linear Search ট্রেস করা, Best/Worst কেস বিশ্লেষণ করা এবং C-তে ফাংশন লেখা।',
      studyNote:
        'Linear Search ইনডেক্স 0 থেকে একে একে target খোঁজে। প্রথম ঘরেই পেলে Best Case Ω(1), আর না পেলে বা শেষে পেলে Worst Case O(n) হয়। এর জন্য অ্যারে সর্টেড হওয়া জরুরি নয়।',
    },
    'u1-05-binary-search': {
      title: 'বাইনারি সার্চ ও জটিলতা বিশ্লেষণ',
      shortTitle: 'বাইনারি সার্চ',
      unitTitle: 'ইউনিট ১: ভূমিকা ও সার্চিং',
      learningObjective:
        'সর্টেড অ্যারেতে প্রতি ধাপে অর্ধেক বাদ দিয়ে O(log n) সময়ে Binary Search ট্রেস ও C-তে ইমপ্লিমেন্ট করা।',
      studyNote:
        'Binary Search কেবল সর্টেড অ্যারেতে কাজ করে। প্রতিটি তুলনায় mid = low + (high - low) / 2 হিসাব করে অর্ধেক অংশ বাদ দেয়, ফলে সময় লাগে মাত্র O(log n)।',
    },
    'u2-01-adt-stack': {
      title: 'ADT স্ট্যাক ও অপারেশন (LIFO)',
      shortTitle: 'ADT স্ট্যাক (LIFO)',
      unitTitle: 'ইউনিট ২: স্ট্যাক ও কিউ',
      learningObjective:
        'Array-ভিত্তিক স্ট্যাকে push, pop, peek, overflow এবং underflow ট্রেস করা ও O(1) জটিলতা বোঝা।',
      studyNote:
        'Stack হলো LIFO (Last-In, First-Out) কাঠামো। সব push এবং pop কেবল top প্রান্তেই হয়, তাই প্রতিটি অপারেশন O(1) সময়ে সম্পন্ন হয়।',
    },
    'u2-02-infix-to-postfix': {
      title: 'স্ট্যাকের প্রয়োগ: Infix থেকে Postfix রূপান্তর',
      shortTitle: 'Infix → Postfix রূপান্তর',
      unitTitle: 'ইউনিট ২: স্ট্যাক ও কিউ',
      learningObjective:
        'অপারেটর প্রেসিডেন্স ও বন্ধনী নিয়ম মেনে অপারেটর স্ট্যাকের সাহায্যে Infix এক্সপ্রেশনকে Postfix-এ রূপান্তর করা।',
      studyNote:
        'Postfix (Reverse Polish Notation)-এ কোনো ব্র্যাকেটের প্রয়োজন হয় না। অপারেন্ড সরাসরি আউটপুটে যায়, আর অপারেটর প্রেসিডেন্স অনুযায়ী স্ট্যাক থেকে পপ হয়।',
    },
    'u2-03-postfix-evaluation': {
      title: 'স্ট্যাকের প্রয়োগ: Postfix এক্সপ্রেশন মূল্যায়ন',
      shortTitle: 'Postfix মূল্যায়ন',
      unitTitle: 'ইউনিট ২: স্ট্যাক ও কিউ',
      learningObjective:
        'বাম থেকে ডানে একবার স্ক্যান করে অপারেন্ড স্ট্যাক ব্যবহার করে Postfix এক্সপ্রেশনের মান নির্ণয় করা।',
      studyNote:
        'সংখ্যা দেখলে স্ট্যাকে push করুন; অপারেটর দেখলে দুটি মান pop করুন — প্রথমে b তারপর a — এবং (a op b) হিসাব করে ফল আবার push করুন। বিয়োগ ও ভাগের ক্রম খুব গুরুত্বপূর্ণ।',
    },
    'u2-04-adt-simple-queue': {
      title: 'ADT কিউ ও সিম্পল লিনিয়ার কিউ অপারেশন',
      shortTitle: 'ADT ও সিম্পল কিউ',
      unitTitle: 'ইউনিট ২: স্ট্যাক ও কিউ',
      learningObjective:
        'front ও rear পয়েন্টার দিয়ে FIFO enqueue/dequeue ট্রেস করা এবং সাধারণ অ্যারে কিউ-এর false overflow সমস্যা বোঝা।',
      studyNote:
        'Queue হলো FIFO (First-In, First-Out)। rear প্রান্তে enqueue এবং front প্রান্তে dequeue হয়। সাধারণ অ্যারে কিউ-তে সামনে খালি জায়গা থাকলেও rear শেষে পৌঁছালে false overflow ঘটে।',
    },
    'u2-05-circular-priority-queue': {
      title: 'সার্কুলার কিউ ও প্রায়োরিটি কিউ অপারেশন',
      shortTitle: 'সার্কুলার ও প্রায়োরিটি কিউ',
      unitTitle: 'ইউনিট ২: স্ট্যাক ও কিউ',
      learningObjective:
        '(rear + 1) % MAX সূত্র দিয়ে Circular Queue-এর wrap-around ট্রেস করা এবং Priority Queue-এর জটিলতা তুলনা করা।',
      studyNote:
        'Circular Queue মডুলো (%) ব্যবহার করে অ্যারের সামনের খালি স্লট পুনরায় কাজে লাগায়। Priority Queue-তে আগে আসা নয়, বরং সর্বোচ্চ অগ্রাধিকারপ্রাপ্ত উপাদান প্রথমে বের হয়।',
    },
    'u3-01-singly-linked-list': {
      title: 'সিঙ্গলি লিঙ্কড লিস্ট: মেমরি রিপ্রেজেন্টেশন, ট্রাভার্সাল ও সার্চ',
      shortTitle: 'সিঙ্গলি লিঙ্কড লিস্ট',
      unitTitle: 'ইউনিট ৩: লিঙ্কড লিস্ট ও ট্রি',
      learningObjective:
        'C struct-এ self-referential নোড তৈরি করা, non-contiguous মেমরি বোঝা এবং O(n) ট্রাভার্সাল ও সার্চ ট্রেস করা।',
      studyNote:
        'Linked List-এর প্রতিটি নোডে data এবং পরবর্তী নোডের ঠিকানা (next pointer) থাকে। শেষ নোডের next হয় NULL। র‍্যান্ডম অ্যাক্সেস নেই, তাই ট্রাভার্সাল ও সার্চে O(n) সময় লাগে।',
    },
    'u3-02-sll-ops-linked-stack-queue': {
      title: 'লিঙ্কড লিস্ট ইনসার্শন, ডিলিশন এবং Linked Stack ও Queue',
      shortTitle: 'SLL অপারেশন ও Linked Stack/Queue',
      unitTitle: 'ইউনিট ৩: লিঙ্কড লিস্ট ও ট্রি',
      learningObjective:
        'পয়েন্টার না হারিয়ে নিরাপদে নোড ইনসার্ট/ডিলিট করা এবং লিঙ্কড নোড দিয়ে ডাইনামিক Stack ও Queue তৈরি করা।',
      studyNote:
        'নতুন নোড যুক্ত করার আগে newNode->next ঠিক করুন যাতে বাকি লিস্ট হারিয়ে না যায়। Linked Stack-এ head-এ push/pop O(1), আর Linked Queue-তে front ও rear পয়েন্টার দিয়ে enqueue/dequeue O(1)।',
    },
    'u3-03-header-doubly-circular-ll': {
      title: 'Header Node, Doubly Linked List এবং Circular Linked List',
      shortTitle: 'Header, Doubly ও Circular LL',
      unitTitle: 'ইউনিট ৩: লিঙ্কড লিস্ট ও ট্রি',
      learningObjective:
        'Header সেন্টিনেল নোড, Doubly Linked List-এর prev/next পয়েন্টার এবং Circular Linked List-এর tail-to-head লিঙ্ক বোঝা।',
      studyNote:
        'Doubly Linked List-এ prev ও next দুটি পয়েন্টার থাকায় দুই দিকেই চলা যায়। Circular Linked List-এ শেষ নোড NULL-এর বদলে head-কে নির্দেশ করে, ফলে কোনো নোড থেকেই পুরো লিস্ট ঘোরা সম্ভব।',
    },
    'u3-04-trees-binary-threaded': {
      title: 'ট্রি পরিভাষা, Binary Tree, Threaded Binary Tree ও প্রয়োগ',
      shortTitle: 'ট্রি ও Threaded Binary Tree',
      unitTitle: 'ইউনিট ৩: লিঙ্কড লিস্ট ও ট্রি',
      learningObjective:
        'Root, leaf, height, depth, বিভিন্ন Binary Tree-এর ধরন, Threaded Binary Tree এবং বাস্তব প্রয়োগ বোঝা।',
      studyNote:
        'Tree হলো হায়ারার্কিক্যাল Non-linear স্ট্রাকচার। Threaded Binary Tree-তে ফাঁকা NULL পয়েন্টারগুলোকে inorder predecessor বা successor নির্দেশ করতে কাজে লাগানো হয় যাতে স্ট্যাক বা রিকার্শন ছাড়াই ট্রাভার্সাল করা যায়।',
    },
    'u3-05-bst-operations': {
      title: 'বাইনারি সার্চ ট্রি (BST): অপারেশন, ট্রাভার্সাল ও জটিলতা',
      shortTitle: 'বাইনারি সার্চ ট্রি (BST)',
      unitTitle: 'ইউনিট ৩: লিঙ্কড লিস্ট ও ট্রি',
      learningObjective:
        'BST-তে সার্চ, ইনসার্শন, ৩টি কেসে ডিলিশন, Inorder সর্টেড ট্রাভার্সাল এবং Balanced O(log n) বনাম Skewed O(n) পার্থক্য বোঝা।',
      studyNote:
        'BST-তে বাম সাবট্রি < রুট < ডান সাবট্রি নিয়ম মেনে চলে, তাই Inorder traversal সবসময় সর্টেড ক্রম দেয়। ট্রি ব্যালান্সড থাকলে সার্চ O(log n), কিন্তু একদিকে হেলে পড়লে (skewed) O(n) হয়।',
    },
    'u3-06-avl-btree-bplustree': {
      title: 'AVL Tree, B Tree এবং B+ Tree',
      shortTitle: 'AVL, B Tree ও B+ Tree',
      unitTitle: 'ইউনিট ৩: লিঙ্কড লিস্ট ও ট্রি',
      learningObjective:
        'AVL Balance Factor ও LL/RR/LR/RL রোটেশন নির্ণয় করা এবং ডিস্ক ইনডেক্সিংয়ে B Tree বনাম B+ Tree তুলনা করা।',
      studyNote:
        'AVL Tree প্রতিটি নোডে Balance Factor {-1, 0, +1} বজায় রেখে O(log n) নিশ্চিত করে। ডাটাবেসে ডিস্ক I/O কমাতে মাল্টি-ওয়ে B Tree ও B+ Tree ব্যবহৃত হয়; B+ Tree-তে সব ডেটা লিফ নোডে লিঙ্কড থাকে।',
    },
    'u4-01-elementary-sorts': {
      title: 'প্রাথমিক সর্টিং: Selection, Bubble ও Insertion Sort',
      shortTitle: 'Selection, Bubble ও Insertion Sort',
      unitTitle: 'ইউনিট ৪: সর্টিং, হ্যাশিং ও গ্রাফ',
      learningObjective:
        'Selection, Bubble ও Insertion Sort-এর স্থায়িত্ব (stability), Best/Worst জটিলতা তুলনা করা এবং Insertion Sort ট্রেস করা।',
      studyNote:
        'তিনটি অ্যালগরিদমই Worst Case-এ O(n²) এবং In-place O(1) স্পেস নেয়। প্রায় সর্টেড ডেটায় Insertion Sort O(n) সময়ে কাজ করে, কিন্তু Selection Sort সব ক্ষেত্রেই Θ(n²) তুলনা করে।',
    },
    'u4-02-advanced-sorts-comparison': {
      title: 'Quick Sort, Merge Sort, Heap Sort ও তুলনামূলক বিশ্লেষণ',
      shortTitle: 'Quick, Merge ও Heap Sort',
      unitTitle: 'ইউনিট ৪: সর্টিং, হ্যাশিং ও গ্রাফ',
      learningObjective:
        'Quick Sort পার্টিশন, Merge Sort ডিভাইড-অ্যান্ড-মার্জ, Heap Sort ম্যাক্স-হিপ এবং ৬টি সর্টিং পদ্ধতির সময়/স্পেস/স্ট্যাবিলিটি তুলনা করা।',
      studyNote:
        'Merge Sort সর্বদা O(n log n) এবং Stable কিন্তু O(n) অতিরিক্ত স্পেস লাগে। Quick Sort গড় ক্ষেত্রে দ্রুততম O(n log n) হলেও খারাপ পিভটে O(n²) হয়। Heap Sort সর্বদা O(n log n) এবং In-place O(1)।',
    },
    'u4-03-hashing': {
      title: 'হ্যাশিং: হ্যাশ ফাংশন ও কলিশন সমাধান',
      shortTitle: 'হ্যাশিং ও কলিশন সমাধান',
      unitTitle: 'ইউনিট ৪: সর্টিং, হ্যাশিং ও গ্রাফ',
      learningObjective:
        'Division হ্যাশ ফাংশন হিসাব করা, Linear Probing কলিশন ট্রেস করা এবং Separate Chaining বনাম Open Addressing তুলনা করা।',
      studyNote:
        'Hashing কী-কে সরাসরি টেবিল ইনডেক্সে ম্যাপ করে গড় O(1) সার্চ দেয়। দুটি কী একই স্লটে পড়লে Collision হয় — যা Separate Chaining অথবা Linear/Quadratic Probing ও Double Hashing দিয়ে সমাধান করা হয়।',
    },
    'u4-04-graphs-representations': {
      title: 'গ্রাফ: মৌলিক পরিভাষা ও রিপ্রেজেন্টেশন',
      shortTitle: 'গ্রাফ ও রিপ্রেজেন্টেশন',
      unitTitle: 'ইউনিট ৪: সর্টিং, হ্যাশিং ও গ্রাফ',
      learningObjective:
        'Vertex, Edge, Directed/Undirected/Weighted গ্রাফ বোঝা এবং স্পার্স বনাম ডেন্স গ্রাফে Adjacency Matrix ও Adjacency List বেছে নেওয়া।',
      studyNote:
        'Adjacency Matrix-এ O(1) সময়ে এজ চেক করা যায় কিন্তু O(V²) স্পেস লাগে। স্পার্স গ্রাফের জন্য Adjacency List অনেক কম মেমরি — মাত্র O(V + E) — ব্যবহার করে।',
    },
    'u4-05-graph-bfs-dfs': {
      title: 'গ্রাফ সার্চ ও ট্রাভার্সাল: BFS, DFS ও জটিলতা বিশ্লেষণ',
      shortTitle: 'BFS ও DFS ট্রাভার্সাল',
      unitTitle: 'ইউনিট ৪: সর্টিং, হ্যাশিং ও গ্রাফ',
      learningObjective:
        'Queue দিয়ে BFS ও Stack/Recursion দিয়ে DFS ট্রেস করা, visited অ্যারে বোঝা এবং O(V + E) জটিলতা বিশ্লেষণ করা।',
      studyNote:
        'BFS (Queue ব্যবহার করে) লেভেল-বাই-লেভেল এগোয় এবং Unweighted গ্রাফে সবচেয়ে ছোট পথ (shortest path) খুঁজে দেয়। DFS (Stack/Recursion) গভীরতায় যায় এবং সাইকেল ডিটেকশনে দারুণ কার্যকর। উভয়ের সময় O(V + E)।',
    },
  },

  hinglish: {
    'refresher-loops': {
      title: 'Refresher: C mein For Loops',
      shortTitle: 'For Loops Refresher',
      unitTitle: 'Prerequisite Refresher',
      learningObjective:
        'C for loop ki start value, stopping condition aur update step ko clearly trace karna.',
      studyNote:
        'C mein for (int i = 0; i < n; i++) zero se start hota hai aur n - 1 tak chalta hai. Har iteration se pehle condition check hoti hai; false hote hi loop ruk jata hai.',
    },
    'u1-01-terminologies-org': {
      title: 'Basic Terminologies & Elementary Data Organizations',
      shortTitle: 'Terminologies & Data Org',
      unitTitle: 'Unit 1: Introduction & Searching',
      learningObjective:
        'Fields, records, Abstract Data Types (ADTs), aur linear vs non-linear data organizations mein farq samajhna.',
      studyNote:
        'ADT sirf operations aur rules batata hai, memory implementation nahi. Arrays, Linked Lists, Stacks aur Queues linear hain; Trees aur Graphs non-linear structures hain.',
    },
    'u1-02-ds-operations': {
      title: 'Data Structure Operations: Traversal, Insertion & Deletion',
      shortTitle: 'Insert, Delete & Traverse',
      unitTitle: 'Unit 1: Introduction & Searching',
      learningObjective:
        'Array indexing, loop traversal, aur beech mein insert/delete karne par elements shift kyun karne padte hain ye samajhna.',
      studyNote:
        'Array mein index se value padhna O(1) hai, lekin beech mein insert ya delete karne par baaki elements shift karne padte hain — isliye worst case O(n) lagta hai.',
    },
    'u1-03-asymptotic-tradeoff': {
      title: 'Algorithm Analysis, Asymptotic Notations & Time-Space Trade-off',
      shortTitle: 'Asymptotic Notations & Trade-off',
      unitTitle: 'Unit 1: Introduction & Searching',
      learningObjective:
        'Big O (upper bound), Omega Ω (lower bound), Theta Θ (tight bound) aur time-space trade-off samajhna.',
      studyNote:
        'Big O batata hai ki input n badhne par worst-case time kitni tezi se badhega. Extra memory use karke execution time kam karna hi Time-Space Trade-off kehlata hai.',
    },
    'u1-04-linear-search': {
      title: 'Linear Search & Complexity Analysis',
      shortTitle: 'Linear Search',
      unitTitle: 'Unit 1: Introduction & Searching',
      learningObjective:
        'Unsorted array mein Linear Search trace karna, best/average/worst case analyze karna aur C code likhna.',
      studyNote:
        'Linear Search index 0 se ek-ek element check karta hai. Pehle index par mil gaya toh Best Case Ω(1), aur end mein ya na mile toh Worst Case O(n). Iske liye array sorted hona zaroori nahi hai.',
    },
    'u1-05-binary-search': {
      title: 'Binary Search & Complexity Analysis',
      shortTitle: 'Binary Search',
      unitTitle: 'Unit 1: Introduction & Searching',
      learningObjective:
        'Sorted array mein har step par search space aadha karke O(log n) Binary Search trace aur C mein code karna.',
      studyNote:
        'Binary Search sirf sorted array par kaam karta hai. Har comparison mein mid = low + (high - low) / 2 nikal kar aadha array discard ho jata hai, isliye complexity O(log n) hoti hai.',
    },
    'u2-01-adt-stack': {
      title: 'ADT Stack & Operations (LIFO)',
      shortTitle: 'ADT Stack (LIFO)',
      unitTitle: 'Unit 2: Stacks aur Queues',
      learningObjective:
        'Array-based stack par push, pop, peek, overflow aur underflow trace karna aur O(1) complexity samajhna.',
      studyNote:
        'Stack LIFO (Last-In, First-Out) rule follow karta hai. Saare push aur pop sirf top pointer par hote hain, isliye har basic operation O(1) time leta hai.',
    },
    'u2-02-infix-to-postfix': {
      title: 'Stack Applications: Infix se Postfix Conversion',
      shortTitle: 'Infix → Postfix Conversion',
      unitTitle: 'Unit 2: Stacks aur Queues',
      learningObjective:
        'Operator precedence aur parentheses rules ke saath operator stack use karke Infix ko Postfix mein convert karna.',
      studyNote:
        'Postfix (Reverse Polish Notation) mein brackets ki zaroorat nahi hoti. Operands seedhe output mein jaate hain aur operators precedence ke hisaab se stack se pop hote hain.',
    },
    'u2-03-postfix-evaluation': {
      title: 'Stack Applications: Postfix Expression Evaluation',
      shortTitle: 'Postfix Evaluation',
      unitTitle: 'Unit 2: Stacks aur Queues',
      learningObjective:
        'Left-to-right ek hi pass mein operand stack use karke Postfix expression evaluate karna.',
      studyNote:
        'Number mile toh push karo; operator mile toh 2 values pop karo — pehle b, phir a — aur (a op b) calculate karke result wapas push karo. Subtraction aur division mein order dhyan se dekho.',
    },
    'u2-04-adt-simple-queue': {
      title: 'ADT Queue & Simple Linear Queue Operations',
      shortTitle: 'ADT & Simple Queue',
      unitTitle: 'Unit 2: Stacks aur Queues',
      learningObjective:
        'front aur rear pointers ke saath FIFO enqueue/dequeue trace karna aur simple array queue ka false-overflow flaw samajhna.',
      studyNote:
        'Queue FIFO (First-In, First-Out) follow karta hai: rear se insert (enqueue) aur front se delete (dequeue). Simple array queue mein aage space khali hone ke baad bhi rear end par pahunch kar false overflow dikha sakta hai.',
    },
    'u2-05-circular-priority-queue': {
      title: 'Circular Queue & Priority Queue Operations',
      shortTitle: 'Circular & Priority Queue',
      unitTitle: 'Unit 2: Stacks aur Queues',
      learningObjective:
        '(rear + 1) % MAX se Circular Queue wrap-around trace karna aur Priority Queue complexities compare karna.',
      studyNote:
        'Circular Queue modulo (%) se front ke khali slots reuse karta hai. Priority Queue mein arrival order ki jagah sabse zyada priority wala element pehle serve hota hai.',
    },
    'u3-01-singly-linked-list': {
      title: 'Singly Linked Lists: Memory Representation, Traversal & Search',
      shortTitle: 'Singly Linked List',
      unitTitle: 'Unit 3: Linked Lists aur Trees',
      learningObjective:
        'C mein self-referential nodes banana, non-contiguous heap memory samajhna aur O(n) traversal/search trace karna.',
      studyNote:
        'Linked List ke har node mein data aur agle node ka address (next pointer) hota hai. Last node ka next NULL hota hai. Direct indexing nahi hoti, isliye traversal aur search O(n) lete hain.',
    },
    'u3-02-sll-ops-linked-stack-queue': {
      title: 'Linked List Insertion, Deletion & Linked Stack/Queue',
      shortTitle: 'SLL Ops & Linked Stack/Queue',
      unitTitle: 'Unit 3: Linked Lists aur Trees',
      learningObjective:
        'Pointers ko safely update karke insert/delete karna aur linked nodes se dynamic Stack & Queue banana.',
      studyNote:
        'Naya node lagate waqt pehle newNode->next set karo taaki baaki list lost na ho. Linked Stack mein head par push/pop O(1) aur Linked Queue mein front/rear pointers se dono ops O(1) hote hain.',
    },
    'u3-03-header-doubly-circular-ll': {
      title: 'Header Nodes, Doubly Linked Lists & Circular Linked Lists',
      shortTitle: 'Header, Doubly & Circular LL',
      unitTitle: 'Unit 3: Linked Lists aur Trees',
      learningObjective:
        'Header sentinel nodes, Doubly Linked List ke bidirectional pointers aur Circular Linked List ka wrap-around samajhna.',
      studyNote:
        'Doubly Linked List mein prev aur next dono pointers hone se aage-peeche dono taraf move kar sakte hain. Circular Linked List mein tail ka next NULL ke bajay head ko point karta hai.',
    },
    'u3-04-trees-binary-threaded': {
      title: 'Tree Terminologies, Binary Trees, Threaded Trees & Applications',
      shortTitle: 'Trees & Threaded Binary Trees',
      unitTitle: 'Unit 3: Linked Lists aur Trees',
      learningObjective:
        'Root, leaf, height, depth, Binary Tree types, Threaded Binary Tree aur unke applications samajhna.',
      studyNote:
        'Tree ek hierarchical non-linear structure hai. Threaded Binary Tree mein unused NULL pointers ko inorder predecessor/successor par point karaya jata hai taaki bina stack/recursion ke traversal ho sake.',
    },
    'u3-05-bst-operations': {
      title: 'Binary Search Tree (BST): Operations, Traversals & Complexity',
      shortTitle: 'Binary Search Tree (BST)',
      unitTitle: 'Unit 3: Linked Lists aur Trees',
      learningObjective:
        'BST search, insertion, 3-case deletion, sorted inorder traversal aur balanced O(log n) vs skewed O(n) samajhna.',
      studyNote:
        'BST mein left < root < right property hoti hai, isliye Inorder traversal hamesha sorted output deta hai. Balanced BST O(log n) mein search karta hai, par skewed tree O(n) ban jata hai.',
    },
    'u3-06-avl-btree-bplustree': {
      title: 'AVL Trees, B Trees & B+ Trees',
      shortTitle: 'AVL, B Trees & B+ Trees',
      unitTitle: 'Unit 3: Linked Lists aur Trees',
      learningObjective:
        'AVL balance factors, LL/RR/LR/RL rotations aur disk indexing ke liye B Tree vs B+ Tree compare karna.',
      studyNote:
        'AVL Tree har node par balance factor {-1, 0, +1} maintain karke guaranteed O(log n) deta hai. Databases mein disk reads kam karne ke liye multi-way B Tree aur B+ Tree use hote hain.',
    },
    'u4-01-elementary-sorts': {
      title: 'Elementary Sorts: Selection, Bubble & Insertion Sort',
      shortTitle: 'Selection, Bubble & Insertion',
      unitTitle: 'Unit 4: Sorting, Hashing aur Graphs',
      learningObjective:
        'Selection, Bubble aur Insertion Sort ki stability, in-place behavior aur best/worst complexities compare karna.',
      studyNote:
        'Teeno worst case mein O(n²) aur O(1) extra space lete hain. Nearly-sorted data par Insertion Sort O(n) mein khatam ho jata hai, jabki Selection Sort hamesha Θ(n²) comparisons karta hai.',
    },
    'u4-02-advanced-sorts-comparison': {
      title: 'Quick Sort, Merge Sort, Heap Sort & Performance Comparison',
      shortTitle: 'Quick, Merge & Heap Sort',
      unitTitle: 'Unit 4: Sorting, Hashing aur Graphs',
      learningObjective:
        'Quick Sort partitioning, Merge Sort divide-and-merge, Heap Sort max-heapify aur sabhi 6 sorts ka comparison.',
      studyNote:
        'Merge Sort hamesha O(n log n) aur stable hai par O(n) extra space leta hai. Quick Sort average mein sabse fast O(n log n) hai par bad pivot par O(n²). Heap Sort hamesha O(n log n) aur O(1) in-place hai.',
    },
    'u4-03-hashing': {
      title: 'Hashing: Hash Functions & Collision Resolution',
      shortTitle: 'Hashing & Collisions',
      unitTitle: 'Unit 4: Sorting, Hashing aur Graphs',
      learningObjective:
        'Division hash index nikalna, Linear Probing collisions trace karna aur Separate Chaining vs Open Addressing samajhna.',
      studyNote:
        'Hashing key ko direct table index par map karke average O(1) lookup deta hai. Do keys ek hi slot par aayein toh Collision hota hai — jise Separate Chaining ya Linear/Quadratic Probing se solve karte hain.',
    },
    'u4-04-graphs-representations': {
      title: 'Graphs: Basic Terminologies & Representations',
      shortTitle: 'Graphs & Representations',
      unitTitle: 'Unit 4: Sorting, Hashing aur Graphs',
      learningObjective:
        'Vertices, edges, directed/undirected/weighted graphs aur density ke hisaab se Adjacency Matrix vs List choose karna.',
      studyNote:
        'Adjacency Matrix O(1) edge lookup deta hai par O(V²) space leta hai. Sparse graphs mein Adjacency List sirf actual edges store karta hai aur O(V + E) space mein kaam ho jata hai.',
    },
    'u4-05-graph-bfs-dfs': {
      title: 'Graph Search & Traversal: BFS, DFS & Complexity Analysis',
      shortTitle: 'BFS & DFS Traversal',
      unitTitle: 'Unit 4: Sorting, Hashing aur Graphs',
      learningObjective:
        'Queue se BFS aur Stack/Recursion se DFS trace karna, visited array samajhna aur O(V + E) complexity prove karna.',
      studyNote:
        'BFS (Queue) level-by-level explore karta hai aur unweighted graph mein shortest path deta hai. DFS (Stack/Recursion) depth mein jata hai aur cycle detection mein useful hai. Dono O(V + E) time lete hain.',
    },
  },
};

const VISUALIZER_TRANSLATIONS: Record<
  Exclude<AppLanguage, 'en'>,
  Record<string, LocalizedVisualizerText>
> = {
  bn: {
    'array-traversal': {
      title: 'For লুপ দিয়ে Array ট্রাভার্সাল',
      category: 'ইউনিট ১ · ডেটা স্ট্রাকচার অপারেশন',
      description:
        'প্রতিটি ধাপে লুপ কাউন্টার i কীভাবে বাড়ে, values[i] পড়া হয় এবং আউটপুট তৈরি হয় তা দেখুন।',
    },
    'linear-search': {
      title: 'লিনিয়ার সার্চ (অসজ্জিত অ্যারে)',
      category: 'ইউনিট ১ · সার্চিং',
      description:
        'ইনডেক্স 0 থেকে একে একে প্রতিটি উপাদান target = 27 এর সাথে মিলিয়ে দেখা হচ্ছে।',
    },
    'binary-search': {
      title: 'বাইনারি সার্চ (সর্টেড অ্যারে)',
      category: 'ইউনিট ১ · সার্চিং',
      description:
        'low, mid এবং high পয়েন্টার কীভাবে প্রতি ধাপে অর্ধেক সর্টেড অ্যারে বাদ দিয়ে target = 31 খুঁজে বের করে।',
    },
    'stack-ops': {
      title: 'ADT স্ট্যাক: Push ও Pop (LIFO)',
      category: 'ইউনিট ২ · স্ট্যাক',
      description:
        'অ্যারে-ভিত্তিক স্ট্যাকে push এবং pop করার সময় top পয়েন্টার কীভাবে উপরে-নিচে সরে তা ট্রেস করুন।',
    },
    'circular-queue': {
      title: 'সার্কুলার কিউ: Wrap-Around ((rear + 1) % 4)',
      category: 'ইউনিট ২ · কিউ',
      description:
        'dequeue করার পর rear পয়েন্টার মডুলো (%) ব্যবহার করে কীভাবে আবার ইনডেক্স 0-এ ফিরে আসে।',
    },
    'linked-list-traverse': {
      title: 'সিঙ্গলি লিঙ্কড লিস্ট: ট্রাভার্সাল ও Head-এ ইনসার্ট',
      category: 'ইউনিট ৩ · লিঙ্কড লিস্ট',
      description:
        'head থেকে NULL পর্যন্ত next পয়েন্টার অনুসরণ করুন এবং O(1) সময়ে head-এ নতুন নোড যুক্ত হওয়া দেখুন।',
    },
    'bst-search': {
      title: 'বাইনারি সার্চ ট্রি (BST) সার্চ পাথ',
      category: 'ইউনিট ৩ · ট্রি',
      description:
        'কী তুলনা করে প্রতিটি স্তরে কীভাবে বাম বা ডান সাবট্রি বেছে নিয়ে target খোঁজা হয়।',
    },
    'insertion-sort': {
      title: 'ইনসার্শন সর্ট ধাপে ধাপে',
      category: 'ইউনিট ৪ · সর্টিং',
      description:
        'বাম দিকের সর্টেড অংশে প্রতিটি নতুন key কীভাবে সঠিক জায়গায় বসে তা দেখুন।',
    },
    'hash-linear-probing': {
      title: 'হ্যাশ টেবিল: লিনিয়ার প্রোবিং (k % 5)',
      category: 'ইউনিট ৪ · হ্যাশিং',
      description:
        'h(k) = k % 5 ব্যবহার করে 12, 7, 22 ইনসার্ট করুন এবং কলিশনে পরের খালি স্লট খোঁজার প্রক্রিয়া দেখুন।',
    },
    'graph-bfs': {
      title: 'গ্রাফ ট্রাভার্সাল: Breadth-First Search (BFS)',
      category: 'ইউনিট ৪ · গ্রাফ',
      description:
        'Queue ব্যবহার করে শুরুর ভার্টেক্স থেকে লেভেল-বাই-লেভেল প্রতিবেশী ভার্টেক্স ভিজিট হওয়া দেখুন।',
    },
  },
  hinglish: {
    'array-traversal': {
      title: 'For Loop se Array Traversal',
      category: 'Unit 1 · Data Structure Operations',
      description:
        'Dekho kaise har step par loop counter i badhta hai, values[i] read hota hai aur output print hota hai.',
    },
    'linear-search': {
      title: 'Linear Search (Unsorted Array)',
      category: 'Unit 1 · Searching',
      description:
        'Index 0 se ek-ek element ko target = 27 se compare karke search trace karo.',
    },
    'binary-search': {
      title: 'Binary Search (Sorted Array)',
      category: 'Unit 1 · Searching',
      description:
        'Dekho kaise low, mid aur high har comparison mein aadha sorted array eliminate karte hain.',
    },
    'stack-ops': {
      title: 'ADT Stack: Push & Pop (LIFO)',
      category: 'Unit 2 · Stacks',
      description:
        'Array-backed stack par push aur pop karte waqt top pointer kaise move hota hai trace karo.',
    },
    'circular-queue': {
      title: 'Circular Queue: Wrap-Around ((rear + 1) % 4)',
      category: 'Unit 2 · Queues',
      description:
        'Dequeue ke baad modulo (%) se rear pointer wapas index 0 par kaise wrap hota hai dekho.',
    },
    'linked-list-traverse': {
      title: 'Singly Linked List: Traversal & Insert at Head',
      category: 'Unit 3 · Linked Lists',
      description:
        'head se NULL tak next pointers follow karo aur dekho kaise head insertion sirf O(1) mein hota hai.',
    },
    'bst-search': {
      title: 'Binary Search Tree (BST) Search Path',
      category: 'Unit 3 · Trees',
      description:
        'Key compare karke har level par left ya right subtree choose karte hue target search trace karo.',
    },
    'insertion-sort': {
      title: 'Insertion Sort Step-by-Step',
      category: 'Unit 4 · Sorting',
      description:
        'Dekho kaise left sorted prefix har pass mein ek element aage badh kar array sort karta hai.',
    },
    'hash-linear-probing': {
      title: 'Hash Table: Linear Probing (k % 5)',
      category: 'Unit 4 · Hashing',
      description:
        'h(k) = k % 5 se keys 12, 7, 22 insert karo aur dekho collision par agla open slot kaise probe hota hai.',
    },
    'graph-bfs': {
      title: 'Graph Traversal: Breadth-First Search (BFS)',
      category: 'Unit 4 · Graphs',
      description:
        'Queue use karke start vertex se level-by-level neighbors kaise visit hote hain trace karo.',
    },
  },
};

const STEP_OVERLAYS: Record<
  Exclude<AppLanguage, 'en'>,
  Record<string, LocalizedStepOverlay>
> = {
  bn: {
    'u1-1-connect': {
      title: 'সাধারণ ভেরিয়েবল থেকে কাঠামোবদ্ধ ডেটা',
      body: 'মৌলিক C প্রোগ্রামিংয়ে আপনি int marks-এর মতো আলাদা ভেরিয়েবল ব্যবহার করেছেন। বাস্তব সফটওয়্যারে হাজার হাজার সম্পর্কিত মান দ্রুত খোঁজা, আপডেট করা ও সংরক্ষণের জন্য ডেটা স্ট্রাকচার প্রয়োজন।',
    },
    'u1-1-explain': {
      title: 'কম্পিউটার বিজ্ঞানে ডেটা কীভাবে সাজানো হয়',
      body: 'ডেটা ধাপে ধাপে গঠিত হয়: মৌলিক উপাদান (field) মিলে তৈরি হয় record (C struct), আর রেকর্ডগুলো সাজানো হয় Linear (Array, Linked List, Stack, Queue) অথবা Non-linear (Tree, Graph) কাঠামোয়। Abstract Data Type (ADT) নির্ধারণ করে কোন কোন অপারেশন করা যাবে, মেমরি ইমপ্লিমেন্টেশনের বিস্তারিত লুকিয়ে রেখে।',
      keyTakeaway:
        'অভ্যাসবশত নয়, প্রোগ্রামে কোন অপারেশন সবচেয়ে বেশি হবে তার ওপর ভিত্তি করে ডেটা স্ট্রাকচার নির্বাচন করুন।',
    },
    'u1-1-predict': {
      title: 'Non-linear ডেটা স্ট্রাকচার চিনুন',
      prompt: 'নিচের কোন জোড়াটিতে শুধুমাত্র Non-linear ডেটা স্ট্রাকচার রয়েছে?',
      hint: 'ভেবে দেখুন: প্রতিটি উপাদানের পরে কি কেবল একটি উপাদান থাকে, নাকি একাধিক শাখায় ভাগ হতে পারে?',
    },
    'u1-1-checkpoint': {
      title: 'ADT কী বোঝায়?',
      prompt: 'Stack-কে কেন Abstract Data Type (ADT) বলা হয়?',
      hint: '"Abstract" শব্দটির অর্থ ভাবুন — কোন বিস্তারিত বিষয়টি আলাদা রাখা হয়েছে?',
    },
    'u1-4-code': {
      title: 'linearSearch(arr, n, target) লিখুন',
      problemStatement:
        'একটি C ফাংশন linearSearch লিখুন যা arr অ্যারেতে প্রথম যে ইনডেক্সে arr[i] == target হয় সেই ইনডেক্স রিটার্ন করবে, আর না পাওয়া গেলে -1 রিটার্ন করবে।',
    },
    'u1-5-code': {
      title: 'binarySearch(arr, n, target) লিখুন',
      problemStatement:
        'ছোট থেকে বড় ক্রমে সর্টেড n দৈর্ঘ্যের arr অ্যারেতে Iterative C ফাংশন binarySearch লিখুন। target পেলে তার ইনডেক্স, না পেলে -1 রিটার্ন করুন।',
    },
    'u4-1-code': {
      title: 'findMinIndex(arr, n) লিখুন — Selection Sort-এর মূল ধাপ',
      problemStatement:
        'Selection Sort বারবার সবচেয়ে ছোট উপাদানের ইনডেক্স খোঁজে। findMinIndex(int arr[], int n) লিখুন যা arr-এর সবচেয়ে ছোট মানের ইনডেক্স (0..n-1) রিটার্ন করবে। সমান মান থাকলে প্রথম ইনডেক্স দিন।',
    },
  },
  hinglish: {
    'u1-1-connect': {
      title: 'Raw variables se structured data tak',
      body: 'Basic C mein aapne int marks jaise alag-alag variables use kiye the. Real software mein hazaaron related values ko fast search, update aur store karne ke liye proper data structures zaroori hote hain.',
    },
    'u1-1-explain': {
      title: 'Computer Science mein data kaise organize hota hai',
      body: 'Data layers mein banta hai: elementary fields milkar record (C struct) banate hain, aur records Linear structures (Arrays, Linked Lists, Stacks, Queues) ya Non-linear structures (Trees, Graphs) mein arrange hote hain. Abstract Data Type (ADT) sirf allowed operations aur rules define karta hai, C memory implementation choose karne se pehle.',
      keyTakeaway:
        'Data structure hamesha un operations ke basis par choose karo jo aapke program mein sabse zyada baar run honge.',
    },
    'u1-1-predict': {
      title: 'Non-linear structures pehchano',
      prompt: 'Inmein se kis pair mein SIRF non-linear data structures hain?',
      hint: 'Socho: kya har element ke baad ek hi next element hota hai, ya ek node multiple branches se jud sakta hai?',
    },
    'u1-1-checkpoint': {
      title: 'ADT kya define karta hai?',
      prompt: 'Stack ko Abstract Data Type (ADT) kyun kaha jata hai?',
      hint: '"Abstract" word par dhyan do — kaunsi detail intentionally hide ki gayi hai?',
    },
    'u1-4-code': {
      title: 'linearSearch(arr, n, target) likho',
      problemStatement:
        'Ek C function linearSearch likho jo pehla index return kare jahan arr[i] target ke barabar ho, ya agar target nahi mile toh -1 return kare.',
    },
    'u1-5-code': {
      title: 'binarySearch(arr, n, target) likho',
      problemStatement:
        'Ascending sorted array arr (length n) ke liye iterative C binarySearch likho. target milne par uska index return karo, warna -1.',
    },
    'u4-1-code': {
      title: 'findMinIndex(arr, n) likho — Selection Sort ka core step',
      problemStatement:
        'Selection Sort baar-baar sabse chhote element ka index dhundta hai. findMinIndex(int arr[], int n) likho jo minimum element ka index (0..n-1) return kare. Tie hone par pehla minimum index return karo.',
    },
  },
};

export function getLocalizedCourseMeta(lang: AppLanguage): CourseMeta {
  if (lang === 'en') return COURSE_META;
  return COURSE_META_TRANSLATIONS[lang];
}

export function getLocalizedUnit(unit: CurriculumStage, lang: AppLanguage): LocalizedUnitText {
  if (lang === 'en') {
    return { title: unit.title, description: unit.description };
  }
  return UNIT_TRANSLATIONS[lang][unit.id] ?? { title: unit.title, description: unit.description };
}

export function getLocalizedLesson(lesson: Lesson, lang: AppLanguage): LocalizedLessonText {
  if (lang === 'en') {
    return {
      title: lesson.title,
      shortTitle: lesson.shortTitle,
      unitTitle: lesson.unitTitle,
      learningObjective: lesson.learningObjective,
      studyNote: '',
    };
  }
  return (
    LESSON_TRANSLATIONS[lang][lesson.id] ?? {
      title: lesson.title,
      shortTitle: lesson.shortTitle,
      unitTitle: lesson.unitTitle,
      learningObjective: lesson.learningObjective,
      studyNote: '',
    }
  );
}

export function getLocalizedVisualizer(
  template: VisualizerTemplate,
  lang: AppLanguage
): LocalizedVisualizerText {
  if (lang === 'en') {
    return {
      title: template.title,
      category: template.category,
      description: template.description,
    };
  }
  return (
    VISUALIZER_TRANSLATIONS[lang][template.id] ?? {
      title: template.title,
      category: template.category,
      description: template.description,
    }
  );
}

export function getLocalizedStepOverlay(
  stepId: string,
  lang: AppLanguage
): LocalizedStepOverlay | null {
  if (lang === 'en') return null;
  return STEP_OVERLAYS[lang][stepId] ?? null;
}
