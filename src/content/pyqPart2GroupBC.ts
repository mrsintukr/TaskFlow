import { PyqQuestion } from '../types/pyq';

const PART_2_PDF = '/assets/aistudio/DSA_PART2_6a48ce8b.pdf' as const;

export const PYQ_PART2_GROUP_BC: PyqQuestion[] = [
  // =========================================================================
  // GROUP B (5-MARK SHORT ANSWERS) — PART 2 (TREES & GRAPHS)
  // =========================================================================
  {
    id: 'pyq-b-btree-vs-bplustree',
    unit: 3,
    group: 'B',
    marks: 5,
    years: [2016, 2022],
    sourceRef: 'Part 2, pp. DSA-60, 65–66 · Trees Short Q10 & Q17 (WBUT 2016, 2022)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'btree-bplustree',
    topicLabel: {
      en: 'B-Trees & B+ Trees',
      bn: 'B-ট্রি ও B+ ট্রি',
      hinglish: 'B-Trees aur B+ Trees',
    },
    lessonId: 'u3-06-avl-btree-bplustree',
    prompt: {
      en: '(a) Differentiate between a B-Tree and a B+ Tree (data pointers, leaf linking, sequential range search, key redundancy, height, and applications). (b) Does a B-Tree grow at its leaves or at its root? When is node merging required during deletion?',
      bn: '(ক) B-Tree এবং B+ Tree-এর মধ্যে পার্থক্য লেখো (ডেটা পয়েন্টার, পাতার লিংকড লিস্ট, সিকোয়েন্সিয়াল সার্চ, কী পুনরাবৃত্তি, উচ্চতা ও প্রয়োগ)। (খ) B-Tree কি পাতায় বাড়ে না রুটে বাড়ে? ডিলিশনের সময় কখন নোড মার্জ করতে হয়?',
      hinglish: '(a) B-Tree aur B+ Tree ke beech difference likho (data pointers, leaf linked list, sequential range search, key redundancy, height, applications). (b) B-Tree leaves par grow karta hai ya root par? Deletion mein node merge kab zaroori hota hai?',
    },
    modelAnswerSummary: {
      en: 'In a B-Tree, both internal and leaf nodes hold data pointers and keys appear once; in a B+ Tree, all data pointers live in leaves which are linked as a sequential list (making range queries fast and internal branching factor higher, so height is smaller). A B-Tree grows upward at the root (bottom-up splits preserve balance); deletion merges nodes when removing a key causes underflow below ceil(m/2) - 1 keys and neither sibling can lend a key.',
      bn: 'B-Tree-তে অভ্যন্তরীণ ও পাতা উভয় নোডেই ডেটা পয়েন্টার থাকে এবং প্রতিটি কী একবারই থাকে। B+ Tree-তে সব ডেটা পয়েন্টার শুধু পাতায় থাকে এবং পাতাগুলো লিংকড লিস্টে যুক্ত থাকায় রেঞ্জ সার্চ দ্রুত হয় ও উচ্চতা কম হয়। B-Tree রুট থেকে উপরের দিকে (bottom-up) বাড়ে; ডিলিশনে কোনো নোডের কী সংখ্যা ন্যূনতম সীমার নিচে (underflow) নামলে ও পাশের নোড থেকে ধার নেওয়া না গেলে মার্জ করতে হয়।',
      hinglish: 'B-Tree mein internal aur leaf dono nodes mein data pointers hote hain aur keys repeat nahi hoti; B+ Tree mein saare data pointers leaves mein hote hain aur leaves linked list se jude hote hain (fast range queries, higher fan-out, chhoti height). B-Tree root par bottom-up grow karta hai; deletion mein underflow hone par (aur sibling se borrow na ho sake) nodes merge kiye jaate hain.',
    },
    workedSteps: {
      en: [
        'Data Pointers: B-Tree stores records/data pointers in both internal and leaf nodes; B+ Tree stores data pointers ONLY in leaf nodes (internal nodes store routing keys only).',
        'Key Redundancy: B-Tree has no duplicate keys; B+ Tree duplicates internal routing keys in the leaf level.',
        'Leaf Linking & Range Queries: B-Tree leaves are not linked (slow range scans); B+ Tree leaves form a sorted linked list (O(log_m n + k) range scan).',
        'Branching Factor & Height: Without data pointers in internal nodes, B+ Tree packs more keys per disk block ⇒ higher fan-out and smaller height than B-Tree.',
        'Growth & Deletion: New keys enter leaves, but tree height only increases when the root splits (grows at the root, bottom-up). During deletion, if a node drops below ceil(m/2) - 1 keys (underflow) and adjacent siblings cannot spare a key, merge with a sibling and pull down the separator key.',
      ],
      bn: [
        'ডেটা পয়েন্টার: B-Tree-তে অভ্যন্তরীণ ও পাতা উভয় নোডে; B+ Tree-তে কেবল পাতা নোডে।',
        'পাতার সংযোগ: B+ Tree-তে পাতাগুলো লিংকড লিস্টে যুক্ত থাকায় সিকোয়েন্সিয়াল ও রেঞ্জ সার্চ খুব দ্রুত হয়।',
        'উচ্চতা: B+ Tree-র অভ্যন্তরীণ নোডে বেশি কী ধরে, তাই উচ্চতা কম হয় (ডেটাবেস ইনডেক্সিংয়ে আদর্শ)।',
        'বৃদ্ধি ও মার্জ: রুট স্প্লিট হলে B-Tree উপরের দিকে (রুট থেকে) বাড়ে; ডিলিশনে আন্ডারফ্লো হলে ও সিবলিং থেকে ধার না গেলে নোড মার্জ করা হয়।',
      ],
      hinglish: [
        'Data pointers: B-Tree mein internal + leaf dono mein; B+ Tree mein sirf leaf nodes mein.',
        'Sequential access: B+ Tree leaves linked list mein connected hote hain ⇒ fast range scans.',
        'Height: B+ Tree internal nodes mein zyada keys fit hoti hain ⇒ chhoti height (DBMS indexing mein ideal).',
        'Growth & Merge: B-Tree root split se bottom-up grow karta hai; deletion par underflow (keys < ceil(m/2) - 1) hone aur borrow fail hone par merge karte hain.',
      ],
    },
    complexityNote: 'Search / Insert / Delete: O(log_m n) disk I/Os',
    rubricPoints: [
      'Compare data pointers, key duplication, leaf linked list, sequential access, and height',
      'State that B-Tree grows bottom-up at the root (never uneven leaf growth)',
      'Explain underflow condition during deletion requiring node merge',
    ],
  },
  {
    id: 'pyq-b-threaded-bt-inorder',
    unit: 3,
    group: 'B',
    marks: 5,
    years: [2008, 2011, 2018],
    sourceRef: 'Part 2, pp. DSA-55, 67–68 · Trees Short Q2 & Long Q3(a) (WBUT 2008, 2011, 2018)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'trees-bst-avl',
    topicLabel: {
      en: 'Binary Trees, BST & AVL Trees',
      bn: 'বাইনারি ট্রি, BST ও AVL ট্রি',
      hinglish: 'Binary Trees, BST aur AVL Trees',
    },
    lessonId: 'u3-04-trees-binary-threaded',
    prompt: {
      en: 'What is a Threaded Binary Tree and why is it used? Show the C node structure with thread flags and write an algorithm/C function for non-recursive in-order traversal of a right-threaded binary tree.',
      bn: 'Threaded Binary Tree কী এবং কেন ব্যবহার করা হয়? থ্রেড ফ্ল্যাগসহ C নোড স্ট্রাকচার দেখাও এবং একটি right-threaded বাইনারি ট্রির non-recursive in-order ট্রাভার্সাল অ্যালগরিদম/C ফাংশন লেখো।',
      hinglish: 'Threaded Binary Tree kya hota hai aur kyun use karte hain? Thread flag ke saath C node structure dikhao aur right-threaded binary tree ke non-recursive in-order traversal ka algorithm/C function likho.',
    },
    modelAnswerSummary: {
      en: 'A Threaded Binary Tree replaces wasted NULL child pointers (n + 1 NULL links in an n-node tree) with threads pointing to in-order predecessors/successors, enabling O(n) time and O(1) auxiliary space traversal without recursion or an explicit stack. A boolean flag (rthread) distinguishes a real right child from a right thread.',
      bn: 'n নোডের বাইনারি ট্রিতে n + 1 টি NULL লিংক নষ্ট হয়। Threaded Binary Tree সেই NULL লিংকের বদলে in-order predecessor/successor-এর ঠিকানা (thread) রাখে, ফলে স্ট্যাক বা রিকার্সন ছাড়াই O(1) অতিরিক্ত মেমোরিতে ট্রাভার্সাল সম্ভব হয়। rthread ফ্ল্যাগ দিয়ে আসল চাইল্ড ও থ্রেড আলাদা করা হয়।',
      hinglish: 'Threaded Binary Tree wasted n + 1 NULL links ko in-order predecessor/successor threads se replace karta hai, jisse bina stack ya recursion ke O(n) time aur O(1) extra space mein traversal ho jata hai. rthread flag real child aur thread mein farq batata hai.',
    },
    workedSteps: {
      en: [
        'Define Threaded Binary Tree: right NULL → in-order successor (right-threaded); left NULL → in-order predecessor (double-threaded).',
        'Include integer/bool flag `rthread` (1 = thread to successor, 0 = normal right child) to prevent infinite loops.',
        'Start at `cur = leftmost(root)` (follow `cur->left` while non-NULL).',
        'Loop while `cur != NULL`: print `cur->data`; if `cur->rthread == 1`, follow thread `cur = cur->right`; else move to `leftmost(cur->right)`.',
      ],
      bn: [
        'সংজ্ঞা: ডান NULL → in-order successor (right-threaded); বাম NULL → in-order predecessor।',
        '`rthread` ফ্ল্যাগ রাখুন (1 হলে থ্রেড, 0 হলে আসল ডান চাইল্ড)।',
        'প্রথমে সবচেয়ে বামের নোডে যান (`leftmost(root)`), প্রিন্ট করুন। `rthread == 1` হলে সরাসরি থ্রেড ধরে successor-এ যান; নতুবা ডান সাবট্রির `leftmost`-এ যান।',
      ],
      hinglish: [
        'Definition: right NULL → in-order successor; left NULL → in-order predecessor.',
        '`rthread` flag rakho (1 = thread, 0 = normal right child).',
        'Start `cur = leftmost(root)`. Print karo; agar `cur->rthread == 1` toh directly `cur = cur->right` follow karo, warna `leftmost(cur->right)` par jao.',
      ],
    },
    complexityNote: 'Time: O(n) · Extra Space: O(1) (no stack / recursion)',
    cCodeSolution: `struct TNode {
    int data;
    struct TNode *left;
    struct TNode *right;
    int rthread; // 1 if right is a thread to inorder successor, 0 if real child
};

struct TNode* leftmost(struct TNode *node) {
    if (node == NULL) return NULL;
    while (node->left != NULL)
        node = node->left;
    return node;
}

void inorderThreaded(struct TNode *root) {
    struct TNode *cur = leftmost(root);
    while (cur != NULL) {
        printf("%d ", cur->data);
        if (cur->rthread)
            cur = cur->right;          // Follow thread directly to successor
        else
            cur = leftmost(cur->right); // Go to leftmost node of right subtree
    }
}`,
    rubricPoints: [
      'Define Threaded Binary Tree and explain O(1) space advantage over stack/recursion',
      'Include rthread flag in node structure to distinguish thread vs child pointer',
      'Write correct leftmost() + non-recursive loop following threads and right subtrees',
    ],
  },
  {
    id: 'pyq-b-bt-leaf-degree2-proof',
    unit: 3,
    group: 'B',
    marks: 5,
    years: [2014, 2019],
    sourceRef: 'Part 2, pp. DSA-59, 91–92 · Trees Short Q8 & Long Q15(b) (WBUT 2014, 2019)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'trees-bst-avl',
    topicLabel: {
      en: 'Binary Trees, BST & AVL Trees',
      bn: 'বাইনারি ট্রি, BST ও AVL ট্রি',
      hinglish: 'Binary Trees, BST aur AVL Trees',
    },
    lessonId: 'u3-04-trees-binary-threaded',
    prompt: {
      en: 'Prove both binary tree properties: (a) For any non-empty binary tree, if n_0 is the number of leaf nodes and n_2 is the number of nodes of degree 2, then n_0 = n_2 + 1. (b) The maximum number of nodes in a binary tree of depth k (levels 0 to k - 1) is 2^k - 1.',
      bn: 'বাইনারি ট্রির দুটি ধর্ম প্রমাণ করো: (ক) যেকোনো অ-শূন্য বাইনারি ট্রিতে পাতা নোড n_0 এবং degree-2 নোড n_2 হলে n_0 = n_2 + 1। (খ) k গভীরতার (লেভেল 0 থেকে k - 1) বাইনারি ট্রিতে সর্বোচ্চ নোড সংখ্যা 2^k - 1।',
      hinglish: 'Dono binary tree theorems prove karo: (a) Kisi bhi non-empty binary tree mein agar n_0 leaves aur n_2 degree-2 nodes hain, toh n_0 = n_2 + 1. (b) Depth k (levels 0 se k - 1) ke binary tree mein maximum nodes 2^k - 1 hote hain.',
    },
    modelAnswerSummary: {
      en: 'Part (a): Total nodes N = n_0 + n_1 + n_2, while total edges E = N - 1 and also E = 0·n_0 + 1·n_1 + 2·n_2; equating gives n_0 + n_1 + n_2 = n_1 + 2n_2 + 1 ⇒ n_0 = n_2 + 1. Part (b): Level i holds at most 2^i nodes; summing the geometric series from i = 0 to k - 1 gives (2^k - 1) / (2 - 1) = 2^k - 1.',
      bn: 'অংশ (ক): মোট নোড N = n_0 + n_1 + n_2 এবং মোট এজ E = N - 1 = n_1 + 2n_2; সমান করে পাই n_0 = n_2 + 1। অংশ (খ): লেভেল i-তে সর্বোচ্চ 2^i টি নোড থাকে; i = 0 থেকে k - 1 পর্যন্ত গুণোত্তর ধারার যোগফল = (2^k - 1)/(2 - 1) = 2^k - 1।',
      hinglish: 'Part (a): Total nodes N = n_0 + n_1 + n_2, aur edges E = N - 1 = n_1 + 2n_2; equate karne par n_0 = n_2 + 1 milta hai. Part (b): Level i par max 2^i nodes hote hain; GP sum i = 0 se k - 1 tak = (2^k - 1)/(2 - 1) = 2^k - 1.',
    },
    workedSteps: {
      en: [
        'Part (a) Step 1: Let N = n_0 + n_1 + n_2 where n_0, n_1, n_2 are counts of nodes of degree 0, 1, and 2.',
        'Part (a) Step 2: Every node except the root has exactly 1 incoming edge ⇒ total branches B = N - 1 ⇒ N = B + 1.',
        'Part (a) Step 3: Counting outgoing branches from parents gives B = 0·n_0 + 1·n_1 + 2·n_2 = n_1 + 2n_2.',
        'Part (a) Step 4: Substitute B into N = B + 1: n_0 + n_1 + n_2 = n_1 + 2n_2 + 1 ⇒ cancel n_1 + n_2 ⇒ n_0 = n_2 + 1 (Q.E.D.).',
        'Part (b): Max nodes at level i is 2^i. Total = ∑_{i=0}^{k-1} 2^i = 1 + 2 + 4 + ... + 2^{k-1} = 1 · (2^k - 1) / (2 - 1) = 2^k - 1.',
      ],
      bn: [
        '(ক) মোট নোড N = n_0 + n_1 + n_2 এবং রুট ছাড়া সবার ১টি incoming এজ থাকায় B = N - 1।',
        '(ক) আবার B = 0·n_0 + 1·n_1 + 2·n_2 ⇒ n_0 + n_1 + n_2 = n_1 + 2n_2 + 1 ⇒ n_0 = n_2 + 1।',
        '(খ) লেভেল i-তে সর্বোচ্চ 2^i নোড ⇒ ∑_{i=0}^{k-1} 2^i = (2^k - 1)/(2 - 1) = 2^k - 1।',
      ],
      hinglish: [
        '(a) Total nodes N = n_0 + n_1 + n_2; root ko chhodkar sab par 1 incoming edge ⇒ B = N - 1.',
        '(a) Outgoing edges B = n_1 + 2n_2 ⇒ n_0 + n_1 + n_2 = n_1 + 2n_2 + 1 ⇒ n_0 = n_2 + 1.',
        '(b) Level i par max 2^i nodes ⇒ GP sum i = 0..k-1 = (2^k - 1)/(2 - 1) = 2^k - 1.',
      ],
    },
    rubricPoints: [
      'Write N = n_0 + n_1 + n_2 and B = N - 1 = n_1 + 2n_2',
      'Algebraically cancel terms to derive n_0 = n_2 + 1',
      'Sum geometric progression ∑_{i=0}^{k-1} 2^i = 2^k - 1',
    ],
  },
  {
    id: 'pyq-b-validate-bst-and-minmax',
    unit: 3,
    group: 'B',
    marks: 5,
    years: [2011, 2016],
    sourceRef: 'Part 2, pp. DSA-57, 86–87 · Trees Short Q4 & Long Q12(a) (WBUT 2011, 2016)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'trees-bst-avl',
    topicLabel: {
      en: 'Binary Trees, BST & AVL Trees',
      bn: 'বাইনারি ট্রি, BST ও AVL ট্রি',
      hinglish: 'Binary Trees, BST aur AVL Trees',
    },
    lessonId: 'u3-05-bst-operations',
    visualizerId: 'bst-search',
    prompt: {
      en: '(a) Write an O(n) C function/algorithm to test whether a given Binary Tree is a valid Binary Search Tree (BST) (explaining why checking only immediate children is insufficient). (b) Write C functions to find the minimum and maximum keys in a BST.',
      bn: '(ক) প্রদত্ত একটি বাইনারি ট্রি বৈধ Binary Search Tree (BST) কিনা তা যাচাই করার O(n) C ফাংশন লেখো (শুধু সরাসরি সন্তান পরীক্ষা করা কেন যথেষ্ট নয় তা উল্লেখ করো)। (খ) BST-তে ন্যূনতম ও সর্বোচ্চ মান খোঁজার C ফাংশন লেখো।',
      hinglish: '(a) Diya gaya Binary Tree valid BST hai ya nahi, yeh check karne ka O(n) C function likho (aur batao sirf immediate left/right child check karna kyun galat hai). (b) BST mein minimum aur maximum key find karne ke C functions likho.',
    },
    modelAnswerSummary: {
      en: 'Simply checking left->data < root->data < right->data fails when a deep node violates an ancestor’s bound. Pass an allowed (min, max) range down recursively in O(n) time (or check that in-order traversal is strictly increasing). In a valid BST, the minimum key is the leftmost node and the maximum key is the rightmost node, each found in O(h) time.',
      bn: 'শুধু সরাসরি left ও right child পরীক্ষা করলে উপরের কোনো ancestor-এর শর্ত ভাঙা গভীর নোড ধরা পড়ে না। তাই প্রতিটি নোডে অনুমোদিত (min, max) সীমা পাঠিয়ে O(n) সময়ে যাচাই করতে হয়। BST-তে সবচেয়ে বামের নোডই মিনিমাম এবং সবচেয়ে ডানের নোডই ম্যাক্সিমাম (সময় O(h))।',
      hinglish: 'Sirf immediate children check karna fail ho jata hai agar koi deep node upar ke ancestor ka bound tod de. Isliye har recursive call mein allowed (min, max) range pass karke O(n) mein validate karte hain. BST ka min leftmost node aur max rightmost node hota hai (O(h) time).',
    },
    workedSteps: {
      en: [
        'Pitfall: Tree 10 → left 5 → right 12 satisfies local checks (5 < 10 and 12 > 5), yet violates BST because 12 > 10 lies in 10’s left subtree.',
        'Fix: Maintain valid bounds `(minVal, maxVal)`. Root starts with `(LONG_MIN, LONG_MAX)`. Left child tightens upper bound to `root->data`; right child tightens lower bound to `root->data`.',
        'Min in BST: follow `ptr->left` until `ptr->left == NULL` (Time: O(h), O(log n) balanced / O(n) skewed).',
        'Max in BST: follow `ptr->right` until `ptr->right == NULL`.',
      ],
      bn: [
        'ফাঁদ: 10-এর বামে 5 এবং 5-এর ডানে 12 থাকলে স্থানীয়ভাবে ঠিক মনে হলেও এটি BST নয় (12 > 10)।',
        'সমাধান: প্রতিটি রিকার্সনে `(minVal, maxVal)` রেঞ্জ পাঠিয়ে যাচাই করুন।',
        'Min = সবচেয়ে বামের নোড (`left == NULL`), Max = সবচেয়ে ডানের নোড (`right == NULL`)।',
      ],
      hinglish: [
        'Trap: 10 → left 5 → right 12 locally valid lagta hai par BST nahi hai kyunki 12 > 10.',
        'Solution: `(minVal, maxVal)` bounds pass karo; left subtree mein max = root->data, right mein min = root->data.',
        'Min = leftmost node (`left == NULL`), Max = rightmost node (`right == NULL`).',
      ],
    },
    complexityNote: 'isBST: O(n) time, O(h) stack · Min/Max: O(h) time',
    cCodeSolution: `#include <limits.h>

struct Node {
    int data;
    struct Node *left, *right;
};

int isBSTUtil(struct Node *root, long minVal, long maxVal) {
    if (root == NULL) return 1;
    if (root->data <= minVal || root->data >= maxVal) return 0;
    return isBSTUtil(root->left, minVal, root->data) &&
           isBSTUtil(root->right, root->data, maxVal);
}

int isBST(struct Node *root) {
    return isBSTUtil(root, LONG_MIN, LONG_MAX);
}

struct Node* findMin(struct Node *ptr) {
    if (ptr == NULL) return NULL;
    while (ptr->left != NULL) ptr = ptr->left;
    return ptr;
}

struct Node* findMax(struct Node *ptr) {
    if (ptr == NULL) return NULL;
    while (ptr->right != NULL) ptr = ptr->right;
    return ptr;
}`,
    rubricPoints: [
      'Explain why checking only immediate children fails on ancestor bounds',
      'Implement O(n) recursive range validation (minVal, maxVal) or strict inorder check',
      'Write correct findMin (leftmost) and findMax (rightmost) C functions handling NULL',
    ],
  },
  {
    id: 'pyq-b-kruskal-prim-mst',
    unit: 4,
    group: 'B',
    marks: 5,
    years: [2008, 2012, 2014, 2016, 2018],
    sourceRef: 'Part 2, pp. DSA-97–99 · Graphs Short Q1, Q2 & Q4 (WBUT 2008, 2012, 2014, 2016, 2018)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'graphs-mst-shortest-path',
    topicLabel: {
      en: 'MST (Kruskal & Prim) & Dijkstra Shortest Path',
      bn: 'MST (Kruskal ও Prim) এবং Dijkstra শর্টেস্ট পাথ',
      hinglish: 'MST (Kruskal & Prim) aur Dijkstra Shortest Path',
    },
    lessonId: 'u4-05-graph-bfs-dfs',
    visualizerId: 'graph-bfs',
    prompt: {
      en: 'Define a Minimum Spanning Tree (MST) of a connected weighted undirected graph. Describe and compare Kruskal’s and Prim’s greedy algorithms for finding an MST along with their data structures and time complexities.',
      bn: 'একটি সংযুক্ত weighted undirected গ্রাফের Minimum Spanning Tree (MST)-এর সংজ্ঞা দাও। MST নির্ণয়ের জন্য Kruskal ও Prim-এর greedy অ্যালগরিদম দুটি বর্ণনা ও তুলনা করো (ডেটা স্ট্রাকচার ও সময় জটিলতাসহ)।',
      hinglish: 'Connected weighted undirected graph ke Minimum Spanning Tree (MST) ko define karo. Kruskal aur Prim ke greedy algorithms ko data structures aur time complexity ke saath explain aur compare karo.',
    },
    modelAnswerSummary: {
      en: 'An MST is an acyclic spanning subgraph connecting all V vertices using exactly V - 1 edges with minimum total weight. Kruskal’s algorithm sorts all edges by weight and greedily adds the lightest edge that does not form a cycle (using Disjoint Set Union / Union-Find) in O(E log E). Prim’s algorithm grows a single tree from a start vertex by repeatedly picking the minimum-weight edge crossing to an unvisited vertex in O(V²) (array) or O(E log V) (min-heap).',
      bn: 'MST হলো এমন একটি সাইকেল-মুক্ত স্প্যানিং সাবগ্রাফ যা V - 1 টি এজ দিয়ে সব V ভার্টেক্সকে ন্যূনতম মোট ওজনে যুক্ত করে। Kruskal সব এজ ওজন অনুযায়ী সাজিয়ে সাইকেল তৈরি না করা সবচেয়ে হালকা এজ নেয় (Union-Find, O(E log E))। Prim একটি ভার্টেক্স থেকে শুরু করে সবসময় বাইরের ভার্টেক্সে যাওয়া ন্যূনতম এজ বেছে একটাই ট্রি বাড়ায় (O(V²) বা Min-Heap-এ O(E log V))।',
      hinglish: 'MST ek acyclic subgraph hai jo exactly V - 1 edges se saare V vertices ko minimum total weight mein connect karta hai. Kruskal saare edges sort karke lightest non-cycle edge pick karta hai (DSU/Union-Find, O(E log E)). Prim ek source se single tree grow karta hai aur har step par minimum cut edge pick karta hai (O(V²) ya min-heap se O(E log V)).',
    },
    workedSteps: {
      en: [
        'MST Definition: Spanning tree of connected weighted undirected G = (V, E) with |V| - 1 edges, no cycles, and minimum sum of edge weights.',
        'Kruskal’s Algorithm (Edge-based): (1) Put each vertex in its own component (forest of V trees); (2) Sort edges in ascending weight; (3) For each edge (u, v), if Find(u) ≠ Find(v), add (u, v) to MST and Union(u, v); stop once V - 1 edges are added.',
        'Prim’s Algorithm (Vertex-based): (1) Set key[start] = 0 and key[others] = ∞; (2) Repeat V times: pick unvisited vertex u with minimum key[u], mark u in mstSet; (3) For each neighbor v not in mstSet, if weight(u, v) < key[v], update key[v] = weight(u, v) and parent[v] = u.',
        'Comparison: Kruskal’s works cleanly on sparse graphs and disconnected graphs (yields a Minimum Spanning Forest) in O(E log E). Prim’s shines on dense graphs (O(V²) with adjacency matrix) and requires a connected graph.',
      ],
      bn: [
        'MST সংজ্ঞা: V - 1 এজ, সাইকেল নেই, সব ভার্টেক্স যুক্ত, মোট ওজন সর্বনিম্ন।',
        'Kruskal: এজগুলো ওজন অনুযায়ী সর্ট করুন → Union-Find দিয়ে সাইকেল চেক করে V - 1 এজ যোগ করুন → O(E log E)।',
        'Prim: একটি রুট থেকে শুরু করে `mstSet`-এর বাইরে ন্যূনতম key-যুক্ত ভার্টেক্স বেছে নিন ও প্রতিবেশীদের key আপডেট করুন → O(V²) / O(E log V)।',
        'তুলনা: স্পার্স গ্রাফে Kruskal এবং ঘন (dense) গ্রাফে Prim বেশি উপযোগী।',
      ],
      hinglish: [
        'MST: V - 1 edges, no cycle, all V vertices connected, minimum total edge weight.',
        'Kruskal: Edges sort karo → Union-Find se cycle avoid karke V - 1 edges add karo → O(E log E).',
        'Prim: Start vertex se tree grow karo → har step par minimum key wala unvisited vertex add karo aur adjacent keys relax karo → O(V²) / O(E log V).',
        'Comparison: Sparse graph ke liye Kruskal better; dense graph ke liye Prim better.',
      ],
    },
    complexityNote: 'Kruskal: O(E log E) · Prim: O(V²) array / O(E log V) min-heap',
    rubricPoints: [
      'Define MST (V - 1 edges, acyclic, connected, minimum total weight)',
      'Outline Kruskal’s edge-sorting + cycle-check (Union-Find) steps',
      'Outline Prim’s vertex-growing + key-relaxation steps',
      'Compare time complexities and sparse vs dense graph suitability',
    ],
  },
  {
    id: 'pyq-b-handshaking-lemma-proof',
    unit: 4,
    group: 'B',
    marks: 5,
    years: [2009, 2017, 2018],
    sourceRef: 'Part 2, p. DSA-107 · Graphs Long Q1(c) (WBUT 2009, 2017, 2018)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'graphs-traversals',
    topicLabel: {
      en: 'Graphs, Adjacency Matrix/List & BFS/DFS',
      bn: 'গ্রাফ, অ্যাডজাসেন্সি ম্যাট্রিক্স/লিস্ট ও BFS/DFS',
      hinglish: 'Graphs, Adjacency Matrix/List aur BFS/DFS',
    },
    lessonId: 'u4-04-graphs-representations',
    prompt: {
      en: '(a) Define a Complete Graph (K_n) and state its number of edges. (b) Prove the Handshaking Lemma (sum of degrees of all vertices equals 2|E|) and deduce that the number of odd-degree vertices in any finite undirected graph is always even.',
      bn: '(ক) Complete Graph (K_n)-এর সংজ্ঞা ও এজ সংখ্যা লেখো। (খ) Handshaking Lemma (∑deg(v) = 2|E|) প্রমাণ করো এবং দেখাও যে যেকোনো সসীম গ্রাফে বিজোড় ডিগ্রিযুক্ত ভার্টেক্সের সংখ্যা সর্বদা জোড়।',
      hinglish: '(a) Complete Graph (K_n) define karo aur uske edges ka formula likho. (b) Handshaking Lemma (∑deg(v) = 2|E|) prove karo aur dikhao ki kisi bhi finite undirected graph mein odd-degree vertices ki count hamesha even hoti hai.',
    },
    modelAnswerSummary: {
      en: 'A Complete Graph K_n has an edge between every pair of distinct vertices, giving n(n - 1)/2 edges. Since every edge contributes 2 to the total degree sum (1 to each endpoint, or 2 for a self-loop), ∑deg(v) = 2|E| (always even). Splitting vertices into even-degree set V_even and odd-degree set V_odd forces ∑_{v ∈ V_odd} deg(v) = 2|E| - ∑_{v ∈ V_even} deg(v) to be even, so |V_odd| must be even.',
      bn: 'Complete Graph K_n-এ প্রতিটি জোড়া ভার্টেক্সের মধ্যে একটি এজ থাকে (মোট এজ n(n - 1)/2)। প্রতিটি এজ মোট ডিগ্রির সমষ্টিতে ২ যোগ করে (self-loop হলেও ২), তাই ∑deg(v) = 2|E| (সর্বদা জোড়)। জোড়-ডিগ্রি ভার্টেক্সদের যোগফল জোড় হওয়ায় বিজোড়-ডিগ্রি ভার্টেক্সদের যোগফলও জোড় হতে হবে — ফলে বিজোড়-ডিগ্রি ভার্টেক্সের সংখ্যা সর্বদা জোড়।',
      hinglish: 'Complete Graph K_n mein har distinct pair ke beech edge hota hai (total n(n-1)/2 edges). Har edge degree sum mein +2 contribute karta hai, toh ∑deg(v) = 2|E| (even). Even-degree vertices ka sum even hai, isliye odd-degree vertices ka sum bhi even hona chahiye — jo tabhi possible hai jab odd-degree vertices ki count even ho.',
    },
    workedSteps: {
      en: [
        'Complete Graph K_n: Simple undirected graph in which every pair of distinct vertices is joined by an edge; |E| = C(n, 2) = n(n - 1)/2.',
        'Handshaking Lemma: Each edge e = {u, v} has two endpoints, adding 1 to deg(u) and 1 to deg(v) (a self-loop adds 2 to its vertex). Summing across all vertices counts every edge twice: ∑_{v ∈ V} deg(v) = 2|E| (even).',
        'Partition V = V_even ∪ V_odd: ∑_{v ∈ V_even} deg(v) + ∑_{v ∈ V_odd} deg(v) = 2|E|.',
        'Therefore ∑_{v ∈ V_odd} deg(v) = 2|E| - ∑_{v ∈ V_even} deg(v) = (even) - (even) = even.',
        'Since each term in ∑_{v ∈ V_odd} deg(v) is odd, the sum of k odd integers is even if and only if k = |V_odd| is even (Q.E.D.).',
      ],
      bn: [
        'Complete Graph K_n: প্রতিটি ভিন্ন জোড়া ভার্টেক্স এজে যুক্ত; |E| = n(n - 1)/2।',
        'Handshaking Lemma: প্রতিটি এজ ২টি প্রান্তবিন্দু যোগ করে ⇒ ∑deg(v) = 2|E| (জোড়)।',
        'V = V_even ∪ V_odd ধরলে ∑_{V_odd} deg(v) = 2|E| - ∑_{V_even} deg(v) = জোড়।',
        'কতগুলো বিজোড় সংখ্যার যোগফল জোড় হয় কেবল তখনই যখন তাদের সংখ্যা |V_odd| জোড় হয়।',
      ],
      hinglish: [
        'Complete Graph K_n: har distinct pair connected; |E| = n(n - 1)/2.',
        'Handshaking Lemma: har edge 2 endpoints add karta hai ⇒ ∑deg(v) = 2|E| (even).',
        'V ko V_even aur V_odd mein split karo: ∑_{V_odd} deg(v) = 2|E| - ∑_{V_even} deg(v) = even.',
        'Odd numbers ka sum even tabhi hota hai jab unki count |V_odd| even ho.',
      ],
    },
    rubricPoints: [
      'Define Complete Graph K_n with |E| = n(n - 1)/2',
      'Prove ∑deg(v) = 2|E| (including self-loop contribution = 2)',
      'Partition into V_even and V_odd to deduce |V_odd| is always even',
    ],
  },

  // =========================================================================
  // GROUP C (15-MARK LONG ANSWERS) — PART 2 (TREES & GRAPHS)
  // =========================================================================
  {
    id: 'pyq-c-bst-insert-delete-c-code',
    unit: 3,
    group: 'C',
    marks: 15,
    years: [2007, 2008, 2014, 2017, 2019],
    sourceRef: 'Part 2, pp. DSA-66, 68–70, 79–81, 92–93 · Trees Long Q1, Q3(b), Q9 & Q16',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'trees-bst-avl',
    topicLabel: {
      en: 'Binary Trees, BST & AVL Trees',
      bn: 'বাইনারি ট্রি, BST ও AVL ট্রি',
      hinglish: 'Binary Trees, BST aur AVL Trees',
    },
    lessonId: 'u3-05-bst-operations',
    visualizerId: 'bst-search',
    prompt: {
      en: '(a) Write complete C functions to insert a key into a Binary Search Tree (BST) and delete a key from a BST handling all three deletion cases (leaf, 1 child, 2 children). (b) Construct the BST by inserting: 87, 36, 22, 15, 56, 85, 48, 91, 72, 6 in order, then show the resulting tree after deleting 48 and then deleting 15.',
      bn: '(ক) Binary Search Tree (BST)-এ কী ইনসার্ট ও ডিলিট (৩টি কেস: পাতা, ১ সন্তান, ২ সন্তান) করার সম্পূর্ণ C ফাংশন লেখো। (খ) 87, 36, 22, 15, 56, 85, 48, 91, 72, 6 ক্রমান্বয়ে ইনসার্ট করে BST তৈরি করো এবং এরপর প্রথমে 48 ও পরে 15 ডিলিট করার পর ট্রি দেখাও।',
      hinglish: '(a) Binary Search Tree (BST) mein insert aur delete (teeno cases: leaf, 1 child, 2 children) ke complete C functions likho. (b) 87, 36, 22, 15, 56, 85, 48, 91, 72, 6 insert karke BST banao, phir pehle 48 aur phir 15 delete karke resulting tree dikhao.',
    },
    modelAnswerSummary: {
      en: 'Recursive BST insertion compares key with root->data to descend left/right and creates a node at NULL. Recursive BST deletion handles Case 1 (leaf → free & return NULL), Case 2 (1 child → free & return child), and Case 3 (2 children → copy in-order successor from right subtree’s minimum and recursively delete successor). Inserting 87 first makes 87 the root (with 36 on left, 91 on right); deleting 48 removes a leaf under 56, and deleting 15 promotes its only child 6 to be left child of 22.',
      bn: 'রিকার্সিভ BST ইনসার্ট কী তুলনা করে বাম বা ডানে গিয়ে NULL স্থানে নতুন নোড যোগ করে। BST ডিলিট ৩টি কেস সামলায়: পাতা (সরাসরি free), ১ সন্তান (সন্তানকে উপরে তোলা), ২ সন্তান (ডান সাবট্রির মিনিমাম / inorder successor কপি করে তাকে ডিলিট)। 87 দিয়ে শুরু করলে রুট হবে 87 (বামে 36, ডানে 91); 48 পাতা হওয়ায় সরাসরি মুছে যাবে, আর 15 মুছলে তার একমাত্র সন্তান 6 সরাসরি 22-এর বাম সন্তান হবে।',
      hinglish: 'Recursive BST insert key compare karke left/right jata hai aur NULL par new node banata hai. BST delete ke 3 cases: leaf (free & return NULL), 1 child (return child), 2 children (right subtree ke min yaani inorder successor ko copy karke delete karo). Trace mein root 87 hoga (left 36, right 91); delete 48 leaf remove karega aur delete 15 par uska single child 6, node 22 ka left child ban jayega.',
    },
    workedSteps: {
      en: [
        'Insert 87 (root) → 36 (left of 87) → 22 (left of 36) → 15 (left of 22).',
        'Insert 56 (right of 36, since 56 < 87 and 56 > 36) → 85 (right of 56) → 48 (left of 56).',
        'Insert 91 (right of 87) → 72 (left of 85, since 72 < 87, > 36, > 56, < 85) → 6 (left of 15).',
        'Delete 48 (Case 1 — Leaf): 48 has no children, so set 56->left = NULL and free(48).',
        'Delete 15 (Case 2 — Single Child): 15 has only left child 6, so link 22->left = 6 and free(15).',
        'Case 3 reference (2 children, e.g. deleting 36): replace 36 with inorder successor 56 (min of right subtree) and recursively delete 56 from right subtree.',
      ],
      bn: [
        'ইনসার্ট: রুট 87; বামে 36 (বামে 22 → 15 → 6, ডানে 56 → বামে 48 ও ডানে 85 → বামে 72); ডানে 91।',
        'Delete 48 (কেস ১ — পাতা): 56->left = NULL করে 48 ফ্রি করুন।',
        'Delete 15 (কেস ২ — ১ সন্তান): 15-এর একমাত্র সন্তান 6-কে সরাসরি 22->left-এ যুক্ত করে 15 ফ্রি করুন।',
        'কেস ৩ (২ সন্তান): ডান সাবট্রির ন্যূনতম নোড (inorder successor) কপি করে রিকার্সিভভাবে তাকে ডিলিট করুন।',
      ],
      hinglish: [
        'Insert trace: Root 87; left 36 (left 22 → 15 → 6, right 56 → left 48, right 85 → left 72); right 91.',
        'Delete 48 (Case 1 — Leaf): 56->left = NULL aur free(48).',
        'Delete 15 (Case 2 — 1 Child): 22->left = 6 aur free(15).',
        'Case 3 (2 Children): right subtree ka minimum (inorder successor) copy karo aur us successor ko delete karo.',
      ],
    },
    complexityNote: 'Average Insert/Delete: O(log n) · Worst-case (skewed BST): O(n)',
    cCodeSolution: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node* createNode(int key) {
    struct Node *n = (struct Node*)malloc(sizeof(struct Node));
    n->data = key;
    n->left = n->right = NULL;
    return n;
}

struct Node* insertBST(struct Node *root, int key) {
    if (root == NULL) return createNode(key);
    if (key < root->data)
        root->left = insertBST(root->left, key);
    else if (key > root->data)
        root->right = insertBST(root->right, key);
    return root;
}

struct Node* minNode(struct Node *p) {
    while (p && p->left != NULL) p = p->left;
    return p;
}

struct Node* deleteBST(struct Node *root, int key) {
    if (root == NULL) return NULL;
    if (key < root->data) {
        root->left = deleteBST(root->left, key);
    } else if (key > root->data) {
        root->right = deleteBST(root->right, key);
    } else {
        // Case 1 (leaf) & Case 2 (one child)
        if (root->left == NULL) {
            struct Node *tmp = root->right;
            free(root);
            return tmp;
        } else if (root->right == NULL) {
            struct Node *tmp = root->left;
            free(root);
            return tmp;
        }
        // Case 3 (two children): replace with inorder successor
        struct Node *succ = minNode(root->right);
        root->data = succ->data;
        root->right = deleteBST(root->right, succ->data);
    }
    return root;
}`,
    organizerCorrection: {
      citation: 'Part 2, pp. DSA-69 & DSA-80 · Trees Long Q3(b) & Q9',
      printedAnswer: {
        en: 'DSA-69 C code has "& &x" syntax error and undeclared "nroot = rp;"; DSA-80 diagram prints root 87 as "0037"',
        bn: 'DSA-69 C কোডে "& &x" সিনট্যাক্স ত্রুটি ও অঘোষিত "nroot = rp;" আছে; DSA-80 চিত্রে রুট 87-কে ভুল করে "0037" লেখা হয়েছে',
        hinglish: 'DSA-69 C code mein "& &x" syntax error aur undeclared "nroot = rp;" hai; DSA-80 diagram mein root 87 ko galat "0037" print kar diya hai',
      },
      verifiedAnswer: {
        en: 'Use clean recursive deleteBST() with root = 87 (so 56, 85, 48, 72 legitimately sit in 87’s left subtree)',
        bn: 'সঠিক রিকার্সিভ deleteBST() ও রুট 87 ব্যবহার করুন (তাহলেই 56, 85, 48, 72 বৈধভাবে বাম সাবট্রিতে বসে)',
        hinglish: 'Clean recursive deleteBST() likho aur root 87 rakho (tabhi 56, 85, 48, 72 validly left subtree mein aayenge)',
      },
      explanation: {
        en: 'In DSA-69, `while (p!= NULL & &x != p->data)` will not compile (broken `&&` operator) and `nroot` is never declared (should be `root`). In DSA-80, printing root 87 as 0037 breaks the BST invariant since 56, 85, 48, 72 > 37 are drawn to its left!',
        bn: 'DSA-69-এ `& &x` কম্পাইল হবে না এবং `nroot` ভেরিয়েবলটি ডিক্লেয়ার করা নেই। DSA-80-এ রুট 87-কে 0037 ছাপায় বাম সাবট্রিতে 56, 85 থাকা BST নিয়ম ভেঙে দিয়েছে।',
        hinglish: 'DSA-69 ka `& &x` compile nahi hoga aur `nroot` undeclared hai. DSA-80 mein root 87 ko 0037 print karne se BST rule toot jata hai kyunki 56, 85 left subtree mein draw hain!',
      },
    },
    rubricPoints: [
      'Write working C insertBST() handling empty tree and < / > recursion',
      'Write working C deleteBST() handling all 3 cases cleanly with free()',
      'Trace BST with root 87 (not 37) and verify 56, 85, 48, 72 in left subtree and 91 on right',
      'Show final tree after deleting 48 (leaf) and deleting 15 (1 child → 6 promoted)',
    ],
  },
  {
    id: 'pyq-c-btree-order4-construction',
    unit: 3,
    group: 'C',
    marks: 15,
    years: [2009, 2010, 2014, 2016],
    sourceRef: 'Part 2, pp. DSA-60–62, 70, 73–74, 81–84 · Trees Short Q12 & Long Q4(b), Q5(a), Q10(a)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'btree-bplustree',
    topicLabel: {
      en: 'B-Trees & B+ Trees',
      bn: 'B-ট্রি ও B+ ট্রি',
      hinglish: 'B-Trees aur B+ Trees',
    },
    lessonId: 'u3-06-avl-btree-bplustree',
    prompt: {
      en: '(a) Define a B-Tree of order m (all structural properties) and explain why B-Trees are preferred for secondary-storage / database indexing. (b) Construct a B-Tree of order 4 (max 3 keys, max 4 children per node) step-by-step by inserting the keys in order: 34, 67, 89, 90, 100, 2, 36, 76, 53, 51, 12, 10, 77, 69.',
      bn: '(ক) m ক্রমের B-Tree-এর সংজ্ঞা ও সব গাঠনিক শর্ত লেখো এবং ডেটাবেস/ডিস্ক ইনডেক্সিংয়ে B-Tree কেন ব্যবহৃত হয় তা ব্যাখ্যা করো। (খ) অর্ডার 4-এর (সর্বোচ্চ ৩টি কী) একটি B-Tree ধাপে ধাপে তৈরি করো: 34, 67, 89, 90, 100, 2, 36, 76, 53, 51, 12, 10, 77, 69।',
      hinglish: '(a) Order m ke B-Tree ki properties define karo aur samjhao disk/database indexing ke liye B-Tree kyun use hota hai. (b) Order 4 B-Tree (max 3 keys per node) step-by-step construct karo in keys se: 34, 67, 89, 90, 100, 2, 36, 76, 53, 51, 12, 10, 77, 69.',
    },
    modelAnswerSummary: {
      en: 'A B-Tree of order m is a perfectly height-balanced m-way search tree where every leaf sits at the same depth, every non-root internal node has between ceil(m/2) and m children (ceil(m/2) - 1 to m - 1 keys), and the root has 2..m children if non-leaf. High fan-out minimizes slow disk I/O seeks. For order 4 (max 3 keys), inserting the 14 keys triggers 3 splits (on 90 → promote 67, on 76 → promote 89, on 53 → promote 34), finishing with root [34 | 67 | 89] and 4 sorted leaves.',
      bn: 'm ক্রমের B-Tree হলো একটি সম্পূর্ণ ব্যালান্সড m-way সার্চ ট্রি যেখানে সব পাতা একই লেভেলে থাকে এবং রুট ছাড়া প্রতিটি নোডে ceil(m/2) - 1 থেকে m - 1 টি কী থাকে। এতে উচ্চতা খুব কম হওয়ায় ডিস্ক I/O কমে। অর্ডার 4 (সর্বোচ্চ ৩ কী)-এ ১৪টি কী ইনসার্টে ৩টি স্প্লিট ঘটে (90, 76 ও 53-এ) এবং চূড়ান্ত রুট হয় [34 | 67 | 89]।',
      hinglish: 'Order m ka B-Tree ek balanced m-way search tree hai jisme saari leaves same level par hoti hain aur non-root nodes mein ceil(m/2)-1 se m-1 keys hoti hain — isse disk I/Os drastically kam ho jaate hain. Order 4 (max 3 keys) mein 14 keys insert karne par 3 splits hote hain (90, 76, 53 par) aur final root [34 | 67 | 89] banta hai.',
    },
    workedSteps: {
      en: [
        'Properties of Order-m B-Tree: (1) All leaves at same level; (2) Every node has ≤ m children and ≤ m - 1 keys; (3) Non-root nodes have ≥ ceil(m/2) children and ≥ ceil(m/2) - 1 keys; (4) Root has ≥ 2 children if not a leaf. Disk advantage: one node fits a full disk block, keeping height O(log_m n) tiny.',
        'Insert 34, 67, 89 → Root = [34, 67, 89] (full with 3 keys for order 4).',
        'Insert 90 → Overflow [34, 67, 89, 90] → Split & promote 67: Root [67], children [34] and [89, 90].',
        'Insert 100, 2, 36 → Root [67], children [2, 34, 36] and [89, 90, 100].',
        'Insert 76 → Right leaf overflows [76, 89, 90, 100] → Split & promote 89: Root [67, 89], leaves [2, 34, 36], [76], [90, 100].',
        'Insert 53 → Left leaf overflows [2, 34, 36, 53] → Split & promote 34: Root [34, 67, 89], leaves [2], [36, 53], [76], [90, 100].',
        'Insert 51, 12, 10, 77, 69 (all fit without further splits) → Final B-Tree: Root [34 | 67 | 89]; Leaves: [2, 10, 12], [36, 51, 53], [69, 76, 77], [90, 100].',
      ],
      bn: [
        'অর্ডার m B-Tree-র ৪টি শর্ত ও ডিস্ক I/O কমানোর কারণ লিখুন।',
        '34, 67, 89 ইনসার্ট → রুট [34, 67, 89] (পূর্ণ)।',
        '90 ইনসার্ট → স্প্লিট হয়ে 67 উপরে ওঠে: রুট [67], পাতা [34] ও [89, 90]।',
        '100, 2, 36 → পাতা [2, 34, 36] ও [89, 90, 100]।',
        '76 ইনসার্ট → ডান পাতা স্প্লিট হয়ে 89 উপরে ওঠে: রুট [67, 89]।',
        '53 ইনসার্ট → বাম পাতা স্প্লিট হয়ে 34 উপরে ওঠে: রুট [34, 67, 89]।',
        '51, 12, 10, 77, 69 ইনসার্টের পর চূড়ান্ত ট্রি: রুট [34 | 67 | 89]; পাতা [2, 10, 12], [36, 51, 53], [69, 76, 77], [90, 100]।',
      ],
      hinglish: [
        'Order-m B-Tree ke 4 properties aur secondary storage/disk I/O advantage likho.',
        'Insert 34, 67, 89 → Root [34, 67, 89] (max 3 keys).',
        'Insert 90 → Overflow split, promote 67 → Root [67], leaves [34], [89, 90].',
        'Insert 100, 2, 36 → Leaves [2, 34, 36], [89, 90, 100].',
        'Insert 76 → Right leaf split, promote 89 → Root [67, 89], leaves [2, 34, 36], [76], [90, 100].',
        'Insert 53 → Left leaf split, promote 34 → Root [34, 67, 89], leaves [2], [36, 53], [76], [90, 100].',
        'Insert 51, 12, 10, 77, 69 → Final Root [34 | 67 | 89]; Leaves: [2, 10, 12], [36, 51, 53], [69, 76, 77], [90, 100].',
      ],
    },
    complexityNote: 'Order-4 B-Tree: max 3 keys/node · Height: O(log_4 n)',
    rubricPoints: [
      'State all 4 structural properties of a B-Tree of order m',
      'Explain why B-Trees minimize disk block reads in databases',
      'Show splits on 90 (promote 67), 76 (promote 89), and 53 (promote 34)',
      'Verify final root [34 | 67 | 89] and 4 sorted leaf nodes',
    ],
  },
  {
    id: 'pyq-c-avl-construction-and-nonrec-inorder',
    unit: 3,
    group: 'C',
    marks: 15,
    years: [2007, 2010, 2014, 2016, 2019],
    sourceRef: 'Part 2, pp. DSA-67, 75, 81, 84–85 · Trees Long Q2(b), Q5(c) & Q10(b)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'trees-bst-avl',
    topicLabel: {
      en: 'Binary Trees, BST & AVL Trees',
      bn: 'বাইনারি ট্রি, BST ও AVL ট্রি',
      hinglish: 'Binary Trees, BST aur AVL Trees',
    },
    lessonId: 'u3-06-avl-btree-bplustree',
    visualizerId: 'bst-search',
    prompt: {
      en: '(a) Construct an AVL Tree step-by-step by inserting the keys: 8, 12, 9, 11, 7, 6, 66, 2, 1, 44 in order, clearly labeling balance factors and every rotation (LL, RR, LR, RL). (b) Write a correct non-recursive C algorithm using an explicit stack for in-order traversal of a binary tree.',
      bn: '(ক) 8, 12, 9, 11, 7, 6, 66, 2, 1, 44 ক্রমান্বয়ে ইনসার্ট করে ধাপে ধাপে AVL ট্রি তৈরি করো (প্রতিটি নোডের Balance Factor ও রোটেশন LL/RR/LR/RL স্পষ্টভাবে দেখাও)। (খ) এক্সপ্লিসিট স্ট্যাক ব্যবহার করে বাইনারি ট্রির সঠিক non-recursive in-order ট্রাভার্সাল C ফাংশন লেখো।',
      hinglish: '(a) 8, 12, 9, 11, 7, 6, 66, 2, 1, 44 ko sequence mein insert karke AVL tree construct karo, har imbalance par balance factors aur exact rotations (LL, RR, LR, RL) dikhao. (b) Explicit stack use karke binary tree ke non-recursive in-order traversal ka sahi C function likho.',
    },
    modelAnswerSummary: {
      en: 'Using BF = h(left) - h(right): inserting 8, 12, 9 causes an RL imbalance at 8 (-2) → Right Rotate(12) + Left Rotate(8) puts 9 at root with children 8, 12. Inserting 11, 7 stays balanced; inserting 6 creates an LL imbalance at 8 (+2) → Right Rotate(8) puts 7 above 6 and 8. Inserting 66, 2 stays balanced; inserting 1 causes an LL imbalance at 6 (+2) → Right Rotate(6) puts 2 above 1 and 6. Finally, 44 inserts as left child of 66 with no rotation needed. Non-recursive in-order pushes the left spine onto a stack while `cur != NULL || top >= 0`.',
      bn: 'BF = h(left) - h(right) ধরলে: 8, 12, 9-এ নোড 8-এ RL ইমব্যালান্স (-2) → রুট হয় 9 (বামে 8, ডানে 12)। 11 ও 7 ব্যালান্সড থাকে। 6 ইনসার্টে নোড 8-এ LL (+2) → Right Rotation-এ 7 উপরে উঠে (বামে 6, ডানে 8)। 66 ও 2 ব্যালান্সড থাকে। 1 ইনসার্টে নোড 6-এ LL (+2) → Right Rotation-এ 2 উপরে উঠে (বামে 1, ডানে 6)। শেষে 44 বসে 66-এর বামে। Non-recursive in-order-এ `while (cur != NULL || top >= 0)` লুপে বাম চেইন স্ট্যাকে পুশ ও পপ করা হয়।',
      hinglish: 'BF = h(left) - h(right) se: 8, 12, 9 par node 8 par RL (-2) → root 9 (left 8, right 12). 11, 7 balanced rehte hain; 6 insert par node 8 par LL (+2) → Right Rotate(8) se 7 upar aata hai (left 6, right 8). 66, 2 balanced; 1 insert par node 6 par LL (+2) → Right Rotate(6) se 2 upar (left 1, right 6). Last mein 44, 66 ka left child banta hai. Non-recursive in-order mein `while (cur != NULL || top >= 0)` loop use hota hai.',
    },
    workedSteps: {
      en: [
        'Insert 8, 12, 9: BF(8) = -2, BF(12) = +1 ⇒ RL double rotation (Right Rotate at 12, then Left Rotate at 8) ⇒ Root 9 (left 8, right 12).',
        'Insert 11 (left of 12), then 7 (left of 8): all balance factors in {-1, 0, +1}.',
        'Insert 6 (left of 7): BF(8) = +2, BF(7) = +1 ⇒ LL imbalance → Single Right Rotation at 8 ⇒ 9’s left child becomes 7 (left 6, right 8).',
        'Insert 66 (right of 12): tree is perfectly balanced (all BFs = 0). Insert 2 (left of 6): BF(6) = +1, BF(7) = +1, BF(9) = +1.',
        'Insert 1 (left of 2): BF(6) = +2, BF(2) = +1 ⇒ LL imbalance → Single Right Rotation at 6 ⇒ 7’s left child becomes 2 (left 1, right 6).',
        'Insert 44 (left of 66): BF(66) = +1, BF(12) = -1, BF(9) = 0 ⇒ valid final AVL tree!',
        'Non-recursive In-Order: loop while `cur != NULL || top >= 0`: push left chain (`while (cur) { stack[++top] = cur; cur = cur->left; }`), pop `cur`, print `cur->data`, move `cur = cur->right`.',
      ],
      bn: [
        '8, 12, 9: 8-এ RL রোটেশন → রুট 9 (বামে 8, ডানে 12)।',
        '11, 7 ইনসার্ট → ব্যালান্সড।',
        '6 ইনসার্ট: 8-এ LL (+2) → Right Rotation → 7 (বামে 6, ডানে 8)।',
        '66, 2 ইনসার্ট → ব্যালান্সড।',
        '1 ইনসার্ট: 6-এ LL (+2) → Right Rotation → 2 (বামে 1, ডানে 6)।',
        '44 ইনসার্ট (66-এর বামে) → কোনো রোটেশন লাগে না; চূড়ান্ত রুট 9।',
        'Non-recursive In-Order: `while (cur != NULL || top >= 0)` দিয়ে বাম দিক পুশ, পপ করে প্রিন্ট, তারপর `cur = cur->right`।',
      ],
      hinglish: [
        '8, 12, 9: node 8 par RL double rotation → root 9 (left 8, right 12).',
        '11, 7 insert → balanced.',
        '6 insert: node 8 par LL (+2) → Right Rotate(8) → 7 (left 6, right 8).',
        '66, 2 insert → balanced.',
        '1 insert: node 6 par LL (+2) → Right Rotate(6) → 2 (left 1, right 6).',
        '44 insert (left of 66) → balanced! Final root = 9.',
        'Non-recursive In-Order: `while (cur != NULL || top >= 0)` mein left spine push karo, pop & print karo, phir `cur = cur->right`.',
      ],
    },
    complexityNote: 'AVL Insert: O(log n) · Iterative Inorder: O(n) time, O(h) stack space',
    cCodeSolution: `void inorderIterative(struct Node *root) {
    struct Node *stack[100];
    int top = -1;
    struct Node *cur = root;

    while (cur != NULL || top >= 0) {
        // Reach the leftmost node of current subtree
        while (cur != NULL) {
            stack[++top] = cur;
            cur = cur->left;
        }
        cur = stack[top--];
        printf("%d ", cur->data);
        // Visit the right subtree next
        cur = cur->right;
    }
}`,
    organizerCorrection: {
      citation: 'Part 2, pp. DSA-67 & DSA-75 · Trees Long Q2(b) & Q5(c)',
      printedAnswer: {
        en: 'DSA-67 prints "while(isEmpty(stack))" (inverted loop + misses root/left subtrees); DSA-75 labels the LL imbalance on inserting 6 as "RR rotation"',
        bn: 'DSA-67-এ "while(isEmpty(stack))" উল্টো শর্ত ছাপা হয়েছে (রুটও বাদ পড়ে); DSA-75-এ 6 ইনসার্টে LL-কে ভুল করে "RR rotation" লেখা হয়েছে',
        hinglish: 'DSA-67 mein "while(isEmpty(stack))" ulta condition likha hai (root bhi miss hota hai); DSA-75 mein 6 insert par LL imbalance ko galat "RR rotation" label kar diya hai',
      },
      verifiedAnswer: {
        en: 'Use while(cur != NULL || top >= 0) with inner left-push loop; inserting 6 at 8→7→6 is an LL imbalance fixed by a Single Right Rotation',
        bn: 'সঠিক লুপ while(cur != NULL || top >= 0) লিখুন; 8→7→6 হলো LL ইমব্যালান্স যা Single Right Rotation দিয়ে ঠিক হয়',
        hinglish: 'Correct loop while(cur != NULL || top >= 0) likho; 8→7→6 ek LL imbalance hai jise Single Right Rotation fix karta hai',
      },
      explanation: {
        en: 'Two major Organizer bugs caught here: (1) On p. DSA-67, `while(isEmpty(stack))` exits immediately when the stack has items and never pushes `root` or descends into `right(temp)`’s left chain. (2) On p. DSA-75, `8 → 7 → 6` leans left-left (LL), so it requires a Right Rotation — calling it "RR rotation" confuses the imbalance type with the rotation direction.',
        bn: 'এখানে দুটি বড় ত্রুটি ধরা পড়েছে: (১) DSA-67-এর `while(isEmpty(stack))` শর্তটি উল্টো এবং রুট পুশ করে না। (২) DSA-75-এ `8 → 7 → 6` বাম-বাম (LL) ইমব্যালান্স, তাই Right Rotation হয় — এটিকে "RR rotation" বলা বিভ্রান্তিকর।',
        hinglish: 'Yahan do bade Organizer bugs hain: (1) DSA-67 ka `while(isEmpty(stack))` ulta hai aur root ya right-subtree ke left children push nahi karta. (2) DSA-75 mein `8 → 7 → 6` LL imbalance hai (Right Rotation chahiye) — use "RR rotation" bolna galat hai.',
      },
    },
    rubricPoints: [
      'Show RL rotation on 8, 12, 9 → root 9',
      'Show LL (Right) rotation on inserting 6 (at node 8) and on inserting 1 (at node 6)',
      'Show final AVL tree with root 9 and 44 as left child of 66',
      'Write bug-free iterative in-order traversal using explicit stack (`while (cur != NULL || top >= 0)`)',
    ],
  },
  {
    id: 'pyq-c-dijkstra-shortest-path-and-graph-rep',
    unit: 4,
    group: 'C',
    marks: 15,
    years: [2009, 2013, 2016, 2019],
    sourceRef: 'Part 2, pp. DSA-103–106, 108–112 · Graphs Long Q1(a), Q3 & Q4(c)',
    pdfAssetPath: PART_2_PDF,
    topicKey: 'graphs-mst-shortest-path',
    topicLabel: {
      en: 'MST (Kruskal & Prim) & Dijkstra Shortest Path',
      bn: 'MST (Kruskal ও Prim) এবং Dijkstra শর্টেস্ট পাথ',
      hinglish: 'MST (Kruskal & Prim) aur Dijkstra Shortest Path',
    },
    lessonId: 'u4-04-graphs-representations',
    visualizerId: 'graph-bfs',
    prompt: {
      en: '(a) Explain Adjacency Matrix, Adjacency List, and Adjacency Multilist representations of a graph with memory complexity trade-offs. (b) Explain Dijkstra’s single-source shortest path algorithm with pseudocode/C logic and trace it from source vertex C on the 5-node weighted undirected graph: (C,A)=1, (C,D)=2, (C,B)=7, (A,B)=3, (B,D)=5, (B,E)=1, (D,E)=7.',
      bn: '(ক) গ্রাফের Adjacency Matrix, Adjacency List এবং Adjacency Multilist উপস্থাপনা ও মেমোরি জটিলতার তুলনা লেখো। (খ) Dijkstra-র single-source shortest path অ্যালগরিদম লেখো এবং ৫-নোড গ্রাফে সোর্স C থেকে ট্রেস করো: (C,A)=1, (C,D)=2, (C,B)=7, (A,B)=3, (B,D)=5, (B,E)=1, (D,E)=7।',
      hinglish: '(a) Graph ke Adjacency Matrix, Adjacency List aur Adjacency Multilist representations ko memory complexity trade-offs ke saath explain karo. (b) Dijkstra single-source shortest path algorithm likho aur source C se is 5-node graph par trace karo: (C,A)=1, (C,D)=2, (C,B)=7, (A,B)=3, (B,D)=5, (B,E)=1, (D,E)=7.',
    },
    modelAnswerSummary: {
      en: 'Adjacency Matrix uses O(V²) space with O(1) edge lookup (best for dense graphs); Adjacency List uses O(V + E) space (best for sparse graphs); Adjacency Multilist stores each undirected edge in a single shared node `[mark | v1 | v2 | p1 | p2]` to eliminate duplicate edge entries. Dijkstra’s greedy relaxation algorithm (for non-negative weights) traces from C to yield final shortest distances: dist[C]=0, dist[A]=1 (C→A), dist[D]=2 (C→D), dist[B]=4 (C→A→B), dist[E]=5 (C→A→B→E).',
      bn: 'Adjacency Matrix-এ O(V²) মেমোরি ও O(1) এজ লুকআপ; Adjacency List-এ O(V + E) মেমোরি (স্পার্স গ্রাফে সেরা); Adjacency Multilist-এ প্রতিটি undirected এজ একবারই একটি শেয়ার্ড নোডে থাকে। অঋণাত্মক ওজনের গ্রাফে সোর্স C থেকে Dijkstra ট্রেস করে চূড়ান্ত ন্যূনতম দূরত্ব: dist[C]=0, dist[A]=1, dist[D]=2, dist[B]=4 (C→A→B), dist[E]=5 (C→A→B→E)।',
      hinglish: 'Adjacency Matrix O(V²) space aur O(1) edge lookup deta hai; Adjacency List O(V + E) space leta hai (sparse graphs ke liye best); Adjacency Multilist undirected edge ko ek hi shared node mein rakhta hai. Non-negative weights par Dijkstra source C se final distances deta hai: dist[C]=0, dist[A]=1, dist[D]=2, dist[B]=4 (C→A→B), dist[E]=5 (C→A→B→E).',
    },
    workedSteps: {
      en: [
        'Representations: (1) Adjacency Matrix — V×V array, O(V²) space, O(1) edge check, symmetric for undirected; (2) Adjacency List — array of V linked lists, O(V + E) space; (3) Adjacency Multilist — one edge record `[m | v1 | v2 | p1 | p2]` per undirected edge to avoid storing (u, v) and (v, u) twice.',
        'Dijkstra Init (source = C): dist = {C:0, A:∞, B:∞, D:∞, E:∞}, visited = ∅. Note: Requires non-negative edge weights.',
        'Step 1 — Pick C (dist 0): Relax neighbors → A = min(∞, 0+1) = 1; D = min(∞, 0+2) = 2; B = min(∞, 0+7) = 7. Mark C visited.',
        'Step 2 — Pick A (smallest unvisited, dist 1): Relax unvisited neighbor B → B = min(7, 1+3) = 4. Mark A visited.',
        'Step 3 — Pick D (smallest unvisited, dist 2): Relax B → min(4, 2+5) = 4 (unchanged); Relax E → E = min(∞, 2+7) = 9. Mark D visited.',
        'Step 4 — Pick B (smallest unvisited, dist 4): Relax E → E = min(9, 4+1) = 5. Mark B visited.',
        'Step 5 — Pick E (dist 5): No unvisited neighbors left. Final shortest distances from C: C=0, A=1, D=2, B=4 (C→A→B), E=5 (C→A→B→E).',
      ],
      bn: [
        'উপস্থাপনা: Matrix O(V²), List O(V + E), Multilist (প্রতিটি undirected এজ ১টি শেয়ার্ড নোডে)।',
        'Dijkstra শুরু (C=0, বাকি ∞): ধাপ ১ (C) → A=1, D=2, B=7।',
        'ধাপ ২ (A, দূরত্ব ১) → B আপডেট হয়ে min(7, 1+3) = 4।',
        'ধাপ ৩ (D, দূরত্ব ২) → B=4 অপরিবর্তিত, E=min(∞, 2+7) = 9।',
        'ধাপ ৪ (B, দূরত্ব ৪) → E আপডেট হয়ে min(9, 4+1) = 5।',
        'ধাপ ৫ (E, দূরত্ব ৫) → সমাপ্ত! চূড়ান্ত: C=0, A=1, D=2, B=4, E=5।',
      ],
      hinglish: [
        'Representations: Matrix O(V²), List O(V + E), Multilist (ek undirected edge ke liye ek hi shared node).',
        'Init: dist[C]=0, baaki sab ∞. Step 1 (pick C): A=1, D=2, B=7.',
        'Step 2 (pick A, dist 1): B relax hokar min(7, 1+3) = 4.',
        'Step 3 (pick D, dist 2): B=4 (2+5=7 bada hai), E = 2+7 = 9.',
        'Step 4 (pick B, dist 4): E relax hokar min(9, 4+1) = 5.',
        'Step 5 (pick E, dist 5): Done! Final distances from C: C=0, A=1, D=2, B=4 (C→A→B), E=5 (C→A→B→E).',
      ],
    },
    complexityNote: 'Dijkstra: O(V²) with array · O((V + E) log V) with min-heap (weights ≥ 0)',
    cCodeSolution: `#define INF 999999

void dijkstra(int n, int cost[][10], int src) {
    int dist[10], visited[10] = {0};
    for (int i = 0; i < n; i++) dist[i] = INF;
    dist[src] = 0;

    for (int count = 0; count < n; count++) {
        int u = -1, best = INF;
        for (int i = 0; i < n; i++) {
            if (!visited[i] && dist[i] < best) {
                best = dist[i];
                u = i;
            }
        }
        if (u == -1) break;
        visited[u] = 1;

        for (int v = 0; v < n; v++) {
            if (!visited[v] && cost[u][v] < INF &&
                dist[u] + cost[u][v] < dist[v]) {
                dist[v] = dist[u] + cost[u][v];
            }
        }
    }
}`,
    rubricPoints: [
      'Compare Adjacency Matrix O(V²), Adjacency List O(V + E), and Adjacency Multilist',
      'State Dijkstra relaxation rule `if (dist[u] + w(u,v) < dist[v])` and non-negative weight requirement',
      'Trace step-by-step from source C picking C(0) → A(1) → D(2) → B(4) → E(5)',
      'Show relaxation updates B: 7→4 via A and E: 9→5 via B',
    ],
  },
];
