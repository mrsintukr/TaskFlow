import type { Lesson } from '../../types/curriculum.ts';

export const UNIT_4_LESSONS: Lesson[] = [
  {
    id: 'u4-01-elementary-sorts',
    stageId: 'unit-4',
    unitNumber: 4,
    unitTitle: 'Unit 4: Sorting, Hashing & Graphs',
    sequence: 17,
    title: 'Elementary Sorts: Selection, Bubble & Insertion Sort',
    shortTitle: 'Selection, Bubble & Insertion Sort',
    learningObjective:
      'Compare stability, in-place behavior, and best/worst-case complexities of Selection, Bubble, and Insertion Sort, and trace Insertion Sort.',
    estimatedMinutes: 7,
    prerequisites: ['Unit 1: Arrays & Loops'],
    language: 'c',
    keyTerms: [
      {
        term: 'Stable Sort',
        definition:
          'Preserves the original relative order of elements with equal keys (Bubble, Insertion, Merge are stable; Selection, Quick, Heap are not in standard form).',
      },
      {
        term: 'In-Place Sort',
        definition: 'Sorts using O(1) auxiliary memory without allocating a second full-sized array.',
      },
      {
        term: 'Adaptive Sort',
        definition: 'Runs faster (O(n)) on already-sorted or nearly-sorted input (Insertion Sort and early-exit Bubble Sort).',
      },
    ],
    referenceCode: `// Selection Sort: O(n²) always, <= n-1 swaps, unstable
// Bubble Sort:    O(n) best (with swapped flag), O(n²) worst, stable
// Insertion Sort: O(n) best, O(n²) worst, stable, great for nearly sorted`,
    steps: [
      {
        id: 'u4-1-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'How the three O(n²) sorts differ',
        body: 'All three sort in-place (O(1) extra space) and run in O(n²) worst-case time, but behave differently: Selection Sort repeatedly picks the minimum and does at most n - 1 swaps (always O(n²) comparisons, unstable). Bubble Sort swaps adjacent out-of-order pairs and stops early in O(n) if a pass makes zero swaps (stable). Insertion Sort inserts each key into a sorted left prefix — fast O(n) on nearly sorted data and stable.',
        keyTakeaway:
          'Choose Insertion Sort for small or nearly-sorted arrays; choose Selection Sort only when minimizing swap writes matters.',
      },
      {
        id: 'u4-1-dryrun',
        type: 'dry_run',
        stageLabel: 'Trace',
        title: 'Dry-run Insertion Sort',
        prompt: 'Step through Insertion Sort on {12, 5, 9, 2} and observe how the sorted prefix grows one element per pass.',
        templateId: 'insertion-sort',
        requiredStepsViewed: 3,
      },
      {
        id: 'u4-1-code',
        type: 'coding_exercise',
        stageLabel: 'Practice',
        title: 'Implement findMinIndex(arr, n) — Selection Sort core step',
        exerciseId: 'ex-find-min-index',
        functionName: 'findMinIndex',
        problemStatement:
          'Selection Sort repeatedly finds the index of the smallest element in an array. Write findMinIndex(int arr[], int n) returning the index of the minimum element in arr (0..n-1). If there is a tie, return the first minimum index.',
        exampleInput: 'arr = {14, 5, 29, 5, 19}, n = 5',
        exampleOutput: '1',
        starterCode: `int findMinIndex(int arr[], int n) {
    int minIdx = 0;
    // Loop i from 1 to n - 1
    // Update minIdx whenever arr[i] < arr[minIdx]

    return minIdx;
}`,
        solutionCode: `int findMinIndex(int arr[], int n) {
    int minIdx = 0;
    for (int i = 1; i < n; i++) {
        if (arr[i] < arr[minIdx]) {
            minIdx = i;
        }
    }
    return minIdx;
}`,
        hints: [
          'Keep minIdx initialized to 0 and loop for (int i = 1; i < n; i++).',
          'Compare arr[i] < arr[minIdx] (strictly less keeps the first tie).',
          'When smaller, update minIdx = i; and return minIdx after the loop.',
        ],
        testCases: [
          { id: 'fm1', label: 'With ties', inputArray: [14, 5, 29, 5, 19], expected: 1 },
          { id: 'fm2', label: 'Negative numbers', inputArray: [-2, -15, -4, -9], expected: 1 },
          { id: 'fm3', label: 'Minimum at end', inputArray: [8, 6, 4, 1], expected: 3 },
          { id: 'fm4', label: 'Hidden single element', inputArray: [42], expected: 0, isHidden: true },
        ],
      },
    ],
    reviewQuestion: {
      id: 'rev-u4-01',
      lessonId: 'u4-01-elementary-sorts',
      lessonTitle: 'Elementary Sorts',
      concept: 'Best-case complexity of elementary sorts',
      prompt: 'Which sorting algorithm STILL takes Θ(n²) comparisons even when the input array is already sorted?',
      options: [
        {
          option: 'Selection Sort',
          isCorrect: true,
          explanation: 'Selection Sort must scan the entire remaining suffix on every pass to prove it found the minimum.',
        },
        {
          option: 'Insertion Sort',
          isCorrect: false,
          explanation: 'Insertion Sort makes 1 comparison per element on sorted input → O(n).',
        },
        {
          option: 'Optimized Bubble Sort (with swapped flag)',
          isCorrect: false,
          explanation: 'Optimized Bubble Sort detects zero swaps on pass 1 and exits in O(n).',
        },
      ],
    },
  },
  {
    id: 'u4-02-advanced-sorts-comparison',
    stageId: 'unit-4',
    unitNumber: 4,
    unitTitle: 'Unit 4: Sorting, Hashing & Graphs',
    sequence: 18,
    title: 'Quick Sort, Merge Sort, Heap Sort & Performance Comparison',
    shortTitle: 'Quick, Merge & Heap Sort',
    learningObjective:
      'Explain partitioning (Quick Sort), divide-and-merge (Merge Sort), max-heapify (Heap Sort), and compare all six sorts across time, space, and stability.',
    estimatedMinutes: 7,
    prerequisites: ['Lesson 17: Elementary Sorts'],
    language: 'c',
    keyTerms: [
      {
        term: 'Quick Sort',
        definition:
          'Picks a pivot and partitions smaller keys left and larger keys right. Average O(n log n), worst O(n²) on poor pivots (e.g. already sorted with first/last pivot), in-place O(log n) stack, unstable.',
      },
      {
        term: 'Merge Sort',
        definition:
          'Recursively splits in half and merges two sorted halves. Guaranteed O(n log n) in all cases and stable, but requires O(n) auxiliary array space.',
      },
      {
        term: 'Heap Sort',
        definition:
          'Builds a Binary Max-Heap in O(n), then extracts the root n times via heapify in O(log n). Guaranteed O(n log n) worst case and O(1) extra space, unstable.',
      },
    ],
    referenceCode: `// Sorting Comparison Summary:
// Merge Sort: Θ(n log n) all cases | Space O(n)     | Stable
// Quick Sort: Θ(n log n) avg, O(n²) worst | O(log n) | Unstable
// Heap Sort:  Θ(n log n) all cases | Space O(1)     | Unstable`,
    steps: [
      {
        id: 'u4-2-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'Breaking the O(n²) barrier with O(n log n) algorithms',
        body: 'Merge Sort always divides cleanly in half (log₂ n levels × O(n) merge = Θ(n log n)) and stays stable, at the cost of O(n) temporary merge buffer. Quick Sort partitions in-place with excellent cache locality (Θ(n log n) average), but naive first/last pivot selection degrades to O(n²) on sorted input. Heap Sort builds a max-heap inside the same array (O(1) extra space) and guarantees O(n log n) worst-case time, though it is unstable.',
        keyTakeaway:
          'No single sort wins every metric: Merge wins guaranteed stability, Quick wins average in-memory speed, Heap wins O(n log n) worst-case + O(1) space.',
      },
      {
        id: 'u4-2-predict',
        type: 'prediction',
        stageLabel: 'Predict',
        title: 'Match the constraint to the sorting algorithm',
        prompt: 'You must sort 1,000,000 records with guaranteed O(n log n) worst-case time AND O(1) auxiliary space (no extra n-element array allowed). Which algorithm fits?',
        options: [
          {
            option: 'Heap Sort',
            isCorrect: true,
            explanation:
              'Heap Sort guarantees O(n log n) worst-case time and sorts completely in-place with O(1) extra space.',
          },
          {
            option: 'Merge Sort',
            isCorrect: false,
            explanation: 'Standard array Merge Sort requires O(n) auxiliary space for merging.',
            misconception: 'Forgetting Merge Sort’s O(n) extra memory requirement.',
          },
          {
            option: 'Quick Sort',
            isCorrect: false,
            explanation: 'Standard Quick Sort has O(n²) worst-case time and O(log n) to O(n) recursion stack space.',
          },
        ],
        hint: 'Check both constraints together: guaranteed O(n log n) worst case AND O(1) extra space.',
      },
      {
        id: 'u4-2-checkpoint',
        type: 'checkpoint',
        stageLabel: 'Checkpoint',
        title: 'When does deterministic Quick Sort hit O(n²)?',
        prompt: 'If Quick Sort always chooses the last element as pivot, which input triggers its O(n²) worst-case behavior?',
        options: [
          {
            option: 'An already sorted (or reverse-sorted) array, creating partitions of size n - 1 and 0 every step.',
            isCorrect: true,
            explanation:
              'Unbalanced partitions (n-1 and 0) produce recursion depth n, totaling n + (n-1) + ... + 1 = Θ(n²). Randomized or median-of-three pivots prevent this.',
          },
          {
            option: 'A completely random permutation.',
            isCorrect: false,
            explanation: 'Random inputs produce balanced partitions on average → Θ(n log n).',
          },
          {
            option: 'An array whose middle element is the median.',
            isCorrect: false,
            explanation: 'Picking the median gives the best possible balanced split.',
          },
        ],
        hint: 'Ask which input causes every pivot to be the largest or smallest element.',
      },
    ],
    reviewQuestion: {
      id: 'rev-u4-02',
      lessonId: 'u4-02-advanced-sorts-comparison',
      lessonTitle: 'Quick, Merge & Heap Sort',
      concept: 'Stability & worst-case comparison',
      prompt: 'Which O(n log n) sorting algorithm is both STABLE and guaranteed O(n log n) in the worst case?',
      options: [
        {
          option: 'Merge Sort',
          isCorrect: true,
          explanation: 'Merge Sort preserves equal-key order during merge and always splits evenly.',
        },
        {
          option: 'Quick Sort',
          isCorrect: false,
          explanation: 'Quick Sort is unstable and O(n²) in the worst case.',
        },
        {
          option: 'Heap Sort',
          isCorrect: false,
          explanation: 'Heap Sort is O(n log n) worst-case, but swapping root to end breaks stability.',
        },
      ],
    },
  },
  {
    id: 'u4-03-hashing',
    stageId: 'unit-4',
    unitNumber: 4,
    unitTitle: 'Unit 4: Sorting, Hashing & Graphs',
    sequence: 19,
    title: 'Hashing: Hash Functions & Collision Resolution',
    shortTitle: 'Hashing & Collisions',
    learningObjective:
      'Compute division hash indexes, trace Linear Probing collisions, and compare Separate Chaining vs Open Addressing.',
    estimatedMinutes: 6,
    prerequisites: ['Unit 1: Arrays', 'Unit 3: Linked Lists'],
    language: 'c',
    keyTerms: [
      {
        term: 'Hash Function h(k)',
        definition: 'Maps a key k to an array bucket index in 0..m-1, commonly via division method h(k) = k % m (with prime m).',
      },
      {
        term: 'Collision',
        definition: 'Occurs when two distinct keys hash to the same slot: h(k1) == h(k2).',
      },
      {
        term: 'Load Factor (α = n / m)',
        definition: 'Ratio of stored keys n to table slots m. Keeping α low preserves O(1) average lookup.',
      },
    ],
    referenceCode: `// Division hash function:
int hash(int key, int m) { return key % m; }
// Linear probing sequence: (h(k) + i) % m
// Quadratic probing:       (h(k) + i*i) % m
// Double hashing:          (h1(k) + i*h2(k)) % m`,
    steps: [
      {
        id: 'u4-3-connect',
        type: 'connect',
        stageLabel: 'Connect',
        title: 'Reaching O(1) average search without sorting',
        body: 'Linear search takes O(n) and Binary Search takes O(log n). Hashing computes the storage index directly from the key itself via a hash function h(k), giving O(1) average insert, search, and delete.',
        priorLink: 'Improves lookup beyond Binary Search O(log n) on average',
      },
      {
        id: 'u4-3-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'Resolving collisions: Chaining vs Open Addressing',
        body: 'Because many keys map into a finite table of m slots, collisions are inevitable. Two primary strategies resolve them: (1) Separate Chaining stores a linked list at each bucket (handles load factor α > 1 easily). (2) Open Addressing keeps all keys inside the array itself by probing alternate slots: Linear Probing checks +1, +2, +3 (simple, but causes primary clustering); Quadratic Probing checks +1², +2²; Double Hashing uses a second hash step.',
        keyTakeaway:
          'Hash tables deliver O(1) average time when load factor is controlled, but degrade to O(n) worst case if all keys collide into one bucket/cluster.',
      },
      {
        id: 'u4-3-dryrun',
        type: 'dry_run',
        stageLabel: 'Trace',
        title: 'Dry-run Linear Probing on h(k) = k % 5',
        prompt: 'Step through inserting keys 12, 7, and 22 into a 5-slot table and watch primary clustering form across slots 2, 3, and 4.',
        templateId: 'hash-linear-probing',
        requiredStepsViewed: 3,
      },
      {
        id: 'u4-3-checkpoint',
        type: 'checkpoint',
        stageLabel: 'Checkpoint',
        title: 'Linear probing lookup & load factor',
        prompt: 'In an Open Addressing hash table (like Linear Probing), what is the maximum possible load factor α = n / m before the table is completely full?',
        options: [
          {
            option: 'α <= 1 (at most 1 key per array slot)',
            isCorrect: true,
            explanation:
              'Every key sits directly in one slot of the m-element array, so n can never exceed m. (In contrast, Separate Chaining can exceed α = 1.)',
          },
          {
            option: 'α can grow indefinitely without resizing.',
            isCorrect: false,
            explanation: 'That is only true for Separate Chaining using linked lists, not Open Addressing.',
            misconception: 'Confusing Separate Chaining capacity with Open Addressing capacity.',
          },
          {
            option: 'α must always equal 0.',
            isCorrect: false,
            explanation: 'α = 0 means an empty table.',
          },
        ],
        hint: 'Count how many keys can physically fit inside an array of m slots.',
      },
    ],
    reviewQuestion: {
      id: 'rev-u4-03',
      lessonId: 'u4-03-hashing',
      lessonTitle: 'Hashing & Collision Resolution',
      concept: 'Primary clustering in Linear Probing',
      prompt: 'Which collision-resolution technique suffers most from primary clustering (long contiguous runs of occupied slots)?',
      options: [
        {
          option: 'Linear Probing',
          isCorrect: true,
          explanation: 'Checking slot + 1 consecutively merges nearby occupied runs into ever-longer probe chains.',
        },
        {
          option: 'Separate Chaining',
          isCorrect: false,
          explanation: 'Each bucket holds its own independent linked list without spilling into neighboring slots.',
        },
        {
          option: 'Double Hashing',
          isCorrect: false,
          explanation: 'A key-dependent second hash step scatters colliding keys along distinct probe sequences.',
        },
      ],
    },
  },
  {
    id: 'u4-04-graphs-representations',
    stageId: 'unit-4',
    unitNumber: 4,
    unitTitle: 'Unit 4: Sorting, Hashing & Graphs',
    sequence: 20,
    title: 'Graphs: Basic Terminologies & Representations',
    shortTitle: 'Graph Terms & Representations',
    learningObjective:
      'Define vertices, edges, directed/undirected/weighted graphs, and choose between Adjacency Matrix and Adjacency List based on density.',
    estimatedMinutes: 5,
    prerequisites: ['Unit 1: Arrays', 'Unit 3: Linked Lists'],
    language: 'c',
    keyTerms: [
      {
        term: 'Graph G = (V, E)',
        definition: 'A set of vertices (nodes) V connected by a set of edges E; unlike trees, graphs can contain cycles and disconnected components.',
      },
      {
        term: 'Adjacency Matrix',
        definition:
          'A V × V 2D array where adj[u][v] = 1 (or weight) if an edge connects u and v. O(V²) space, O(1) edge check.',
      },
      {
        term: 'Adjacency List',
        definition:
          'An array of V linked lists where list[u] stores only u’s neighbors. O(V + E) space — best for sparse graphs.',
      },
    ],
    referenceCode: `// Adjacency Matrix: O(V²) space | O(1) check edge(u, v)
int adjMatrix[V][V];

// Adjacency List:   O(V + E) space | O(deg(u)) check edge
struct AdjNode *adjList[V];`,
    steps: [
      {
        id: 'u4-4-connect',
        type: 'connect',
        stageLabel: 'Connect',
        title: 'Generalizing trees into arbitrary networks',
        body: 'A tree is simply a connected graph with no cycles. Allowing arbitrary connections and cycles lets graphs model road maps, computer networks, social connections, and course prerequisites.',
        priorLink: 'Generalizes Unit 3 Trees to arbitrary V and E connections',
      },
      {
        id: 'u4-4-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'Adjacency Matrix vs Adjacency List',
        body: 'An Adjacency Matrix uses a V × V grid: checking whether an edge exists between u and v takes O(1), but storing a graph with 10,000 vertices and only 20,000 edges wastes 100,000,000 cells (O(V²) space). An Adjacency List stores an array of V linked lists containing only actual edges — taking O(V + E) space (O(V + 2E) for undirected graphs), which is dramatically smaller for sparse real-world graphs.',
        keyTakeaway:
          'Use an Adjacency Matrix for small dense graphs needing O(1) edge queries; use an Adjacency List for large sparse graphs.',
      },
      {
        id: 'u4-4-checkpoint',
        type: 'checkpoint',
        stageLabel: 'Checkpoint',
        title: 'Choose the right graph representation',
        prompt: 'A road network has V = 50,000 intersections and E = 120,000 roads (sparse). Which representation is practical in memory, and what is its space complexity?',
        options: [
          {
            option: 'Adjacency List with O(V + E) space.',
            isCorrect: true,
            explanation:
              'V + E is ~170,000 entries, whereas an Adjacency Matrix would demand 50,000² = 2.5 billion cells.',
          },
          {
            option: 'Adjacency Matrix with O(V²) space.',
            isCorrect: false,
            explanation: '2.5 billion integers (~10 GB) mostly filled with zeros wastes huge memory on a sparse graph.',
            misconception: 'Underestimating quadratic O(V²) memory growth.',
          },
          {
            option: 'A single Stack of size V.',
            isCorrect: false,
            explanation: 'A stack cannot store arbitrary pairwise edges.',
          },
        ],
        hint: 'Compare V + E against V × V when V = 50,000.',
      },
    ],
    reviewQuestion: {
      id: 'rev-u4-04',
      lessonId: 'u4-04-graphs-representations',
      lessonTitle: 'Graphs: Terminologies & Representations',
      concept: 'Adjacency Matrix vs Adjacency List trade-offs',
      prompt: 'How long does it take to check if edge (u, v) exists in an Adjacency Matrix vs an Adjacency List?',
      options: [
        {
          option: 'Matrix: O(1) · List: O(degree(u))',
          isCorrect: true,
          explanation: 'Matrix reads adj[u][v] directly; List scans u’s neighbor list.',
        },
        {
          option: 'Matrix: O(V) · List: O(1)',
          isCorrect: false,
          explanation: '2D array indexing is O(1), while searching a linked list takes time proportional to its length.',
        },
        {
          option: 'Both are O(V²)',
          isCorrect: false,
          explanation: 'Checking one edge never scans the entire V × V matrix.',
        },
      ],
    },
  },
  {
    id: 'u4-05-graph-bfs-dfs',
    stageId: 'unit-4',
    unitNumber: 4,
    unitTitle: 'Unit 4: Sorting, Hashing & Graphs',
    sequence: 21,
    title: 'Graph Search & Traversal: BFS, DFS & Complexity Analysis',
    shortTitle: 'Graph Traversal: BFS & DFS',
    learningObjective:
      'Trace Breadth-First Search (Queue) and Depth-First Search (Stack/Recursion), explain visited tracking, and analyze O(V + E) complexity.',
    estimatedMinutes: 7,
    prerequisites: ['Unit 2: Stacks & Queues', 'Lesson 20: Graph Representations'],
    language: 'c',
    keyTerms: [
      {
        term: 'BFS (Breadth-First Search)',
        definition:
          'Explores neighbors level by level using a FIFO Queue. Finds shortest paths (fewest edges) in unweighted graphs in O(V + E) time.',
      },
      {
        term: 'DFS (Depth-First Search)',
        definition:
          'Explores as far along one branch as possible before backtracking, using a LIFO Stack or recursion. Runs in O(V + E) time; ideal for cycle detection and topological sort.',
      },
      {
        term: 'visited[] array',
        definition:
          'Tracks already-discovered vertices so cycles in a graph never cause infinite traversal loops.',
      },
    ],
    referenceCode: `// Both BFS (Queue) and DFS (Stack/Recursion):
// Adjacency List:   O(V + E) time, O(V) auxiliary space
// Adjacency Matrix: O(V²) time,    O(V) auxiliary space`,
    steps: [
      {
        id: 'u4-5-connect',
        type: 'connect',
        stageLabel: 'Connect',
        title: 'Stacks and Queues power Graph Search',
        body: 'Everything from Unit 2 comes together here: swap a Queue for a Stack in graph traversal and Breadth-First Search turns directly into Depth-First Search.',
        priorLink: 'Applies Unit 2 Queues (BFS) and Stacks (DFS) to Graphs',
      },
      {
        id: 'u4-5-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'BFS vs DFS and why visited[] is mandatory',
        body: 'Because graphs can have cycles, both BFS and DFS maintain a visited[V] array so every vertex is processed once. BFS uses a Queue to expand outward wave by wave (guaranteeing the shortest edge-count path in unweighted graphs). DFS uses a Stack or recursion to dive deep before backtracking (useful for cycle detection, connected components, and topological ordering). With an Adjacency List, both run in O(V + E) time; with an Adjacency Matrix, both take O(V²).',
        keyTakeaway:
          'BFS = Queue (shortest unweighted paths); DFS = Stack/Recursion (deep exploration & cycle checks); both run in O(V + E) on adjacency lists.',
      },
      {
        id: 'u4-5-dryrun',
        type: 'dry_run',
        stageLabel: 'Trace',
        title: 'Dry-run Breadth-First Search (BFS)',
        prompt: 'Step through BFS from vertex 0 on a 5-vertex graph and watch the visited[5] array and FIFO queue evolve level by level.',
        templateId: 'graph-bfs',
        requiredStepsViewed: 4,
      },
      {
        id: 'u4-5-checkpoint',
        type: 'checkpoint',
        stageLabel: 'Checkpoint',
        title: 'BFS vs DFS data structures & shortest path',
        prompt: 'Which algorithm finds the shortest path (minimum number of hops) between two vertices in an unweighted graph, and which auxiliary data structure does it use?',
        options: [
          {
            option: 'BFS using a Queue (FIFO), taking O(V + E) time on an Adjacency List.',
            isCorrect: true,
            explanation:
              'Exploring strictly in increasing hop distance guarantees the first time a vertex is dequeued is via a shortest unweighted path.',
          },
          {
            option: 'DFS using a Stack (LIFO).',
            isCorrect: false,
            explanation: 'DFS can wander down a long detour before reaching the destination, so its first discovered path is not guaranteed shortest.',
            misconception: 'Assuming DFS finds shortest paths in unweighted graphs.',
          },
          {
            option: 'BFS using a Stack (LIFO), taking O(log V) time.',
            isCorrect: false,
            explanation: 'BFS uses a Queue, not a Stack, and must inspect reachable vertices and edges in O(V + E).',
          },
        ],
        hint: 'Which traversal finishes all distance-1 vertices before visiting any distance-2 vertex?',
      },
    ],
    reviewQuestion: {
      id: 'rev-u4-05',
      lessonId: 'u4-05-graph-bfs-dfs',
      lessonTitle: 'Graph Search & Traversal (BFS & DFS)',
      concept: 'BFS & DFS complexity on list vs matrix',
      prompt: 'What is the time complexity of BFS or DFS when a graph is stored as an Adjacency List vs an Adjacency Matrix?',
      options: [
        {
          option: 'Adjacency List: O(V + E) · Adjacency Matrix: O(V²)',
          isCorrect: true,
          explanation: 'A list checks only actual edges per vertex; a matrix scans an entire row of V entries for each of V vertices.',
        },
        {
          option: 'Both are O(V + E)',
          isCorrect: false,
          explanation: 'An Adjacency Matrix must scan V columns for every vertex even when few edges exist.',
        },
        {
          option: 'Adjacency List: O(V²) · Adjacency Matrix: O(V + E)',
          isCorrect: false,
          explanation: 'That reverses the two complexities.',
        },
      ],
    },
  },
];
