import { PyqQuestion } from '../types/pyq';

const PART_1_PDF = '/assets/aistudio/DSA_PART1_49b2ea1a.pdf' as const;
const PART_3_PDF = '/assets/aistudio/DSA_PART_3_97cdd99a.pdf' as const;

export const PYQ_GROUP_BC: PyqQuestion[] = [
  // ===================== GROUP B (5 MARKS) =====================
  {
    id: 'pyq-b-adt-vs-ds-sparse',
    unit: 1,
    group: 'B',
    marks: 5,
    years: [2011, 2012, 2013, 2015, 2019, 2022],
    sourceRef: 'Part 1 · Introduction (Short Answers · WBUT 2011–2022)',
    pdfAssetPath: PART_1_PDF,
    topicKey: 'adt-sparse-matrix',
    topicLabel: {
      en: 'ADT vs Data Structure & Sparse Matrix',
      bn: 'ADT বনাম ডেটা স্ট্রাকচার ও স্পার্স ম্যাট্রিক্স',
      hinglish: 'ADT vs Data Structure aur Sparse Matrix',
    },
    lessonId: 'u1-01-terminologies-org',
    prompt: {
      en: 'Differentiate between an Abstract Data Type (ADT) and a Data Structure. Also represent a sparse matrix using 3-tuple (triplet) representation with an example.',
      bn: 'Abstract Data Type (ADT) এবং Data Structure-এর মধ্যে পার্থক্য লেখো। একটি উদাহরণসহ স্পার্স ম্যাট্রিক্সের 3-tuple (triplet) উপস্থাপনা দেখাও।',
      hinglish: 'Abstract Data Type (ADT) aur Data Structure mein difference batao. Saath hi example ke saath Sparse Matrix ki 3-tuple representation dikhao.',
    },
    modelAnswerSummary: {
      en: 'An ADT specifies logical data behavior and operations (WHAT it does, hiding implementation), whereas a Data Structure is the concrete memory layout and code (HOW it is implemented, e.g., array vs linked list). A Sparse Matrix stores mostly zeros, so a 3-tuple table stores only non-zero entries as (Row, Col, Value) with header row (TotalRows, TotalCols, NonZeroCount).',
      bn: 'ADT নির্ধারণ করে ডেটা কী অপারেশন সমর্থন করবে (WHAT), আর ডেটা স্ট্রাকচার নির্ধারণ করে মেমোরিতে তা কীভাবে সংরক্ষিত হবে (HOW)। স্পার্স ম্যাট্রিক্সে বেশিরভাগ উপাদান শূন্য হওয়ায় 3-tuple ফরম্যাটে প্রথম সারিতে (মোট সারি, মোট কলাম, অশূন্য সংখ্যা) এবং পরের সারিগুলোতে প্রতিটি অশূন্য উপাদানের (Row, Col, Value) রাখা হয়।',
      hinglish: 'ADT logical operations (WHAT) define karta hai bina implementation dikhaye, jabki Data Structure concrete memory layout (HOW — array/linked list) hota hai. Sparse Matrix mein zyada elements 0 hote hain, isliye 3-tuple table mein header row (Rows, Cols, NonZeros) aur baaki rows mein (Row, Col, Value) store karte hain.',
    },
    workedSteps: {
      en: [
        'ADT = Mathematical model + set of operations (e.g., Stack ADT: push, pop, peek) without fixing array or linked storage.',
        'Data Structure = Concrete implementation in memory (e.g., array-based stack or singly linked list stack).',
        'Sparse Matrix example (4×5 matrix with 3 non-zero entries: A[0][2]=7, A[2][1]=4, A[3][4]=9):',
        'Row 0 (header): [4, 5, 3] → Row 1: [0, 2, 7] → Row 2: [2, 1, 4] → Row 3: [3, 4, 9].',
        'Space saved whenever 3 × (k + 1) < M × N (where k is non-zero count).',
      ],
      bn: [
        'ADT: লজিক্যাল মডেল ও অপারেশন (যেমন Stack: push, pop, peek), মেমোরি লেআউট লুকানো থাকে।',
        'ডেটা স্ট্রাকচার: C-তে নির্দিষ্ট বাস্তবায়ন (অ্যারে বা লিঙ্কড লিস্ট)।',
        'উদাহরণ: 4×5 ম্যাট্রিক্সে ৩টি অশূন্য উপাদান (0,2)=7, (2,1)=4, (3,4)=9।',
        '3-tuple টেবিল: হেডার [4, 5, 3], তারপর [0, 2, 7], [2, 1, 4], [3, 4, 9]।',
      ],
      hinglish: [
        'ADT: sirf logical behavior aur operations (jaise Stack: push, pop, peek).',
        'Data Structure: actual C implementation (array ya linked list).',
        'Example: 4×5 sparse matrix mein 3 non-zeros: (0,2)=7, (2,1)=4, (3,4)=9.',
        '3-tuple table: Header [4, 5, 3], phir [0, 2, 7], [2, 1, 4], [3, 4, 9].',
      ],
    },
    cCodeSolution: `typedef struct {
    int row;
    int col;
    int val;
} Triplet;

// Header at index 0: {totalRows, totalCols, nonZeroCount}
Triplet sparse[4] = {
    {4, 5, 3},
    {0, 2, 7},
    {2, 1, 4},
    {3, 4, 9}
};`,
    rubricPoints: [
      'Define ADT (WHAT: logical operations, implementation hidden)',
      'Define Data Structure (HOW: concrete memory organization)',
      'Give at least one concrete example (e.g., Stack ADT vs Array/LL)',
      'Define Sparse Matrix and show 3-tuple header + non-zero rows',
      'Mention memory-saving condition 3*(k+1) < M*N',
    ],
  },
  {
    id: 'pyq-b-2d-array-address',
    unit: 1,
    group: 'B',
    marks: 5,
    years: [2008, 2013, 2015, 2018],
    sourceRef: 'Part 1 · Introduction (arr[20][50] & 8×3 Problems)',
    pdfAssetPath: PART_1_PDF,
    topicKey: 'arrays-memory',
    topicLabel: {
      en: 'Dynamic Memory & Array Representation',
      bn: 'ডায়নামিক মেমোরি ও অ্যারে',
      hinglish: 'Dynamic Memory aur Array Representation',
    },
    lessonId: 'u1-02-ds-operations',
    visualizerId: 'array-traversal',
    prompt: {
      en: 'Write the Row-Major and Column-Major address formulas for a 2D array A[M][N] (0-based). Given int arr[20][50] with Base = 2000 and sizeof(int) = 4 bytes, compute the address of arr[10][25] in both orders.',
      bn: 'একটি 2D অ্যারে A[M][N] (0-ভিত্তিক)-এর জন্য Row-Major ও Column-Major ঠিকানা সূত্র লেখো। int arr[20][50], Base = 2000 এবং sizeof(int) = 4 বাইট হলে উভয় পদ্ধতিতে arr[10][25]-এর ঠিকানা নির্ণয় করো।',
      hinglish: '2D array A[M][N] (0-based) ke Row-Major aur Column-Major address formulas likho. Agar int arr[20][50], Base = 2000, aur sizeof(int) = 4 bytes ho, toh dono orders mein arr[10][25] ka address nikalo.',
    },
    modelAnswerSummary: {
      en: 'Row-Major: Base + w × (i × N + j) = 2000 + 4 × (10 × 50 + 25) = 4100. Column-Major: Base + w × (j × M + i) = 2000 + 4 × (25 × 20 + 10) = 4040.',
      bn: 'Row-Major: 2000 + 4 × (10 × 50 + 25) = 4100। Column-Major: 2000 + 4 × (25 × 20 + 10) = 4040।',
      hinglish: 'Row-Major: 2000 + 4 × (10 × 50 + 25) = 4100. Column-Major: 2000 + 4 × (25 × 20 + 10) = 4040.',
    },
    workedSteps: {
      en: [
        'Given M = 20 rows, N = 50 columns, Base = 2000, w = 4 bytes, target i = 10, j = 25.',
        'Row-Major formula (used by C): Loc(A[i][j]) = Base + w × (i × N + j).',
        'Row-Major calculation: 2000 + 4 × (10 × 50 + 25) = 2000 + 4 × 525 = 2000 + 2100 = 4100.',
        'Column-Major formula (used by Fortran/MATLAB): Loc(A[i][j]) = Base + w × (j × M + i).',
        'Column-Major calculation: 2000 + 4 × (25 × 20 + 10) = 2000 + 4 × 510 = 2000 + 2040 = 4040.',
      ],
      bn: [
        'দেওয়া আছে M = 20, N = 50, Base = 2000, w = 4, i = 10, j = 25।',
        'Row-Major সূত্র: Base + w × (i × N + j) = 2000 + 4 × (500 + 25) = 4100।',
        'Column-Major সূত্র: Base + w × (j × M + i) = 2000 + 4 × (500 + 10) = 4040।',
      ],
      hinglish: [
        'Given: M = 20, N = 50, Base = 2000, w = 4, i = 10, j = 25.',
        'Row-Major: 2000 + 4 × (10 × 50 + 25) = 2000 + 2100 = 4100.',
        'Column-Major: 2000 + 4 × (25 × 20 + 10) = 2000 + 2040 = 4040.',
      ],
    },
    rubricPoints: [
      'State exact Row-Major formula Base + w * (i * N + j)',
      'State exact Column-Major formula Base + w * (j * M + i)',
      'Substitute values cleanly and get Row-Major = 4100',
      'Substitute values cleanly and get Column-Major = 4040',
    ],
  },
  {
    id: 'pyq-b-circular-vs-simple-queue',
    unit: 2,
    group: 'B',
    marks: 5,
    years: [2010, 2012, 2016, 2017, 2019, 2022],
    sourceRef: 'Part 1 · Stacks & Queues + Part 3 · 2016–2022 Papers',
    pdfAssetPath: PART_1_PDF,
    topicKey: 'queues-circular-deque',
    topicLabel: {
      en: 'Circular Queue, Priority Queue & Deque',
      bn: 'সার্কুলার কিউ, প্রায়োরিটি কিউ ও ডেক',
      hinglish: 'Circular Queue, Priority Queue aur Deque',
    },
    lessonId: 'u2-05-circular-priority-queue',
    visualizerId: 'circular-queue',
    prompt: {
      en: 'What is the main drawback of a linear (simple) array-based Queue, and how does a Circular Queue overcome it? Write the overflow, underflow, and index-update conditions for a Circular Queue of size MAX.',
      bn: 'লিনিয়ার (সাধারণ) অ্যারে-ভিত্তিক কিউ-এর প্রধান সীমাবদ্ধতা কী এবং সার্কুলার কিউ কীভাবে তা সমাধান করে? MAX সাইজের সার্কুলার কিউ-এর Overflow, Underflow এবং ইনডেক্স আপডেট শর্তগুলো লেখো।',
      hinglish: 'Linear (simple) array-based Queue ki main limitation kya hai aur Circular Queue ise kaise solve karta hai? Size MAX ke Circular Queue ki overflow, underflow aur update conditions likho.',
    },
    modelAnswerSummary: {
      en: 'In a linear array queue, repeated dequeues leave empty slots at the front that cannot be reused once rear == MAX - 1 (false overflow). A Circular Queue connects the last slot back to index 0 using modulo arithmetic ((rear + 1) % MAX).',
      bn: 'সাধারণ কিউ-এ সামনে থেকে উপাদান মুছে ফেলার পর rear == MAX - 1 হয়ে গেলে সামনের ফাঁকা ঘরগুলো আর ব্যবহার করা যায় না (false overflow)। সার্কুলার কিউ মডুলো সূত্র ((rear + 1) % MAX) দিয়ে শেষ স্লটকে আবার 0-এর সাথে যুক্ত করে।',
      hinglish: 'Simple array queue mein dequeue ke baad front ke slots khaali reh jaate hain par rear == MAX - 1 hote hi false overflow aa jata hai. Circular Queue modulo ((rear + 1) % MAX) se front slots reuse kar leta hai.',
    },
    workedSteps: {
      en: [
        'Drawback of Linear Queue: False overflow — rear reaches MAX - 1 even when front > 0 has freed slots.',
        'Circular Queue fix: Treat the array logically as a ring using modulo MAX.',
        'Empty (Underflow): front == -1.',
        'Full (Overflow): (rear + 1) % MAX == front.',
        'Enqueue update: rear = (rear + 1) % MAX (and if front == -1, set front = 0).',
        'Dequeue update: if front == rear reset both to -1, else front = (front + 1) % MAX.',
      ],
      bn: [
        'সীমাবদ্ধতা: False overflow — সামনে জায়গা খালি থাকলেও rear == MAX - 1 হলে নতুন ডেটা ঢোকানো যায় না।',
        'Underflow শর্ত: front == -1।',
        'Overflow শর্ত: (rear + 1) % MAX == front।',
        'Enqueue: rear = (rear + 1) % MAX; Dequeue: front = (front + 1) % MAX।',
      ],
      hinglish: [
        'Simple Queue drawback: False overflow jab rear == MAX - 1 ho par front ke pehle slots khaali hon.',
        'Underflow: front == -1.',
        'Overflow: (rear + 1) % MAX == front.',
        'Enqueue: rear = (rear + 1) % MAX; Dequeue: front = (front + 1) % MAX (single element par dono -1).',
      ],
    },
    complexityNote: 'Enqueue: O(1) · Dequeue: O(1) · Space: O(MAX)',
    rubricPoints: [
      'Explain false overflow / wasted front slots in linear queue',
      'State Underflow condition (front == -1)',
      'State Overflow condition ((rear + 1) % MAX == front)',
      'Write wrap-around formulas for rear and front with single-element reset',
    ],
  },
  {
    id: 'pyq-b-priority-queue-applications',
    unit: 2,
    group: 'B',
    marks: 5,
    years: [2007, 2009, 2011, 2012, 2013, 2019],
    sourceRef: 'Part 1 · Stacks & Queues (Short Answers · WBUT 2007–2019)',
    pdfAssetPath: PART_1_PDF,
    topicKey: 'queues-circular-deque',
    topicLabel: {
      en: 'Circular Queue, Priority Queue & Deque',
      bn: 'সার্কুলার কিউ, প্রায়োরিটি কিউ ও ডেক',
      hinglish: 'Circular Queue, Priority Queue aur Deque',
    },
    lessonId: 'u2-05-circular-priority-queue',
    prompt: {
      en: 'Define a Priority Queue. Compare its array/linked-list implementation vs Binary Heap implementation in terms of time complexity, and list two real-world OS/algorithm applications.',
      bn: 'Priority Queue-এর সংজ্ঞা দাও। অ্যারে/লিঙ্কড লিস্ট বনাম Binary Heap বাস্তবায়নের সময় জটিলতা তুলনা করো এবং দুটি বাস্তব প্রয়োগ উল্লেখ করো।',
      hinglish: 'Priority Queue define karo. Array/Linked List vs Binary Heap implementation ki time complexity compare karo aur 2 real-world applications likho.',
    },
    modelAnswerSummary: {
      en: 'A Priority Queue dequeues elements according to assigned priority rather than strict arrival order (FIFO breaks ties). Unsorted array/LL gives O(1) insert and O(n) delete-max; sorted array/LL gives O(n) insert and O(1) delete-max; Binary Heap achieves O(log n) for both insert and extract-max.',
      bn: 'Priority Queue-এ আগমনের ক্রমের বদলে অগ্রাধিকারের (priority) ভিত্তিতে উপাদান বের হয়। আনসর্টেড লিস্টে ইনসার্ট O(1) ও ডিলিট O(n), সর্টেড লিস্টে ইনসার্ট O(n) ও ডিলিট O(1), আর Binary Heap-এ উভয়ই O(log n)।',
      hinglish: 'Priority Queue mein arrival order ki jagah priority ke hisaab se element dequeue hota hai. Unsorted list: O(1) insert / O(n) extract; Sorted list: O(n) insert / O(1) extract; Binary Heap: dono O(log n).',
    },
    workedSteps: {
      en: [
        'Definition: Each item carries a priority key; highest (or lowest) priority item is served first.',
        'Unsorted array/LL: Enqueue O(1), Dequeue-max O(n).',
        'Sorted array/LL: Enqueue O(n), Dequeue-max O(1).',
        'Binary Heap: Enqueue O(log n), Dequeue-max O(log n), Peek O(1).',
        'Applications: OS CPU process scheduling, Dijkstra’s shortest path, Huffman coding.',
      ],
      bn: [
        'সংজ্ঞা: প্রতিটি উপাদানের সাথে একটি priority থাকে এবং সর্বোচ্চ অগ্রাধিকারের উপাদান আগে বের হয়।',
        'তুলনা: Unsorted O(1)/O(n), Sorted O(n)/O(1), Binary Heap O(log n)/O(log n)।',
        'প্রয়োগ: OS CPU প্রসেস শিডিউলিং, Dijkstra শর্টেস্ট পাথ, Huffman কোডিং।',
      ],
      hinglish: [
        'Definition: Har element ki priority hoti hai; highest priority pehle serve hoti hai (tie par FIFO).',
        'Comparison: Unsorted O(1)/O(n), Sorted O(n)/O(1), Binary Heap O(log n)/O(log n).',
        'Applications: CPU process scheduling, Dijkstra shortest path, Huffman coding.',
      ],
    },
    rubricPoints: [
      'Define Priority Queue clearly (priority-based removal + FIFO tie-breaker)',
      'Compare array/linked list complexities (O(1)/O(n)) vs Binary Heap (O(log n))',
      'List at least two valid applications (CPU scheduling, Dijkstra, Huffman)',
    ],
  },
  {
    id: 'pyq-b-array-vs-linked-list',
    unit: 3,
    group: 'B',
    marks: 5,
    years: [2012, 2014, 2016, 2017, 2019],
    sourceRef: 'Part 1 · Linked Lists + Part 3 · Past Papers 2016–2019',
    pdfAssetPath: PART_1_PDF,
    topicKey: 'linked-lists-ops',
    topicLabel: {
      en: 'Singly, Doubly & Circular Linked Lists',
      bn: 'সিঙ্গলি, ডাবলি ও সার্কুলার লিঙ্কড লিস্ট',
      hinglish: 'Singly, Doubly aur Circular Linked Lists',
    },
    lessonId: 'u3-01-singly-linked-list',
    visualizerId: 'linked-list-traverse',
    prompt: {
      en: 'Compare Arrays and Singly Linked Lists across 5 criteria: memory allocation, random access, insertion/deletion at beginning, memory overhead, and cache locality. Also define a self-referential structure in C.',
      bn: '৫টি মানদণ্ডে Array ও Singly Linked List তুলনা করো: মেমোরি বরাদ্দ, র‍্যান্ডম অ্যাক্সেস, শুরুতে ইনসার্ট/ডিলিট, অতিরিক্ত মেমোরি খরচ এবং ক্যাশ লোকালিটি। C-তে self-referential structure সংজ্ঞায়িত করো।',
      hinglish: '5 criteria par Array aur Singly Linked List compare karo: memory allocation, random access, beginning insert/delete, memory overhead, aur cache locality. Self-referential struct bhi define karo.',
    },
    modelAnswerSummary: {
      en: 'Arrays occupy contiguous fixed-size memory with O(1) random access and great cache locality but O(n) front insert/delete. Linked lists allocate nodes dynamically on the heap with O(1) front insert/delete but O(n) access and extra pointer overhead per node. A self-referential struct contains a pointer to its own struct type.',
      bn: 'অ্যারে ধারাবাহিক মেমোরিতে থাকে (O(1) অ্যাক্সেস, শুরুতে ইনসার্ট O(n))। লিঙ্কড লিস্ট ডায়নামিকভাবে বরাদ্দ হয় (শুরুতে ইনসার্ট O(1), অ্যাক্সেস O(n), প্রতি নোডে পয়েন্টার ওভারহেড)। যে struct-এর ভেতরে নিজেরই টাইপের পয়েন্টার থাকে তাকে self-referential struct বলে।',
      hinglish: 'Arrays contiguous hote hain (O(1) access, O(n) front insert/delete, high cache locality). Linked list dynamic heap nodes use karta hai (O(1) front insert/delete, O(n) access, pointer overhead). Self-referential struct mein khud ke type ka pointer member hota hai.',
    },
    workedSteps: {
      en: [
        'Memory: Array = contiguous static/fixed block; LL = non-contiguous dynamic malloc() nodes.',
        'Access: Array = O(1) direct indexing; LL = O(n) sequential traversal.',
        'Insert/Delete at start: Array = O(n) shifting; LL = O(1) head pointer update.',
        'Memory overhead: Array = zero per-element pointer overhead; LL = extra next pointer per node.',
        'Self-referential struct: struct Node { int data; struct Node *next; };',
      ],
      bn: [
        'মেমোরি: অ্যারে ধারাবাহিক, লিঙ্কড লিস্ট বিচ্ছিন্ন ডায়নামিক নোড।',
        'অ্যাক্সেস: অ্যারে O(1), লিঙ্কড লিস্ট O(n)।',
        'শুরুতে ইনসার্ট/ডিলিট: অ্যারে O(n), লিঙ্কড লিস্ট O(1)।',
        'Self-referential struct: struct Node { int data; struct Node *next; };',
      ],
      hinglish: [
        'Memory: Array contiguous, LL non-contiguous heap blocks.',
        'Access: Array O(1), LL O(n).',
        'Front Insert/Delete: Array O(n) shift, LL O(1) pointer update.',
        'Self-referential struct: struct Node { int data; struct Node *next; };',
      ],
    },
    cCodeSolution: `struct Node {
    int data;
    struct Node *next; // Pointer to same struct type
};`,
    rubricPoints: [
      'Compare memory allocation (contiguous vs dynamic)',
      'Compare random access (O(1) vs O(n))',
      'Compare beginning insert/delete (O(n) vs O(1))',
      'Mention pointer overhead & cache locality',
      'Write valid C self-referential struct definition',
    ],
  },
  {
    id: 'pyq-b-circular-ll-pros-cons',
    unit: 3,
    group: 'B',
    marks: 5,
    years: [2008, 2015, 2018, 2022],
    sourceRef: 'Part 1 · Linked Lists + Part 3 · 2022 Paper',
    pdfAssetPath: PART_1_PDF,
    topicKey: 'linked-lists-ops',
    topicLabel: {
      en: 'Singly, Doubly & Circular Linked Lists',
      bn: 'সিঙ্গলি, ডাবলি ও সার্কুলার লিঙ্কড লিস্ট',
      hinglish: 'Singly, Doubly aur Circular Linked Lists',
    },
    lessonId: 'u3-03-header-doubly-circular-ll',
    prompt: {
      en: 'Explain Circular Linked Lists. Write a C function to insert a new node at the end of a Circular Singly Linked List maintaining a tail pointer, and state two advantages and one disadvantage.',
      bn: 'Circular Linked List ব্যাখ্যা করো। tail পয়েন্টার ব্যবহার করে Circular Singly Linked List-এর শেষে একটি নোড যুক্ত করার C ফাংশন লেখো এবং দুটি সুবিধা ও একটি অসুবিধা উল্লেখ করো।',
      hinglish: 'Circular Linked List explain karo. tail pointer ke saath end mein node insert karne ka C function likho aur 2 advantages + 1 disadvantage batao.',
    },
    modelAnswerSummary: {
      en: 'In a Circular Linked List, the last node’s next pointer links back to the first node instead of NULL. Keeping a tail pointer enables O(1) insertion at both front and rear (since tail->next is head).',
      bn: 'Circular Linked List-এ শেষ নোডের next পয়েন্টার NULL না হয়ে প্রথম নোডকে নির্দেশ করে। tail পয়েন্টার রাখলে সামনে এবং শেষে উভয় জায়গায় O(1) সময়ে ইনসার্ট করা যায়।',
      hinglish: 'Circular LL mein last node ka next NULL nahi balki head ko point karta hai. tail pointer rakhne par front aur rear dono insert O(1) mein ho jaate hain.',
    },
    workedSteps: {
      en: [
        'Structure: last->next = head (no NULL terminator).',
        'With tail pointer: if list empty, node->next = node and tail = node; else node->next = tail->next, tail->next = node, tail = node.',
        'Advantages: (1) Any node can reach every other node; (2) O(1) insert at both ends using one tail pointer (ideal for round-robin OS scheduling).',
        'Disadvantage: Risk of infinite loop if stop condition (curr != head) is coded carelessly.',
      ],
      bn: [
        'গঠন: শেষ নোডের next প্রথম নোডকে নির্দেশ করে।',
        'সুবিধা: যেকোনো নোড থেকে পুরো লিস্ট ঘোরা যায়; রাউন্ড-রবিন শিডিউলিং-এ উপযোগী; tail দিয়ে দুই প্রান্তে O(1) ইনসার্ট।',
        'অসুবিধা: স্টপ কন্ডিশন ঠিক না লিখলে অসীম লুপ (infinite loop) হতে পারে।',
      ],
      hinglish: [
        'Structure: last->next = head.',
        'Advantages: Round-robin scheduling mein perfect; single tail pointer se front & rear dono O(1) insert.',
        'Disadvantage: Termination condition miss hone par infinite loop ka khatra.',
      ],
    },
    cCodeSolution: `struct Node *insertEndCLL(struct Node *tail, int val) {
    struct Node *n = (struct Node *)malloc(sizeof(struct Node));
    n->data = val;
    if (tail == NULL) {
        n->next = n;
        return n;
    }
    n->next = tail->next; // point to head
    tail->next = n;
    return n; // new tail
}`,
    complexityNote: 'Insert at End (with tail): O(1)',
    rubricPoints: [
      'Define Circular LL (last->next points to head)',
      'Handle empty-list case in C function',
      'Update tail->next and return new tail in O(1)',
      'State 2 advantages and 1 disadvantage (infinite loop risk)',
    ],
  },
  {
    id: 'pyq-b-bt-reconstruction',
    unit: 3,
    group: 'B',
    marks: 5,
    years: [2016, 2017, 2018, 2019, 2022],
    sourceRef: 'Part 3 · Question 2016 / 2018 / 2019 / 2022',
    pdfAssetPath: PART_3_PDF,
    topicKey: 'trees-bst-avl',
    topicLabel: {
      en: 'Binary Trees, BST & AVL Trees',
      bn: 'বাইনারি ট্রি, BST ও AVL ট্রি',
      hinglish: 'Binary Trees, BST aur AVL Trees',
    },
    lessonId: 'u3-04-trees-binary-threaded',
    prompt: {
      en: 'Construct the unique Binary Tree from the following traversals and write its Postorder traversal:\nInorder:  D B E A F C G\nPreorder: A B D E C F G',
      bn: 'নিচের ট্রাভার্সাল দুটি থেকে Binary Tree-টি তৈরি করো এবং এর Postorder ট্রাভার্সাল লেখো:\nInorder:  D B E A F C G\nPreorder: A B D E C F G',
      hinglish: 'Neeche diye gaye traversals se unique Binary Tree construct karo aur uska Postorder traversal likho:\nInorder:  D B E A F C G\nPreorder: A B D E C F G',
    },
    modelAnswerSummary: {
      en: 'Root is A (first in Preorder). In Inorder, {D,B,E} is the left subtree (root B, left D, right E) and {F,C,G} is the right subtree (root C, left F, right G). Postorder (Left-Right-Root) is: D E B F G C A.',
      bn: 'রুট হলো A (Preorder-এর প্রথম)। বাম সাবট্রি {D,B,E}-এর রুট B (বামে D, ডানে E) এবং ডান সাবট্রি {F,C,G}-এর রুট C (বামে F, ডানে G)। Postorder হবে: D E B F G C A।',
      hinglish: 'Root A hai (Preorder ka first). Left subtree {D,B,E} ka root B (left D, right E) aur right subtree {F,C,G} ka root C (left F, right G). Postorder: D E B F G C A.',
    },
    workedSteps: {
      en: [
        'Step 1: First element of Preorder is A ⇒ A is the global root.',
        'Step 2: Split Inorder around A ⇒ Left: [D, B, E], Right: [F, C, G].',
        'Step 3: In Preorder, next element for Left is B ⇒ B is left child of A; D is left of B, E is right of B.',
        'Step 4: Next element for Right is C ⇒ C is right child of A; F is left of C, G is right of C.',
        'Step 5: Traverse Postorder (Left → Right → Root): D, E, B, F, G, C, A.',
      ],
      bn: [
        'ধাপ ১: Preorder-এর প্রথম অক্ষর A হলো মূল রুট।',
        'ধাপ ২: Inorder-এ A-এর বামে [D, B, E] ও ডানে [F, C, G]।',
        'ধাপ ৩: বাম সাবট্রির রুট B (বামে D, ডানে E); ডান সাবট্রির রুট C (বামে F, ডানে G)।',
        'ধাপ ৪: Postorder (Left-Right-Root) = D E B F G C A।',
      ],
      hinglish: [
        'Step 1: Preorder ka pehla node A root hai.',
        'Step 2: Inorder mein A ke left [D, B, E] aur right [F, C, G] bante hain.',
        'Step 3: Left subtree ka root B (D, E children) aur right ka root C (F, G children).',
        'Step 4: Postorder = D E B F G C A.',
      ],
    },
    rubricPoints: [
      'Identify root A from Preorder',
      'Partition Inorder into left {D,B,E} and right {F,C,G}',
      'Resolve subtrees B(D,E) and C(F,G) accurately',
      'Output exact Postorder sequence: D E B F G C A',
    ],
  },
  {
    id: 'pyq-b-hashing-collisions',
    unit: 4,
    group: 'B',
    marks: 5,
    years: [2007, 2009, 2010, 2013, 2015, 2017, 2019],
    sourceRef: 'Part 3 · Sorting & Hashing (Short Answers · WBUT 2007–2019)',
    pdfAssetPath: PART_3_PDF,
    topicKey: 'hashing-collisions',
    topicLabel: {
      en: 'Hashing, Load Factor & Collision Resolution',
      bn: 'হ্যাশিং, লোড ফ্যাক্টর ও কলিশন সমাধান',
      hinglish: 'Hashing, Load Factor aur Collision Resolution',
    },
    lessonId: 'u4-03-hashing',
    visualizerId: 'hash-linear-probing',
    prompt: {
      en: 'Insert the keys 23, 33, 43, 13, 27 into a hash table of size m = 10 using h(k) = k mod 10 with Linear Probing. Explain Primary Clustering and how Quadratic Probing or Separate Chaining mitigates it.',
      bn: 'h(k) = k mod 10 এবং Linear Probing ব্যবহার করে m = 10 সাইজের হ্যাশ টেবিলে 23, 33, 43, 13, 27 কী-গুলো ইনসার্ট করো। Primary Clustering কী এবং Quadratic Probing বা Separate Chaining কীভাবে তা কমায়?',
      hinglish: 'Size m = 10 ke hash table mein h(k) = k mod 10 aur Linear Probing se keys 23, 33, 43, 13, 27 insert karo. Primary Clustering samjhao aur Quadratic Probing / Chaining ise kaise kam karte hain?',
    },
    modelAnswerSummary: {
      en: 'Slots filled: 23→3, 33→4, 43→5, 13→6, 27→7. Linear probing creates long contiguous occupied runs called Primary Clustering, degrading lookup toward O(n). Quadratic probing jumps by +i² (eliminating primary clustering), while Separate Chaining stores colliding keys in per-bucket linked lists.',
      bn: 'স্লট বিন্যাস: 23→3, 33→4, 43→5, 13→6, 27→7। Linear Probing-এ পরপর ভরাট স্লটের দীর্ঘ ব্লক তৈরি হয় যাকে Primary Clustering বলে। Quadratic Probing +i² ধাপে লাফিয়ে এটি কমায় এবং Separate Chaining প্রতিটি স্লটে লিঙ্কড লিস্ট রাখে।',
      hinglish: 'Slots: 23→3, 33→4, 43→5, 13→6, 27→7. Linear probing se lagataar occupied blocks bante hain jise Primary Clustering kehte hain. Quadratic probing (+i²) primary clustering hatata hai aur Separate Chaining har slot par linked list rakhta hai.',
    },
    workedSteps: {
      en: [
        '23 mod 10 = 3 ⇒ slot[3] = 23.',
        '33 mod 10 = 3 (occupied) ⇒ probe (3+1)%10 = 4 ⇒ slot[4] = 33.',
        '43 mod 10 = 3 (3,4 occupied) ⇒ slot[5] = 43.',
        '13 mod 10 = 3 (3,4,5 occupied) ⇒ slot[6] = 13.',
        '27 mod 10 = 7 ⇒ slot[7] = 27 (now merged into a 5-slot contiguous cluster 3..7!).',
        'Mitigation: Quadratic Probing h(k, i) = (h(k) + i²) mod m spreads probes; Separate Chaining isolates collisions per bucket.',
      ],
      bn: [
        '23→3, 33→4, 43→5, 13→6, 27→7 (স্লট 3 থেকে 7 পর্যন্ত টানা ৫টি স্লট ভরে ক্লাস্টার তৈরি হলো)।',
        'Quadratic Probing: (h(k) + i²) mod m ব্যবহার করে প্রাইমারি ক্লাস্টারিং দূর করে।',
        'Separate Chaining: প্রতিটি বাকেটে লিঙ্কড লিস্ট রাখায় অন্য বাকেটে প্রভাব পড়ে না।',
      ],
      hinglish: [
        '23→3, 33→4, 43→5, 13→6, 27→7 (slot 3..7 tak continuous cluster ban gaya).',
        'Quadratic Probing (h(k) + i²) mod m primary clustering door karta hai.',
        'Separate Chaining har slot mein linked list rakh kar collisions ko isolate karta hai.',
      ],
    },
    rubricPoints: [
      'Trace all 5 insertions accurately (3, 4, 5, 6, 7)',
      'Define Primary Clustering clearly',
      'Explain Quadratic Probing (+i²) mitigation',
      'Explain Separate Chaining (per-bucket linked list)',
    ],
  },
  {
    id: 'pyq-b-insertion-sort-adaptive',
    unit: 4,
    group: 'B',
    marks: 5,
    years: [2009, 2011, 2013, 2014, 2022],
    sourceRef: 'Part 3 · Sorting & Hashing (WBUT 2009–2014, 2022)',
    pdfAssetPath: PART_3_PDF,
    topicKey: 'elementary-sorts',
    topicLabel: {
      en: 'Bubble, Insertion & Selection Sort',
      bn: 'বাবল, ইনসার্শন ও সিলেকশন সর্ট',
      hinglish: 'Bubble, Insertion aur Selection Sort',
    },
    lessonId: 'u4-01-elementary-sorts',
    visualizerId: 'insertion-sort',
    prompt: {
      en: 'Define Stable and In-Place sorting algorithms with examples. Explain why Insertion Sort runs in O(n) time on an already-sorted array and trace it on [12, 5, 8, 2].',
      bn: 'Stable এবং In-Place সর্টিং অ্যালগরিদমের সংজ্ঞা উদাহরণসহ দাও। আগে থেকেই সাজানো অ্যারেতে Insertion Sort কেন O(n) সময়ে চলে তা ব্যাখ্যা করো এবং [12, 5, 8, 2] ট্রেস করো।',
      hinglish: 'Stable aur In-Place sorting algorithms examples ke saath define karo. Already-sorted array par Insertion Sort O(n) mein kyun chalta hai? [12, 5, 8, 2] par trace karo.',
    },
    modelAnswerSummary: {
      en: 'A stable sort preserves the relative order of equal keys (e.g., Insertion, Bubble, Merge). An in-place sort uses O(1) extra space (e.g., Insertion, Selection, Bubble). On a sorted array, Insertion Sort makes only 1 comparison per pass and 0 shifts, giving (n - 1) comparisons = O(n).',
      bn: 'সমান মানের উপাদানের আপেক্ষিক ক্রম বজায় রাখলে তাকে Stable সর্ট বলে (Insertion, Merge)। O(1) অতিরিক্ত মেমোরি লাগলে তা In-Place (Insertion, Selection)। সাজানো অ্যারেতে প্রতিটি পাসে ১টি মাত্র তুলনা হয়, তাই মোট সময় O(n)।',
      hinglish: 'Stable sort equal keys ka relative order preserve karta hai (Insertion, Merge). In-place sort O(1) extra space leta hai (Insertion, Selection). Sorted array mein inner while loop turant fail hota hai, isliye sirf n-1 comparisons = O(n).',
    },
    workedSteps: {
      en: [
        'Stable examples: Insertion Sort, Bubble Sort, Merge Sort (Unstable: Selection, Quick, Heap).',
        'In-Place examples: Insertion, Selection, Bubble, Heap Sort (Out-of-place: Merge Sort needs O(n)).',
        'Best case O(n): When A[j] <= key on the very first check, inner shift loop runs 0 times ⇒ n - 1 comparisons total.',
        'Trace [12, 5, 8, 2]: Pass 1 (key=5) → [5, 12, 8, 2]; Pass 2 (key=8) → [5, 8, 12, 2]; Pass 3 (key=2) → [2, 5, 8, 12].',
      ],
      bn: [
        'Stable: Insertion, Bubble, Merge; In-Place: Insertion, Selection, Bubble, Heap।',
        'সাজানো অ্যারেতে inner while লুপ একবারও চলে না ⇒ মোট n - 1 তুলনা = O(n)।',
        'ট্রেস: [12,5,8,2] → [5,12,8,2] → [5,8,12,2] → [2,5,8,12]।',
      ],
      hinglish: [
        'Stable: Insertion, Bubble, Merge; In-Place: Insertion, Selection, Bubble, Heap.',
        'Best case O(n): Sorted array par har element sirf 1 baar compare hota hai, 0 shifts.',
        'Trace: [12,5,8,2] → [5,12,8,2] → [5,8,12,2] → [2,5,8,12].',
      ],
    },
    complexityNote: 'Best: O(n) · Average/Worst: O(n²) · Space: O(1) · Stable',
    rubricPoints: [
      'Define Stable sort with valid examples',
      'Define In-Place sort with valid examples',
      'Explain O(n) best-case behavior on sorted input',
      'Show all 3 passes on [12, 5, 8, 2] accurately',
    ],
  },
  {
    id: 'pyq-b-tower-of-hanoi-tail-recursion',
    unit: 2,
    group: 'B',
    marks: 5,
    years: [2007, 2010, 2013, 2014, 2015, 2018, 2019],
    sourceRef: 'Part 3 · Miscellaneous (Tower of Hanoi & Tail Recursion)',
    pdfAssetPath: PART_3_PDF,
    topicKey: 'recursion-hanoi',
    topicLabel: {
      en: 'Recursion, Tail Recursion & Tower of Hanoi',
      bn: 'রিকার্সন, টেইল রিকার্সন ও টাওয়ার অফ হ্যানয়',
      hinglish: 'Recursion, Tail Recursion aur Tower of Hanoi',
    },
    lessonId: 'u2-01-adt-stack',
    prompt: {
      en: 'Write the recursive C function for the Tower of Hanoi problem and derive its time complexity T(n) = O(2ⁿ). Also explain what Tail Recursion is with a short C example.',
      bn: 'Tower of Hanoi সমস্যার রিকার্সিভ C ফাংশন লেখো এবং এর সময় জটিলতা T(n) = O(2ⁿ) প্রমাণ করো। ছোট একটি C উদাহরণসহ Tail Recursion ব্যাখ্যা করো।',
      hinglish: 'Tower of Hanoi ka recursive C function likho aur T(n) = O(2ⁿ) derive karo. Ek chhote C example ke saath Tail Recursion samjhao.',
    },
    modelAnswerSummary: {
      en: 'Moving n disks requires moving n-1 disks to auxiliary peg, moving disk n to destination, then moving n-1 disks from auxiliary to destination: T(n) = 2T(n-1) + 1 = 2ⁿ - 1 = O(2ⁿ). Tail recursion occurs when the recursive call is the very last operation in the function.',
      bn: 'nটি ডিস্ক সরাতে T(n) = 2T(n-1) + 1 = 2ⁿ - 1 = O(2ⁿ) ধাপ লাগে। যখন রিকার্সিভ কলটিই ফাংশনের সর্বশেষ কাজ হয় (কোনো বাকি হিসাব না থাকে), তখন তাকে Tail Recursion বলে।',
      hinglish: 'n disks move karne ka recurrence T(n) = 2T(n-1) + 1 = 2ⁿ - 1 = O(2ⁿ) hota hai. Tail recursion mein recursive call function ka aakhiri statement hota hai (uske baad koi pending operation nahi hota).',
    },
    workedSteps: {
      en: [
        'Base case: if n == 1, move disk 1 from src to dest.',
        'Recurrence: T(n) = 2T(n - 1) + 1, with T(1) = 1.',
        'Expand: T(n) = 2(2T(n-2)+1)+1 = 4T(n-2) + 3 = ... = 2^(n-1)·T(1) + (2^(n-1) - 1) = 2ⁿ - 1 = Θ(2ⁿ).',
        'Tail Recursion: return factTail(n - 1, n * acc); — compiler can optimize it into an O(1)-space loop.',
      ],
      bn: [
        'রিকারেন্স: T(n) = 2T(n - 1) + 1, T(1) = 1।',
        'সমাধান: 1 + 2 + 4 + ... + 2^(n-1) = 2ⁿ - 1 = O(2ⁿ)।',
        'Tail Recursion: রিকার্সিভ কলের পর আর কোনো গুণ বা যোগ বাকি থাকে না, ফলে কম্পাইলার এটিকে O(1) স্পেসে লুপে রূপান্তর করতে পারে।',
      ],
      hinglish: [
        'Recurrence: T(n) = 2T(n - 1) + 1, T(1) = 1.',
        'Unrolling gives 1 + 2 + 4 + ... + 2^(n-1) = 2ⁿ - 1 = O(2ⁿ).',
        'Tail Recursion: Recursive call ke baad koi pending computation nahi hoti (e.g., factTail(n-1, n*acc)).',
      ],
    },
    cCodeSolution: `void hanoi(int n, char src, char aux, char dest) {
    if (n == 1) {
        printf("Move disk 1 from %c to %c\\n", src, dest);
        return;
    }
    hanoi(n - 1, src, dest, aux);
    printf("Move disk %d from %c to %c\\n", n, src, dest);
    hanoi(n - 1, aux, src, dest);
}

int factTail(int n, int acc) {
    if (n <= 1) return acc;
    return factTail(n - 1, n * acc); // Tail call
}`,
    complexityNote: 'Tower of Hanoi: Time Θ(2ⁿ) · Call Stack Space O(n)',
    rubricPoints: [
      'Write correct recursive hanoi() with base case n == 1',
      'Set up recurrence T(n) = 2T(n-1) + 1 and derive 2^n - 1',
      'Define Tail Recursion accurately',
      'Give a valid tail-recursive C example',
    ],
  },
  {
    id: 'pyq-b-bfs-vs-dfs',
    unit: 4,
    group: 'B',
    marks: 5,
    years: [2016, 2017, 2018, 2019, 2022],
    sourceRef: 'Part 3 · Question 2016–2022 (Graphs)',
    pdfAssetPath: PART_3_PDF,
    topicKey: 'graphs-traversals',
    topicLabel: {
      en: 'Graphs, Adjacency Matrix/List & BFS/DFS',
      bn: 'গ্রাফ, অ্যাডজাসেন্সি ম্যাট্রিক্স/লিস্ট ও BFS/DFS',
      hinglish: 'Graphs, Adjacency Matrix/List aur BFS/DFS',
    },
    lessonId: 'u4-05-graph-bfs-dfs',
    visualizerId: 'graph-bfs',
    prompt: {
      en: 'Compare Breadth-First Search (BFS) and Depth-First Search (DFS) on a graph with V vertices and E edges (data structure used, traversal pattern, time/space complexity for adjacency list vs matrix, and key applications).',
      bn: 'Vটি ভার্টেক্স ও Eটি এজযুক্ত গ্রাফে BFS ও DFS-এর তুলনা করো (ব্যবহৃত ডেটা স্ট্রাকচার, ভিজিট করার ধরন, অ্যাডজাসেন্সি লিস্ট বনাম ম্যাট্রিক্সে সময় জটিলতা এবং প্রধান প্রয়োগ)।',
      hinglish: 'V vertices aur E edges wale graph par BFS aur DFS compare karo (data structure, traversal order, adjacency list vs matrix complexity, aur applications).',
    },
    modelAnswerSummary: {
      en: 'BFS uses a FIFO Queue to explore level by level and finds shortest paths in unweighted graphs. DFS uses a LIFO Stack (or recursion) to plunge deep along branches and is ideal for cycle detection and topological sorting. Both run in O(V + E) with an Adjacency List and O(V²) with an Adjacency Matrix.',
      bn: 'BFS Queue ব্যবহার করে স্তর অনুযায়ী ভিজিট করে (unweighted শর্টেস্ট পাথ)। DFS Stack/রিকার্সন ব্যবহার করে গভীর পর্যন্ত যায় (সাইকেল নির্ণয়, টপোলজিক্যাল সর্ট)। উভয়ের সময় জটিলতা অ্যাডজাসেন্সি লিস্টে O(V + E) এবং ম্যাট্রিক্সে O(V²)।',
      hinglish: 'BFS FIFO Queue se level-by-level chalta hai (unweighted shortest path). DFS Stack/recursion se depth-first jata hai (cycle detection, topological sort). Dono ki time complexity Adjacency List par O(V + E) aur Matrix par O(V²) hai.',
    },
    workedSteps: {
      en: [
        'Data Structure: BFS → Queue (FIFO); DFS → Stack (LIFO) or recursion call stack.',
        'Order: BFS explores all neighbors at distance d before d + 1; DFS explores as far as possible before backtracking.',
        'Time Complexity: O(V + E) using Adjacency List; O(V²) using Adjacency Matrix.',
        'Space Complexity: O(V) for visited array + frontier (BFS width vs DFS depth).',
        'Applications: BFS → shortest path in unweighted graph, level order; DFS → cycle detection, topological sort, connected components.',
      ],
      bn: [
        'ডেটা স্ট্রাকচার: BFS → Queue; DFS → Stack / Recursion।',
        'সময় জটিলতা: Adjacency List-এ O(V + E), Adjacency Matrix-এ O(V²)।',
        'প্রয়োগ: BFS → unweighted শর্টেস্ট পাথ; DFS → সাইকেল নির্ণয়, টপোলজিক্যাল সর্ট।',
      ],
      hinglish: [
        'Data structure: BFS → Queue; DFS → Stack / Recursion.',
        'Time: Adjacency List O(V + E); Adjacency Matrix O(V²).',
        'Applications: BFS → unweighted shortest path; DFS → cycle detection, topological sorting.',
      ],
    },
    complexityNote: 'Adj List: O(V + E) · Adj Matrix: O(V²) · Space: O(V)',
    rubricPoints: [
      'Contrast Queue (BFS) vs Stack/Recursion (DFS)',
      'Contrast level-order vs depth-first backtracking pattern',
      'State O(V + E) for Adjacency List and O(V²) for Adjacency Matrix',
      'Give concrete applications for each traversal',
    ],
  },
  {
    id: 'pyq-b-radix-external-sort',
    unit: 4,
    group: 'B',
    marks: 5,
    years: [2008, 2010, 2012, 2014, 2017, 2018],
    sourceRef: 'Part 3 · Sorting & Hashing (Radix & External Sort)',
    pdfAssetPath: PART_3_PDF,
    topicKey: 'advanced-sorts',
    topicLabel: {
      en: 'Merge Sort, Quick Sort, Heap Sort & Radix Sort',
      bn: 'মার্জ, কুইক, হিপ ও র‍্যাডিক্স সর্ট',
      hinglish: 'Merge, Quick, Heap aur Radix Sort',
    },
    lessonId: 'u4-02-advanced-sorts-comparison',
    prompt: {
      en: 'Differentiate between Internal Sorting and External Sorting. Trace LSD Radix Sort on the array [170, 45, 75, 90, 2, 24] and state its time complexity.',
      bn: 'Internal Sorting ও External Sorting-এর পার্থক্য লেখো। [170, 45, 75, 90, 2, 24] অ্যারেতে LSD Radix Sort ট্রেস করো এবং এর সময় জটিলতা লেখো।',
      hinglish: 'Internal Sorting aur External Sorting mein difference batao. [170, 45, 75, 90, 2, 24] par LSD Radix Sort trace karo aur time complexity likho.',
    },
    modelAnswerSummary: {
      en: 'Internal sorting fits all records inside RAM (e.g., Quick, Insertion, Heap), whereas External sorting processes datasets larger than RAM using disk runs and k-way merge (External Merge Sort). LSD Radix Sort sorts digit-by-digit from least significant digit to most significant digit using a stable pass in O(d·(n + k)) time.',
      bn: 'Internal সর্টিং পুরো ডেটা RAM-এ রেখে কাজ করে, আর External সর্টিং RAM-এর চেয়ে বড় ডেটার জন্য ডিস্ক ও k-way মার্জ ব্যবহার করে। LSD Radix Sort একক, দশক, শতক অঙ্ক ধরে স্ট্যাবল পাসে O(d·(n + k)) সময়ে সর্ট করে।',
      hinglish: 'Internal sorting poora data RAM mein sort karti hai; External sorting RAM se bade data ko disk runs aur multi-way merge se sort karti hai. LSD Radix Sort units → tens → hundreds digit stable passes se O(d·(n + k)) mein sort karta hai.',
    },
    workedSteps: {
      en: [
        'Internal vs External: RAM-resident vs Disk/secondary-storage + multi-way merge.',
        'Pass 1 (Units digit): 170, 90, 2, 24, 45, 75.',
        'Pass 2 (Tens digit — treat 2 as 002): 002, 024, 045, 170, 075, 090.',
        'Pass 3 (Hundreds digit): 002, 024, 045, 075, 090, 170 → [2, 24, 45, 75, 90, 170].',
        'Complexity: O(d · (n + b)) where d = digits (3) and b = base (10).',
      ],
      bn: [
        'পাস ১ (একক অঙ্ক): 170, 90, 2, 24, 45, 75।',
        'পাস ২ (দশক অঙ্ক): 2, 24, 45, 170, 75, 90।',
        'পাস ৩ (শতক অঙ্ক): 2, 24, 45, 75, 90, 170।',
        'সময় জটিলতা: O(d · (n + b))।',
      ],
      hinglish: [
        'Pass 1 (Units): 170, 90, 2, 24, 45, 75.',
        'Pass 2 (Tens): 2, 24, 45, 170, 75, 90.',
        'Pass 3 (Hundreds): 2, 24, 45, 75, 90, 170.',
        'Complexity: O(d · (n + b)) where d = max digits, b = radix (10).',
      ],
    },
    complexityNote: 'Radix Sort: O(d · (n + b)) · Non-comparison · Stable',
    rubricPoints: [
      'Contrast Internal (RAM) vs External (Disk + k-way merge) sorting',
      'Show accurate Units, Tens, and Hundreds passes',
      'State O(d * (n + b)) time complexity and note stability requirement',
    ],
  },

  // ===================== GROUP C (15 MARKS) =====================
  {
    id: 'pyq-c-polynomial-addition-ll',
    unit: 3,
    group: 'C',
    marks: 15,
    years: [2007, 2010, 2012, 2014, 2015, 2016, 2017, 2019, 2022],
    sourceRef: 'Part 1 · Linked Lists (Long Answer #1 Repeat · 2007–2022)',
    pdfAssetPath: PART_1_PDF,
    topicKey: 'polynomial-ll',
    topicLabel: {
      en: 'Polynomial Addition using Linked Lists',
      bn: 'লিঙ্কড লিস্ট দিয়ে বহুপদী যোগ',
      hinglish: 'Linked List se Polynomial Addition',
    },
    lessonId: 'u3-02-sll-ops-linked-stack-queue',
    visualizerId: 'linked-list-traverse',
    prompt: {
      en: 'How is a single-variable polynomial represented using a Singly Linked List? Write a complete C algorithm/function to add two polynomials stored in descending order of exponents, trace it on P1 = 5x³ + 4x² + 2 and P2 = 3x³ + 2x + 1, and analyze its time complexity.',
      bn: 'Singly Linked List ব্যবহার করে একটি বহুপদী (polynomial) কীভাবে উপস্থাপন করা হয়? ঘাতের (exponent) অবরোহী ক্রমে সাজানো দুটি বহুপদী যোগ করার সম্পূর্ণ C ফাংশন লেখো, P1 = 5x³ + 4x² + 2 ও P2 = 3x³ + 2x + 1 ট্রেস করো এবং সময় জটিলতা নির্ণয় করো।',
      hinglish: 'Singly Linked List mein polynomial kaise represent hota hai? Descending exponent order mein do polynomials add karne ka complete C function likho, P1 = 5x³ + 4x² + 2 aur P2 = 3x³ + 2x + 1 trace karo, aur time complexity batao.',
    },
    modelAnswerSummary: {
      en: 'Each node stores (coeff, exp, next) in descending order of exp. Two pointers p1 and p2 traverse both lists in a single linear merge pass: if exp matches, sum coefficients (skip if 0); otherwise copy the higher-exponent term and advance that pointer. Append remaining terms. Time complexity is O(m + n).',
      bn: 'প্রতিটি নোডে (coeff, exp, next) রাখা হয়। p1 ও p2 দুটি পয়েন্টার একসাথে চালিয়ে সমান ঘাতের সহগ যোগ করা হয় এবং বড় ঘাতের পদটি ফলাফলে কপি করা হয়। শেষে অবশিষ্ট পদগুলো যুক্ত হয়। মোট সময় O(m + n)।',
      hinglish: 'Har node mein (coeff, exp, next) store hota hai. Do pointers p1, p2 se linear merge pass chalta hai: equal exp par coeff add karo, warna bada exp copy karke aage badho. Remaining terms copy karo. Time complexity O(m + n).',
    },
    workedSteps: {
      en: [
        'Node struct: struct Term { int coeff; int exp; struct Term *next; };',
        'Maintain tail pointer on result list so every append is O(1).',
        'While p1 && p2: compare p1->exp vs p2->exp (>, <, ==). On ==, append (p1->coeff + p2->coeff, exp) if non-zero.',
        'Copy leftover nodes from whichever list is non-NULL.',
        'Trace: (5+3)x³ = 8x³, copy 4x², copy 2x, (2+1)x⁰ = 3 ⇒ Result = 8x³ + 4x² + 2x + 3.',
        'Time Complexity: O(m + n), Space Complexity: O(m + n) for the result list.',
      ],
      bn: [
        'স্ট্রাক্ট: struct Term { int coeff, exp; struct Term *next; };',
        'ফলাফলের জন্য tail পয়েন্টার রাখলে প্রতিটি ইনসার্ট O(1)।',
        'ট্রেস: (5+3)x³ = 8x³, 4x² কপি, 2x কপি, (2+1) = 3 ⇒ 8x³ + 4x² + 2x + 3।',
        'সময় জটিলতা: O(m + n)।',
      ],
      hinglish: [
        'Struct: struct Term { int coeff, exp; struct Term *next; };',
        'Result list par tail pointer rakhne se append O(1) rehta hai.',
        'Trace: 8x³ + 4x² + 2x + 3.',
        'Time Complexity: O(m + n), Space: O(m + n).',
      ],
    },
    cCodeSolution: `struct Term {
    int coeff, exp;
    struct Term *next;
};

struct Term *appendTerm(struct Term **head, struct Term **tail, int c, int e) {
    if (c == 0) return *tail;
    struct Term *n = (struct Term *)malloc(sizeof(struct Term));
    n->coeff = c; n->exp = e; n->next = NULL;
    if (*head == NULL) *head = *tail = n;
    else { (*tail)->next = n; *tail = n; }
    return *tail;
}

struct Term *addPoly(struct Term *p1, struct Term *p2) {
    struct Term *head = NULL, *tail = NULL;
    while (p1 && p2) {
        if (p1->exp > p2->exp) {
            appendTerm(&head, &tail, p1->coeff, p1->exp);
            p1 = p1->next;
        } else if (p2->exp > p1->exp) {
            appendTerm(&head, &tail, p2->coeff, p2->exp);
            p2 = p2->next;
        } else {
            appendTerm(&head, &tail, p1->coeff + p2->coeff, p1->exp);
            p1 = p1->next;
            p2 = p2->next;
        }
    }
    while (p1) { appendTerm(&head, &tail, p1->coeff, p1->exp); p1 = p1->next; }
    while (p2) { appendTerm(&head, &tail, p2->coeff, p2->exp); p2 = p2->next; }
    return head;
}`,
    complexityNote: 'Time: O(m + n) · Aux Space: O(m + n)',
    rubricPoints: [
      'Define Term node struct (coeff, exp, next)',
      'Handle all 3 exponent comparisons (>, <, ==) + zero-sum skip',
      'Copy remaining terms from both lists after main loop',
      'Trace P1 + P2 accurately to 8x³ + 4x² + 2x + 3',
      'Analyze Time O(m + n) and Space O(m + n)',
    ],
  },
  {
    id: 'pyq-c-infix-to-postfix-full',
    unit: 2,
    group: 'C',
    marks: 15,
    years: [2009, 2010, 2015, 2016, 2017, 2022],
    sourceRef: 'Part 1 · Stacks & Queues + Part 3 · 2016, 2017, 2022 Papers',
    pdfAssetPath: PART_1_PDF,
    topicKey: 'expression-conversion',
    topicLabel: {
      en: 'Infix, Prefix & Postfix Expressions',
      bn: 'ইনফিক্স, প্রিফিক্স ও পোস্টফিক্স এক্সপ্রেশন',
      hinglish: 'Infix, Prefix aur Postfix Expressions',
    },
    lessonId: 'u2-02-infix-to-postfix',
    visualizerId: 'stack-ops',
    prompt: {
      en: 'Write the algorithm to convert an Infix expression to Postfix using a Stack (stating operator precedence and associativity rules, including ^). Convert (A + B) * C - (D - E) / (F + G) step-by-step showing stack contents at each symbol, and explain how to evaluate a postfix expression.',
      bn: 'স্ট্যাক ব্যবহার করে Infix থেকে Postfix রূপান্তরের অ্যালগরিদম লেখো (অপারেটরের অগ্রাধিকার ও অ্যাসোসিয়েটিভিটিসহ)। (A + B) * C - (D - E) / (F + G)-কে প্রতিটি ধাপে স্ট্যাকের অবস্থা দেখিয়ে রূপান্তর করো এবং পোস্টফিক্স মূল্যায়নের পদ্ধতি লেখো।',
      hinglish: 'Stack use karke Infix-to-Postfix conversion algorithm likho (precedence aur associativity rules ke saath). (A + B) * C - (D - E) / (F + G) ko har step par stack state dikha kar convert karo aur postfix evaluation explain karo.',
    },
    modelAnswerSummary: {
      en: 'Operands go straight to output; "(" pushes to stack; ")" pops until "("; an operator pops stack operators of higher precedence (or equal precedence if left-associative, while right-associative ^ does not pop equal ^). Converting (A+B)*C-(D-E)/(F+G) yields AB+C*DE-FG+/-.',
      bn: 'অপার্যান্ড সরাসরি আউটপুটে যায়; "(" স্ট্যাকে পুশ হয়; ")" পেলে "(" পর্যন্ত পপ হয়; অপারেটরের ক্ষেত্রে স্ট্যাকের উচ্চ বা সমান অগ্রাধিকারের (বাম-অ্যাসোসিয়েটিভ) অপারেটর পপ করে তারপর পুশ করতে হয়। উত্তর: AB+C*DE-FG+/-।',
      hinglish: 'Operands seedhe output mein jaate hain; "(" push hota hai; ")" par "(" tak pop karo; operator aane par higher/equal precedence (left-associative) operators pop karo (^ right-associative hai). Final Postfix: AB+C*DE-FG+/-.',
    },
    workedSteps: {
      en: [
        'Precedence: ^ (3, Right-to-Left) > *, /, % (2, Left-to-Right) > +, - (1, Left-to-Right).',
        '(A+B) → output: AB+, stack: []',
        '* C → output: AB+C, stack: [*]',
        '- → pop * (higher prec) ⇒ output: AB+C*, push - ⇒ stack: [-]',
        '(D-E) → output: AB+C*DE-, stack: [-]',
        '/ → push / (higher than -) ⇒ stack: [-, /]',
        '(F+G) → output: AB+C*DE-FG+, stack: [-, /]',
        'End of input → pop / then - ⇒ Final Postfix: AB+C*DE-FG+/-.',
      ],
      bn: [
        'অগ্রাধিকার: ^ (ডান-থেকে-বাম) > *, /, % (বাম-থেকে-ডান) > +, - (বাম-থেকে-ডান)।',
        '(A+B) → AB+; * C → AB+C (স্ট্যাক [*]); - এলে * পপ → AB+C* (স্ট্যাক [-])।',
        '(D-E) → AB+C*DE-; / পুশ → স্ট্যাক [-, /]; (F+G) → AB+C*DE-FG+।',
        'শেষে / ও - পপ → চূড়ান্ত Postfix: AB+C*DE-FG+/-।',
      ],
      hinglish: [
        'Precedence: ^ (Right-to-Left) > *, /, % (Left-to-Right) > +, - (Left-to-Right).',
        '(A+B) → AB+, phir * C → AB+C (stack [*]), phir - aane par * pop → AB+C* (stack [-]).',
        '(D-E) → AB+C*DE-, phir / push (stack [-, /]), phir (F+G) → AB+C*DE-FG+.',
        'End par / aur - pop ⇒ Final Postfix: AB+C*DE-FG+/-.',
      ],
    },
    cCodeSolution: `int prec(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/' || op == '%') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}
// While top != '(' and (prec(top) > prec(c) || (prec(top) == prec(c) && c != '^'))
// pop top to output, then push c.`,
    complexityNote: 'Time: O(n) · Space: O(n)',
    rubricPoints: [
      'State complete Infix-to-Postfix algorithm handling operands, parentheses, operators',
      'Specify precedence table & right-associativity of ^',
      'Show accurate tabular trace yielding AB+C*DE-FG+/-',
      'Explain Postfix evaluation algorithm (operand stack + op1 op op2 order)',
      'State O(n) time and O(n) stack space complexity',
    ],
  },
  {
    id: 'pyq-c-merge-sort-recurrence',
    unit: 4,
    group: 'C',
    marks: 15,
    years: [2007, 2011, 2012, 2013, 2014, 2015, 2017],
    sourceRef: 'Part 3 · Sorting & Hashing (Long Answer · WBUT 2007–2017)',
    pdfAssetPath: PART_3_PDF,
    topicKey: 'advanced-sorts',
    topicLabel: {
      en: 'Merge Sort, Quick Sort, Heap Sort & Radix Sort',
      bn: 'মার্জ, কুইক, হিপ ও র‍্যাডিক্স সর্ট',
      hinglish: 'Merge, Quick, Heap aur Radix Sort',
    },
    lessonId: 'u4-02-advanced-sorts-comparison',
    prompt: {
      en: 'Explain the Divide-and-Conquer Merge Sort algorithm and write its C implementation (mergeSort + merge). Trace Merge Sort on [38, 27, 43, 3, 9, 82, 10] and solve its recurrence T(n) = 2T(n/2) + cn to prove Θ(n log n) time in all cases.',
      bn: 'Divide-and-Conquer Merge Sort অ্যালগরিদম ব্যাখ্যা করো এবং এর C কোড (mergeSort ও merge) লেখো। [38, 27, 43, 3, 9, 82, 10] ট্রেস করো এবং T(n) = 2T(n/2) + cn সমাধান করে প্রমাণ করো যে সব ক্ষেত্রেই সময় জটিলতা Θ(n log n)।',
      hinglish: 'Divide-and-Conquer Merge Sort algorithm explain karo aur C code (mergeSort + merge) likho. [38, 27, 43, 3, 9, 82, 10] trace karo aur T(n) = 2T(n/2) + cn solve karke Θ(n log n) prove karo.',
    },
    modelAnswerSummary: {
      en: 'Merge Sort recursively splits the array into two halves until size 1, then stably merges sorted halves in O(n). Solving T(n) = 2T(n/2) + cn via recursion tree or Master Theorem (a=2, b=2, f(n)=Θ(n) = Θ(n^(log₂2))) yields Θ(n log n) in best, average, and worst cases with O(n) auxiliary space.',
      bn: 'Merge Sort অ্যারেটিকে দুই ভাগে ভাগ করতে করতে একক উপাদানে নামিয়ে আনে এবং পরে O(n) সময়ে স্ট্যাবলভাবে মার্জ করে। মাস্টার থিওরেম বা রিকার্সন ট্রি দিয়ে T(n) = 2T(n/2) + cn = Θ(n log n) (সব ক্ষেত্রেই)।',
      hinglish: 'Merge Sort array ko halves mein divide karta hai aur sorted halves ko O(n) mein stably merge karta hai. Master Theorem (Case 2) ya recursion tree se T(n) = 2T(n/2) + cn = Θ(n log n) milta hai, extra space O(n).',
    },
    workedSteps: {
      en: [
        'Divide: [38,27,43,3] & [9,82,10] → [38,27], [43,3], [9,82], [10].',
        'Merge pairs: [27,38], [3,43], [9,82], [10].',
        'Merge quads: [3,27,38,43] and [9,10,82].',
        'Final merge: [3, 9, 10, 27, 38, 43, 82].',
        'Recurrence: T(n) = 2T(n/2) + cn. Each of the log₂n levels does cn work ⇒ Total = cn·log₂n + n·T(1) = Θ(n log n).',
      ],
      bn: [
        'ভাগ করুন: [38,27,43,3] ও [9,82,10] → একক উপাদান।',
        'মার্জ ধাপ: [27,38], [3,43], [9,82], [10] → [3,27,38,43] ও [9,10,82] → [3,9,10,27,38,43,82]।',
        'রিকার্সন ট্রি: প্রতিটি স্তরে cn কাজ এবং মোট log₂n স্তর ⇒ Θ(n log n)।',
      ],
      hinglish: [
        'Divide: [38,27,43,3] aur [9,82,10] → single elements.',
        'Merge: [27,38], [3,43], [9,82], [10] → [3,27,38,43] & [9,10,82] → [3,9,10,27,38,43,82].',
        'Recurrence: log₂n levels × cn work/level = Θ(n log n).',
      ],
    },
    cCodeSolution: `void merge(int a[], int l, int m, int r) {
    int n1 = m - l + 1, n2 = r - m;
    int L[n1], R[n2];
    for (int i = 0; i < n1; i++) L[i] = a[l + i];
    for (int j = 0; j < n2; j++) R[j] = a[m + 1 + j];
    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2) a[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    while (i < n1) a[k++] = L[i++];
    while (j < n2) a[k++] = R[j++];
}

void mergeSort(int a[], int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m);
    mergeSort(a, m + 1, r);
    merge(a, l, m, r);
}`,
    complexityNote: 'Best/Avg/Worst: Θ(n log n) · Space: O(n) · Stable',
    rubricPoints: [
      'Write correct recursive mergeSort() + linear merge() in C',
      'Show full divide-and-merge trace on [38, 27, 43, 3, 9, 82, 10]',
      'Derive T(n) = 2T(n/2) + cn = Θ(n log n) via Master Theorem or Recursion Tree',
      'Note stability (L[i] <= R[j]) and O(n) auxiliary space',
    ],
  },
  {
    id: 'pyq-c-quicksort-heapsort',
    unit: 4,
    group: 'C',
    marks: 15,
    years: [2007, 2008, 2009, 2010, 2012, 2013, 2015, 2018],
    sourceRef: 'Part 3 · Sorting & Hashing (Quick Sort "SlowSort" & Heap Sort)',
    pdfAssetPath: PART_3_PDF,
    topicKey: 'advanced-sorts',
    topicLabel: {
      en: 'Merge Sort, Quick Sort, Heap Sort & Radix Sort',
      bn: 'মার্জ, কুইক, হিপ ও র‍্যাডিক্স সর্ট',
      hinglish: 'Merge, Quick, Heap aur Radix Sort',
    },
    lessonId: 'u4-02-advanced-sorts-comparison',
    prompt: {
      en: 'Write the Partition and QuickSort algorithms in C. Prove why QuickSort degrades to O(n²) ("SlowSort") on an already-sorted array when choosing the first/last element as pivot, and explain how Heap Sort guarantees O(n log n) worst-case time in-place.',
      bn: 'C-তে Partition ও QuickSort অ্যালগরিদম লেখো। প্রথম বা শেষ উপাদানকে pivot নিলে সাজানো অ্যারেতে QuickSort কেন O(n²) ("SlowSort") হয়ে যায় তা প্রমাণ করো, এবং Heap Sort কীভাবে ইন-প্লেসে সর্বদা O(n log n) নিশ্চিত করে তা ব্যাখ্যা করো।',
      hinglish: 'C mein Partition aur QuickSort likho. First/last pivot lene par already-sorted array mein QuickSort O(n²) ("SlowSort") kyun ho jata hai prove karo, aur Heap Sort in-place O(n log n) worst-case kaise guarantee karta hai batao.',
    },
    modelAnswerSummary: {
      en: 'QuickSort partitions elements around a pivot into ≤ pivot and > pivot. Balanced splits give T(n) = 2T(n/2) + O(n) = O(n log n), while a sorted array with end-pivot produces 0 and n-1 splits: T(n) = T(n-1) + O(n) = O(n²). Heap Sort builds a Max-Heap in O(n) and performs n-1 extract-max heapify operations in O(log n) each ⇒ guaranteed O(n log n) and O(1) space.',
      bn: 'সুষম বিভাজনে QuickSort O(n log n) নেয়, কিন্তু সাজানো অ্যারেতে প্রান্তিক pivot নিলে বিভাজন হয় (0, n-1): T(n) = T(n-1) + cn = O(n²)। অন্যদিকে Heap Sort O(n)-এ Max-Heap বানিয়ে n-1 বার O(log n) heapify চালায়, ফলে সব ক্ষেত্রেই O(n log n) ও O(1) স্পেস নিশ্চিত হয়।',
      hinglish: 'Balanced splits par QuickSort O(n log n) leta hai, par sorted input + end pivot par (0, n-1) split banta hai: T(n) = T(n-1) + cn = O(n²). Heap Sort O(n) mein Max-Heap bana kar n-1 baar O(log n) heapify karta hai ⇒ guaranteed O(n log n), O(1) space.',
    },
    workedSteps: {
      en: [
        'Partition (Lomuto or Hoare): places pivot in its final sorted slot in O(n) time.',
        'Best/Average QuickSort: T(n) = 2T(n/2) + cn = Θ(n log n); fix worst case with randomized or median-of-three pivot.',
        'Worst-case ("SlowSort"): Sorted array + last element pivot ⇒ T(n) = T(n-1) + cn = c(n + (n-1) + ... + 1) = Θ(n²).',
        'Heap Sort Phase 1 (Build-Max-Heap): bottom-up heapify from i = n/2 - 1 down to 0 takes O(n).',
        'Heap Sort Phase 2: swap A[0] with A[i], reduce heap size, heapify(0) takes O(log n) × (n - 1) = O(n log n).',
      ],
      bn: [
        'Partition: pivot-কে সঠিক অবস্থানে বসাতে O(n) সময় লাগে।',
        'Worst-case: T(n) = T(n-1) + cn = Θ(n²)। সমাধান: Randomized বা Median-of-Three pivot।',
        'Heap Sort: Build-Max-Heap O(n) + (n-1) × heapify O(log n) = O(n log n), অতিরিক্ত স্পেস O(1)।',
      ],
      hinglish: [
        'Partition pivot ko final slot mein O(n) mein set karta hai.',
        'Worst case: T(n) = T(n-1) + cn = Θ(n²). Randomized/median-of-3 pivot se ye avoid hota hai.',
        'Heap Sort: Build-Max-Heap O(n) + (n-1) × heapify O(log n) = O(n log n), O(1) extra space.',
      ],
    },
    cCodeSolution: `int partition(int a[], int low, int high) {
    int pivot = a[high], i = low - 1;
    for (int j = low; j < high; j++) {
        if (a[j] <= pivot) {
            i++;
            int tmp = a[i]; a[i] = a[j]; a[j] = tmp;
        }
    }
    int tmp = a[i + 1]; a[i + 1] = a[high]; a[high] = tmp;
    return i + 1;
}

void quickSort(int a[], int low, int high) {
    if (low < high) {
        int p = partition(a, low, high);
        quickSort(a, low, p - 1);
        quickSort(a, p + 1, high);
    }
}`,
    complexityNote: 'QuickSort: Avg O(n log n), Worst O(n²) · HeapSort: All cases O(n log n), Space O(1)',
    rubricPoints: [
      'Write correct partition() and quickSort() functions',
      'Derive worst-case T(n) = T(n-1) + cn = O(n²) on sorted input',
      'Suggest pivot mitigation (median-of-three / randomized)',
      'Explain Build-Max-Heap O(n) + extract-max O(n log n) in-place Heap Sort',
    ],
  },
  {
    id: 'pyq-c-asymptotic-proofs',
    unit: 1,
    group: 'C',
    marks: 15,
    years: [2007, 2010, 2016, 2018, 2022],
    sourceRef: 'Part 1 · Introduction (Asymptotic Notations & Proofs)',
    pdfAssetPath: PART_1_PDF,
    topicKey: 'asymptotic-analysis',
    topicLabel: {
      en: 'Asymptotic Notations & Recurrences',
      bn: 'অ্যাসিম্পটোটিক নোটেশন ও রিকারেন্স',
      hinglish: 'Asymptotic Notations aur Recurrences',
    },
    lessonId: 'u1-03-asymptotic-tradeoff',
    prompt: {
      en: 'Define Big-O (O), Big-Omega (Ω), and Big-Theta (Θ) notations formally with inequalities and growth graphs. Prove formally that f(n) = 3n² + 5n + 2 is Θ(n²), and explain the Time-Space Trade-Off with a DSA example.',
      bn: 'Big-O (O), Big-Omega (Ω) এবং Big-Theta (Θ) নোটেশনের গাণিতিক সংজ্ঞা দাও। প্রমাণ করো যে f(n) = 3n² + 5n + 2 = Θ(n²), এবং একটি DSA উদাহরণসহ Time-Space Trade-Off ব্যাখ্যা করো।',
      hinglish: 'Big-O (O), Big-Omega (Ω) aur Big-Theta (Θ) ki formal definitions aur inequalities likho. Prove karo ki f(n) = 3n² + 5n + 2 = Θ(n²), aur ek DSA example ke saath Time-Space Trade-Off explain karo.',
    },
    modelAnswerSummary: {
      en: 'O(g(n)) gives an asymptotic upper bound (0 ≤ f(n) ≤ c·g(n)), Ω(g(n)) a lower bound (0 ≤ c·g(n) ≤ f(n)), and Θ(g(n)) a tight bound (c₁·g(n) ≤ f(n) ≤ c₂·g(n)) for all n ≥ n₀. For 3n² + 5n + 2, choosing c₁ = 3, c₂ = 10, n₀ = 1 satisfies 3n² ≤ 3n² + 5n + 2 ≤ 10n² ⇒ Θ(n²).',
      bn: 'O(g(n)) হলো ঊর্ধ্বসীমা, Ω(g(n)) নিম্নসীমা এবং Θ(g(n)) সুনির্দিষ্ট উভয় সীমা। 3n² + 5n + 2-এর জন্য c₁ = 3, c₂ = 10, n₀ = 1 ধরলে 3n² ≤ 3n² + 5n + 2 ≤ 10n² সিদ্ধ হয়, তাই এটি Θ(n²)।',
      hinglish: 'O upper bound, Ω lower bound aur Θ tight bound deta hai. 3n² + 5n + 2 ke liye c₁ = 3, c₂ = 10, n₀ = 1 par 3n² ≤ 3n² + 5n + 2 ≤ 10n² hold karta hai ⇒ Θ(n²).',
    },
    workedSteps: {
      en: [
        'Big-O: f(n) = O(g(n)) iff ∃ c > 0, n₀ ≥ 1 such that 0 ≤ f(n) ≤ c·g(n) ∀ n ≥ n₀.',
        'Big-Omega: f(n) = Ω(g(n)) iff ∃ c > 0, n₀ ≥ 1 such that 0 ≤ c·g(n) ≤ f(n) ∀ n ≥ n₀.',
        'Big-Theta: f(n) = Θ(g(n)) iff ∃ c₁, c₂ > 0, n₀ ≥ 1 such that c₁·g(n) ≤ f(n) ≤ c₂·g(n) ∀ n ≥ n₀.',
        'Proof for f(n) = 3n² + 5n + 2: for n ≥ 1, 5n ≤ 5n² and 2 ≤ 2n², so 3n² ≤ f(n) ≤ (3+5+2)n² = 10n² ⇒ c₁ = 3, c₂ = 10, n₀ = 1.',
        'Time-Space Trade-Off: Hashing uses extra O(m) table space to cut search from O(n) to O(1); Merge Sort uses O(n) auxiliary space to guarantee O(n log n) vs in-place O(n²) Insertion Sort.',
      ],
      bn: [
        'O, Ω, Θ-এর তিনটি অসমতা (c, n₀ সহ) সঠিকভাবে লিখুন।',
        'প্রমাণ: n ≥ 1 হলে 3n² ≤ 3n² + 5n + 2 ≤ 10n² (c₁ = 3, c₂ = 10, n₀ = 1) ⇒ Θ(n²)।',
        'Time-Space Trade-Off: হ্যাশ টেবিল অতিরিক্ত মেমোরি নিয়ে সার্চ O(n) থেকে O(1)-এ নামায়।',
      ],
      hinglish: [
        'O, Ω, Θ ki formal inequalities (c, n₀ ke saath) likho.',
        'Proof: n ≥ 1 par 3n² ≤ 3n² + 5n + 2 ≤ 10n² (c₁ = 3, c₂ = 10, n₀ = 1) ⇒ Θ(n²).',
        'Time-Space Trade-Off: Hash table extra space lekar search O(n) se O(1) kar deta hai.',
      ],
    },
    rubricPoints: [
      'Write formal definitions of O, Ω, and Θ with positive constants c and threshold n₀',
      'Prove upper bound (c₂ = 10, n₀ = 1) and lower bound (c₁ = 3, n₀ = 1) for 3n² + 5n + 2',
      'Conclude f(n) = Θ(n²)',
      'Explain Time-Space Trade-Off with a concrete DSA example (Hashing / Merge Sort / Memoization)',
    ],
  },
  {
    id: 'pyq-c-binary-interpolation-search',
    unit: 1,
    group: 'C',
    marks: 15,
    years: [2007, 2011, 2013, 2014, 2017, 2022],
    sourceRef: 'Part 3 · Sorting & Hashing (Searching + Interpolation Search)',
    pdfAssetPath: PART_3_PDF,
    topicKey: 'searching',
    topicLabel: {
      en: 'Linear, Binary & Interpolation Search',
      bn: 'লিনিয়ার, বাইনারি ও ইন্টারপোলেশন সার্চ',
      hinglish: 'Linear, Binary aur Interpolation Search',
    },
    lessonId: 'u1-05-binary-search',
    visualizerId: 'binary-search',
    prompt: {
      en: 'Write iterative and recursive C functions for Binary Search and derive its best, average, and worst-case complexities. Compare Binary Search with Interpolation Search (including the probe formula and when Interpolation Search achieves O(log log n) vs O(n)).',
      bn: 'Binary Search-এর ইটারেটিভ ও রিকার্সিভ C ফাংশন লেখো এবং Best, Average ও Worst-case জটিলতা প্রমাণ করো। প্রোব সূত্রসহ Interpolation Search-এর সাথে তুলনা করো (কখন O(log log n) আর কখন O(n) হয়)।',
      hinglish: 'Binary Search ke iterative aur recursive C functions likho aur best/average/worst complexities derive karo. Probe formula ke saath Interpolation Search se compare karo (kab O(log log n) aur kab O(n) milta hai).',
    },
    modelAnswerSummary: {
      en: 'Binary Search always probes mid = low + (high - low)/2 giving O(1) best and O(log₂ n) average/worst time. Interpolation Search estimates pos = low + ((key - a[low]) × (high - low)) / (a[high] - a[low]), achieving O(log log n) on uniformly distributed sorted data but degrading to O(n) on skewed/exponential distributions.',
      bn: 'Binary Search মধ্যবিন্দু mid = low + (high - low)/2 যাচাই করে (সর্বদা O(log₂ n))। Interpolation Search মানের অনুপাত ধরে অবস্থান অনুমান করে, ফলে সুষম বণ্টনে O(log log n) কিন্তু অসম বণ্টনে O(n) হয়।',
      hinglish: 'Binary Search mid = low + (high - low)/2 check karta hai (O(log₂ n)). Interpolation Search key ke value ke hisaab se position estimate karta hai: uniform distribution par O(log log n), skewed data par O(n).',
    },
    workedSteps: {
      en: [
        'Prerequisite: Array must be sorted and support O(1) random access.',
        'Binary Search recurrence: T(n) = T(n/2) + c ⇒ T(n) = O(log₂ n); Best case O(1) when key == a[mid] on first check.',
        'Space: Iterative O(1); Recursive O(log n) call stack.',
        'Interpolation probe: pos = low + ((key - a[low]) * (high - low)) / (a[high] - a[low]).',
        'Comparison: Interpolation beats Binary Search on large uniformly distributed sorted arrays (O(log log n)), but loses on non-uniform data (worst O(n)).',
      ],
      bn: [
        'পূর্বশর্ত: অ্যারেটি সর্টেড এবং র‍্যান্ডম-অ্যাক্সেসযোগ্য হতে হবে।',
        'Binary Search: T(n) = T(n/2) + c = O(log₂ n); ইটারেটিভ স্পেস O(1), রিকার্সিভ O(log n)।',
        'Interpolation সূত্র: pos = low + ((key - a[low]) * (high - low)) / (a[high] - a[low])।',
      ],
      hinglish: [
        'Precondition: Sorted array with O(1) random access.',
        'Binary Search: T(n) = T(n/2) + c = O(log₂ n); iterative space O(1), recursive O(log n).',
        'Interpolation formula: pos = low + ((key - a[low]) * (high - low)) / (a[high] - a[low]).',
      ],
    },
    cCodeSolution: `int binarySearchIter(int a[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == key) return mid;
        if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int binarySearchRec(int a[], int low, int high, int key) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (a[mid] == key) return mid;
    return (a[mid] < key)
        ? binarySearchRec(a, mid + 1, high, key)
        : binarySearchRec(a, low, mid - 1, key);
}`,
    complexityNote: 'Binary: O(log n) · Interpolation: Avg O(log log n), Worst O(n)',
    rubricPoints: [
      'Write both iterative and recursive Binary Search functions cleanly',
      'Derive O(1) best, O(log₂ n) average/worst, and compare O(1) vs O(log n) space',
      'Write the Interpolation Search position formula',
      'Contrast uniform O(log log n) vs non-uniform O(n) behavior',
    ],
  },
  {
    id: 'pyq-c-linked-stack-circular-queue',
    unit: 2,
    group: 'C',
    marks: 15,
    years: [2009, 2011, 2016, 2017, 2019, 2022],
    sourceRef: 'Part 1 · Stacks & Queues (Long Answers · WBUT 2009–2022)',
    pdfAssetPath: PART_1_PDF,
    topicKey: 'queues-circular-deque',
    topicLabel: {
      en: 'Circular Queue, Priority Queue & Deque',
      bn: 'সার্কুলার কিউ, প্রায়োরিটি কিউ ও ডেক',
      hinglish: 'Circular Queue, Priority Queue aur Deque',
    },
    lessonId: 'u3-02-sll-ops-linked-stack-queue',
    visualizerId: 'circular-queue',
    prompt: {
      en: 'Write complete C functions for (a) Push and Pop in a Linked Stack using dynamic memory allocation, and (b) Enqueue and Dequeue in an array-based Circular Queue of size MAX. Analyze time complexity and overflow/underflow handling for both.',
      bn: 'সম্পূর্ণ C ফাংশন লেখো: (ক) ডায়নামিক মেমোরি ব্যবহার করে Linked Stack-এর Push ও Pop এবং (খ) MAX সাইজের অ্যারে-ভিত্তিক Circular Queue-এর Enqueue ও Dequeue। উভয়ের সময় জটিলতা এবং Overflow/Underflow ব্যাখ্যা করো।',
      hinglish: 'Complete C functions likho: (a) dynamic memory se Linked Stack ke Push/Pop, aur (b) size MAX ke array-based Circular Queue ke Enqueue/Dequeue. Dono ki complexity aur overflow/underflow samjhao.',
    },
    modelAnswerSummary: {
      en: 'Linked Stack pushes and pops at the head (top) in O(1) time without a fixed capacity limit (overflow only if malloc returns NULL). Circular Queue uses front/rear with modulo MAX in O(1) time, checking (rear + 1) % MAX == front for overflow and front == -1 for underflow.',
      bn: 'Linked Stack-এ top (head)-এ O(1) সময়ে Push ও Pop হয় (মেমোরি শেষ না হওয়া পর্যন্ত overflow নেই)। Circular Queue-এ মডুলো MAX দিয়ে O(1) সময়ে Enqueue ও Dequeue চলে।',
      hinglish: 'Linked Stack head (top) par O(1) mein push/pop karta hai (overflow sirf malloc == NULL par). Circular Queue modulo MAX se O(1) mein enqueue/dequeue karta hai.',
    },
    workedSteps: {
      en: [
        'Linked Stack Push: malloc node (if NULL → overflow), n->next = top, top = n.',
        'Linked Stack Pop: if top == NULL → underflow; save val, temp = top, top = top->next, free(temp).',
        'Circular Queue Enqueue: check (rear + 1) % MAX == front; if front == -1 set front = 0; rear = (rear + 1) % MAX; q[rear] = x.',
        'Circular Queue Dequeue: check front == -1; save q[front]; if front == rear reset both to -1 else front = (front + 1) % MAX.',
      ],
      bn: [
        'Linked Stack Push/Pop: top পয়েন্টার আপডেট করে O(1), এবং pop-এ অবশ্যই free() কল করতে হবে।',
        'Circular Queue Enqueue/Dequeue: মডুলো সূত্র এবং শেষ উপাদান মুছলে front = rear = -1 রিসেট।',
      ],
      hinglish: [
        'Linked Stack Push/Pop: top pointer update O(1) mein, aur pop par free() zaroor karo.',
        'Circular Queue Enqueue/Dequeue: modulo formula + single element dequeue par front = rear = -1 reset.',
      ],
    },
    cCodeSolution: `struct Node { int data; struct Node *next; };
struct Node *top = NULL;

void push(int x) {
    struct Node *n = (struct Node *)malloc(sizeof(struct Node));
    if (!n) { printf("Stack Overflow\\n"); return; }
    n->data = x; n->next = top; top = n;
}

int pop(void) {
    if (!top) { printf("Stack Underflow\\n"); return -1; }
    struct Node *tmp = top;
    int val = tmp->data;
    top = top->next;
    free(tmp);
    return val;
}

#define MAX 10
int cq[MAX], front = -1, rear = -1;

void enqueue(int x) {
    if ((rear + 1) % MAX == front) { printf("Queue Overflow\\n"); return; }
    if (front == -1) front = 0;
    rear = (rear + 1) % MAX;
    cq[rear] = x;
}

int dequeue(void) {
    if (front == -1) { printf("Queue Underflow\\n"); return -1; }
    int val = cq[front];
    if (front == rear) front = rear = -1;
    else front = (front + 1) % MAX;
    return val;
}`,
    complexityNote: 'All 4 operations: O(1) time',
    rubricPoints: [
      'Implement Linked Stack push() with malloc NULL check and pop() with free()',
      'Implement Circular Queue enqueue() with full check and modulo wrap',
      'Implement Circular Queue dequeue() with empty check and single-element reset',
      'State O(1) time complexity for all operations',
    ],
  },
  {
    id: 'pyq-c-sll-dll-operations',
    unit: 3,
    group: 'C',
    marks: 15,
    years: [2008, 2011, 2015, 2016, 2018, 2019],
    sourceRef: 'Part 1 · Linked Lists (Insert after X, Delete nth/last, DLL)',
    pdfAssetPath: PART_1_PDF,
    topicKey: 'linked-lists-ops',
    topicLabel: {
      en: 'Singly, Doubly & Circular Linked Lists',
      bn: 'সিঙ্গলি, ডাবলি ও সার্কুলার লিঙ্কড লিস্ট',
      hinglish: 'Singly, Doubly aur Circular Linked Lists',
    },
    lessonId: 'u3-03-header-doubly-circular-ll',
    visualizerId: 'linked-list-traverse',
    prompt: {
      en: 'Write C functions for: (a) Inserting a node after a given key X in a Singly Linked List, (b) Deleting the last node of a Singly Linked List (handling empty and single-node edge cases), and (c) Deleting a given node pointer p from a Doubly Linked List in O(1) time.',
      bn: 'C ফাংশন লেখো: (ক) Singly Linked List-এ নির্দিষ্ট মান X-এর পরে নতুন নোড ইনসার্ট করা, (খ) Singly Linked List-এর শেষ নোড ডিলিট করা (খালি ও একক নোড কেসসহ), এবং (গ) Doubly Linked List থেকে প্রদত্ত নোড পয়েন্টার p-কে O(1) সময়ে ডিলিট করা।',
      hinglish: 'C functions likho: (a) Singly LL mein given key X ke baad node insert karna, (b) Singly LL ka last node delete karna (empty aur 1-node edge cases ke saath), aur (c) Doubly LL se given node pointer p ko O(1) mein delete karna.',
    },
    modelAnswerSummary: {
      en: 'Insert-after-X scans for curr->data == X in O(n) and relinks n->next = curr->next; curr->next = n. Delete-last handles NULL head, 1-node list (free head, set NULL), and multi-node list (stop at curr->next->next == NULL). DLL delete-by-pointer relinks p->prev->next and p->next->prev in O(1) without traversal.',
      bn: 'Insert-after-X লিস্ট খুঁজে curr->next আপডেট করে (O(n))। Delete-last শূন্য ও এক-নোড কেস সামলে দ্বিতীয়-শেষ নোডে থেমে শেষ নোড free করে। DLL-এ পয়েন্টার p দেওয়া থাকলে ট্রাভার্সাল ছাড়াই O(1)-এ দুই পাশের লিঙ্ক জুড়ে p free করা যায়।',
      hinglish: 'Insert-after-X key X dhoondh kar curr ke baad link karta hai. Delete-last empty/single-node handle karke second-last node par rukta hai. DLL mein pointer p diya ho toh bina traversal O(1) mein prev aur next relink karke free(p) kar dete hain.',
    },
    workedSteps: {
      en: [
        '(a) Traverse while curr && curr->data != X; if found, n->next = curr->next; curr->next = n.',
        '(b) If !head return NULL; if !head->next { free(head); return NULL; }; walk to second-last node, free(curr->next), curr->next = NULL.',
        '(c) In DLL: if p->prev != NULL, p->prev->next = p->next else head = p->next; if p->next != NULL, p->next->prev = p->prev; free(p).',
      ],
      bn: [
        '(ক) X খুঁজে পেয়ে n->next = curr->next এবং curr->next = n।',
        '(খ) খালি ও একক নোড কেস চেক করে দ্বিতীয়-শেষ নোডে পৌঁছে শেষ নোড free করুন।',
        '(গ) DLL-এ p->prev এবং p->next যাচাই করে উভয় দিকের লিঙ্ক আপডেট করে free(p) — সময় O(1)।',
      ],
      hinglish: [
        '(a) X milne par n->next = curr->next; curr->next = n.',
        '(b) Empty aur single-node edge cases handle karo, phir curr->next->next == NULL par ruk kar free karo.',
        '(c) DLL mein p->prev aur p->next ke NULL checks ke saath relink karke free(p) — O(1).',
      ],
    },
    cCodeSolution: `void insertAfter(struct Node *head, int key, int val) {
    struct Node *curr = head;
    while (curr && curr->data != key) curr = curr->next;
    if (!curr) return;
    struct Node *n = (struct Node *)malloc(sizeof(struct Node));
    n->data = val; n->next = curr->next; curr->next = n;
}

struct Node *deleteLast(struct Node *head) {
    if (!head) return NULL;
    if (!head->next) { free(head); return NULL; }
    struct Node *curr = head;
    while (curr->next->next) curr = curr->next;
    free(curr->next);
    curr->next = NULL;
    return head;
}

struct DNode { int data; struct DNode *prev, *next; };
struct DNode *deleteDLLNode(struct DNode *head, struct DNode *p) {
    if (!head || !p) return head;
    if (p->prev) p->prev->next = p->next;
    else head = p->next;
    if (p->next) p->next->prev = p->prev;
    free(p);
    return head;
}`,
    complexityNote: '(a) O(n) · (b) O(n) · (c) O(1)',
    rubricPoints: [
      'Implement insertAfter() with key-not-found guard',
      'Implement deleteLast() handling empty, single-node, and general lists + free()',
      'Implement O(1) DLL deletion handling head/tail/middle pointer updates + free()',
      'State time complexities clearly',
    ],
  },
  {
    id: 'pyq-c-avl-rotations-bst-delete',
    unit: 3,
    group: 'C',
    marks: 15,
    years: [2016, 2017, 2018, 2019, 2022],
    sourceRef: 'Part 3 · Question 2016–2022 (Trees, BST & AVL)',
    pdfAssetPath: PART_3_PDF,
    topicKey: 'trees-bst-avl',
    topicLabel: {
      en: 'Binary Trees, BST & AVL Trees',
      bn: 'বাইনারি ট্রি, BST ও AVL ট্রি',
      hinglish: 'Binary Trees, BST aur AVL Trees',
    },
    lessonId: 'u3-06-avl-btree-bplustree',
    visualizerId: 'bst-search',
    prompt: {
      en: 'Define an AVL Tree and Balance Factor. Insert the keys 30, 20, 10, 25, 28 into an initially empty AVL tree showing balance factors and rotations (LL, RR, LR, RL) at each imbalance. Also explain the 3 cases of node deletion in a Binary Search Tree (BST).',
      bn: 'AVL ট্রি ও Balance Factor-এর সংজ্ঞা দাও। খালি AVL ট্রিতে 30, 20, 10, 25, 28 ক্রমান্বয়ে ইনসার্ট করো এবং প্রতিটি ভারসাম্যহীনতায় Balance Factor ও রোটেশন (LL, LR ইত্যাদি) দেখাও। BST-তে নোড ডিলিট করার ৩টি কেস ব্যাখ্যা করো।',
      hinglish: 'AVL Tree aur Balance Factor define karo. Empty AVL tree mein 30, 20, 10, 25, 28 insert karke har imbalance par balance factors aur rotations dikhao. BST deletion ke 3 cases bhi samjhao.',
    },
    modelAnswerSummary: {
      en: 'An AVL tree is a height-balanced BST where every node’s Balance Factor BF = height(left) - height(right) ∈ {-1, 0, +1}. Inserting 30, 20, 10 triggers an LL Right Rotation around 30 (root becomes 20); inserting 25, 28 triggers an LR double rotation at 30 (Left at 25, Right at 30). BST deletion handles 0-child (leaf), 1-child (bypass), and 2-children (replace with inorder successor/predecessor).',
      bn: 'AVL ট্রিতে প্রতিটি নোডের Balance Factor = h(left) - h(right) ∈ {-1, 0, +1}। 30, 20, 10 ইনসার্টে LL (Right Rotation) হয়ে রুট হয় 20; এরপর 25, 28 ইনসার্টে 30-এ LR (ডাবল রোটেশন) হয়। BST ডিলিশনের ৩টি কেস: ০ সন্তান, ১ সন্তান এবং ২ সন্তান (inorder successor দিয়ে প্রতিস্থাপন)।',
      hinglish: 'AVL tree mein har node ka Balance Factor h(left) - h(right) ∈ {-1, 0, +1} rehta hai. 30, 20, 10 par LL Right Rotation (root 20); 25, 28 par 30 par LR double rotation hota hai. BST deletion ke 3 cases: leaf, 1 child, 2 children (inorder successor).',
    },
    workedSteps: {
      en: [
        'Insert 30 (BF=0) → Insert 20 (30: +1) → Insert 10 (30: +2 ⇒ LL imbalance) → Single Right Rotation at 30 ⇒ 20 is root (left 10, right 30).',
        'Insert 25 (left of 30; 30: +1, 20: -1 — balanced).',
        'Insert 28 (right of 25; 30: +2, 25: -1 ⇒ LR imbalance at 30).',
        'Apply LR rotation: Left Rotate at 25 (28 moves up, 25 becomes left child), then Right Rotate at 30 (28 becomes right child of 20, with left 25 and right 30).',
        'BST Deletion 3 cases: (1) Leaf → remove directly; (2) One child → link parent directly to that child; (3) Two children → copy inorder successor (smallest in right subtree) and delete successor.',
      ],
      bn: [
        '30, 20, 10 ইনসার্টে 30-এ BF = +2 (LL) → Right Rotation → রুট 20 (বামে 10, ডানে 30)।',
        '25 ও 28 ইনসার্টে 30-এ BF = +2, 25-এ BF = -1 (LR) → প্রথমে 25-এ Left Rotation, পরে 30-এ Right Rotation → 20-এর ডানে 28 (বামে 25, ডানে 30)।',
        'BST ডিলিশন: (১) পাতা নোড সরাসরি মুছুন, (২) ১ সন্তান হলে প্যারেন্টের সাথে জুড়ুন, (৩) ২ সন্তান হলে inorder successor দিয়ে প্রতিস্থাপন করুন।',
      ],
      hinglish: [
        '30, 20, 10 insert par 30 par LL imbalance (+2) → Right Rotate → root 20 (left 10, right 30).',
        '25, 28 insert par 30 par LR imbalance (+2, child -1) → Left Rotate(25) + Right Rotate(30) → 20 ka right 28 (left 25, right 30).',
        'BST Delete: Case 1 Leaf, Case 2 Single child bypass, Case 3 Two children → replace with inorder successor.',
      ],
    },
    complexityNote: 'AVL Search/Insert/Delete: O(log n) worst-case',
    rubricPoints: [
      'Define AVL Tree and Balance Factor ∈ {-1, 0, +1}',
      'Show LL rotation on 30, 20, 10 → root 20',
      'Show LR double rotation on 25, 28 → subtree 28(25, 30)',
      'Explain all 3 BST deletion cases (0, 1, and 2 children)',
    ],
  },
  {
    id: 'pyq-c-hashing-methods-comparison',
    unit: 4,
    group: 'C',
    marks: 15,
    years: [2008, 2014, 2015, 2017, 2018, 2019],
    sourceRef: 'Part 3 · Sorting & Hashing (Long Answers · Hashing & Probing)',
    pdfAssetPath: PART_3_PDF,
    topicKey: 'hashing-collisions',
    topicLabel: {
      en: 'Hashing, Load Factor & Collision Resolution',
      bn: 'হ্যাশিং, লোড ফ্যাক্টর ও কলিশন সমাধান',
      hinglish: 'Hashing, Load Factor aur Collision Resolution',
    },
    lessonId: 'u4-03-hashing',
    visualizerId: 'hash-linear-probing',
    prompt: {
      en: 'Explain three popular Hash Functions (Division/Modulo, Mid-Square, and Folding) with examples and explain why a prime table size m is preferred for Division hashing. Compare Open Addressing (Linear Probing, Quadratic Probing, Double Hashing) vs Separate Chaining.',
      bn: 'তিনটি জনপ্রিয় Hash Function (Division, Mid-Square এবং Folding) উদাহরণসহ ব্যাখ্যা করো এবং Division হ্যাশিং-এ মৌলিক (prime) টেবিল সাইজ m কেন ভালো তা বলো। Open Addressing (Linear, Quadratic, Double Hashing) বনাম Separate Chaining তুলনা করো।',
      hinglish: 'Teen popular Hash Functions (Division, Mid-Square, Folding) examples ke saath samjhao aur Division hashing mein prime table size m kyun prefer hota hai batao. Open Addressing (Linear, Quadratic, Double Hashing) vs Separate Chaining compare karo.',
    },
    modelAnswerSummary: {
      en: 'Division uses h(k) = k mod m (prime m avoids sharing common factors with structured keys); Mid-Square squares k and extracts middle digits; Folding splits k into equal parts and sums them. Open Addressing stores all keys inside the table (α ≤ 1, good cache locality, needs tombstones on delete), whereas Separate Chaining uses per-slot linked lists (handles α > 1, easy deletion, no clustering).',
      bn: 'Division: k mod m (মৌলিক m নিলে সাধারণ উৎপাদক এড়ানো যায়); Mid-Square: k²-এর মাঝের অঙ্ক নেওয়া; Folding: কী-কে সমান অংশে ভেঙে যোগ করা। Open Addressing-এ সব কী টেবিলের ভেতরে থাকে (α ≤ 1), আর Chaining-এ প্রতিটি স্লটে লিঙ্কড লিস্ট থাকে (ডিলিট সহজ, ক্লাস্টারিং নেই)।',
      hinglish: 'Division: k mod m (prime m patterns/common factors avoid karta hai); Mid-Square: k² ke middle digits; Folding: key ke chunks jodna. Open Addressing table ke andar store karta hai (α ≤ 1), Separate Chaining per-slot linked lists use karta hai (no clustering, easy delete).',
    },
    workedSteps: {
      en: [
        'Division: h(k) = k mod m. Choosing prime m (not close to a power of 2 or 10) reduces collisions when keys share common factors.',
        'Mid-Square: e.g., k = 123 ⇒ k² = 15129 ⇒ take middle 2 digits = 51.',
        'Folding: split k = 123456 into 123 + 456 = 579 (mod m).',
        'Open Addressing: Linear (h+i) suffers primary clustering; Quadratic (h+i²) suffers secondary clustering; Double Hashing (h₁(k) + i·h₂(k)) eliminates both.',
        'Separate Chaining vs Open Addressing: compare load factor limit (α > 1 vs α ≤ 1), deletion (simple unlink vs tombstone), and extra pointer memory.',
      ],
      bn: [
        'Division (k mod m + prime m-এর কারণ), Mid-Square (123²=15129 → 51), Folding (123+456=579)।',
        'Open Addressing: Linear (প্রাইমারি ক্লাস্টারিং), Quadratic (সেকেন্ডারি ক্লাস্টারিং), Double Hashing (উভয়ই দূর করে)।',
        'Chaining বনাম Open Addressing: α সীমা, ডিলিশন, মেমোরি ওভারহেড তুলনা।',
      ],
      hinglish: [
        'Division (k mod m + prime m reason), Mid-Square (123²=15129 → 51), Folding (123+456=579).',
        'Open Addressing: Linear (primary clustering), Quadratic (secondary clustering), Double Hashing (best probe spread).',
        'Chaining vs Open Addressing: α limit, deletion simplicity, extra pointer overhead.',
      ],
    },
    complexityNote: 'Average Search/Insert: O(1) · Worst-case (all collide): O(n)',
    rubricPoints: [
      'Explain Division, Mid-Square, and Folding hash functions with numeric examples',
      'Explain why prime table size m reduces systematic collisions',
      'Contrast Linear Probing, Quadratic Probing, and Double Hashing',
      'Compare Open Addressing vs Separate Chaining (load factor, clustering, deletion, space)',
    ],
  },
];
