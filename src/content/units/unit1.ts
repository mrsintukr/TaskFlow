import type { Lesson } from '../../types/curriculum.ts';

export const UNIT_1_LESSONS: Lesson[] = [
  {
    id: 'u1-01-terminologies-org',
    stageId: 'unit-1',
    unitNumber: 1,
    unitTitle: 'Unit 1: Introduction & Searching',
    sequence: 1,
    title: 'Basic Terminologies & Elementary Data Organizations',
    shortTitle: 'Terminologies & Data Org',
    learningObjective:
      'Distinguish elementary data items, records, Abstract Data Types (ADTs), and linear vs non-linear data organizations.',
    estimatedMinutes: 5,
    prerequisites: ['CS 201: Basic C variables & structs'],
    language: 'c',
    keyTerms: [
      {
        term: 'Abstract Data Type (ADT)',
        definition:
          'A logical model defining what operations a data structure supports, independent of how it is implemented in memory.',
      },
      {
        term: 'Linear vs Non-linear',
        definition:
          'Linear structures arrange elements sequentially (arrays, lists, stacks, queues); non-linear structures branch hierarchically or arbitrarily (trees, graphs).',
      },
      {
        term: 'Field, Record, File',
        definition:
          'A field is one elementary attribute (e.g. roll number), a record groups related fields (a C struct), and a file is a collection of records.',
      },
    ],
    referenceCode: `struct Student {
    int roll;        // elementary field
    int marks;       // elementary field
};
int scores[5] = {10, 20, 30, 40, 50};`,
    steps: [
      {
        id: 'u1-1-connect',
        type: 'connect',
        stageLabel: 'Connect',
        title: 'From raw values to structured data',
        body: 'In basic C programming you worked with individual variables like int marks. Real software organizes thousands of related values so they can be searched, updated, and stored efficiently.',
        priorLink: 'Builds on C variables and structs (CS 201)',
      },
      {
        id: 'u1-1-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'How data is organized in computer science',
        body: 'Data scales in layers: elementary items (fields) combine into records (structs), and records are organized into linear structures (arrays, linked lists, stacks, queues) or non-linear structures (trees, graphs). An Abstract Data Type (ADT) specifies the allowed operations and behavior before you pick an array or pointer-based C implementation.',
        keyTakeaway:
          'Choose the data organization based on the operations your program performs most often, not by habit.',
        visualBoxes: [
          { index: 0, value: '10', label: 'Linear [0]' },
          { index: 1, value: '20', label: '[1]' },
          { index: 2, value: '30', label: '[2]' },
          { index: 3, value: '40', label: '[3]' },
        ],
      },
      {
        id: 'u1-1-predict',
        type: 'prediction',
        stageLabel: 'Predict',
        title: 'Identify non-linear structures',
        prompt: 'Which pair contains ONLY non-linear data structures?',
        options: [
          {
            option: 'Trees and Graphs',
            isCorrect: true,
            explanation:
              'Both trees (hierarchical) and graphs (networked) allow one element to connect to multiple successors instead of forming a single sequence.',
          },
          {
            option: 'Arrays and Linked Lists',
            isCorrect: false,
            explanation:
              'Both arrays and linked lists are linear: every element (except the ends) has one predecessor and one successor.',
            misconception: 'Assuming linked lists are non-linear because their nodes are scattered in heap memory.',
          },
          {
            option: 'Stacks and Queues',
            isCorrect: false,
            explanation:
              'Stacks and queues are linear structures with restricted insertion and deletion ends.',
            misconception: 'Confusing restricted access with non-linear layout.',
          },
        ],
        hint: 'Ask whether each element has at most one next element in sequence, or can branch to several.',
      },
      {
        id: 'u1-1-checkpoint',
        type: 'checkpoint',
        stageLabel: 'Checkpoint',
        title: 'What defines an ADT?',
        prompt: 'Why is a Stack called an Abstract Data Type (ADT)?',
        options: [
          {
            option: 'It defines operations (push, pop, peek) and LIFO rules without fixing whether it uses an array or linked list.',
            isCorrect: true,
            explanation:
              'An ADT separates the interface and logical rules from the underlying C storage representation.',
          },
          {
            option: 'Because it can only be written using C pointers.',
            isCorrect: false,
            explanation: 'A stack ADT can be implemented using either an array or a linked list.',
          },
          {
            option: 'Because it cannot store integers.',
            isCorrect: false,
            explanation: 'ADTs can store any data type, including integers and structs.',
          },
        ],
        hint: 'Think about the word "abstract": what detail is intentionally hidden?',
      },
    ],
    reviewQuestion: {
      id: 'rev-u1-01',
      lessonId: 'u1-01-terminologies-org',
      lessonTitle: 'Basic Terminologies & Elementary Data Organizations',
      concept: 'ADT vs Implementation',
      prompt: 'What is the primary distinction between an Abstract Data Type (ADT) and a concrete C data structure?',
      options: [
        {
          option: 'An ADT specifies logical operations and behavior; a concrete structure defines the memory layout and code.',
          isCorrect: true,
          explanation: 'The same ADT (such as a Queue) can be implemented using a circular array or a linked list.',
        },
        {
          option: 'An ADT is always faster than an array.',
          isCorrect: false,
          explanation: 'Performance depends on the concrete implementation chosen for the ADT.',
        },
        {
          option: 'An ADT only applies to non-linear data like graphs.',
          isCorrect: false,
          explanation: 'Linear structures like stacks, queues, and lists are also ADTs.',
        },
      ],
    },
  },
  {
    id: 'u1-02-ds-operations',
    stageId: 'unit-1',
    unitNumber: 1,
    unitTitle: 'Unit 1: Introduction & Searching',
    sequence: 2,
    title: 'Data Structure Operations: Traversal, Insertion & Deletion',
    shortTitle: 'Operations: Insert, Delete, Traverse',
    learningObjective:
      'Trace array indexing, loop traversal, and why inserting or deleting inside a contiguous array requires shifting elements.',
    estimatedMinutes: 6,
    prerequisites: ['Lesson 1: Basic Terminologies'],
    language: 'c',
    keyTerms: [
      {
        term: 'Traversal',
        definition: 'Visiting every element exactly once in order (O(n) time).',
      },
      {
        term: 'Shifting (Insertion / Deletion)',
        definition:
          'Moving subsequent elements right (to make room for an insert) or left (to close a gap after deletion) in a contiguous array.',
      },
    ],
    referenceCode: `int numbers[5] = {10, 20, 30, 40, 50};
// Read by index: O(1) -> numbers[2] == 30
// Traversal: O(n) -> for (int i = 0; i < 5; i++)`,
    steps: [
      {
        id: 'u1-2-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'Core operations on linear arrays',
        body: 'Every data structure supports core operations: traversing, searching, inserting, and deleting. In a C array, reading numbers[i] jumps directly to index i in O(1) time (starting at index 0). However, inserting or deleting at position k forces every element after k to shift by one slot so memory stays contiguous.',
        keyTakeaway:
          'Arrays give instant O(1) index lookup, but middle/front insertion and deletion cost O(n) shifts.',
        visualBoxes: [
          { index: 0, value: '10' },
          { index: 1, value: '20' },
          { index: 2, value: '30', highlight: true, label: 'numbers[2]' },
          { index: 3, value: '40' },
          { index: 4, value: '50' },
        ],
      },
      {
        id: 'u1-2-predict',
        type: 'prediction',
        stageLabel: 'Predict',
        title: 'Zero-based indexing check',
        prompt: 'Given int numbers[5] = {10, 20, 30, 40, 50}; what value is at numbers[2], and what happens if we insert 15 at index 1?',
        code: `int numbers[6] = {10, 20, 30, 40, 50}; // size = 5`,
        options: [
          {
            option: 'numbers[2] is 30; inserting at index 1 shifts 20, 30, 40, and 50 one slot to the right.',
            isCorrect: true,
            explanation:
              'Index 2 is the 3rd element (30). To keep elements contiguous when inserting at index 1, the 4 elements from index 1..4 must move right by 1.',
          },
          {
            option: 'numbers[2] is 20; inserting at index 1 overwrites nothing and requires 0 shifts.',
            isCorrect: false,
            explanation:
              'C indexes start at 0, so numbers[2] is 30. And inserting into an array without losing data requires shifting elements right.',
            misconception: 'One-based counting and forgetting array shift cost.',
          },
          {
            option: 'numbers[2] is 30; only 20 needs to move to the end of the array.',
            isCorrect: false,
            explanation:
              'Moving only 20 to the end breaks the original order of the remaining elements.',
          },
        ],
        hint: 'Count indexes from 0 (0→10, 1→20, 2→30) and trace how to preserve order when opening index 1.',
      },
      {
        id: 'u1-2-dryrun',
        type: 'dry_run',
        stageLabel: 'Trace',
        title: 'Dry-run array traversal',
        prompt:
          'Step through at least 4 frames of the traversal below and watch i, values[i], and the loop stopping boundary.',
        templateId: 'array-traversal',
        requiredStepsViewed: 4,
      },
      {
        id: 'u1-2-checkpoint',
        type: 'checkpoint',
        stageLabel: 'Checkpoint',
        title: 'Deletion shift direction',
        prompt: 'When deleting the element at index 1 from an array of length n, which direction do elements at indexes 2..n-1 shift?',
        options: [
          {
            option: 'Left by one slot (arr[i] = arr[i + 1]) to close the gap.',
            isCorrect: true,
            explanation:
              'Shifting left from index 1 up to n - 2 overwrites the deleted slot cleanly without losing any following values.',
          },
          {
            option: 'Right by one slot (arr[i + 1] = arr[i]).',
            isCorrect: false,
            explanation: 'Shifting right makes room for insertion; deletion closes a gap by shifting left.',
            misconception: 'Mixing up insertion and deletion shift directions.',
          },
          {
            option: 'No elements shift; C automatically removes empty array slots.',
            isCorrect: false,
            explanation: 'C arrays have fixed contiguous memory and never auto-compact.',
          },
        ],
        hint: 'Deleting leaves an empty hole at index 1 — which way must index 2 move to fill it?',
      },
    ],
    reviewQuestion: {
      id: 'rev-u1-02',
      lessonId: 'u1-02-ds-operations',
      lessonTitle: 'Data Structure Operations',
      concept: 'Array operation costs',
      prompt: 'What is the worst-case time complexity of inserting a new element at index 0 of an array of size n?',
      options: [
        {
          option: 'O(n) because all n existing elements must shift right by one position.',
          isCorrect: true,
          explanation: 'Every element from index n-1 down to 0 shifts once before placing the new value at index 0.',
        },
        {
          option: 'O(1) because index 0 is known immediately.',
          isCorrect: false,
          explanation: 'Reading index 0 is O(1), but inserting at index 0 without overwriting requires n shifts.',
        },
        {
          option: 'O(log n)',
          isCorrect: false,
          explanation: 'Shifting contiguous memory cannot skip half the elements.',
        },
      ],
    },
  },
  {
    id: 'u1-03-asymptotic-tradeoff',
    stageId: 'unit-1',
    unitNumber: 1,
    unitTitle: 'Unit 1: Introduction & Searching',
    sequence: 3,
    title: 'Algorithm Analysis, Asymptotic Notations & Time-Space Trade-off',
    shortTitle: 'Asymptotic Notations & Trade-offs',
    learningObjective:
      'Interpret Big O, Omega (Ω), and Theta (Θ) bounds for simple C loops and explain time-space trade-offs.',
    estimatedMinutes: 6,
    prerequisites: ['Lesson 2: Data Structure Operations'],
    language: 'c',
    keyTerms: [
      {
        term: 'Big O — O(f(n))',
        definition: 'Asymptotic upper bound: the growth rate will not exceed c·f(n) for large n (commonly used for worst case).',
      },
      {
        term: 'Omega — Ω(f(n))',
        definition: 'Asymptotic lower bound: the algorithm takes at least c·f(n) work for large n (commonly used for best case).',
      },
      {
        term: 'Theta — Θ(f(n))',
        definition: 'Tight bound: growth is bounded both above and below by f(n).',
      },
      {
        term: 'Time-Space Trade-off',
        definition:
          'Using extra memory (such as a hash table, prefix sum array, or memo table) to reduce computation time, or vice versa.',
      },
    ],
    referenceCode: `// Single loop: Θ(n)
for (int i = 0; i < n; i++) sum += a[i];

// Nested loop: Θ(n²)
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++) count++;`,
    steps: [
      {
        id: 'u1-3-connect',
        type: 'connect',
        stageLabel: 'Connect',
        title: 'Why wall-clock seconds are not enough',
        body: 'Measuring runtime in milliseconds depends on your CPU, compiler flags, and background apps. Algorithm analysis counts how the number of basic operations grows as input size n doubles or grows to a million.',
        priorLink: 'Connects operation counts from Lesson 2 to formal growth rates',
      },
      {
        id: 'u1-3-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'O, Ω, Θ and Time-Space Trade-off',
        body: 'Asymptotic notations drop constant multipliers and lower-order terms (so 3n² + 5n + 2 simplifies to Θ(n²)). Big O gives an upper bound, Omega (Ω) gives a lower bound, and Theta (Θ) gives a tight bound when upper and lower bounds match. A time-space trade-off occurs when storing precomputed results in extra memory makes future queries much faster.',
        keyTakeaway:
          'Growth order from fastest to slowest: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).',
      },
      {
        id: 'u1-3-predict',
        type: 'prediction',
        stageLabel: 'Predict',
        title: 'Simplify a step count',
        prompt: 'An algorithm executes T(n) = 4n² + 20n + 15 elementary operations for every input of size n. What is its tight asymptotic bound?',
        options: [
          {
            option: 'Θ(n²)',
            isCorrect: true,
            explanation:
              'As n grows large, n² dominates 20n and 15, and constant factor 4 is dropped, leaving Θ(n²).',
          },
          {
            option: 'Θ(4n²)',
            isCorrect: false,
            explanation: 'Asymptotic notation ignores leading constant factors like 4.',
            misconception: 'Keeping constant coefficients inside Θ / O notation.',
          },
          {
            option: 'Θ(n³)',
            isCorrect: false,
            explanation: 'n³ is a loose upper bound O(n³), not a tight bound Θ for a quadratic function.',
            misconception: 'Confusing a loose upper bound with a tight Θ bound.',
          },
        ],
        hint: 'Keep only the highest-power term and drop its numerical multiplier.',
      },
      {
        id: 'u1-3-checkpoint',
        type: 'checkpoint',
        stageLabel: 'Checkpoint',
        title: 'Recognizing a time-space trade-off',
        prompt: 'Which scenario is a clear example of trading extra space to save time?',
        options: [
          {
            option: 'Storing a lookup array of precomputed prefix sums so every range sum query runs in O(1) instead of O(n).',
            isCorrect: true,
            explanation:
              'Spending O(n) extra memory eliminates repeated O(n) loop scans per query.',
          },
          {
            option: 'Running a nested loop to compare all pairs without allocating extra variables.',
            isCorrect: false,
            explanation: 'That minimizes extra space at the cost of slower O(n²) time.',
          },
          {
            option: 'Renaming loop variable i to index.',
            isCorrect: false,
            explanation: 'Variable names have zero effect on time or space complexity.',
          },
        ],
        hint: 'Look for using additional memory to avoid repeating calculations.',
      },
    ],
    reviewQuestion: {
      id: 'rev-u1-03',
      lessonId: 'u1-03-asymptotic-tradeoff',
      lessonTitle: 'Algorithm Analysis & Asymptotic Notations',
      concept: 'Asymptotic notations O, Ω, Θ',
      prompt: 'Which notation describes an asymptotic LOWER bound on an algorithm’s running time?',
      options: [
        {
          option: 'Omega — Ω(f(n))',
          isCorrect: true,
          explanation: 'Ω provides a lower bound, O provides an upper bound, and Θ provides a tight bound.',
        },
        {
          option: 'Big O — O(f(n))',
          isCorrect: false,
          explanation: 'Big O is an upper bound (at most c·f(n)).',
        },
        {
          option: 'Theta — Θ(f(n))',
          isCorrect: false,
          explanation: 'Theta requires both upper and lower bounds to match.',
        },
      ],
    },
  },
  {
    id: 'u1-04-linear-search',
    stageId: 'unit-1',
    unitNumber: 1,
    unitTitle: 'Unit 1: Introduction & Searching',
    sequence: 4,
    title: 'Linear Search & Complexity Analysis',
    shortTitle: 'Linear Search',
    learningObjective:
      'Trace, analyze (best/average/worst case), and implement Linear Search in C.',
    estimatedMinutes: 6,
    prerequisites: ['Lesson 3: Asymptotic Notations'],
    language: 'c',
    keyTerms: [
      {
        term: 'Linear Search',
        definition:
          'Checks elements sequentially from index 0 to n - 1. Works on unsorted arrays in O(n) worst-case time and O(1) auxiliary space.',
      },
      {
        term: 'Sentinel return (-1)',
        definition: 'Returning -1 when a target is not found because valid C array indexes are always >= 0.',
      },
    ],
    referenceCode: `// Linear search checks index 0 .. n - 1 sequentially
// Best case: Ω(1)   |   Worst case: O(n)   |   Space: O(1)`,
    steps: [
      {
        id: 'u1-4-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'Scanning without order assumptions',
        body: 'Linear search inspects arr[0], arr[1], ..., arr[n - 1] one by one until arr[i] == target. Because it never assumes the array is sorted, it works on any array. Best case is Ω(1) (target at index 0), average case is roughly n/2 comparisons -> Θ(n), and worst case is O(n) (target at the end or absent).',
        keyTakeaway:
          'Linear search needs no preprocessing, uses O(1) extra space, and costs O(n) in the worst case.',
      },
      {
        id: 'u1-4-dryrun',
        type: 'dry_run',
        stageLabel: 'Trace',
        title: 'Dry-run Linear Search',
        prompt: 'Step through Linear Search looking for 27 in an unsorted 5-element array.',
        templateId: 'linear-search',
        requiredStepsViewed: 3,
      },
      {
        id: 'u1-4-code',
        type: 'coding_exercise',
        stageLabel: 'Practice',
        title: 'Implement linearSearch(arr, n, target)',
        exerciseId: 'ex-linear-search',
        functionName: 'linearSearch',
        problemStatement:
          'Write a C function linearSearch that returns the first index where arr[i] equals target, or -1 if target is not present in arr.',
        exampleInput: 'arr = {14, 8, 27, 19, 3}, n = 5, target = 27',
        exampleOutput: '2',
        starterCode: `int linearSearch(int arr[], int n, int target) {
    // Traverse indexes 0 to n - 1
    // Return i if arr[i] == target

    return -1;
}`,
        solutionCode: `int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}`,
        hints: [
          'Write a for loop starting at int i = 0 while i < n.',
          'Inside the loop, compare arr[i] == target with an if statement.',
          'Return i immediately on a match; keep return -1; after the loop finishes.',
        ],
        testCases: [
          { id: 'ls1', label: 'Target in middle', inputArray: [14, 8, 27, 19, 3], extraArg: 27, extraArgName: 'target', expected: 2 },
          { id: 'ls2', label: 'Best case (index 0)', inputArray: [9, 4, 1], extraArg: 9, extraArgName: 'target', expected: 0 },
          { id: 'ls3', label: 'Target not present', inputArray: [5, 10, 15], extraArg: 7, extraArgName: 'target', expected: -1 },
          { id: 'ls4', label: 'Hidden last-index test', inputArray: [-3, 0, 8, 12], extraArg: 12, extraArgName: 'target', expected: 3, isHidden: true },
        ],
      },
    ],
    reviewQuestion: {
      id: 'rev-u1-04',
      lessonId: 'u1-04-linear-search',
      lessonTitle: 'Linear Search & Complexity Analysis',
      concept: 'Linear search best vs worst case',
      prompt: 'For Linear Search on n elements, what are the best-case and worst-case time complexities?',
      options: [
        {
          option: 'Best: Ω(1) · Worst: O(n)',
          isCorrect: true,
          explanation: 'Best case finds the element at index 0 in 1 check; worst case scans all n elements.',
        },
        {
          option: 'Best: Ω(log n) · Worst: O(n)',
          isCorrect: false,
          explanation: 'Best case only needs 1 comparison when the target is first.',
        },
        {
          option: 'Best: Ω(n) · Worst: O(n²)',
          isCorrect: false,
          explanation: 'Linear search visits each element at most once.',
        },
      ],
    },
  },
  {
    id: 'u1-05-binary-search',
    stageId: 'unit-1',
    unitNumber: 1,
    unitTitle: 'Unit 1: Introduction & Searching',
    sequence: 5,
    title: 'Binary Search & Complexity Analysis',
    shortTitle: 'Binary Search',
    learningObjective:
      'Trace midpoint halving on sorted arrays, prove O(log n) complexity, and implement iterative Binary Search in C.',
    estimatedMinutes: 7,
    prerequisites: ['Lesson 4: Linear Search'],
    language: 'c',
    keyTerms: [
      {
        term: 'Binary Search Prerequisite',
        definition: 'The array MUST be sorted in ascending (or descending) order before running binary search.',
      },
      {
        term: 'Overflow-safe midpoint',
        definition: 'mid = low + (high - low) / 2 avoids integer overflow that (low + high) / 2 can cause on large indexes.',
      },
    ],
    referenceCode: `// Iterative Binary Search invariant:
// while (low <= high) -> halves search space each step
// Time: O(log n)   |   Iterative Space: O(1)`,
    steps: [
      {
        id: 'u1-5-connect',
        type: 'connect',
        stageLabel: 'Connect',
        title: 'Why sorting unlocks exponential speedups',
        body: 'Linear search on 1,000,000 sorted records can take up to 1,000,000 checks. If the array is sorted, checking the middle element eliminates 500,000 items in a single comparison — finishing in at most 20 checks (log₂ 1,000,000 ≈ 20).',
        priorLink: 'Improves on Linear Search O(n) when data is sorted',
      },
      {
        id: 'u1-5-dryrun',
        type: 'dry_run',
        stageLabel: 'Trace',
        title: 'Dry-run Binary Search',
        prompt:
          'Step through Binary Search for target 31 across 7 sorted integers. Watch low, mid, high, and the discarded halves.',
        templateId: 'binary-search',
        requiredStepsViewed: 4,
      },
      {
        id: 'u1-5-predict',
        type: 'prediction',
        stageLabel: 'Predict',
        title: 'Loop condition boundary',
        prompt: 'Why does iterative Binary Search use while (low <= high) instead of while (low < high)?',
        options: [
          {
            option: 'When low == high, one valid candidate element remains at that index and must still be checked.',
            isCorrect: true,
            explanation:
              'In the trace above, 31 was found precisely when low == high == 4. Using < would exit early and return -1.',
          },
          {
            option: 'Because low is always larger than high.',
            isCorrect: false,
            explanation: 'low starts at 0 and high starts at n - 1, so low <= high while the window is non-empty.',
          },
          {
            option: 'To check the element one past the end of the array.',
            isCorrect: false,
            explanation: 'high starts at n - 1, so low == high is always a valid index inside 0..n-1.',
          },
        ],
        hint: 'Think about a 1-element array where low = 0 and high = 0.',
      },
      {
        id: 'u1-5-code',
        type: 'coding_exercise',
        stageLabel: 'Practice',
        title: 'Implement binarySearch(arr, n, target)',
        exerciseId: 'ex-binary-search',
        functionName: 'binarySearch',
        problemStatement:
          'Write iterative C binarySearch for an ascending sorted array arr of length n. Return the index of target, or -1 if absent.',
        exampleInput: 'arr = {4, 11, 18, 25, 31, 44, 52}, n = 7, target = 31',
        exampleOutput: '4',
        starterCode: `int binarySearch(int arr[], int n, int target) {
    int low = 0;
    int high = n - 1;
    // Loop while low <= high
    // Compute mid, compare arr[mid] with target, update low or high

    return -1;
}`,
        solutionCode: `int binarySearch(int arr[], int n, int target) {
    int low = 0;
    int high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) {
            return mid;
        }
        if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}`,
        hints: [
          'Use while (low <= high) and compute int mid = low + (high - low) / 2;.',
          'If arr[mid] == target, return mid immediately.',
          'If arr[mid] < target, set low = mid + 1; otherwise set high = mid - 1;.',
        ],
        testCases: [
          { id: 'bs1', label: 'Sorted 7 elements (found)', inputArray: [4, 11, 18, 25, 31, 44, 52], extraArg: 31, extraArgName: 'target', expected: 4 },
          { id: 'bs2', label: 'First element', inputArray: [2, 6, 10, 14], extraArg: 2, extraArgName: 'target', expected: 0 },
          { id: 'bs3', label: 'Target absent', inputArray: [2, 6, 10, 14], extraArg: 9, extraArgName: 'target', expected: -1 },
          { id: 'bs4', label: 'Single element match', inputArray: [15], extraArg: 15, extraArgName: 'target', expected: 0, isHidden: true },
        ],
      },
    ],
    reviewQuestion: {
      id: 'rev-u1-05',
      lessonId: 'u1-05-binary-search',
      lessonTitle: 'Binary Search & Complexity Analysis',
      concept: 'Binary search halving & complexity',
      prompt: 'At most how many comparisons does Binary Search need in the worst case on a sorted array of 16 elements?',
      options: [
        {
          option: '5 comparisons (⌊log₂ 16⌋ + 1)',
          isCorrect: true,
          explanation: 'Halving 16 → 8 → 4 → 2 → 1 takes log₂(16) + 1 = 5 checks in the worst case.',
        },
        {
          option: '16 comparisons',
          isCorrect: false,
          explanation: '16 comparisons is Linear Search O(n), not Binary Search O(log n).',
        },
        {
          option: '2 comparisons',
          isCorrect: false,
          explanation: '2 comparisons can only distinguish at most 3 elements.',
        },
      ],
    },
  },
];
