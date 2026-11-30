import { AppLanguage } from '../types/curriculum';
import type { StageId } from '../lib/homeScene';

export interface HomeStageCopy {
  /** Short name used in the figure label, for example "Stack". */
  kicker: string;
  title: string;
  body: string;
  /** One-line annotation shown under the figure when nothing is hovered. */
  caption: string;
}

export interface HomeInsideRowCopy {
  key: 'lessons' | 'cTopics' | 'visualizers' | 'pyqs' | 'ai';
  /** May contain `{n}`; filled from the content modules. */
  figure: string;
  title: string;
  body: string;
}

export interface HomeCopy {
  navHome: string;
  eyebrow: string;
  heroTitle: string;
  /** Placeholders: `{lessons}`, `{units}`. */
  heroLead: string;
  ctaStart: string;
  ctaContinue: string;
  ctaPath: string;
  ctaDashboard: string;
  sceneAlt: string;
  /** Placeholder: `{n}`. */
  figLabel: string;
  hoverHint: string;
  stages: Record<StageId, HomeStageCopy>;
  /** Placeholders: `{i}`, `{value}`, `{address}`, `{next}`, `{left}`, `{right}`. */
  readouts: Record<StageId, string>;
  loop: {
    eyebrow: string;
    title: string;
    intro: string;
    steps: { name: string; body: string }[];
    exampleLabel: string;
    question: string;
    answerLabel: string;
    answer: string;
    choose: string;
    correct: string;
    incorrect: string;
  };
  inside: {
    eyebrow: string;
    title: string;
    rows: HomeInsideRowCopy[];
  };
  notes: {
    title: string;
    items: { title: string; body: string }[];
  };
  final: {
    title: string;
    body: string;
  };
}

const EN: HomeCopy = {
  navHome: 'Home',
  eyebrow: 'PCC-CS301 · Data Structures & Algorithms in C',
  heroTitle: 'Learn data structures by predicting what the code does.',
  heroLead:
    'Each lesson asks you to guess first, trace the memory by hand, then write the C. {lessons} lessons in {units} units, mapped to the MAKAUT PCC-CS301 syllabus. No account needed.',
  ctaStart: 'Start lesson 1',
  ctaContinue: 'Continue where you left off',
  ctaPath: 'See the learning path',
  ctaDashboard: 'Open dashboard',
  sceneAlt:
    'Five labelled memory blocks that rearrange from a stack into a queue, a linked list and a binary tree as you scroll.',
  figLabel: 'Fig. {n}',
  hoverHint: 'Hover a block',
  stages: {
    stack: {
      kicker: 'Stack',
      title: 'Last in, first out.',
      body: 'You can only touch the top block. push puts a value on top and pop takes it off. Every function call in C is managed by one.',
      caption: 'push(x): top++, then store x',
    },
    queue: {
      kicker: 'Queue',
      title: 'Same blocks, different rule.',
      body: 'Values leave from the front and join at the rear, like a print queue. The first value in is the first one out.',
      caption: 'enqueue at rear, dequeue at front',
    },
    list: {
      kicker: 'Linked list',
      title: 'Blocks no longer sit side by side.',
      body: 'Each node stores a value and the address of the next node, so nodes can live anywhere in memory. Following the pointers is the only way to walk the list.',
      caption: 'node = value + address of next',
    },
    tree: {
      kicker: 'Binary tree',
      title: 'One pointer becomes two.',
      body: 'Each node points to a left and a right child. In a balanced search tree, every comparison discards half of what is left.',
      caption: 'node = value + left + right',
    },
  },
  readouts: {
    stack: 'stack[{i}] = {value} at {address}',
    queue: 'queue[{i}] = {value} at {address}',
    list: 'node {value} at {address}, next → {next}',
    tree: 'node {value} at {address}, left → {left}, right → {right}',
  },
  loop: {
    eyebrow: 'How a lesson works',
    title: 'Guess first. Then check the memory.',
    intro:
      'Reading code does not make it stick. Each lesson makes you commit to an answer before it shows you one.',
    steps: [
      {
        name: 'Predict',
        body: 'Read a short C snippet and write down what it will print or what a variable ends up as.',
      },
      {
        name: 'Trace',
        body: 'Step through it line by line in a table of variables, the way you would in an exam.',
      },
      {
        name: 'Code',
        body: 'Write the function yourself in the browser and check it against the expected output.',
      },
      {
        name: 'Recall',
        body: 'Questions come back days later, so the idea has to survive a gap.',
      },
    ],
    exampleLabel: 'Example prediction',
    question: 'What is i when the loop stops?',
    answerLabel: 'Answer',
    answer: 'i = 1, because a[1] is 9.',
    choose: 'Pick your prediction',
    correct: 'Correct. The trace below shows why.',
    incorrect: 'Not quite. Read the trace below.',
  },
  inside: {
    eyebrow: 'What is inside',
    title: 'Everything for one syllabus, in one place.',
    rows: [
      {
        key: 'lessons',
        figure: '{n}',
        title: 'DSA lessons',
        body: 'Searching, stacks and queues, linked lists and trees, sorting, hashing and graphs.',
      },
      {
        key: 'cTopics',
        figure: '{n}',
        title: 'Core C mastery topics',
        body: 'Each topic unlocks after a short concept check.',
      },
      {
        key: 'visualizers',
        figure: '{n}',
        title: 'Visualizer templates',
        body: 'Step through an algorithm and watch pointers and variables change.',
      },
      {
        key: 'pyqs',
        figure: '{n}',
        title: 'Past exam questions',
        body: 'With worked solutions, a cram sheet and a timed mock exam.',
      },
      {
        key: 'ai',
        figure: 'Optional',
        title: 'AI tutor',
        body: 'Hints and grading when available. Built-in hints and model answers work without it.',
      },
    ],
  },
  notes: {
    title: 'Plain facts',
    items: [
      {
        title: 'Stored in your browser',
        body: 'Progress is saved on this device only. Export a backup from the Progress page to move it.',
      },
      {
        title: 'No account',
        body: 'Open the site and start. There is nothing to sign up for.',
      },
      {
        title: 'Three languages',
        body: 'Switch between English, Bengali and Hinglish at any time.',
      },
    ],
  },
  final: {
    title: 'Start with one prediction.',
    body: 'Open the first lesson and make your first guess.',
  },
};

const BN: HomeCopy = {
  navHome: 'হোম',
  eyebrow: 'PCC-CS301 · C তে ডেটা স্ট্রাকচার ও অ্যালগরিদম',
  heroTitle: 'কোড কী করবে আগে অনুমান করে ডেটা স্ট্রাকচার শিখুন।',
  heroLead:
    'প্রতিটি পাঠে আগে অনুমান করতে হয়, তারপর হাতে মেমরি ট্রেস করতে হয়, শেষে C কোড লিখতে হয়। MAKAUT PCC-CS301 সিলেবাস অনুযায়ী {units}টি ইউনিটে {lessons}টি পাঠ। অ্যাকাউন্ট লাগে না।',
  ctaStart: 'পাঠ ১ শুরু করুন',
  ctaContinue: 'যেখানে ছেড়েছিলেন সেখান থেকে চালিয়ে যান',
  ctaPath: 'লার্নিং পাথ দেখুন',
  ctaDashboard: 'ড্যাশবোর্ড খুলুন',
  sceneAlt:
    'পাঁচটি লেবেলযুক্ত মেমরি ব্লক, স্ক্রল করলে যা স্ট্যাক থেকে কিউ, লিংকড লিস্ট ও বাইনারি ট্রি-তে সাজে।',
  figLabel: 'চিত্র {n}',
  hoverHint: 'একটি ব্লকের উপর মাউস রাখুন',
  stages: {
    stack: {
      kicker: 'স্ট্যাক',
      title: 'সবার শেষে যা ঢোকে, সবার আগে তা বের হয়।',
      body: 'আপনি শুধু উপরের ব্লকটি ছুঁতে পারেন। push উপরে একটি মান বসায়, pop সেটি সরিয়ে নেয়। C-তে প্রতিটি ফাংশন কল এভাবেই চলে।',
      caption: 'push(x): top++, তারপর x রাখুন',
    },
    queue: {
      kicker: 'কিউ',
      title: 'একই ব্লক, আলাদা নিয়ম।',
      body: 'মান সামনে থেকে বের হয় এবং পেছনে যুক্ত হয়, প্রিন্টের লাইনের মতো। যে মান আগে ঢোকে সেটিই আগে বের হয়।',
      caption: 'পেছনে enqueue, সামনে থেকে dequeue',
    },
    list: {
      kicker: 'লিংকড লিস্ট',
      title: 'ব্লকগুলো আর পাশাপাশি থাকে না।',
      body: 'প্রতিটি নোডে একটি মান আর পরের নোডের ঠিকানা থাকে, তাই নোড মেমরির যেকোনো জায়গায় থাকতে পারে। পয়েন্টার অনুসরণ করেই লিস্টে হাঁটতে হয়।',
      caption: 'নোড = মান + পরের ঠিকানা',
    },
    tree: {
      kicker: 'বাইনারি ট্রি',
      title: 'একটি পয়েন্টার হয়ে যায় দুটি।',
      body: 'প্রতিটি নোড একটি বাঁ ও একটি ডান সন্তানের দিকে নির্দেশ করে। ভারসাম্যপূর্ণ সার্চ ট্রিতে প্রতিটি তুলনায় বাকি অর্ধেক বাদ পড়ে।',
      caption: 'নোড = মান + বাঁ + ডান',
    },
  },
  readouts: {
    stack: 'stack[{i}] = {value}, ঠিকানা {address}',
    queue: 'queue[{i}] = {value}, ঠিকানা {address}',
    list: 'নোড {value}, ঠিকানা {address}, পরের → {next}',
    tree: 'নোড {value}, ঠিকানা {address}, বাঁ → {left}, ডান → {right}',
  },
  loop: {
    eyebrow: 'পাঠ কীভাবে কাজ করে',
    title: 'আগে অনুমান করুন। তারপর মেমরি মিলিয়ে দেখুন।',
    intro:
      'শুধু কোড পড়লে মনে থাকে না। প্রতিটি পাঠে উত্তর দেখার আগে আপনাকে নিজের উত্তর ঠিক করতে হয়।',
    steps: [
      {
        name: 'অনুমান',
        body: 'ছোট একটি C কোড পড়ুন এবং লিখুন সেটি কী প্রিন্ট করবে বা কোনো ভেরিয়েবলের শেষ মান কত হবে।',
      },
      {
        name: 'ট্রেস',
        body: 'পরীক্ষার মতো ভেরিয়েবলের টেবিলে লাইন ধরে ধরে কোডটি চালিয়ে দেখুন।',
      },
      {
        name: 'কোড',
        body: 'ব্রাউজারেই নিজে ফাংশনটি লিখুন এবং প্রত্যাশিত আউটপুটের সঙ্গে মিলিয়ে দেখুন।',
      },
      {
        name: 'রিকল',
        body: 'কয়েক দিন পর প্রশ্নগুলো আবার ফিরে আসে, যাতে বিষয়টি মনে থাকে।',
      },
    ],
    exampleLabel: 'অনুমানের উদাহরণ',
    question: 'লুপ থামলে i-এর মান কত?',
    answerLabel: 'উত্তর',
    answer: 'i = 1, কারণ a[1] হলো 9।',
    choose: 'আপনার অনুমান বেছে নিন',
    correct: 'ঠিক আছে। কেন, তা নিচের ট্রেসে দেখুন।',
    incorrect: 'ঠিক হয়নি। নিচের ট্রেসটি পড়ুন।',
  },
  inside: {
    eyebrow: 'ভেতরে যা আছে',
    title: 'একটি সিলেবাসের সবকিছু এক জায়গায়।',
    rows: [
      {
        key: 'lessons',
        figure: '{n}',
        title: 'DSA পাঠ',
        body: 'সার্চিং, স্ট্যাক ও কিউ, লিংকড লিস্ট ও ট্রি, সর্টিং, হ্যাশিং এবং গ্রাফ।',
      },
      {
        key: 'cTopics',
        figure: '{n}',
        title: 'Core C মাস্টারি টপিক',
        body: 'ছোট একটি ধারণা-পরীক্ষা পাস করলে প্রতিটি টপিক খুলে যায়।',
      },
      {
        key: 'visualizers',
        figure: '{n}',
        title: 'ভিজ্যুয়ালাইজার টেমপ্লেট',
        body: 'অ্যালগরিদম ধাপে ধাপে চালিয়ে পয়েন্টার ও ভেরিয়েবলের পরিবর্তন দেখুন।',
      },
      {
        key: 'pyqs',
        figure: '{n}',
        title: 'আগের বছরের প্রশ্ন',
        body: 'সমাধান, ক্র্যাম শিট এবং সময়সীমাযুক্ত মক পরীক্ষাসহ।',
      },
      {
        key: 'ai',
        figure: 'ঐচ্ছিক',
        title: 'AI টিউটর',
        body: 'সুবিধা থাকলে হিন্ট ও মূল্যায়ন দেয়। এটি ছাড়াও বিল্ট-ইন হিন্ট ও আদর্শ উত্তর কাজ করে।',
      },
    ],
  },
  notes: {
    title: 'সরাসরি তথ্য',
    items: [
      {
        title: 'আপনার ব্রাউজারে সংরক্ষিত',
        body: 'অগ্রগতি শুধু এই ডিভাইসে সংরক্ষিত থাকে। অন্য জায়গায় নিতে Progress পেজ থেকে ব্যাকআপ এক্সপোর্ট করুন।',
      },
      {
        title: 'অ্যাকাউন্ট লাগে না',
        body: 'সাইট খুলে সরাসরি শুরু করুন। কিছুতে সাইন আপ করতে হয় না।',
      },
      {
        title: 'তিনটি ভাষা',
        body: 'ইংরেজি, বাংলা ও Hinglish-এর মধ্যে যখন খুশি বদলাতে পারবেন।',
      },
    ],
  },
  final: {
    title: 'একটি অনুমান দিয়ে শুরু করুন।',
    body: 'প্রথম পাঠটি খুলে আপনার প্রথম অনুমান করুন।',
  },
};

const HINGLISH: HomeCopy = {
  navHome: 'Home',
  eyebrow: 'PCC-CS301 · C mein Data Structures & Algorithms',
  heroTitle: 'Code kya karega, pehle guess karo. Phir data structures seekho.',
  heroLead:
    'Har lesson mein pehle guess karna hota hai, phir memory ko haath se trace karna hota hai, aur end mein C code likhna hota hai. MAKAUT PCC-CS301 syllabus ke hisaab se {units} units mein {lessons} lessons. Account ki zarurat nahi.',
  ctaStart: 'Lesson 1 Shuru Karo',
  ctaContinue: 'Jahan chhoda tha, wahin se Aage Padho',
  ctaPath: 'Syllabus dekho',
  ctaDashboard: 'Dashboard kholo',
  sceneAlt:
    'Paanch labelled memory blocks jo scroll karne par stack se queue, linked list aur binary tree mein badal jaate hain.',
  figLabel: 'Fig. {n}',
  hoverHint: 'Kisi block par hover karo',
  stages: {
    stack: {
      kicker: 'Stack',
      title: 'Jo last mein aaya, wahi pehle jaata hai.',
      body: 'Sirf upar wala block chhoo sakte ho. push upar value rakhta hai aur pop use hata deta hai. C mein har function call isi tarah chalta hai.',
      caption: 'push(x): top++, phir x store karo',
    },
    queue: {
      kicker: 'Queue',
      title: 'Wahi blocks, alag rule.',
      body: 'Value front se nikalti hai aur rear par judti hai, bilkul print queue ki tarah. Jo pehle aaya, wahi pehle jaata hai.',
      caption: 'rear par enqueue, front se dequeue',
    },
    list: {
      kicker: 'Linked list',
      title: 'Blocks ab saath-saath nahi baithte.',
      body: 'Har node mein ek value aur agle node ka address hota hai, isliye node memory mein kahin bhi ho sakta hai. List mein chalne ka ek hi tareeka hai: pointers follow karo.',
      caption: 'node = value + agle ka address',
    },
    tree: {
      kicker: 'Binary tree',
      title: 'Ek pointer ab do ban gaya.',
      body: 'Har node ek left aur ek right child ko point karta hai. Balanced search tree mein har comparison ke baad aadha kaam bach jaata hai.',
      caption: 'node = value + left + right',
    },
  },
  readouts: {
    stack: 'stack[{i}] = {value}, address {address}',
    queue: 'queue[{i}] = {value}, address {address}',
    list: 'node {value}, address {address}, next → {next}',
    tree: 'node {value}, address {address}, left → {left}, right → {right}',
  },
  loop: {
    eyebrow: 'Lesson kaise kaam karta hai',
    title: 'Pehle guess karo. Phir memory check karo.',
    intro:
      'Sirf code padhne se yaad nahi rehta. Har lesson answer dikhane se pehle tumse apna answer likhwata hai.',
    steps: [
      {
        name: 'Predict',
        body: 'Chhota C snippet padho aur likho ki woh kya print karega ya variable ki final value kya hogi.',
      },
      {
        name: 'Trace',
        body: 'Exam ki tarah variables ki table mein line-by-line code chalao.',
      },
      {
        name: 'Code',
        body: 'Browser mein hi function khud likho aur expected output se match karo.',
      },
      {
        name: 'Recall',
        body: 'Kuch din baad questions wapas aate hain, taaki concept yaad rahe.',
      },
    ],
    exampleLabel: 'Predict ka example',
    question: 'Loop rukne par i kitna hoga?',
    answerLabel: 'Answer',
    answer: 'i = 1, kyunki a[1] 9 hai.',
    choose: 'Apna guess chuno',
    correct: 'Sahi. Neeche trace mein dekho kyun.',
    incorrect: 'Sahi nahi. Neeche trace padho.',
  },
  inside: {
    eyebrow: 'Andar kya hai',
    title: 'Ek syllabus ka sab kuch, ek jagah.',
    rows: [
      {
        key: 'lessons',
        figure: '{n}',
        title: 'DSA lessons',
        body: 'Searching, stacks aur queues, linked lists aur trees, sorting, hashing aur graphs.',
      },
      {
        key: 'cTopics',
        figure: '{n}',
        title: 'Core C mastery topics',
        body: 'Har topic ek chhote concept check ke baad unlock hota hai.',
      },
      {
        key: 'visualizers',
        figure: '{n}',
        title: 'Visualizer templates',
        body: 'Algorithm ko step-by-step chalao aur pointers aur variables badalte dekho.',
      },
      {
        key: 'pyqs',
        figure: '{n}',
        title: 'Purane exam questions',
        body: 'Solutions, cram sheet aur timed mock exam ke saath.',
      },
      {
        key: 'ai',
        figure: 'Optional',
        title: 'AI tutor',
        body: 'Available ho toh hints aur grading deta hai. Uske bina bhi built-in hints aur model answers chalte hain.',
      },
    ],
  },
  notes: {
    title: 'Plain facts',
    items: [
      {
        title: 'Tumhare browser mein save',
        body: 'Progress sirf is device par save hota hai. Dusri jagah le jaane ke liye Progress page se backup export karo.',
      },
      {
        title: 'Account nahi chahiye',
        body: 'Site kholo aur seedha shuru karo. Kahin sign up nahi karna.',
      },
      {
        title: 'Teen languages',
        body: 'English, Bengali aur Hinglish ke beech kabhi bhi switch karo.',
      },
    ],
  },
  final: {
    title: 'Ek guess se shuru karo.',
    body: 'Pehla lesson kholo aur apna pehla guess lagao.',
  },
};

export const HOME_COPY: Record<AppLanguage, HomeCopy> = {
  en: EN,
  bn: BN,
  hinglish: HINGLISH,
};
