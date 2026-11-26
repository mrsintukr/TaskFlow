import { PyqQuestion } from '../types/pyq';

const PART_2_PDF = '/assets/aistudio/DSA_PART2_6a48ce8b.pdf' as const;

export const PYQ_PART2_GROUP_A: PyqQuestion[] = [
  // =========================================================================
  // UNIT 3 — TREES (MAKAUT ORGANIZER PART 2, pp. DSA-52 to DSA-55)
  // =========================================================================
  {
    id: 'pyq-a-threaded-right-null',
    unit: 3,
    group: 'A',
    marks: 1,
    years: [2007, 2016],
    sourceRef: 'Part 2, p. DSA-53 · Trees Q1 (WBUT 2007, 2016)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'trees-bst-avl',
    topicLabel: {
      en: 'Binary Trees, BST & AVL Trees',
      bn: 'বাইনারি ট্রি, BST ও AVL ট্রি',
      hinglish: 'Binary Trees, BST aur AVL Trees',
    },
    lessonId: 'u3-04-trees-binary-threaded',
    prompt: {
      en: 'If a binary tree is threaded for in-order traversal, a right NULL link of any node is replaced by the address of its:',
      bn: 'কোনো বাইনারি ট্রি in-order ট্রাভার্সালের জন্য threaded হলে, যেকোনো নোডের ডানদিকের NULL লিংকটি কার ঠিকানা দিয়ে প্রতিস্থাপিত হয়?',
      hinglish: 'Agar ek binary tree in-order traversal ke liye threaded hai, toh kisi node ka right NULL link kiske address se replace hota hai?',
    },
    options: [
      { label: 'a', text: 'Inorder successor' },
      { label: 'b', text: 'Inorder predecessor' },
      { label: 'c', text: 'Root node' },
      { label: 'd', text: 'Own address' },
    ],
    correctOptionIndex: 0,
    modelAnswerSummary: {
      en: 'In an in-order threaded binary tree, a right NULL pointer is replaced by a thread pointing to the node’s in-order successor (while a left NULL pointer points to its in-order predecessor).',
      bn: 'In-order threaded বাইনারি ট্রিতে ডানদিকের NULL পয়েন্টার নোডটির in-order successor-কে এবং বামদিকের NULL পয়েন্টার in-order predecessor-কে নির্দেশ করে।',
      hinglish: 'In-order threaded binary tree mein right NULL link node ke in-order successor ko point karta hai (aur left NULL link in-order predecessor ko).',
    },
    workedSteps: {
      en: [
        'A standard binary tree with n nodes wastes n + 1 NULL pointers.',
        'Threading replaces each right NULL link with a thread to the node’s in-order successor so traversal works in O(1) extra space without a stack or recursion.',
      ],
      bn: [
        'n নোডযুক্ত সাধারণ বাইনারি ট্রিতে n + 1 টি NULL পয়েন্টার নষ্ট হয়।',
        'ডান NULL লিংকে in-order successor-এর ঠিকানা রাখলে স্ট্যাক বা রিকার্সন ছাড়াই O(1) অতিরিক্ত মেমোরিতে ট্রাভার্স করা যায়।',
      ],
      hinglish: [
        'Normal binary tree mein n nodes par n + 1 NULL pointers waste hote hain.',
        'Right NULL link mein in-order successor ka thread rakhne se stack ya recursion ke bina O(1) extra space mein traversal ho jata hai.',
      ],
    },
    rubricPoints: [
      'Identify right NULL link → in-order successor',
      'Distinguish from left NULL link → in-order predecessor',
    ],
  },
  {
    id: 'pyq-a-array-bt-parent-index',
    unit: 3,
    group: 'A',
    marks: 1,
    years: [2010, 2014],
    sourceRef: 'Part 2, p. DSA-53 · Trees Q5 (WBUT 2010, 2014)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'trees-bst-avl',
    topicLabel: {
      en: 'Binary Trees, BST & AVL Trees',
      bn: 'বাইনারি ট্রি, BST ও AVL ট্রি',
      hinglish: 'Binary Trees, BST aur AVL Trees',
    },
    lessonId: 'u3-04-trees-binary-threaded',
    prompt: {
      en: 'In 1-based array representation of a binary tree (root at index 1), if the index of a child node is 6, what is the index of its parent node?',
      bn: '1-based অ্যারে রিপ্রেজেন্টেশনে (রুট ইনডেক্স 1-এ থাকলে) কোনো চাইল্ড নোডের ইনডেক্স 6 হলে তার প্যারেন্ট নোডের ইনডেক্স কত?',
      hinglish: 'Binary tree ke 1-based array representation (root index 1 par) mein agar child node ka index 6 hai, toh uske parent node ka index kya hoga?',
    },
    options: [
      { label: 'a', text: '2' },
      { label: 'b', text: '3' },
      { label: 'c', text: '4' },
      { label: 'd', text: '5' },
    ],
    correctOptionIndex: 1,
    modelAnswerSummary: {
      en: 'In standard 1-based binary tree array indexing (root at 1, children of i at 2i and 2i + 1), the parent of node i is at floor(i / 2) = floor(6 / 2) = 3. (In 0-based indexing it would be floor((6 - 1) / 2) = 2 — never 5.)',
      bn: '1-based বাইনারি ট্রি অ্যারে ইনডেক্সিং-এ i নোডের প্যারেন্ট থাকে floor(i / 2)-এ। তাই ইনডেক্স 6-এর প্যারেন্ট floor(6 / 2) = 3। (0-based হলে floor((6-1)/2) = 2 হতো, কিন্তু কখনোই 5 নয়।)',
      hinglish: '1-based binary tree array mein parent(i) = floor(i / 2) hota hai, isliye index 6 ka parent = floor(6 / 2) = 3 hoga. (0-based mein floor((6-1)/2) = 2 hota hai — 5 kabhi nahi.)',
    },
    workedSteps: {
      en: [
        '1-based indexing formulas: Left child = 2i, Right child = 2i + 1, Parent = floor(i / 2).',
        'For child index i = 6: Parent = floor(6 / 2) = 3 (node 6 is the left child of node 3).',
        'Sanity check for 0-based indexing: Parent = floor((6 - 1) / 2) = 2. Under no valid indexing is parent equal to 5.',
      ],
      bn: [
        '1-based সূত্র: বাম সন্তান = 2i, ডান সন্তান = 2i + 1, প্যারেন্ট = floor(i / 2)।',
        'i = 6 হলে প্যারেন্ট = floor(6 / 2) = 3 (নোড 6 হলো নোড 3-এর বাম সন্তান)।',
        '0-based ধরলেও প্যারেন্ট 2 হয়; কোনো পদ্ধতিতেই 5 নয়।',
      ],
      hinglish: [
        '1-based formula: Left = 2i, Right = 2i + 1, Parent = floor(i / 2).',
        'i = 6 ke liye Parent = floor(6 / 2) = 3 (6, node 3 ka left child hai).',
        '0-based mein bhi parent 2 aata hai; kisi bhi convention mein 5 nahi aata.',
      ],
    },
    organizerCorrection: {
      citation: 'Part 2, p. DSA-53 · Trees Q5 (WBUT 2010, 2014)',
      printedAnswer: {
        en: '(d) 5 (also misprints "parent node" as "present node")',
        bn: '(d) 5 (এবং "parent node"-এর বদলে "present node" ছাপা হয়েছে)',
        hinglish: '(d) 5 (aur "parent node" ko "present node" print kar diya hai)',
      },
      verifiedAnswer: {
        en: '(b) 3 (1-based: floor(6/2) = 3)',
        bn: '(b) 3 (1-based: floor(6/2) = 3)',
        hinglish: '(b) 3 (1-based: floor(6/2) = 3)',
      },
      explanation: {
        en: 'The Organizer both misspells "parent" as "present" and prints (d) 5, which is wrong under every binary tree indexing convention. With 1-based indexing (standard in MAKAUT), floor(6/2) = 3.',
        bn: 'Organizer-এ "parent"-কে "present" ছাপা হয়েছে এবং উত্তর (d) 5 দেওয়া আছে, যা সব নিয়ম অনুযায়ী ভুল। MAKAUT-এর 1-based নিয়মে সঠিক উত্তর floor(6/2) = 3।',
        hinglish: 'Organizer mein "parent" ko "present" likha hai aur answer (d) 5 print kiya hai, jo har indexing rule ke hisaab se galat hai. Standard 1-based indexing mein floor(6/2) = 3 sahi hai.',
      },
    },
    rubricPoints: ['Apply parent(i) = floor(i / 2) for 1-based array binary tree', 'Verify parent(6) = 3'],
  },
  {
    id: 'pyq-a-binary-tree-catalan-4',
    unit: 3,
    group: 'A',
    marks: 1,
    years: [2014],
    sourceRef: 'Part 2, p. DSA-54 · Trees Q10 (WBUT 2014)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'trees-bst-avl',
    topicLabel: {
      en: 'Binary Trees, BST & AVL Trees',
      bn: 'বাইনারি ট্রি, BST ও AVL ট্রি',
      hinglish: 'Binary Trees, BST aur AVL Trees',
    },
    lessonId: 'u3-04-trees-binary-threaded',
    prompt: {
      en: 'How many structurally distinct (unlabeled) binary trees can be formed with 4 nodes?',
      bn: '৪টি unlabeled নোড দিয়ে মোট কতগুলি ভিন্ন গঠনের বাইনারি ট্রি তৈরি করা যায়?',
      hinglish: '4 unlabeled nodes se kitne structurally distinct binary trees banaye ja sakte hain?',
    },
    options: [
      { label: 'a', text: '13' },
      { label: 'b', text: '12' },
      { label: 'c', text: '14' },
      { label: 'd', text: '15' },
    ],
    correctOptionIndex: 2,
    modelAnswerSummary: {
      en: 'The number of structurally distinct binary trees with n nodes is the n-th Catalan number C_n = (1 / (n + 1)) * C(2n, n). For n = 4: C_4 = (1/5) * C(8, 4) = 70 / 5 = 14.',
      bn: 'nটি নোডযুক্ত ভিন্ন গঠনের বাইনারি ট্রির সংখ্যা n-তম Catalan সংখ্যা C_n = (1/(n+1)) * (2n choose n)। n = 4 হলে C_4 = 70 / 5 = 14।',
      hinglish: 'n nodes wale distinct binary trees ki count n-th Catalan number C_n = (1/(n+1)) * C(2n, n) hoti hai. n = 4 ke liye C_4 = 70 / 5 = 14.',
    },
    workedSteps: {
      en: [
        'Catalan formula: C_n = (2n)! / ((n + 1)! · n!).',
        'Substitute n = 4: C_4 = 8! / (5! · 4!) = (8 × 7 × 6) / (4 × 3 × 2 × 1) = 336 / 24 = 14.',
        'Note: If nodes are labeled with 4 distinct keys (e.g., A, B, C, D), multiply by n! = 4! ⇒ 14 × 24 = 336 trees.',
      ],
      bn: [
        'Catalan সূত্র: C_n = (2n)! / ((n + 1)! · n!)।',
        'n = 4 বসিয়ে: C_4 = 8! / (5! · 4!) = 336 / 24 = 14।',
      ],
      hinglish: [
        'Catalan formula: C_n = (2n)! / ((n + 1)! · n!).',
        'n = 4 rakhne par: C_4 = 8! / (5! · 4!) = 336 / 24 = 14.',
      ],
    },
    rubricPoints: ['Use Catalan number C_n = (1/(n+1)) * C(2n, n)', 'Compute C_4 = 14'],
  },
  {
    id: 'pyq-a-preorder-inorder-to-postorder',
    unit: 3,
    group: 'A',
    marks: 1,
    years: [2014],
    sourceRef: 'Part 2, p. DSA-54 · Trees Q11 (WBUT 2014)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'trees-bst-avl',
    topicLabel: {
      en: 'Binary Trees, BST & AVL Trees',
      bn: 'বাইনারি ট্রি, BST ও AVL ট্রি',
      hinglish: 'Binary Trees, BST aur AVL Trees',
    },
    lessonId: 'u3-04-trees-binary-threaded',
    prompt: {
      en: 'If the Inorder traversal of a binary tree is D, B, F, E, G, H, A, C and its Preorder traversal is A, B, D, E, F, G, H, C, what is its Postorder traversal?',
      bn: 'কোনো বাইনারি ট্রির Inorder D, B, F, E, G, H, A, C এবং Preorder A, B, D, E, F, G, H, C হলে, Postorder ট্রাভার্সাল কোনটি?',
      hinglish: 'Agar binary tree ka Inorder D, B, F, E, G, H, A, C aur Preorder A, B, D, E, F, G, H, C hai, toh Postorder kya hoga?',
    },
    options: [
      { label: 'a', text: 'D, F, G, A, B, C, H, E' },
      { label: 'b', text: 'F, H, D, G, E, B, C, A' },
      { label: 'c', text: 'C, G, H, F, E, D, B, A' },
      { label: 'd', text: 'D, F, H, G, E, B, C, A' },
    ],
    correctOptionIndex: 3,
    modelAnswerSummary: {
      en: 'Root is A (first in Preorder), splitting Inorder into left {D, B, F, E, G, H} and right {C}. Recursively, B has left D and right E; E has left F and right G; G has right H. Postorder (Left-Right-Root) gives D, F, H, G, E, B, C, A.',
      bn: 'Preorder-এর প্রথম উপাদান A হলো রুট। Inorder ভাগ হয় বামে {D, B, F, E, G, H} এবং ডানে {C}। এরপর B-এর বামে D, ডানে E; E-এর বামে F, ডানে G; G-এর ডানে H। Postorder (L-R-Root) হয় D, F, H, G, E, B, C, A।',
      hinglish: 'Preorder se root A milta hai, jo Inorder ko left {D, B, F, E, G, H} aur right {C} mein split karta hai. B ke children (D, E), E ke (F, G), aur G ka right child H. Postorder: D, F, H, G, E, B, C, A.',
    },
    workedSteps: {
      en: [
        'Preorder starts with A ⇒ A is root. In Inorder: left = {D, B, F, E, G, H}, right = {C}.',
        'Next in Preorder is B ⇒ B is left child of A. In {D, B, F, E, G, H}: left(B) = {D}, right(B) = {F, E, G, H}.',
        'Next in Preorder is D (leaf), then E ⇒ E is right child of B with left(E) = {F} and right(E) = {G, H}.',
        'Next in Preorder is G, then H ⇒ H is right child of G. Postorder (L-R-Root): D, F, H, G, E, B, C, A.',
      ],
      bn: [
        'রুট A: বামে {D, B, F, E, G, H}, ডানে {C}।',
        'বাম সাবট্রির রুট B: বামে D, ডানে {F, E, G, H}।',
        'E-এর বামে F এবং ডানে G; G-এর ডানে H।',
        'Postorder (Left-Right-Root): D, F, H, G, E, B, C, A।',
      ],
      hinglish: [
        'Root A: left {D, B, F, E, G, H}, right {C}.',
        'Left subtree root B: left D, right {F, E, G, H}.',
        'E ka left F aur right G; G ka right child H.',
        'Postorder (Left-Right-Root): D, F, H, G, E, B, C, A.',
      ],
    },
    rubricPoints: ['Reconstruct tree from Preorder + Inorder', 'Output Postorder D, F, H, G, E, B, C, A'],
  },
  {
    id: 'pyq-a-bt-leaf-degree2',
    unit: 3,
    group: 'A',
    marks: 1,
    years: [2015],
    sourceRef: 'Part 2, p. DSA-54 · Trees Q13 (WBUT 2015)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'trees-bst-avl',
    topicLabel: {
      en: 'Binary Trees, BST & AVL Trees',
      bn: 'বাইনারি ট্রি, BST ও AVL ট্রি',
      hinglish: 'Binary Trees, BST aur AVL Trees',
    },
    lessonId: 'u3-04-trees-binary-threaded',
    prompt: {
      en: 'A non-empty binary tree has n leaf nodes (degree 0). How many nodes of degree 2 does this binary tree have?',
      bn: 'একটি অ-শূন্য বাইনারি ট্রিতে nটি পাতা নোড (degree 0) থাকলে, ওই ট্রিতে degree 2 বিশিষ্ট নোডের সংখ্যা কত?',
      hinglish: 'Ek non-empty binary tree mein n leaf nodes (degree 0) hain. Is tree mein degree 2 wale kitne nodes honge?',
    },
    options: [
      { label: 'a', text: 'log n' },
      { label: 'b', text: 'n - 1' },
      { label: 'c', text: 'n' },
      { label: 'd', text: 'Cannot be determined' },
    ],
    correctOptionIndex: 1,
    modelAnswerSummary: {
      en: 'By the fundamental binary tree identity n_0 = n_2 + 1, the number of degree-2 nodes is always exactly n_2 = n_0 - 1 = n - 1, independent of how many degree-1 nodes exist.',
      bn: 'বাইনারি ট্রির মৌলিক সূত্র n_0 = n_2 + 1 অনুযায়ী, degree-2 নোডের সংখ্যা সর্বদা n_2 = n_0 - 1 = n - 1 হয় (degree-1 নোডের সংখ্যার ওপর নির্ভর করে না)।',
      hinglish: 'Binary tree ke theorem n_0 = n_2 + 1 ke hisaab se degree-2 nodes hamesha n_2 = n_0 - 1 = n - 1 hote hain, chahe degree-1 nodes kitne bhi hon.',
    },
    workedSteps: {
      en: [
        'Total nodes: N = n_0 + n_1 + n_2.',
        'Total edges: E = N - 1, and summing child pointers gives E = 0·n_0 + 1·n_1 + 2·n_2 = n_1 + 2n_2.',
        'Equating N = E + 1: n_0 + n_1 + n_2 = n_1 + 2n_2 + 1 ⇒ n_0 = n_2 + 1 ⇒ n_2 = n - 1.',
      ],
      bn: [
        'মোট নোড N = n_0 + n_1 + n_2 এবং মোট এজ E = N - 1 = n_1 + 2n_2।',
        'সমান করে পাই: n_0 + n_1 + n_2 = n_1 + 2n_2 + 1 ⇒ n_2 = n_0 - 1 = n - 1।',
      ],
      hinglish: [
        'Total nodes N = n_0 + n_1 + n_2 aur total edges E = N - 1 = n_1 + 2n_2.',
        'Equate karo: n_0 + n_1 + n_2 = n_1 + 2n_2 + 1 ⇒ n_2 = n_0 - 1 = n - 1.',
      ],
    },
    organizerCorrection: {
      citation: 'Part 2, p. DSA-54 · Trees Q13 (WBUT 2015)',
      printedAnswer: {
        en: '(d) cannot be said',
        bn: '(d) cannot be said',
        hinglish: '(d) cannot be said',
      },
      verifiedAnswer: {
        en: '(b) n - 1',
        bn: '(b) n - 1',
        hinglish: '(b) n - 1',
      },
      explanation: {
        en: 'The Organizer contradicts itself! On p. DSA-54 it prints "(d) cannot be said", yet on p. DSA-91 (Long Answer Q15(b)) the exact same book proves n_0 = n_2 + 1, which directly gives n_2 = n - 1.',
        bn: 'বইটি নিজের সাথেই বিরোধিতা করেছে! DSA-54 পাতায় "(d) cannot be said" ছাপা আছে, অথচ DSA-91 পাতায় (Long Q15b) একই বই প্রমাণ করেছে n_0 = n_2 + 1, অর্থাৎ n_2 = n - 1।',
        hinglish: 'Organizer khud ko contradict karta hai! Page DSA-54 par "(d) cannot be said" print hai, jabki page DSA-91 (Long Q15b) par wahi book prove karti hai ki n_0 = n_2 + 1, yani n_2 = n - 1.',
      },
    },
    rubricPoints: ['Use n_0 = n_2 + 1 binary tree identity', 'Conclude n_2 = n - 1'],
  },
  {
    id: 'pyq-a-full-bt-nonleaf-nodes',
    unit: 3,
    group: 'A',
    marks: 1,
    years: [2019],
    sourceRef: 'Part 2, p. DSA-54 · Trees Q19 (WBUT 2019)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'trees-bst-avl',
    topicLabel: {
      en: 'Binary Trees, BST & AVL Trees',
      bn: 'বাইনারি ট্রি, BST ও AVL ট্রি',
      hinglish: 'Binary Trees, BST aur AVL Trees',
    },
    lessonId: 'u3-04-trees-binary-threaded',
    prompt: {
      en: 'A full (strictly) binary tree with n non-leaf (internal) nodes contains how many total nodes?',
      bn: 'nটি non-leaf (অভ্যন্তরীণ) নোডযুক্ত একটি Full (Strictly) Binary Tree-তে মোট কতগুলি নোড থাকে?',
      hinglish: 'n non-leaf (internal) nodes wale ek Full (Strictly) Binary Tree mein total kitne nodes hote hain?',
    },
    options: [
      { label: 'a', text: 'log 2n nodes' },
      { label: 'b', text: 'n + 1 nodes' },
      { label: 'c', text: '2n nodes' },
      { label: 'd', text: '2n + 1 nodes' },
    ],
    correctOptionIndex: 3,
    modelAnswerSummary: {
      en: 'In a full (strict) binary tree, every non-leaf node has degree 2 (so n_1 = 0 and n_2 = n). Since leaves n_0 = n_2 + 1 = n + 1, total nodes = n_0 + n_2 = (n + 1) + n = 2n + 1.',
      bn: 'Full (Strict) Binary Tree-তে প্রতিটি non-leaf নোডের ২টি সন্তান থাকে (n_1 = 0, n_2 = n)। তাই পাতা নোড n_0 = n + 1 এবং মোট নোড = n + (n + 1) = 2n + 1।',
      hinglish: 'Full binary tree mein har non-leaf node ke 2 children hote hain (n_1 = 0, n_2 = n). Leaves n_0 = n + 1 honge, toh total nodes = n + (n + 1) = 2n + 1.',
    },
    workedSteps: {
      en: [
        'Full/strict binary tree ⇒ no degree-1 nodes (n_1 = 0), so all n internal nodes have degree 2 (n_2 = n).',
        'Number of leaf nodes n_0 = n_2 + 1 = n + 1.',
        'Total nodes = n_0 + n_2 = (n + 1) + n = 2n + 1.',
      ],
      bn: [
        'Full binary tree ⇒ n_1 = 0, n_2 = n।',
        'পাতা নোড n_0 = n + 1 ⇒ মোট নোড = 2n + 1।',
      ],
      hinglish: [
        'Full binary tree ⇒ n_1 = 0 aur n_2 = n.',
        'Leaves n_0 = n + 1 ⇒ total nodes = 2n + 1.',
      ],
    },
    rubricPoints: ['Note n_1 = 0 in full binary tree', 'Derive total = n + (n + 1) = 2n + 1'],
  },

  // =========================================================================
  // UNIT 4 — GRAPHS (MAKAUT ORGANIZER PART 2, pp. DSA-95 to DSA-97)
  // =========================================================================
  {
    id: 'pyq-a-graph-articulation-point',
    unit: 4,
    group: 'A',
    marks: 1,
    years: [2007],
    sourceRef: 'Part 2, p. DSA-95 · Graphs Q1 (WBUT 2007)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'graphs-traversals',
    topicLabel: {
      en: 'Graphs, Adjacency Matrix/List & BFS/DFS',
      bn: 'গ্রাফ, অ্যাডজাসেন্সি ম্যাট্রিক্স/লিস্ট ও BFS/DFS',
      hinglish: 'Graphs, Adjacency Matrix/List aur BFS/DFS',
    },
    lessonId: 'u4-04-graphs-representations',
    prompt: {
      en: 'A vertex in a connected undirected graph whose removal (along with its incident edges) disconnects the graph is called:',
      bn: 'কোনো সংযুক্ত গ্রাফ থেকে যে ভার্টেক্সটি সরিয়ে দিলে গ্রাফটি বিচ্ছিন্ন (disconnected) হয়ে যায়, তাকে কী বলে?',
      hinglish: 'Connected graph mein jis vertex ko remove karne par graph disconnected ho jata hai, use kya kehte hain?',
    },
    options: [
      { label: 'a', text: 'Pendant vertex' },
      { label: 'b', text: 'Bridge' },
      { label: 'c', text: 'Articulation point (cut vertex)' },
      { label: 'd', text: 'Colored vertex' },
    ],
    correctOptionIndex: 2,
    modelAnswerSummary: {
      en: 'A vertex whose removal increases the number of connected components is an articulation point (cut vertex). An edge with the same property is called a bridge (cut edge).',
      bn: 'যে ভার্টেক্স সরিয়ে দিলে গ্রাফ বিচ্ছিন্ন হয় তা Articulation Point (cut vertex)। একই বৈশিষ্ট্যসম্পন্ন এজকে Bridge বলা হয়।',
      hinglish: 'Jis vertex ko hatane se graph disconnect ho jaye use Articulation Point (cut vertex) kehte hain; agar edge hatane se ho toh use Bridge kehte hain.',
    },
    workedSteps: {
      en: [
        'Articulation point (cut vertex): removing this vertex disconnects the graph.',
        'Bridge (cut edge): removing this edge disconnects the graph.',
        'Pendant vertex: a vertex with degree 1.',
      ],
      bn: [
        'Articulation point: ভার্টেক্স সরালে গ্রাফ বিচ্ছিন্ন হয়।',
        'Bridge: এজ সরালে গ্রাফ বিচ্ছিন্ন হয়। Pendant: degree 1 ভার্টেক্স।',
      ],
      hinglish: [
        'Articulation point: vertex hatane par disconnect.',
        'Bridge: edge hatane par disconnect. Pendant: degree 1 vertex.',
      ],
    },
    rubricPoints: ['Identify Articulation point (cut vertex)', 'Contrast with Bridge (edge) and Pendant vertex (degree 1)'],
  },
  {
    id: 'pyq-a-complete-digraph-5-edges',
    unit: 4,
    group: 'A',
    marks: 1,
    years: [2011],
    sourceRef: 'Part 2, p. DSA-96 · Graphs Q11 (WBUT 2011)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'graphs-traversals',
    topicLabel: {
      en: 'Graphs, Adjacency Matrix/List & BFS/DFS',
      bn: 'গ্রাফ, অ্যাডজাসেন্সি ম্যাট্রিক্স/লিস্ট ও BFS/DFS',
      hinglish: 'Graphs, Adjacency Matrix/List aur BFS/DFS',
    },
    lessonId: 'u4-04-graphs-representations',
    prompt: {
      en: 'A complete directed graph (without self-loops) of 5 nodes has how many directed edges?',
      bn: '৫টি নোডযুক্ত একটি Complete Directed Graph-এ (self-loop ছাড়া) মোট কতগুলি ডিরেক্টেড এজ থাকে?',
      hinglish: '5 nodes wale ek Complete Directed Graph (bina self-loop ke) mein kitne directed edges hote hain?',
    },
    options: [
      { label: 'a', text: '5' },
      { label: 'b', text: '10' },
      { label: 'c', text: '20' },
      { label: 'd', text: '25' },
    ],
    correctOptionIndex: 2,
    modelAnswerSummary: {
      en: 'In a complete directed graph without self-loops, every pair of distinct vertices (u, v) has BOTH directed edges u → v and v → u, giving n(n - 1) = 5 × 4 = 20 edges (not 10, which is for an undirected complete graph).',
      bn: 'Self-loop ছাড়া Complete Directed Graph-এ প্রতিটি জোড়া ভার্টেক্সের মাঝে উভয় দিকে এজ থাকে। তাই মোট এজ = n(n - 1) = 5 × 4 = 20 (undirected হলে 10 হতো)।',
      hinglish: 'Complete directed graph (without self-loops) mein har distinct pair ke beech dono taraf edge hota hai: n(n - 1) = 5 × 4 = 20 edges (10 sirf undirected K_5 mein hota hai).',
    },
    workedSteps: {
      en: [
        'Undirected complete graph K_n: n(n - 1) / 2 = (5 × 4) / 2 = 10 edges.',
        'Directed complete graph (no self-loops): each of the 5 vertices has out-degree 4 ⇒ n(n - 1) = 5 × 4 = 20 directed edges.',
        'If self-loops were also included, total would be n² = 25.',
      ],
      bn: [
        'Undirected K_5: n(n-1)/2 = 10টি এজ।',
        'Complete Directed Graph (self-loop ছাড়া): n(n-1) = 5 × 4 = 20টি এজ।',
      ],
      hinglish: [
        'Undirected K_5: n(n-1)/2 = 10 edges.',
        'Complete Directed Graph (no self-loops): n(n-1) = 5 × 4 = 20 edges.',
      ],
    },
    organizerCorrection: {
      citation: 'Part 2, p. DSA-96 · Graphs Q11 (WBUT 2011)',
      printedAnswer: {
        en: '(b) 10',
        bn: '(b) 10',
        hinglish: '(b) 10',
      },
      verifiedAnswer: {
        en: '(c) 20',
        bn: '(c) 20',
        hinglish: '(c) 20',
      },
      explanation: {
        en: 'The Organizer mistakenly applies the undirected formula n(n-1)/2 = 10 to a directed graph. For a complete directed graph without self-loops, each pair has two oppositely directed edges: n(n-1) = 5 × 4 = 20.',
        bn: 'Organizer-এ ভুল করে Undirected গ্রাফের সূত্র n(n-1)/2 = 10 ব্যবহার করা হয়েছে। Complete Directed গ্রাফে সঠিক সংখ্যা n(n-1) = 20।',
        hinglish: 'Organizer ne galti se undirected formula n(n-1)/2 = 10 laga diya. Complete directed graph mein har pair ke 2 directed edges hote hain: n(n-1) = 20.',
      },
    },
    rubricPoints: ['Use n(n - 1) for complete directed graph without self-loops', 'Compute 5 × 4 = 20'],
  },
  {
    id: 'pyq-a-graph-sum-of-degrees-handshaking',
    unit: 4,
    group: 'A',
    marks: 1,
    years: [2017],
    sourceRef: 'Part 2, p. DSA-97 · Graphs Q15 (WBUT 2017)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'graphs-traversals',
    topicLabel: {
      en: 'Graphs, Adjacency Matrix/List & BFS/DFS',
      bn: 'গ্রাফ, অ্যাডজাসেন্সি ম্যাট্রিক্স/লিস্ট ও BFS/DFS',
      hinglish: 'Graphs, Adjacency Matrix/List aur BFS/DFS',
    },
    lessonId: 'u4-04-graphs-representations',
    prompt: {
      en: 'In the WBUT 2017 6-vertex undirected graph containing 9 ordinary edges and 1 self-loop at vertex 6 (10 edges total), what is the sum of the degrees of all vertices?',
      bn: 'WBUT 2017-এর ৬-ভার্টেক্সযুক্ত undirected গ্রাফে ৯টি সাধারণ এজ এবং ভার্টেক্স ৬-এ ১টি self-loop (মোট ১০টি এজ) থাকলে, সব ভার্টেক্সের ডিগ্রির সমষ্টি কত?',
      hinglish: 'WBUT 2017 ke 6-vertex undirected graph mein 9 normal edges aur vertex 6 par 1 self-loop (total 10 edges) hain. Sab vertices ki degrees ka sum kitna hoga?',
    },
    options: [
      { label: 'a', text: '19' },
      { label: 'b', text: '20' },
      { label: 'c', text: '5' },
      { label: 'd', text: 'None of these' },
    ],
    correctOptionIndex: 1,
    modelAnswerSummary: {
      en: 'By the Handshaking Lemma, ∑deg(v) = 2|E| is ALWAYS EVEN (each ordinary edge adds 2 across its endpoints, and each self-loop contributes 2 to its vertex). With 10 edges total, ∑deg(v) = 2 × 10 = 20 — never an odd number like 19.',
      bn: 'Handshaking Lemma অনুযায়ী ∑deg(v) = 2|E| সর্বদা জোড় সংখ্যা (প্রতিটি self-loop ডিগ্রিতে ২ যোগ করে)। মোট ১০টি এজ থাকায় সমষ্টি 2 × 10 = 20 — কখনোই বিজোড় সংখ্যা 19 হতে পারে না।',
      hinglish: 'Handshaking Lemma ke hisaab se ∑deg(v) = 2|E| hamesha EVEN hota hai (self-loop bhi degree mein +2 add karta hai). 10 edges ke liye sum = 2 × 10 = 20 — 19 (odd) kabhi possible nahi.',
    },
    workedSteps: {
      en: [
        'Handshaking Lemma: ∑_{v ∈ V} deg(v) = 2 · |E| (always even).',
        'A self-loop at vertex 6 adds 2 to deg(6) because both endpoints of the loop meet vertex 6.',
        'Count edges in the WBUT 2017 figure: 9 non-loop edges + 1 self-loop = 10 edges ⇒ ∑deg(v) = 2 × 10 = 20.',
      ],
      bn: [
        'Handshaking Lemma: ∑deg(v) = 2|E| (সর্বদা জোড়)।',
        'Self-loop ভার্টেক্সের ডিগ্রিতে ২ যোগ করে।',
        '৯টি সাধারণ এজ + ১টি self-loop = ১০টি এজ ⇒ ডিগ্রির যোগফল 2 × 10 = 20।',
      ],
      hinglish: [
        'Handshaking Lemma: ∑deg(v) = 2|E| (hamesha even).',
        'Self-loop apne vertex ki degree mein 2 add karta hai.',
        '9 normal edges + 1 self-loop = 10 edges ⇒ sum of degrees = 2 × 10 = 20.',
      ],
    },
    organizerCorrection: {
      citation: 'Part 2, p. DSA-97 · Graphs Q15 (WBUT 2017)',
      printedAnswer: {
        en: '(a) 19',
        bn: '(a) 19',
        hinglish: '(a) 19',
      },
      verifiedAnswer: {
        en: '(b) 20',
        bn: '(b) 20',
        hinglish: '(b) 20',
      },
      explanation: {
        en: '19 is mathematically impossible! The Organizer counted the self-loop as degree +1 instead of +2, violating the Handshaking Lemma (∑deg(v) = 2|E|, always even) — which the same Organizer proves on p. DSA-107!',
        bn: '19 গাণিতিকভাবে অসম্ভব! Organizer-এ self-loop-কে ২-এর বদলে ১ ধরা হয়েছে, যা Handshaking Lemma (ডিগ্রির সমষ্টি সর্বদা জোড়)-এর বিরোধী — অথচ p. DSA-107-এ বইটি নিজেই এটি প্রমাণ করেছে।',
        hinglish: '19 mathematically impossible hai! Organizer ne self-loop ko +2 ki jagah +1 gin liya, jisse Handshaking Lemma (sum always even) toot gaya — jabki page DSA-107 par wahi book isey prove karti hai.',
      },
    },
    rubricPoints: ['Apply Handshaking Lemma ∑deg(v) = 2|E|', 'Count self-loop as +2 to vertex degree ⇒ 20'],
  },
  {
    id: 'pyq-a-graph-path-definition',
    unit: 4,
    group: 'A',
    marks: 1,
    years: [2017],
    sourceRef: 'Part 2, p. DSA-97 · Graphs Q17 (WBUT 2017)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'graphs-traversals',
    topicLabel: {
      en: 'Graphs, Adjacency Matrix/List & BFS/DFS',
      bn: 'গ্রাফ, অ্যাডজাসেন্সি ম্যাট্রিক্স/লিস্ট ও BFS/DFS',
      hinglish: 'Graphs, Adjacency Matrix/List aur BFS/DFS',
    },
    lessonId: 'u4-04-graphs-representations',
    prompt: {
      en: 'In standard graph theory terminology, a (simple) Path is defined as:',
      bn: 'গ্রাফ থিওরির প্রচলিত সংজ্ঞা অনুযায়ী, একটি (simple) Path কাকে বলে?',
      hinglish: 'Graph theory ki standard definition ke hisaab se ek (simple) Path kya hota hai?',
    },
    options: [
      { label: 'a', text: 'A closed walk with no vertex repetition' },
      { label: 'b', text: 'An open walk with no vertex repetition' },
      { label: 'c', text: 'An open walk with no edge repetition' },
      { label: 'd', text: 'A closed walk with no edge repetition' },
    ],
    correctOptionIndex: 1,
    modelAnswerSummary: {
      en: 'An open walk with no vertex repetition is a Path (which automatically guarantees no edge repetition). An open walk with no edge repetition (where vertices may repeat) is a Trail, not a Path.',
      bn: 'কোনো ভার্টেক্স পুনরাবৃত্তি না হলে সেই open walk-কে Path বলে (এতে এজও পুনরাবৃত্তি হয় না)। শুধু এজ পুনরাবৃত্তি না হলে তাকে Trail বলে, Path নয়।',
      hinglish: 'Open walk jisme koi vertex repeat na ho use Path kehte hain (isliye edges bhi repeat nahi hote). Sirf edge repetition na hone par use Trail kehte hain, Path nahi.',
    },
    workedSteps: {
      en: [
        'Walk: alternating sequence of vertices and edges (both vertices & edges may repeat).',
        'Trail: open walk with no repeated edges (vertices may repeat).',
        'Path: open walk with no repeated vertices (automatically no repeated edges).',
        'Cycle: closed walk with no repeated vertices except start = end.',
      ],
      bn: [
        'Trail: open walk যেখানে এজ পুনরাবৃত্তি হয় না।',
        'Path: open walk যেখানে কোনো ভার্টেক্স পুনরাবৃত্তি হয় না।',
        'Cycle: closed walk যেখানে শুরু ও শেষ ছাড়া অন্য কোনো ভার্টেক্স পুনরাবৃত্তি হয় না।',
      ],
      hinglish: [
        'Trail: open walk with no repeated edges.',
        'Path: open walk with no repeated vertices.',
        'Cycle: closed walk with no repeated internal vertices.',
      ],
    },
    organizerCorrection: {
      citation: 'Part 2, p. DSA-97 · Graphs Q17 (WBUT 2017)',
      printedAnswer: {
        en: '(c) an open walk with no edge repetition',
        bn: '(c) an open walk with no edge repetition',
        hinglish: '(c) an open walk with no edge repetition',
      },
      verifiedAnswer: {
        en: '(b) an open walk with no vertex repetition',
        bn: '(b) an open walk with no vertex repetition',
        hinglish: '(b) an open walk with no vertex repetition',
      },
      explanation: {
        en: 'Option (c) defines a Trail (edges distinct, vertices may repeat, like a figure-8 walk). A Path requires no vertex repetition — option (b).',
        bn: 'অপশন (c) আসলে Trail-এর সংজ্ঞা (এতে ভার্টেক্স পুনরাবৃত্তি হতে পারে)। Path-এর সঠিক সংজ্ঞা হলো অপশন (b) — কোনো ভার্টেক্স পুনরাবৃত্তি হবে না।',
        hinglish: 'Option (c) Trail ki definition hai (jisme vertex repeat ho sakta hai). Path ke liye vertex repetition allowed nahi hota, isliye option (b) correct hai.',
      },
    },
    rubricPoints: ['Distinguish Path (no vertex repetition) from Trail (no edge repetition)'],
  },
];
