import { MAKAUT_PYQS } from './pyqBank';
import { LocalizedText, PyqQuestion, PyqUnit } from '../types/pyq';

export type ComplexityCategory = 'searching' | 'structures' | 'sorting' | 'graphs';

export interface ComplexityRow {
  id: string;
  unit: PyqUnit;
  category: ComplexityCategory;
  name: LocalizedText;
  bestTime: string;
  avgTime: string;
  worstTime: string;
  space: string;
  stable: 'yes' | 'no' | 'na';
  inPlace: 'yes' | 'no' | 'na';
  examNote: LocalizedText;
  lessonId: string;
  visualizerId?: string;
}

export interface ExamCTemplate {
  id: string;
  unit: PyqUnit;
  title: LocalizedText;
  complexity: string;
  code: string;
  examTip: LocalizedText;
  lessonId: string;
  visualizerId?: string;
}

export interface ExamFormulaCard {
  id: string;
  unit: PyqUnit;
  title: LocalizedText;
  formula: string;
  workedExample: LocalizedText;
  examTrap: LocalizedText;
  lessonId: string;
}

export const COMPLEXITY_MATRIX: ComplexityRow[] = [
  // Searching (Unit 1)
  {
    id: 'linear-search',
    unit: 1,
    category: 'searching',
    name: {
      en: 'Linear Search',
      bn: 'লিনিয়ার সার্চ (Linear Search)',
      hinglish: 'Linear Search',
    },
    bestTime: 'O(1)',
    avgTime: 'O(n)',
    worstTime: 'O(n)',
    space: 'O(1)',
    stable: 'na',
    inPlace: 'yes',
    examNote: {
      en: 'Works on unsorted arrays and linked lists; average (n+1)/2 comparisons.',
      bn: 'অসজ্জিত অ্যারে ও লিংকড লিস্টে কাজ করে; গড়ে (n+1)/2 তুলনা।',
      hinglish: 'Unsorted array aur linked list par chalta hai; avg (n+1)/2 comparisons.',
    },
    lessonId: 'u1-04-linear-search',
    visualizerId: 'linear-search',
  },
  {
    id: 'binary-search',
    unit: 1,
    category: 'searching',
    name: {
      en: 'Binary Search',
      bn: 'বাইনারি সার্চ (Binary Search)',
      hinglish: 'Binary Search',
    },
    bestTime: 'O(1)',
    avgTime: 'O(log n)',
    worstTime: 'O(log n)',
    space: 'O(1) iter',
    stable: 'na',
    inPlace: 'yes',
    examNote: {
      en: 'Requires sorted array with O(1) random access; NOT O(log n) on linked lists.',
      bn: 'সর্টেড অ্যারে ও O(1) র‍্যান্ডম অ্যাক্সেস লাগে; লিংকড লিস্টে O(n) হয়ে যায়।',
      hinglish: 'Sorted array aur random access chahiye; linked list par O(n) ho jata hai.',
    },
    lessonId: 'u1-05-binary-search',
    visualizerId: 'binary-search',
  },
  {
    id: 'interpolation-search',
    unit: 1,
    category: 'searching',
    name: {
      en: 'Interpolation Search',
      bn: 'ইন্টারপোলেশন সার্চ',
      hinglish: 'Interpolation Search',
    },
    bestTime: 'O(1)',
    avgTime: 'O(log log n)',
    worstTime: 'O(n)',
    space: 'O(1)',
    stable: 'na',
    inPlace: 'yes',
    examNote: {
      en: 'Fastest on uniformly distributed sorted keys; degrades to O(n) on skewed gaps.',
      bn: 'সুষমভাবে বণ্টিত সর্টেড ডেটায় O(log log n); অসম ব্যবধানে O(n)।',
      hinglish: 'Uniform sorted data par O(log log n); skewed data par worst O(n).',
    },
    lessonId: 'u1-05-binary-search',
    visualizerId: 'binary-search',
  },

  // Data Structure Operations (Units 2 & 3)
  {
    id: 'stack-ops',
    unit: 2,
    category: 'structures',
    name: {
      en: 'Stack (Push / Pop / Peek)',
      bn: 'স্ট্যাক (Push / Pop / Peek)',
      hinglish: 'Stack (Push / Pop / Peek)',
    },
    bestTime: 'O(1)',
    avgTime: 'O(1)',
    worstTime: 'O(1)',
    space: 'O(n)',
    stable: 'na',
    inPlace: 'na',
    examNote: {
      en: 'LIFO; powers recursion, Infix→Postfix conversion, Postfix evaluation, DFS.',
      bn: 'LIFO; রিকার্সন, Infix→Postfix, Postfix মূল্যায়ন ও DFS-এ ব্যবহৃত।',
      hinglish: 'LIFO; recursion, Infix→Postfix, Postfix eval aur DFS mein use hota hai.',
    },
    lessonId: 'u2-01-adt-stack',
    visualizerId: 'stack-ops',
  },
  {
    id: 'circular-queue',
    unit: 2,
    category: 'structures',
    name: {
      en: 'Circular Queue (Enqueue / Dequeue)',
      bn: 'সার্কুলার কিউ (Enqueue / Dequeue)',
      hinglish: 'Circular Queue (Enqueue / Dequeue)',
    },
    bestTime: 'O(1)',
    avgTime: 'O(1)',
    worstTime: 'O(1)',
    space: 'O(n)',
    stable: 'na',
    inPlace: 'na',
    examNote: {
      en: 'Eliminates false overflow via (rear + 1) % MAX == front.',
      bn: '(rear + 1) % MAX == front ব্যবহার করে মিথ্যা ওভারফ্লো দূর করে।',
      hinglish: '(rear + 1) % MAX == front se linear queue ka false overflow khatam hota hai.',
    },
    lessonId: 'u2-05-circular-priority-queue',
    visualizerId: 'circular-queue',
  },
  {
    id: 'singly-linked-list',
    unit: 3,
    category: 'structures',
    name: {
      en: 'Singly Linked List (Head Insert / Search)',
      bn: 'সিঙ্গলি লিংকড লিস্ট (Head Insert / Search)',
      hinglish: 'Singly Linked List (Head Insert / Search)',
    },
    bestTime: 'O(1)',
    avgTime: 'O(n)',
    worstTime: 'O(n)',
    space: 'O(n)',
    stable: 'na',
    inPlace: 'na',
    examNote: {
      en: 'O(1) insert/delete at head; O(n) search or delete at tail without prev pointer.',
      bn: 'শুরুতে ইনসার্ট/ডিলিট O(1); সার্চ বা শেষ নোড ডিলিট O(n)।',
      hinglish: 'Head par insert/delete O(1); search aur tail delete O(n).',
    },
    lessonId: 'u3-01-singly-linked-list',
    visualizerId: 'linked-list-traverse',
  },
  {
    id: 'doubly-linked-list',
    unit: 3,
    category: 'structures',
    name: {
      en: 'Doubly Linked List (Given Node Delete)',
      bn: 'ডাবলি লিংকড লিস্ট (নোড ডিলিট)',
      hinglish: 'Doubly Linked List (Given Node Delete)',
    },
    bestTime: 'O(1)',
    avgTime: 'O(1)*',
    worstTime: 'O(n)',
    space: 'O(n)',
    stable: 'na',
    inPlace: 'na',
    examNote: {
      en: 'O(1) delete when node pointer is given; inserting between 2 nodes updates 4 links.',
      bn: 'পয়েন্টার থাকলে O(1) ডিলিট; মাঝে ইনসার্ট করতে ৪টি লিংক আপডেট হয়।',
      hinglish: 'Node pointer ho toh O(1) delete; middle insert mein 4 pointer links update hote hain.',
    },
    lessonId: 'u3-03-header-doubly-circular-ll',
    visualizerId: 'linked-list-traverse',
  },
  {
    id: 'bst-ops',
    unit: 3,
    category: 'structures',
    name: {
      en: 'Binary Search Tree (Search / Insert / Delete)',
      bn: 'বাইনারি সার্চ ট্রি (Search / Insert / Delete)',
      hinglish: 'Binary Search Tree (Search / Insert / Delete)',
    },
    bestTime: 'O(1)',
    avgTime: 'O(log n)',
    worstTime: 'O(n)',
    space: 'O(h)',
    stable: 'na',
    inPlace: 'na',
    examNote: {
      en: 'Inorder yields sorted ascending keys; skewed sorted input degrades height to O(n).',
      bn: 'Inorder সর্টেড ক্রম দেয়; সর্টেড ইনপুটে ট্রি skewed হয়ে O(n) হয়।',
      hinglish: 'Inorder sorted ascending output deta hai; sorted input par skewed hokar O(n).',
    },
    lessonId: 'u3-05-bst-operations',
    visualizerId: 'bst-search',
  },
  {
    id: 'avl-tree',
    unit: 3,
    category: 'structures',
    name: {
      en: 'AVL Tree (Self-Balancing BST)',
      bn: 'AVL ট্রি (হাইট-ব্যালান্সড BST)',
      hinglish: 'AVL Tree (Height-Balanced BST)',
    },
    bestTime: 'O(1)',
    avgTime: 'O(log n)',
    worstTime: 'O(log n)',
    space: 'O(n)',
    stable: 'na',
    inPlace: 'na',
    examNote: {
      en: 'Balance Factor BF = h(L) - h(R) ∈ {-1, 0, +1}; rotations LL, RR, LR, RL.',
      bn: 'Balance Factor ∈ {-1, 0, +1}; ৪টি রোটেশন: LL, RR, LR, RL।',
      hinglish: 'BF = h(L) - h(R) ∈ {-1, 0, +1}; worst-case hamesha O(log n).',
    },
    lessonId: 'u3-06-avl-btree-bplustree',
    visualizerId: 'bst-search',
  },
  {
    id: 'btree-ops',
    unit: 3,
    category: 'structures',
    name: {
      en: 'B-Tree / B+ Tree (Order m)',
      bn: 'B-ট্রি / B+ ট্রি (অর্ডার m)',
      hinglish: 'B-Tree / B+ Tree (Order m)',
    },
    bestTime: 'O(1)',
    avgTime: 'O(log_m n)',
    worstTime: 'O(log_m n)',
    space: 'O(n)',
    stable: 'na',
    inPlace: 'na',
    examNote: {
      en: 'Grows bottom-up at root; B+ Tree links leaves for fast DBMS range scans.',
      bn: 'রুট থেকে উপরের দিকে বাড়ে; B+ ট্রি পাতাগুলো যুক্ত রাখে (DBMS ইনডেক্সিং)।',
      hinglish: 'Root par bottom-up grow karta hai; B+ Tree leaves linked list se range query fast.',
    },
    lessonId: 'u3-06-avl-btree-bplustree',
  },
  {
    id: 'hash-table',
    unit: 4,
    category: 'structures',
    name: {
      en: 'Hash Table (Chaining / Open Addressing)',
      bn: 'হ্যাশ টেবিল (Chaining / Probing)',
      hinglish: 'Hash Table (Chaining / Probing)',
    },
    bestTime: 'O(1)',
    avgTime: 'O(1)',
    worstTime: 'O(n)',
    space: 'O(n)',
    stable: 'na',
    inPlace: 'na',
    examNote: {
      en: 'Load factor α = n/m; linear probing causes primary clustering; double hashing avoids both.',
      bn: 'Load factor α = n/m; linear probing-এ primary clustering হয়।',
      hinglish: 'Load factor α = n/m; linear probing primary clustering deta hai, double hashing best.',
    },
    lessonId: 'u4-03-hashing',
    visualizerId: 'hash-linear-probing',
  },

  // Sorting Algorithms (Unit 4)
  {
    id: 'bubble-sort',
    unit: 4,
    category: 'sorting',
    name: {
      en: 'Bubble Sort (Optimized flag)',
      bn: 'বাবল সর্ট (অপ্টিমাইজড)',
      hinglish: 'Bubble Sort (Optimized)',
    },
    bestTime: 'O(n)',
    avgTime: 'O(n²)',
    worstTime: 'O(n²)',
    space: 'O(1)',
    stable: 'yes',
    inPlace: 'yes',
    examNote: {
      en: 'O(n) best case only with early-exit swapped flag on already-sorted input.',
      bn: 'swapped ফ্ল্যাগ ব্যবহার করলে আগে থেকে সর্টেড ডেটায় সেরা সময় O(n)।',
      hinglish: 'Swapped flag lagane par already-sorted input par best case O(n).',
    },
    lessonId: 'u4-01-elementary-sorts',
  },
  {
    id: 'selection-sort',
    unit: 4,
    category: 'sorting',
    name: {
      en: 'Selection Sort',
      bn: 'সিলেকশন সর্ট',
      hinglish: 'Selection Sort',
    },
    bestTime: 'O(n²)',
    avgTime: 'O(n²)',
    worstTime: 'O(n²)',
    space: 'O(1)',
    stable: 'no',
    inPlace: 'yes',
    examNote: {
      en: 'Always O(n²) comparisons, but at most n - 1 swaps (minimizes writes).',
      bn: 'তুলনা সর্বদা O(n²), কিন্তু সর্বোচ্চ n - 1 বার সোয়াপ হয়।',
      hinglish: 'Comparisons hamesha O(n²), par swaps sirf O(n) (at most n - 1).',
    },
    lessonId: 'u4-01-elementary-sorts',
  },
  {
    id: 'insertion-sort',
    unit: 4,
    category: 'sorting',
    name: {
      en: 'Insertion Sort',
      bn: 'ইনসার্শন সর্ট',
      hinglish: 'Insertion Sort',
    },
    bestTime: 'O(n)',
    avgTime: 'O(n²)',
    worstTime: 'O(n²)',
    space: 'O(1)',
    stable: 'yes',
    inPlace: 'yes',
    examNote: {
      en: 'Adaptive & online; best choice for small or nearly-sorted arrays.',
      bn: 'অ্যাডাপ্টিভ; ছোট বা প্রায়-সর্টেড অ্যারের জন্য সবচেয়ে দ্রুত।',
      hinglish: 'Adaptive aur stable; small ya nearly-sorted arrays par sabse fast.',
    },
    lessonId: 'u4-01-elementary-sorts',
    visualizerId: 'insertion-sort',
  },
  {
    id: 'merge-sort',
    unit: 4,
    category: 'sorting',
    name: {
      en: 'Merge Sort',
      bn: 'মার্জ সর্ট',
      hinglish: 'Merge Sort',
    },
    bestTime: 'O(n log n)',
    avgTime: 'O(n log n)',
    worstTime: 'O(n log n)',
    space: 'O(n)',
    stable: 'yes',
    inPlace: 'no',
    examNote: {
      en: 'Recurrence T(n) = 2T(n/2) + cn; stable & ideal for external/linked-list sorting.',
      bn: 'T(n) = 2T(n/2) + cn; স্টেবল এবং এক্সটার্নাল সর্টিংয়ের ভিত্তি।',
      hinglish: 'T(n) = 2T(n/2) + cn; har case mein O(n log n), stable, O(n) extra array.',
    },
    lessonId: 'u4-02-advanced-sorts-comparison',
  },
  {
    id: 'quick-sort',
    unit: 4,
    category: 'sorting',
    name: {
      en: 'Quick Sort',
      bn: 'কুইক সর্ট',
      hinglish: 'Quick Sort',
    },
    bestTime: 'O(n log n)',
    avgTime: 'O(n log n)',
    worstTime: 'O(n²)',
    space: 'O(log n)',
    stable: 'no',
    inPlace: 'yes',
    examNote: {
      en: 'Worst case O(n²) on already-sorted input with first/last pivot ("SlowSort" PYQ).',
      bn: 'সর্টেড অ্যারেতে প্রথম/শেষ পিভট নিলে O(n²) হয় (MAKAUT-এর অতি পরিচিত প্রশ্ন)।',
      hinglish: 'Sorted input par first/last pivot lene se worst case O(n²) ("SlowSort" PYQ).',
    },
    lessonId: 'u4-02-advanced-sorts-comparison',
  },
  {
    id: 'heap-sort',
    unit: 4,
    category: 'sorting',
    name: {
      en: 'Heap Sort',
      bn: 'হিপ সর্ট',
      hinglish: 'Heap Sort',
    },
    bestTime: 'O(n log n)',
    avgTime: 'O(n log n)',
    worstTime: 'O(n log n)',
    space: 'O(1)',
    stable: 'no',
    inPlace: 'yes',
    examNote: {
      en: 'Build-Max-Heap is O(n); n - 1 extract-max heapifies take O(n log n) in-place.',
      bn: 'Build-Heap O(n) এবং ইন-প্লেস O(1) অতিরিক্ত মেমোরিতে O(n log n) গ্যারান্টি।',
      hinglish: 'Build-Heap O(n), in-place O(1) space aur guaranteed O(n log n) worst case.',
    },
    lessonId: 'u4-02-advanced-sorts-comparison',
  },
  {
    id: 'radix-sort',
    unit: 4,
    category: 'sorting',
    name: {
      en: 'Radix Sort (LSD)',
      bn: 'র‍্যাডিক্স সর্ট (LSD)',
      hinglish: 'Radix Sort (LSD)',
    },
    bestTime: 'O(d(n+k))',
    avgTime: 'O(d(n+k))',
    worstTime: 'O(d(n+k))',
    space: 'O(n + k)',
    stable: 'yes',
    inPlace: 'no',
    examNote: {
      en: 'Non-comparison linear sort for d-digit integers using stable Counting Sort per digit.',
      bn: 'তুলনাবিহীন সর্ট; d অঙ্কের পূর্ণসংখ্যার জন্য প্রতিটি অঙ্কে Counting Sort চালায়।',
      hinglish: 'Non-comparison sort; d digits ke liye stable Counting Sort har digit par.',
    },
    lessonId: 'u4-02-advanced-sorts-comparison',
  },

  // Graphs (Unit 4)
  {
    id: 'bfs-dfs',
    unit: 4,
    category: 'graphs',
    name: {
      en: 'Graph BFS / DFS (Adjacency List)',
      bn: 'গ্রাফ BFS / DFS (Adjacency List)',
      hinglish: 'Graph BFS / DFS (Adjacency List)',
    },
    bestTime: 'O(V + E)',
    avgTime: 'O(V + E)',
    worstTime: 'O(V + E)',
    space: 'O(V)',
    stable: 'na',
    inPlace: 'na',
    examNote: {
      en: 'Becomes O(V²) with Adjacency Matrix. BFS uses Queue; DFS uses Stack/Recursion.',
      bn: 'Adjacency Matrix-এ O(V²)। BFS → Queue; DFS → Stack/রিকার্সন।',
      hinglish: 'Adjacency Matrix par O(V²). BFS uses Queue; DFS uses Stack/Recursion.',
    },
    lessonId: 'u4-05-graph-bfs-dfs',
    visualizerId: 'graph-bfs',
  },
  {
    id: 'kruskal-prim-dijkstra',
    unit: 4,
    category: 'graphs',
    name: {
      en: 'Kruskal / Prim MST & Dijkstra SSSP',
      bn: 'Kruskal / Prim MST এবং Dijkstra',
      hinglish: 'Kruskal / Prim MST & Dijkstra',
    },
    bestTime: 'O(E log V)',
    avgTime: 'O(E log V)',
    worstTime: 'O(V²) arr',
    space: 'O(V + E)',
    stable: 'na',
    inPlace: 'na',
    examNote: {
      en: 'Kruskal: O(E log E) with Union-Find. Prim & Dijkstra: O(V²) array / O(E log V) min-heap (weights ≥ 0).',
      bn: 'Kruskal: O(E log E) (Union-Find); Prim ও Dijkstra: O(V²) অ্যারে বা O(E log V) হিপ।',
      hinglish: 'Kruskal O(E log E) DSU se; Prim & Dijkstra O(V²) array ya O(E log V) min-heap (non-negative weights).',
    },
    lessonId: 'u4-05-graph-bfs-dfs',
    visualizerId: 'graph-bfs',
  },
];

export const EXAM_C_TEMPLATES: ExamCTemplate[] = [
  {
    id: 'tpl-binary-search',
    unit: 1,
    title: {
      en: 'Iterative Binary Search (Overflow-Safe)',
      bn: 'ইটারেটিভ বাইনারি সার্চ (C ফাংশন)',
      hinglish: 'Iterative Binary Search (C Function)',
    },
    complexity: 'Time: O(log n) · Space: O(1)',
    code: `int binarySearch(int a[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == key) return mid;
        else if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
    examTip: {
      en: 'Always write `low <= high` (not `<`), otherwise a 1-element remaining range is skipped.',
      bn: 'অবশ্যই `low <= high` লিখবেন (`<` নয়), নতুবা শেষ ১টি উপাদান বাদ পড়ে যাবে।',
      hinglish: 'Hamesha `low <= high` likhna (`<` nahi), warna single remaining element miss hoga.',
    },
    lessonId: 'u1-05-binary-search',
    visualizerId: 'binary-search',
  },
  {
    id: 'tpl-circular-queue',
    unit: 2,
    title: {
      en: 'Circular Queue Enqueue & Dequeue (Array)',
      bn: 'সার্কুলার কিউ Enqueue ও Dequeue (অ্যারে)',
      hinglish: 'Circular Queue Enqueue & Dequeue (Array)',
    },
    complexity: 'Time: O(1) · Space: O(MAX)',
    code: `#define MAX 10
int cq[MAX], front = -1, rear = -1;

void enqueue(int x) {
    if ((rear + 1) % MAX == front) { printf("Overflow\\n"); return; }
    if (front == -1) front = 0;
    rear = (rear + 1) % MAX;
    cq[rear] = x;
}

int dequeue(void) {
    if (front == -1) { printf("Underflow\\n"); return -1; }
    int val = cq[front];
    if (front == rear) front = rear = -1;
    else front = (front + 1) % MAX;
    return val;
}`,
    examTip: {
      en: 'Remember the reset line `if (front == rear) front = rear = -1;` when deleting the last element.',
      bn: 'শেষ উপাদান ডিলিট করার সময় `if (front == rear) front = rear = -1;` লাইনটি ভুলবেন না।',
      hinglish: 'Last element nikalte waqt `if (front == rear) front = rear = -1;` reset zaroor likhna.',
    },
    lessonId: 'u2-05-circular-priority-queue',
    visualizerId: 'circular-queue',
  },
  {
    id: 'tpl-poly-ll-add',
    unit: 3,
    title: {
      en: 'Polynomial Addition using Singly Linked List (#1 MAKAUT Repeat)',
      bn: 'সিঙ্গলি লিংকড লিস্ট দিয়ে পলিনোমিয়াল যোগ (#১ MAKAUT রিপিট)',
      hinglish: 'Polynomial Addition via Singly Linked List (#1 MAKAUT Repeat)',
    },
    complexity: 'Time: O(m + n) · Space: O(m + n)',
    code: `struct Term {
    int coeff, exp;
    struct Term *next;
};

struct Term* addPoly(struct Term *p1, struct Term *p2) {
    struct Term dummy = {0, 0, NULL}, *tail = &dummy;
    while (p1 && p2) {
        struct Term *n = (struct Term*)malloc(sizeof(struct Term));
        n->next = NULL;
        if (p1->exp > p2->exp) { n->coeff = p1->coeff; n->exp = p1->exp; p1 = p1->next; }
        else if (p2->exp > p1->exp) { n->coeff = p2->coeff; n->exp = p2->exp; p2 = p2->next; }
        else {
            int sum = p1->coeff + p2->coeff;
            int e = p1->exp; p1 = p1->next; p2 = p2->next;
            if (sum == 0) { free(n); continue; }
            n->coeff = sum; n->exp = e;
        }
        tail = tail->next = n;
    }
    struct Term *rem = p1 ? p1 : p2;
    while (rem) {
        struct Term *n = (struct Term*)malloc(sizeof(struct Term));
        n->coeff = rem->coeff; n->exp = rem->exp; n->next = NULL;
        tail = tail->next = n; rem = rem->next;
    }
    return dummy.next;
}`,
    examTip: {
      en: 'Repeated 9+ times in MAKAUT Group C! Skip zero-sum terms and append remaining terms cleanly.',
      bn: 'MAKAUT গ্রুপ C-তে ৯+ বার এসেছে! যোগফল ০ হলে নোড বাদ দিন এবং বাকি টার্মগুলো যুক্ত করুন।',
      hinglish: 'MAKAUT Group C ka #1 repeat! Sum == 0 term skip karo aur remaining tail nodes append karo.',
    },
    lessonId: 'u3-02-sll-ops-linked-stack-queue',
    visualizerId: 'linked-list-traverse',
  },
  {
    id: 'tpl-bst-insert-delete',
    unit: 3,
    title: {
      en: 'BST Insert & 3-Case Delete (Bug-Free Recursive)',
      bn: 'BST ইনসার্ট ও ৩-কেস ডিলিট (সঠিক রিকার্সিভ C)',
      hinglish: 'BST Insert & 3-Case Delete (Bug-Free Recursive)',
    },
    complexity: 'Avg: O(log n) · Worst: O(n)',
    code: `struct Node { int data; struct Node *left, *right; };

struct Node* insertBST(struct Node *r, int k) {
    if (!r) {
        struct Node *n = (struct Node*)malloc(sizeof(struct Node));
        n->data = k; n->left = n->right = NULL; return n;
    }
    if (k < r->data) r->left = insertBST(r->left, k);
    else if (k > r->data) r->right = insertBST(r->right, k);
    return r;
}

struct Node* deleteBST(struct Node *r, int k) {
    if (!r) return NULL;
    if (k < r->data) r->left = deleteBST(r->left, k);
    else if (k > r->data) r->right = deleteBST(r->right, k);
    else {
        if (!r->left) { struct Node *t = r->right; free(r); return t; }
        if (!r->right) { struct Node *t = r->left; free(r); return t; }
        struct Node *s = r->right;
        while (s->left) s = s->left; // Inorder successor
        r->data = s->data;
        r->right = deleteBST(r->right, s->data);
    }
    return r;
}`,
    examTip: {
      en: 'Avoid common exam-guide BST deletion typos (`nroot` & `& &x`) by writing this crisp recursive 3-case pattern.',
      bn: 'প্রচলিত গাইডের ভুল BST ডিলিট কোড এড়িয়ে এই পরিচ্ছন্ন রিকার্সিভ ৩-কেস ডিলিট লিখুন।',
      hinglish: 'Common exam-guide ke buggy BST delete code se bacho — yeh clean recursive 3-case delete full 15M dilata hai.',
    },
    lessonId: 'u3-05-bst-operations',
    visualizerId: 'bst-search',
  },
  {
    id: 'tpl-iterative-inorder',
    unit: 3,
    title: {
      en: 'Non-Recursive Inorder Traversal (Explicit Stack)',
      bn: 'নন-রিকার্সিভ ইন-অর্ডার ট্রাভার্সাল (স্ট্যাক)',
      hinglish: 'Non-Recursive Inorder Traversal (Explicit Stack)',
    },
    complexity: 'Time: O(n) · Space: O(h)',
    code: `void inorderIterative(struct Node *root) {
    struct Node *st[100], *cur = root;
    int top = -1;
    while (cur != NULL || top >= 0) {
        while (cur != NULL) {
            st[++top] = cur;
            cur = cur->left;
        }
        cur = st[top--];
        printf("%d ", cur->data);
        cur = cur->right;
    }
}`,
    examTip: {
      en: 'Outer loop MUST be `cur != NULL || top >= 0` (fixes the inverted `isEmpty` bug printed in common exam guides).',
      bn: 'বাইরের লুপ অবশ্যই `cur != NULL || top >= 0` হবে (প্রচলিত গাইডের উল্টো `isEmpty` শর্ত সংশোধন)।',
      hinglish: 'Outer loop `cur != NULL || top >= 0` hona zaroori hai (common exam guides mein inverted `isEmpty` bug milta hai).',
    },
    lessonId: 'u3-04-trees-binary-threaded',
  },
  {
    id: 'tpl-quicksort-partition',
    unit: 4,
    title: {
      en: 'Quick Sort + Lomuto Partition',
      bn: 'কুইক সর্ট ও পার্টিশন (C ফাংশন)',
      hinglish: 'Quick Sort + Partition (C Function)',
    },
    complexity: 'Avg: O(n log n) · Worst: O(n²)',
    code: `int partition(int a[], int low, int high) {
    int pivot = a[high], i = low - 1, tmp;
    for (int j = low; j < high; j++) {
        if (a[j] <= pivot) {
            i++;
            tmp = a[i]; a[i] = a[j]; a[j] = tmp;
        }
    }
    tmp = a[i + 1]; a[i + 1] = a[high]; a[high] = tmp;
    return i + 1;
}

void quickSort(int a[], int low, int high) {
    if (low < high) {
        int p = partition(a, low, high);
        quickSort(a, low, p - 1);
        quickSort(a, p + 1, high);
    }
}`,
    examTip: {
      en: 'State both recurrences: Best/Avg T(n) = 2T(n/2) + n → O(n log n); Worst T(n) = T(n-1) + n → O(n²).',
      bn: 'দুটি রেকারেন্সই লিখুন: সেরা/গড় T(n)=2T(n/2)+n; সবচেয়ে খারাপ T(n)=T(n-1)+n।',
      hinglish: 'Dono recurrence likhna: Avg T(n)=2T(n/2)+n → O(n log n); Worst T(n)=T(n-1)+n → O(n²).',
    },
    lessonId: 'u4-02-advanced-sorts-comparison',
  },
  {
    id: 'tpl-graph-bfs',
    unit: 4,
    title: {
      en: 'Graph Breadth-First Search (BFS using Queue)',
      bn: 'গ্রাফ BFS ট্রাভার্সাল (Queue ব্যবহার করে)',
      hinglish: 'Graph BFS Traversal (Queue)',
    },
    complexity: 'Matrix: O(V²) · List: O(V + E)',
    code: `void bfs(int n, int adj[][10], int start) {
    int vis[10] = {0}, q[10], f = 0, r = 0;
    vis[start] = 1;
    q[r++] = start;
    while (f < r) {
        int u = q[f++];
        printf("%d ", u);
        for (int v = 0; v < n; v++) {
            if (adj[u][v] && !vis[v]) {
                vis[v] = 1; // Mark visited ON ENQUEUE!
                q[r++] = v;
            }
        }
    }
}`,
    examTip: {
      en: 'Always mark `vis[v] = 1` when ENQUEUING (not on dequeue) to prevent duplicate entries in the queue.',
      bn: 'Queue-তে ঢোকানোর সময়েই `vis[v] = 1` মার্ক করুন, নতুবা একই নোড বারবার ঢুকে যাবে।',
      hinglish: '`vis[v] = 1` hamesha enqueue karte waqt mark karo, warna same vertex baar-baar queue mein aayega.',
    },
    lessonId: 'u4-05-graph-bfs-dfs',
    visualizerId: 'graph-bfs',
  },
];

export const EXAM_FORMULAS: ExamFormulaCard[] = [
  {
    id: 'fm-2d-array-address',
    unit: 1,
    title: {
      en: '2D Array Address Calculation (Row vs Column Major)',
      bn: '2D অ্যারে ঠিকানা নির্ণয় (Row বনাম Column Major)',
      hinglish: '2D Array Address Formulas (Row vs Column Major)',
    },
    formula:
      'Row-Major: Loc(A[i][j]) = Base + w · [ (i - Lr)·C + (j - Lc) ]\nCol-Major: Loc(A[i][j]) = Base + w · [ (j - Lc)·R + (i - Lr) ]',
    workedExample: {
      en: '3×4 int matrix (R=3, C=4, w=4, Base=2000, 1-based): Col-Major A[3][2] = 2000 + 4·[(2-1)·3 + (3-1)] = 2000 + 20 = 2020.',
      bn: '3×4 ম্যাট্রিক্স (R=3, C=4, w=4, Base=2000, 1-based): Col-Major A[3][2] = 2000 + 4·[1·3 + 2] = 2020।',
      hinglish: '3×4 matrix (R=3, C=4, w=4, Base=2000, 1-based): Col-Major A[3][2] = 2000 + 4·[(2-1)·3 + (3-1)] = 2020.',
    },
    examTrap: {
      en: 'Check whether indexing starts at 0 or 1 (Lr, Lc) and remember Col-Major multiplies by Rows R, not Columns C!',
      bn: 'ইনডেক্স 0-based না 1-based তা দেখুন — Col-Major-এ R (সারি সংখ্যা) দিয়ে গুণ হয়, C দিয়ে নয়!',
      hinglish: '0-based ya 1-based dhyan se dekho — Col-Major mein R (rows) multiply hota hai, C nahi!',
    },
    lessonId: 'u1-01-terminologies-org',
  },
  {
    id: 'fm-asymptotic-recurrence',
    unit: 1,
    title: {
      en: 'Key Recurrences & Harmonic Series',
      bn: 'গুরুত্বপূর্ণ রেকারেন্স ও হারমোনিক ধারা',
      hinglish: 'Key Recurrences & Harmonic Series',
    },
    formula:
      'Binary Search: T(n) = T(n/2) + c  ⇒  Θ(log n)\nMerge Sort:    T(n) = 2T(n/2) + cn ⇒ Θ(n log n)\nHarmonic Sum:  T(n) = T(n-1) + 1/n ⇒ Θ(log n)',
    workedExample: {
      en: 'Tower of Hanoi: T(n) = 2T(n-1) + 1, T(1) = 1 ⇒ 2^n - 1 moves ⇒ Θ(2^n).',
      bn: 'Tower of Hanoi: T(n) = 2T(n-1) + 1 ⇒ মোট 2^n - 1 টি চাল ⇒ Θ(2^n)।',
      hinglish: 'Tower of Hanoi: T(n) = 2T(n-1) + 1 ⇒ 2^n - 1 moves ⇒ Θ(2^n).',
    },
    examTrap: {
      en: 'Do not confuse T(n) = T(n-1) + 1/n (O(log n)) with T(n) = T(n-1) + n (O(n²)).',
      bn: 'T(n) = T(n-1) + 1/n (O(log n))-এর সাথে T(n) = T(n-1) + n (O(n²)) গুলিয়ে ফেলবেন না।',
      hinglish: 'T(n) = T(n-1) + 1/n (O(log n)) ko T(n) = T(n-1) + n (O(n²)) se confuse mat karna.',
    },
    lessonId: 'u1-03-asymptotic-tradeoff',
  },
  {
    id: 'fm-infix-precedence',
    unit: 2,
    title: {
      en: 'Operator Precedence & Associativity (Infix → Postfix)',
      bn: 'অপারেটর প্রাধান্য ও অ্যাসোসিয়েটিভিটি (Infix → Postfix)',
      hinglish: 'Operator Precedence & Associativity (Infix → Postfix)',
    },
    formula:
      'High: ^ / $ (Exponentiation) → Right-to-Left\nMid:  * , / , %              → Left-to-Right\nLow:  + , -                  → Left-to-Right',
    workedExample: {
      en: 'Postfix eval `2 3 1 * + 9 -`: push 2,3,1 → 3*1=3 → 2+3=5 → 5-9 = -4.',
      bn: 'Postfix `2 3 1 * + 9 -`: 3*1=3 → 2+3=5 → 5-9 = -4।',
      hinglish: 'Postfix `2 3 1 * + 9 -`: 3*1=3 → 2+3=5 → 5-9 = -4.',
    },
    examTrap: {
      en: 'In Postfix evaluation, popping `op2` then `op1` computes `op1 - op2` (NOT `op2 - op1`)! And `^` is Right-Associative.',
      bn: 'প্রথমে পপ হওয়া মান `op2`, পরেরটি `op1`: হিসাব হবে `op1 - op2`! আর `^` হলো Right-Associative।',
      hinglish: 'Pehla pop `op2` aur doosra `op1` hota hai: `op1 - op2` calculate karo! Aur `^` Right-Associative hai.',
    },
    lessonId: 'u2-02-infix-to-postfix',
  },
  {
    id: 'fm-binary-tree-identities',
    unit: 3,
    title: {
      en: 'Binary Tree & Catalan Identities',
      bn: 'বাইনারি ট্রি ও ক্যাটালান সূত্রাবলি',
      hinglish: 'Binary Tree & Catalan Identities',
    },
    formula:
      'Leaves vs Degree-2: n_0 = n_2 + 1  (⇒ n_2 = n_0 - 1)\nMax Nodes (depth k): 2^k - 1  |  NULL links: n + 1\nDistinct Binary Trees (Catalan): C_n = (2n)! / ((n+1)!·n!)',
    workedExample: {
      en: 'For n = 4 unlabeled nodes: C_4 = 8! / (5!·4!) = 14 distinct binary trees. Full BT with n internal nodes has 2n + 1 total nodes.',
      bn: 'n = 4 হলে C_4 = 14 টি ভিন্ন বাইনারি ট্রি। nটি অভ্যন্তরীণ নোডযুক্ত Full BT-তে মোট 2n + 1 নোড।',
      hinglish: 'n = 4 ke liye C_4 = 14 distinct binary trees. n internal nodes wale Full BT mein 2n + 1 total nodes.',
    },
    examTrap: {
      en: '1-based array binary tree: left = 2i, right = 2i+1, parent = floor(i/2) (so parent of 6 is 3, never 5!).',
      bn: '1-based অ্যারে ট্রিতে parent(i) = floor(i/2) (ইনডেক্স 6-এর প্যারেন্ট 3, কখনোই 5 নয়!)।',
      hinglish: '1-based array binary tree mein parent(i) = floor(i/2) (index 6 ka parent 3 hota hai, 5 nahi!).',
    },
    lessonId: 'u3-04-trees-binary-threaded',
  },
  {
    id: 'fm-avl-fibonacci',
    unit: 3,
    title: {
      en: 'AVL Balance Factor, Rotations & Min-Node Recurrence',
      bn: 'AVL ব্যালান্স ফ্যাক্টর, রোটেশন ও ন্যূনতম নোড',
      hinglish: 'AVL Balance Factor, Rotations & Min Nodes',
    },
    formula:
      'BF(u) = height(left) - height(right) ∈ {-1, 0, +1}\nMin Nodes for height h (0-based): N(h) = N(h-1) + N(h-2) + 1\nN(0)=1, N(1)=2, N(2)=4, N(3)=7, N(4)=12',
    workedExample: {
      en: 'With 7 nodes, N(3) = 7 ≤ 7 < N(4) = 12 ⇒ maximum possible AVL height = 3. LL → Right Rotate; RR → Left Rotate; LR → Left then Right; RL → Right then Left.',
      bn: '৭টি নোডে N(3) = 7 < 12 ⇒ সর্বোচ্চ AVL উচ্চতা 3। LL → Right; RR → Left; LR → Left+Right; RL → Right+Left।',
      hinglish: '7 nodes par N(3) = 7 ⇒ max AVL height = 3. LL → Right; RR → Left; LR → Left+Right; RL → Right+Left.',
    },
    examTrap: {
      en: 'Always classify the imbalance path from the unbalanced node toward the inserted key (e.g., 8→7→6 is LL → Right Rotation).',
      bn: 'অসামঞ্জস্য নোড থেকে নতুন কী-র পথ দেখে LL/RR/LR/RL নির্ণয় করুন (8→7→6 হলো LL, RR নয়)।',
      hinglish: 'Imbalance node se inserted key ka path dekho (8→7→6 LL hai, RR nahi — Right Rotation lagta hai).',
    },
    lessonId: 'u3-06-avl-btree-bplustree',
  },
  {
    id: 'fm-btree-rules',
    unit: 3,
    title: {
      en: 'B-Tree of Order m Bounds',
      bn: 'm ক্রমের B-ট্রি সীমা সূত্র',
      hinglish: 'Order-m B-Tree Bounds',
    },
    formula:
      'Max children = m  |  Max keys = m - 1\nMin children (non-root) = ceil(m / 2)  |  Min keys = ceil(m / 2) - 1',
    workedExample: {
      en: 'Order 4 B-Tree: max 3 keys & 4 children; non-root min 1 key & 2 children. Split occurs when a 4th key enters a node.',
      bn: 'অর্ডার 4 B-ট্রি: সর্বোচ্চ ৩টি কী; ৪র্থ কী এলে নোড স্প্লিট হয়ে মধ্যম কী উপরে ওঠে।',
      hinglish: 'Order 4 B-Tree: max 3 keys, min 1 key (non-root). 4th key aate hi split karke middle key promote karo.',
    },
    examTrap: {
      en: 'B-Trees always grow upward at the ROOT (all leaves remain at identical depth).',
      bn: 'B-ট্রি সবসময় রুট থেকে উপরের দিকে বাড়ে এবং সব পাতা একই গভীরতায় থাকে।',
      hinglish: 'B-Tree hamesha ROOT par grow karta hai, isliye saari leaves hamesha same level par rehti hain.',
    },
    lessonId: 'u3-06-avl-btree-bplustree',
  },
  {
    id: 'fm-hashing-probing',
    unit: 4,
    title: {
      en: 'Hashing Load Factor & Collision Probing Formulas',
      bn: 'হ্যাশিং লোড ফ্যাক্টর ও প্রোবিং সূত্র',
      hinglish: 'Hashing Load Factor & Probing Formulas',
    },
    formula:
      'Load Factor: α = n / m   (keys n, table slots m)\nLinear:    h(k, i) = (h(k) + i) mod m\nQuadratic: h(k, i) = (h(k) + c1·i + c2·i²) mod m\nDouble:    h(k, i) = (h1(k) + i·h2(k)) mod m',
    workedExample: {
      en: 'Hash FUNCTIONS generate the index (Division, Mid-Square, Folding); Collision RESOLUTION handles clashes (Chaining, Linear/Quadratic Probing, Double Hashing).',
      bn: 'হ্যাশ ফাংশন: Division, Mid-Square, Folding। কলিশন সমাধান: Chaining, Probing, Double Hashing।',
      hinglish: 'Hash Functions: Division, Mid-Square, Folding. Collision Resolution: Chaining, Probing, Double Hashing.',
    },
    examTrap: {
      en: 'For open addressing, α must stay ≤ 1 (typically < 0.7); for chaining, α can exceed 1.',
      bn: 'Open addressing-এ α ≤ 1 হতেই হবে; Separate Chaining-এ α > 1 হতে পারে।',
      hinglish: 'Open addressing mein α ≤ 1 mandatory hai; chaining mein α > 1 ho sakta hai.',
    },
    lessonId: 'u4-03-hashing',
  },
  {
    id: 'fm-graph-handshaking',
    unit: 4,
    title: {
      en: 'Graph Edge Bounds & Handshaking Lemma',
      bn: 'গ্রাফ এজ সীমা ও হ্যান্ডশেকিং লেমা',
      hinglish: 'Graph Edge Bounds & Handshaking Lemma',
    },
    formula:
      'Handshaking Lemma: ∑ deg(v) = 2|E|  (always EVEN; self-loop = +2)\nUndirected Simple: Min connected = n - 1  |  Max (K_n) = n(n - 1) / 2\nDirected Simple (no loops): Max = n(n - 1)',
    workedExample: {
      en: '5-node complete directed graph has 5×4 = 20 directed edges (undirected K_5 has 10). Odd-degree vertex count is ALWAYS even.',
      bn: '৫ নোডের Complete Directed গ্রাফে 5×4 = 20 এজ (Undirected-এ 10)। বিজোড় ডিগ্রি ভার্টেক্সের সংখ্যা সর্বদা জোড়।',
      hinglish: '5-node complete digraph mein 5×4 = 20 edges hote hain (undirected K_5 mein 10). Odd-degree vertices ki count hamesha even.',
    },
    examTrap: {
      en: 'Path = no repeated VERTICES; Trail = no repeated EDGES; Digraph adjacency matrix is Asymmetric; In-degree 0 = Source/Root (not Isolated).',
      bn: 'Path = ভার্টেক্স রিপিট নয়; Digraph ম্যাট্রিক্স Asymmetric; In-degree 0 = Source/Root (Isolated নয়)।',
      hinglish: 'Path = no vertex repeat; Digraph matrix Asymmetric; In-degree 0 = Source/Root (Isolated nahi).',
    },
    lessonId: 'u4-04-graphs-representations',
  },
];

export function getLiveOrganizerMisprints(): PyqQuestion[] {
  return MAKAUT_PYQS.filter((q) => Boolean(q.organizerCorrection)).sort(
    (a, b) => a.unit - b.unit || b.years.length - a.years.length
  );
}
