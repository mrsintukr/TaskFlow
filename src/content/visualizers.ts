import { VisualizerTemplate } from '../types/curriculum';

export const VISUALIZER_TEMPLATES: VisualizerTemplate[] = [
  // ================= UNIT 1 =================
  {
    id: 'array-traversal',
    unitNumber: 1,
    title: 'Array Traversal with a For Loop',
    category: 'Unit 1 · Introduction & Operations',
    description:
      'Step through a 4-element integer array from index 0 to 3. Watch how i moves one slot at a time and stops before index 4.',
    visualMode: 'array',
    code: `int values[4] = {5, 10, 15, 20};

for (int i = 0; i < 4; i++) {
    printf("%d\\n", values[i]);
}`,
    traceColumns: ['Step', 'i', 'values[i]', 'Output'],
    frames: [
      {
        stepNumber: 0,
        activeLine: 1,
        arrayValues: [5, 10, 15, 20],
        highlightedIndexes: [],
        pointers: [],
        variables: { n: 4, i: '—', 'values[i]': '—' },
        outputSoFar: [],
        operationLabel: 'Initialize array in contiguous memory',
        explanation: 'Four adjacent integer slots are allocated at indexes 0, 1, 2, and 3.',
      },
      {
        stepNumber: 1,
        activeLine: 3,
        arrayValues: [5, 10, 15, 20],
        highlightedIndexes: [0],
        pointers: [{ name: 'i', index: 0, tone: 'primary' }],
        variables: { n: 4, i: 0, 'i < 4': 'true', 'values[0]': 5 },
        outputSoFar: [],
        operationLabel: 'Start loop: i = 0, check 0 < 4',
        explanation: 'i starts at 0. Since 0 < 4 is true, execution enters the loop body.',
      },
      {
        stepNumber: 2,
        activeLine: 4,
        arrayValues: [5, 10, 15, 20],
        highlightedIndexes: [0],
        pointers: [{ name: 'i', index: 0, tone: 'primary' }],
        variables: { n: 4, i: 0, 'values[i]': 5 },
        outputSoFar: ['5'],
        operationLabel: 'Print values[0] → 5',
        explanation: 'values[0] reads the first element (5) and prints it.',
        traceRow: { step: 1, values: { Step: 1, i: 0, 'values[i]': 5, Output: '5' } },
      },
      {
        stepNumber: 3,
        activeLine: 4,
        arrayValues: [5, 10, 15, 20],
        highlightedIndexes: [1],
        pointers: [{ name: 'i', index: 1, tone: 'primary' }],
        variables: { n: 4, i: 1, 'values[i]': 10 },
        outputSoFar: ['5', '10'],
        operationLabel: 'Print values[1] → 10',
        explanation: 'i increments to 1. values[1] reads 10 and prints it.',
        traceRow: { step: 2, values: { Step: 2, i: 1, 'values[i]': 10, Output: '10' } },
      },
      {
        stepNumber: 4,
        activeLine: 4,
        arrayValues: [5, 10, 15, 20],
        highlightedIndexes: [2],
        pointers: [{ name: 'i', index: 2, tone: 'primary' }],
        variables: { n: 4, i: 2, 'values[i]': 15 },
        outputSoFar: ['5', '10', '15'],
        operationLabel: 'Print values[2] → 15',
        explanation: 'i increments to 2. values[2] reads 15 and prints it.',
        traceRow: { step: 3, values: { Step: 3, i: 2, 'values[i]': 15, Output: '15' } },
      },
      {
        stepNumber: 5,
        activeLine: 4,
        arrayValues: [5, 10, 15, 20],
        highlightedIndexes: [3],
        pointers: [{ name: 'i', index: 3, tone: 'primary' }],
        variables: { n: 4, i: 3, 'values[i]': 20 },
        outputSoFar: ['5', '10', '15', '20'],
        operationLabel: 'Print values[3] → 20',
        explanation: 'i reaches 3 (n - 1). values[3] reads 20 and prints it.',
        traceRow: { step: 4, values: { Step: 4, i: 3, 'values[i]': 20, Output: '20' } },
      },
      {
        stepNumber: 6,
        activeLine: 3,
        arrayValues: [5, 10, 15, 20],
        highlightedIndexes: [],
        pointers: [],
        variables: { n: 4, i: 4, 'i < 4': 'false (stop)' },
        outputSoFar: ['5', '10', '15', '20'],
        operationLabel: 'i becomes 4 → loop exits safely',
        explanation: '4 < 4 is false, stopping before reading out of bounds. Total work: O(n).',
      },
    ],
  },
  {
    id: 'linear-search',
    unitNumber: 1,
    title: 'Linear Search (Sequential Scan)',
    category: 'Unit 1 · Searching',
    description:
      'Search an unsorted array for target 27 by checking each index from left to right until a match is found or the array ends.',
    visualMode: 'array',
    code: `int arr[5] = {14, 8, 27, 19, 3};
int target = 27;

for (int i = 0; i < 5; i++) {
    if (arr[i] == target) return i;
}
return -1;`,
    traceColumns: ['Check', 'i', 'arr[i]', 'arr[i] == 27'],
    frames: [
      {
        stepNumber: 0,
        activeLine: 2,
        arrayValues: [14, 8, 27, 19, 3],
        highlightedIndexes: [],
        pointers: [],
        variables: { target: 27, i: '—', comparisons: 0 },
        outputSoFar: [],
        operationLabel: 'Start Linear Search for target = 27',
        explanation: 'Because the array is unsorted, we cannot skip elements and must inspect from index 0.',
      },
      {
        stepNumber: 1,
        activeLine: 5,
        arrayValues: [14, 8, 27, 19, 3],
        highlightedIndexes: [0],
        pointers: [{ name: 'i', index: 0, tone: 'primary' }],
        variables: { target: 27, i: 0, 'arr[0]': 14, comparisons: 1 },
        outputSoFar: ['check [0]: 14 != 27'],
        operationLabel: 'Compare arr[0] (14) == 27 → false',
        explanation: '14 does not match 27. Advance i to index 1.',
        traceRow: { step: 1, values: { Check: 1, i: 0, 'arr[i]': 14, 'arr[i] == 27': 'No' } },
      },
      {
        stepNumber: 2,
        activeLine: 5,
        arrayValues: [14, 8, 27, 19, 3],
        highlightedIndexes: [1],
        pointers: [{ name: 'i', index: 1, tone: 'primary' }],
        variables: { target: 27, i: 1, 'arr[1]': 8, comparisons: 2 },
        outputSoFar: ['check [0]: 14 != 27', 'check [1]: 8 != 27'],
        operationLabel: 'Compare arr[1] (8) == 27 → false',
        explanation: '8 does not match 27. Advance i to index 2.',
        traceRow: { step: 2, values: { Check: 2, i: 1, 'arr[i]': 8, 'arr[i] == 27': 'No' } },
      },
      {
        stepNumber: 3,
        activeLine: 5,
        arrayValues: [14, 8, 27, 19, 3],
        highlightedIndexes: [2],
        pointers: [{ name: 'i', index: 2, tone: 'accent' }],
        variables: { target: 27, i: 2, 'arr[2]': 27, comparisons: 3 },
        outputSoFar: ['check [0]: 14 != 27', 'check [1]: 8 != 27', 'match at index 2 → return 2'],
        operationLabel: 'Match: arr[2] == 27 → return 2',
        explanation: 'Found after 3 comparisons. Best case is O(1) at index 0; worst case is O(n) when absent or last.',
        traceRow: { step: 3, values: { Check: 3, i: 2, 'arr[i]': 27, 'arr[i] == 27': 'Yes' } },
      },
    ],
  },
  {
    id: 'binary-search',
    unitNumber: 1,
    title: 'Binary Search (Sorted Array)',
    category: 'Unit 1 · Searching',
    description:
      'Search for target 31 in a sorted 7-element array by checking the midpoint and eliminating half of the remaining window every step.',
    visualMode: 'array',
    code: `int sorted[7] = {4, 11, 18, 25, 31, 44, 52};
int low = 0, high = 6, target = 31;

while (low <= high) {
    int mid = low + (high - low) / 2;
    if (sorted[mid] == target) return mid;
    if (sorted[mid] < target) low = mid + 1;
    else high = mid - 1;
}`,
    traceColumns: ['Step', 'low', 'mid', 'high', 'sorted[mid]'],
    frames: [
      {
        stepNumber: 0,
        activeLine: 2,
        arrayValues: [4, 11, 18, 25, 31, 44, 52],
        highlightedIndexes: [0, 6],
        pointers: [
          { name: 'low', index: 0, tone: 'secondary' },
          { name: 'high', index: 6, tone: 'secondary' },
        ],
        variables: { target: 31, low: 0, high: 6, mid: '—' },
        outputSoFar: [],
        operationLabel: 'Search window covers indexes 0..6',
        explanation:
          'Because the array is sorted, one midpoint comparison lets us discard half of the remaining items.',
      },
      {
        stepNumber: 1,
        activeLine: 5,
        arrayValues: [4, 11, 18, 25, 31, 44, 52],
        highlightedIndexes: [3],
        pointers: [
          { name: 'low', index: 0, tone: 'secondary' },
          { name: 'mid', index: 3, tone: 'primary' },
          { name: 'high', index: 6, tone: 'secondary' },
        ],
        variables: { target: 31, low: 0, mid: 3, high: 6, 'sorted[3]': 25 },
        outputSoFar: [],
        operationLabel: 'Check midpoint: sorted[3] = 25',
        explanation: 'mid = 0 + (6 - 0) / 2 = 3. sorted[3] is 25, which is smaller than 31.',
        traceRow: { step: 1, values: { Step: 1, low: 0, mid: 3, high: 6, 'sorted[mid]': 25 } },
      },
      {
        stepNumber: 2,
        activeLine: 7,
        arrayValues: [4, 11, 18, 25, 31, 44, 52],
        highlightedIndexes: [4, 5, 6],
        eliminatedRange: [{ start: 0, end: 3 }],
        pointers: [
          { name: 'low', index: 4, tone: 'secondary' },
          { name: 'high', index: 6, tone: 'secondary' },
        ],
        variables: { target: 31, low: 4, high: 6 },
        outputSoFar: ['discarded indexes 0..3'],
        operationLabel: '25 < 31 → move low to mid + 1 (4)',
        explanation: 'Indexes 0 through 3 are all <= 25, so target 31 can only exist in 4..6.',
      },
      {
        stepNumber: 3,
        activeLine: 5,
        arrayValues: [4, 11, 18, 25, 31, 44, 52],
        highlightedIndexes: [5],
        eliminatedRange: [{ start: 0, end: 3 }],
        pointers: [
          { name: 'low', index: 4, tone: 'secondary' },
          { name: 'mid', index: 5, tone: 'primary' },
          { name: 'high', index: 6, tone: 'secondary' },
        ],
        variables: { target: 31, low: 4, mid: 5, high: 6, 'sorted[5]': 44 },
        outputSoFar: ['discarded indexes 0..3'],
        operationLabel: 'Check midpoint: sorted[5] = 44',
        explanation: 'mid = 4 + (6 - 4) / 2 = 5. sorted[5] is 44, which is larger than 31.',
        traceRow: { step: 2, values: { Step: 2, low: 4, mid: 5, high: 6, 'sorted[mid]': 44 } },
      },
      {
        stepNumber: 4,
        activeLine: 8,
        arrayValues: [4, 11, 18, 25, 31, 44, 52],
        highlightedIndexes: [4],
        eliminatedRange: [
          { start: 0, end: 3 },
          { start: 5, end: 6 },
        ],
        pointers: [
          { name: 'low', index: 4, tone: 'secondary' },
          { name: 'high', index: 4, tone: 'secondary' },
        ],
        variables: { target: 31, low: 4, high: 4 },
        outputSoFar: ['discarded indexes 0..3', 'discarded indexes 5..6'],
        operationLabel: '44 > 31 → move high to mid - 1 (4)',
        explanation: 'Everything at index 5 and right is >= 44, narrowing the window to index 4.',
      },
      {
        stepNumber: 5,
        activeLine: 6,
        arrayValues: [4, 11, 18, 25, 31, 44, 52],
        highlightedIndexes: [4],
        eliminatedRange: [
          { start: 0, end: 3 },
          { start: 5, end: 6 },
        ],
        pointers: [{ name: 'mid', index: 4, tone: 'accent' }],
        variables: { target: 31, low: 4, mid: 4, high: 4, 'sorted[4]': 31 },
        outputSoFar: ['discarded indexes 0..3', 'discarded indexes 5..6', 'found at index 4'],
        operationLabel: 'Match: sorted[4] == 31 → return 4',
        explanation: 'Located in 3 comparisons — O(log n) worst-case time and O(1) iterative space.',
        traceRow: { step: 3, values: { Step: 3, low: 4, mid: 4, high: 4, 'sorted[mid]': 31 } },
      },
    ],
  },

  // ================= UNIT 2 =================
  {
    id: 'stack-ops',
    unitNumber: 2,
    title: 'ADT Stack: Push & Pop (LIFO)',
    category: 'Unit 2 · Stacks & Queues',
    description:
      'Trace an array-backed stack of capacity 4. Watch top move from -1 (empty) as values are pushed and popped in Last-In, First-Out order.',
    visualMode: 'array',
    code: `int stack[4];
int top = -1;

push(10);   // stack[++top] = 10
push(20);   // stack[++top] = 20
push(30);   // stack[++top] = 30
int x = pop();  // returns stack[top--] (30)
push(40);   // overwrites index 2 with 40`,
    traceColumns: ['Op', 'Action', 'top', 'Returned'],
    frames: [
      {
        stepNumber: 0,
        activeLine: 2,
        arrayValues: ['—', '—', '—', '—'],
        highlightedIndexes: [],
        pointers: [],
        variables: { top: -1, capacity: 4, isEmpty: 'true' },
        outputSoFar: [],
        operationLabel: 'Empty stack: top = -1',
        explanation: 'An empty array-based stack sets top = -1 so the first push increments top to index 0.',
      },
      {
        stepNumber: 1,
        activeLine: 4,
        arrayValues: [10, '—', '—', '—'],
        highlightedIndexes: [0],
        pointers: [{ name: 'top', index: 0, tone: 'primary' }],
        variables: { top: 0, 'stack[top]': 10 },
        outputSoFar: ['push(10)'],
        operationLabel: 'push(10) → top becomes 0',
        explanation: 'Increment top from -1 to 0, then store 10 at stack[0]. O(1) time.',
        traceRow: { step: 1, values: { Op: 1, Action: 'push(10)', top: 0, Returned: '—' } },
      },
      {
        stepNumber: 2,
        activeLine: 5,
        arrayValues: [10, 20, '—', '—'],
        highlightedIndexes: [1],
        pointers: [{ name: 'top', index: 1, tone: 'primary' }],
        variables: { top: 1, 'stack[top]': 20 },
        outputSoFar: ['push(10)', 'push(20)'],
        operationLabel: 'push(20) → top becomes 1',
        explanation: 'Increment top to 1 and store 20 at stack[1].',
        traceRow: { step: 2, values: { Op: 2, Action: 'push(20)', top: 1, Returned: '—' } },
      },
      {
        stepNumber: 3,
        activeLine: 6,
        arrayValues: [10, 20, 30, '—'],
        highlightedIndexes: [2],
        pointers: [{ name: 'top', index: 2, tone: 'primary' }],
        variables: { top: 2, 'stack[top]': 30 },
        outputSoFar: ['push(10)', 'push(20)', 'push(30)'],
        operationLabel: 'push(30) → top becomes 2',
        explanation: '30 is now the most recently added item, so it will be the first one removed.',
        traceRow: { step: 3, values: { Op: 3, Action: 'push(30)', top: 2, Returned: '—' } },
      },
      {
        stepNumber: 4,
        activeLine: 7,
        arrayValues: [10, 20, '—', '—'],
        highlightedIndexes: [1],
        pointers: [{ name: 'top', index: 1, tone: 'accent' }],
        variables: { top: 1, popped: 30, 'stack[top]': 20 },
        outputSoFar: ['push(10)', 'push(20)', 'push(30)', 'pop() → 30'],
        operationLabel: 'pop() returns 30, top decrements to 1',
        explanation: 'LIFO in action: 30 leaves first, exposing 20 as the new top element.',
        traceRow: { step: 4, values: { Op: 4, Action: 'pop()', top: 1, Returned: 30 } },
      },
      {
        stepNumber: 5,
        activeLine: 8,
        arrayValues: [10, 20, 40, '—'],
        highlightedIndexes: [2],
        pointers: [{ name: 'top', index: 2, tone: 'primary' }],
        variables: { top: 2, 'stack[top]': 40 },
        outputSoFar: ['push(10)', 'push(20)', 'push(30)', 'pop() → 30', 'push(40)'],
        operationLabel: 'push(40) reuses index 2',
        explanation: 'Incrementing top back to 2 overwrites the old slot with 40 in O(1) time.',
        traceRow: { step: 5, values: { Op: 5, Action: 'push(40)', top: 2, Returned: '—' } },
      },
    ],
  },
  {
    id: 'circular-queue',
    unitNumber: 2,
    title: 'Circular Queue Wrap-Around (FIFO)',
    category: 'Unit 2 · Stacks & Queues',
    description:
      'See how a circular queue of size 4 reuses freed front slots via (rear + 1) % 4 instead of hitting false overflow.',
    visualMode: 'array',
    code: `int q[4];
int front = 0, rear = 2; // holds {10, 20, 30}

dequeue();               // removes 10, front = (0 + 1) % 4
enqueue(40);             // rear = (2 + 1) % 4 = 3
enqueue(50);             // rear = (3 + 1) % 4 = 0 (wraps!)`,
    traceColumns: ['Op', 'front', 'rear', 'Note'],
    frames: [
      {
        stepNumber: 0,
        activeLine: 2,
        arrayValues: [10, 20, 30, '—'],
        highlightedIndexes: [0, 2],
        pointers: [
          { name: 'front', index: 0, tone: 'secondary' },
          { name: 'rear', index: 2, tone: 'primary' },
        ],
        variables: { front: 0, rear: 2, size: 4, count: 3 },
        outputSoFar: ['queue: 10, 20, 30'],
        operationLabel: 'Initial queue with 3 elements',
        explanation: 'front points to 10 (oldest item) and rear points to 30 (newest item).',
      },
      {
        stepNumber: 1,
        activeLine: 4,
        arrayValues: ['—', 20, 30, '—'],
        highlightedIndexes: [1],
        pointers: [
          { name: 'front', index: 1, tone: 'secondary' },
          { name: 'rear', index: 2, tone: 'primary' },
        ],
        variables: { front: 1, rear: 2, dequeued: 10, count: 2 },
        outputSoFar: ['dequeue() → 10'],
        operationLabel: 'dequeue() removes 10 → front advances to 1',
        explanation: 'Index 0 is now free. In a simple linear queue, index 0 would be wasted forever.',
        traceRow: { step: 1, values: { Op: 'dequeue()', front: 1, rear: 2, Note: 'freed slot 0' } },
      },
      {
        stepNumber: 2,
        activeLine: 5,
        arrayValues: ['—', 20, 30, 40],
        highlightedIndexes: [3],
        pointers: [
          { name: 'front', index: 1, tone: 'secondary' },
          { name: 'rear', index: 3, tone: 'primary' },
        ],
        variables: { front: 1, rear: 3, count: 3 },
        outputSoFar: ['dequeue() → 10', 'enqueue(40) at [3]'],
        operationLabel: 'enqueue(40) → rear = (2 + 1) % 4 = 3',
        explanation: 'rear reaches the physical end of the array (index 3), while index 0 is still open.',
        traceRow: { step: 2, values: { Op: 'enqueue(40)', front: 1, rear: 3, Note: 'stored at [3]' } },
      },
      {
        stepNumber: 3,
        activeLine: 6,
        arrayValues: [50, 20, 30, 40],
        highlightedIndexes: [0],
        pointers: [
          { name: 'rear', index: 0, tone: 'accent' },
          { name: 'front', index: 1, tone: 'secondary' },
        ],
        variables: { front: 1, rear: 0, '(3 + 1) % 4': 0, count: 4 },
        outputSoFar: ['dequeue() → 10', 'enqueue(40) at [3]', 'enqueue(50) wrapped to [0]'],
        operationLabel: 'enqueue(50) wraps rear to (3 + 1) % 4 = 0',
        explanation: 'Modulo arithmetic wraps rear cleanly back to index 0, eliminating false overflow in O(1) time.',
        traceRow: { step: 3, values: { Op: 'enqueue(50)', front: 1, rear: 0, Note: 'wrapped to [0]' } },
      },
    ],
  },

  // ================= UNIT 3 =================
  {
    id: 'linked-list-traverse',
    unitNumber: 3,
    title: 'Singly Linked List: Traversal & Insert at Head',
    category: 'Unit 3 · Linked Lists',
    description:
      'Follow next pointers from head until NULL, then see how inserting a new node at the head takes only two pointer assignments in O(1) time.',
    visualMode: 'linked-list',
    code: `struct Node *curr = head;
while (curr != NULL) {
    printf("%d ", curr->data);
    curr = curr->next;
}
// Insert 5 at head:
newNode->next = head;
head = newNode;`,
    traceColumns: ['Step', 'curr', 'curr->data', 'Action'],
    frames: [
      {
        stepNumber: 0,
        activeLine: 1,
        arrayValues: [12, 25, 38],
        cellLabels: ['0x104', '0x2A0', '0x18C'],
        highlightedIndexes: [0],
        pointers: [
          { name: 'head', index: 0, tone: 'secondary' },
          { name: 'curr', index: 0, tone: 'primary' },
        ],
        variables: { head: '0x104', curr: '0x104', 'curr->data': 12 },
        outputSoFar: [],
        operationLabel: 'Start traversal: curr = head (12)',
        explanation: 'Nodes live at separate heap addresses connected only by their next pointers.',
      },
      {
        stepNumber: 1,
        activeLine: 3,
        arrayValues: [12, 25, 38],
        cellLabels: ['0x104', '0x2A0', '0x18C'],
        highlightedIndexes: [0],
        pointers: [
          { name: 'head', index: 0, tone: 'secondary' },
          { name: 'curr', index: 0, tone: 'primary' },
        ],
        variables: { curr: '0x104', 'curr->data': 12, 'curr->next': '0x2A0' },
        outputSoFar: ['12'],
        operationLabel: 'Visit node 12, then move curr = curr->next',
        explanation: 'Prints 12 and follows the next link to address 0x2A0.',
        traceRow: { step: 1, values: { Step: 1, curr: '0x104', 'curr->data': 12, Action: 'print 12' } },
      },
      {
        stepNumber: 2,
        activeLine: 3,
        arrayValues: [12, 25, 38],
        cellLabels: ['0x104', '0x2A0', '0x18C'],
        highlightedIndexes: [1],
        pointers: [
          { name: 'head', index: 0, tone: 'secondary' },
          { name: 'curr', index: 1, tone: 'primary' },
        ],
        variables: { curr: '0x2A0', 'curr->data': 25, 'curr->next': '0x18C' },
        outputSoFar: ['12', '25'],
        operationLabel: 'Visit node 25, follow next to 0x18C',
        explanation: 'head stays anchored at 12 while curr walks forward.',
        traceRow: { step: 2, values: { Step: 2, curr: '0x2A0', 'curr->data': 25, Action: 'print 25' } },
      },
      {
        stepNumber: 3,
        activeLine: 3,
        arrayValues: [12, 25, 38],
        cellLabels: ['0x104', '0x2A0', '0x18C'],
        highlightedIndexes: [2],
        pointers: [
          { name: 'head', index: 0, tone: 'secondary' },
          { name: 'curr', index: 2, tone: 'primary' },
        ],
        variables: { curr: '0x18C', 'curr->data': 38, 'curr->next': 'NULL' },
        outputSoFar: ['12', '25', '38'],
        operationLabel: 'Visit tail node 38 (next is NULL)',
        explanation: 'After printing 38, curr becomes NULL and the while loop terminates.',
        traceRow: { step: 3, values: { Step: 3, curr: '0x18C', 'curr->data': 38, Action: 'print 38 → NULL' } },
      },
      {
        stepNumber: 4,
        activeLine: 8,
        arrayValues: [5, 12, 25, 38],
        cellLabels: ['0x3F0', '0x104', '0x2A0', '0x18C'],
        highlightedIndexes: [0],
        pointers: [{ name: 'head', index: 0, tone: 'accent' }],
        variables: { head: '0x3F0', 'head->data': 5, 'head->next': '0x104' },
        outputSoFar: ['12', '25', '38', 'inserted 5 at head in O(1)'],
        operationLabel: 'Insert 5 at head: link newNode->next = old head, update head',
        explanation: 'Unlike an array (which shifts n elements), inserting at the head of a linked list takes O(1) time.',
        traceRow: { step: 4, values: { Step: 4, curr: '0x3F0', 'curr->data': 5, Action: 'new head = 5' } },
      },
    ],
  },
  {
    id: 'bst-search',
    unitNumber: 3,
    title: 'Binary Search Tree (BST) Search Path',
    category: 'Unit 3 · Trees',
    description:
      'Trace searching for key 35 in a Binary Search Tree stored in level-order representation. At every node, go left if target < key or right if target > key.',
    visualMode: 'array',
    code: `// BST nodes: root=40, left=20, right=60, ...
struct Node* search(struct Node *root, int key) {
    while (root != NULL) {
        if (key == root->data) return root;
        if (key < root->data) root = root->left;
        else root = root->right;
    }
    return NULL;
}`,
    traceColumns: ['Step', 'Current Node', 'Compare vs 35', 'Direction'],
    frames: [
      {
        stepNumber: 0,
        activeLine: 3,
        arrayValues: [40, 20, 60, 10, 30, 50, 35],
        cellLabels: ['root', 'L', 'R', 'LL', 'LR', 'RL', 'LRR'],
        highlightedIndexes: [0],
        pointers: [{ name: 'root', index: 0, tone: 'primary' }],
        variables: { key: 35, current: 40, branch: 'start' },
        outputSoFar: [],
        operationLabel: 'Start at root (40)',
        explanation: 'Every BST lookup begins at the root and compares the target key (35) against the node value.',
      },
      {
        stepNumber: 1,
        activeLine: 5,
        arrayValues: [40, 20, 60, 10, 30, 50, 35],
        cellLabels: ['root', 'L', 'R', 'LL', 'LR', 'RL', 'LRR'],
        highlightedIndexes: [1],
        eliminatedRange: [
          { start: 2, end: 2 },
          { start: 5, end: 5 },
        ],
        pointers: [{ name: 'curr', index: 1, tone: 'primary' }],
        variables: { key: 35, '35 < 40': 'true', current: 20 },
        outputSoFar: ['35 < 40 → go left to 20'],
        operationLabel: '35 < 40 → discard right subtree, move left to 20',
        explanation: 'All keys in the right subtree of 40 are > 40, so we move to node 20.',
        traceRow: { step: 1, values: { Step: 1, 'Current Node': 40, 'Compare vs 35': '35 < 40', Direction: 'left' } },
      },
      {
        stepNumber: 2,
        activeLine: 6,
        arrayValues: [40, 20, 60, 10, 30, 50, 35],
        cellLabels: ['root', 'L', 'R', 'LL', 'LR', 'RL', 'LRR'],
        highlightedIndexes: [4],
        eliminatedRange: [
          { start: 2, end: 3 },
          { start: 5, end: 5 },
        ],
        pointers: [{ name: 'curr', index: 4, tone: 'primary' }],
        variables: { key: 35, '35 > 20': 'true', current: 30 },
        outputSoFar: ['35 < 40 → go left to 20', '35 > 20 → go right to 30'],
        operationLabel: '35 > 20 → discard left child (10), move right to 30',
        explanation: '35 is larger than 20, so follow the right child to 30.',
        traceRow: { step: 2, values: { Step: 2, 'Current Node': 20, 'Compare vs 35': '35 > 20', Direction: 'right' } },
      },
      {
        stepNumber: 3,
        activeLine: 4,
        arrayValues: [40, 20, 60, 10, 30, 50, 35],
        cellLabels: ['root', 'L', 'R', 'LL', 'LR', 'RL', 'LRR'],
        highlightedIndexes: [6],
        eliminatedRange: [
          { start: 2, end: 3 },
          { start: 5, end: 5 },
        ],
        pointers: [{ name: 'found', index: 6, tone: 'accent' }],
        variables: { key: 35, current: 35, comparisons: 4 },
        outputSoFar: ['35 < 40 → go left to 20', '35 > 20 → go right to 30', '35 > 30 → found 35!'],
        operationLabel: '35 > 30 → move right, match 35!',
        explanation: 'Search work equals the path length from root: O(h), which is O(log n) in a balanced tree and O(n) if skewed.',
        traceRow: { step: 3, values: { Step: 3, 'Current Node': 35, 'Compare vs 35': '35 == 35', Direction: 'found' } },
      },
    ],
  },

  // ================= UNIT 4 =================
  {
    id: 'insertion-sort',
    unitNumber: 4,
    title: 'Insertion Sort Step-by-Step',
    category: 'Unit 4 · Sorting',
    description:
      'Build a sorted prefix on the left by picking each next key and shifting larger elements one slot to the right.',
    visualMode: 'array',
    code: `int a[4] = {12, 5, 9, 2};
for (int i = 1; i < 4; i++) {
    int key = a[i];
    int j = i - 1;
    while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        j--;
    }
    a[j + 1] = key;
}`,
    traceColumns: ['Pass i', 'key', 'Array After Pass'],
    frames: [
      {
        stepNumber: 0,
        activeLine: 1,
        arrayValues: [12, 5, 9, 2],
        highlightedIndexes: [0],
        pointers: [{ name: 'sorted', index: 0, tone: 'accent' }],
        variables: { i: '—', key: '—' },
        outputSoFar: [],
        operationLabel: 'Single element {12} is trivially sorted',
        explanation: 'Insertion sort treats index 0 as a sorted prefix of size 1, then inserts elements 1..n-1.',
      },
      {
        stepNumber: 1,
        activeLine: 9,
        arrayValues: [5, 12, 9, 2],
        highlightedIndexes: [0, 1],
        pointers: [{ name: 'i', index: 1, tone: 'primary' }],
        variables: { i: 1, key: 5, shifts: 1 },
        outputSoFar: ['pass 1: {5, 12, 9, 2}'],
        operationLabel: 'i = 1, key = 5 → shift 12 right, place 5 at [0]',
        explanation: '12 > 5, so 12 shifts into index 1 and key 5 lands at index 0.',
        traceRow: { step: 1, values: { 'Pass i': 1, key: 5, 'Array After Pass': '{5, 12, 9, 2}' } },
      },
      {
        stepNumber: 2,
        activeLine: 9,
        arrayValues: [5, 9, 12, 2],
        highlightedIndexes: [1, 2],
        pointers: [{ name: 'i', index: 2, tone: 'primary' }],
        variables: { i: 2, key: 9, shifts: 1 },
        outputSoFar: ['pass 1: {5, 12, 9, 2}', 'pass 2: {5, 9, 12, 2}'],
        operationLabel: 'i = 2, key = 9 → shift 12 right, stop at 5, place 9 at [1]',
        explanation: '12 > 9 shifts right, then 5 <= 9 stops the inner loop immediately.',
        traceRow: { step: 2, values: { 'Pass i': 2, key: 9, 'Array After Pass': '{5, 9, 12, 2}' } },
      },
      {
        stepNumber: 3,
        activeLine: 9,
        arrayValues: [2, 5, 9, 12],
        highlightedIndexes: [0, 1, 2, 3],
        pointers: [{ name: 'i', index: 3, tone: 'accent' }],
        variables: { i: 3, key: 2, shifts: 3 },
        outputSoFar: ['pass 1: {5, 12, 9, 2}', 'pass 2: {5, 9, 12, 2}', 'pass 3: {2, 5, 9, 12}'],
        operationLabel: 'i = 3, key = 2 → shifts 12, 9, 5 right; places 2 at [0]',
        explanation: 'Array is now sorted in place and stably. Best case (already sorted) is O(n); worst case is O(n²).',
        traceRow: { step: 3, values: { 'Pass i': 3, key: 2, 'Array After Pass': '{2, 5, 9, 12}' } },
      },
    ],
  },
  {
    id: 'hash-linear-probing',
    unitNumber: 4,
    title: 'Hash Table: Linear Probing (k % 5)',
    category: 'Unit 4 · Hashing',
    description:
      'Insert keys 12, 7, 22 into a 5-slot hash table using h(k) = k % 5. Observe how collisions probe the next open slot (idx + 1) % 5.',
    visualMode: 'hash-table',
    code: `// Hash function: h(k) = k % 5
insert(12); // 12 % 5 = 2 (open)
insert(7);  // 7 % 5 = 2 (collision → probe 3)
insert(22); // 22 % 5 = 2 (2, 3 full → probe 4)`,
    traceColumns: ['Key', 'h(k) = k % 5', 'Probes', 'Final Slot'],
    frames: [
      {
        stepNumber: 0,
        activeLine: 1,
        arrayValues: ['empty', 'empty', 'empty', 'empty', 'empty'],
        highlightedIndexes: [],
        pointers: [],
        variables: { tableSize: 5, loadFactor: '0.0' },
        outputSoFar: [],
        operationLabel: 'Empty hash table of size m = 5',
        explanation: 'Each slot holds at most one key. We compute slot = key % 5.',
      },
      {
        stepNumber: 1,
        activeLine: 2,
        arrayValues: ['empty', 'empty', 12, 'empty', 'empty'],
        highlightedIndexes: [2],
        pointers: [{ name: 'h(12)', index: 2, tone: 'accent' }],
        variables: { key: 12, '12 % 5': 2, loadFactor: '0.2' },
        outputSoFar: ['12 → slot 2 (0 collisions)'],
        operationLabel: 'insert(12): 12 % 5 = 2 → stored at slot 2',
        explanation: 'Slot 2 is empty, so 12 is placed immediately in O(1) time.',
        traceRow: { step: 1, values: { Key: 12, 'h(k) = k % 5': 2, Probes: 1, 'Final Slot': 2 } },
      },
      {
        stepNumber: 2,
        activeLine: 3,
        arrayValues: ['empty', 'empty', 12, 7, 'empty'],
        highlightedIndexes: [2, 3],
        pointers: [
          { name: 'h(7)', index: 2, tone: 'secondary' },
          { name: 'placed', index: 3, tone: 'primary' },
        ],
        variables: { key: 7, '7 % 5': 2, collision: 'yes', loadFactor: '0.4' },
        outputSoFar: ['12 → slot 2 (0 collisions)', '7 → slot 2 busy, probed slot 3'],
        operationLabel: 'insert(7): 7 % 5 = 2 collides with 12 → probe slot 3',
        explanation: 'Slot 2 is occupied, so linear probing checks (2 + 1) % 5 = 3 and stores 7 there.',
        traceRow: { step: 2, values: { Key: 7, 'h(k) = k % 5': 2, Probes: 2, 'Final Slot': 3 } },
      },
      {
        stepNumber: 3,
        activeLine: 4,
        arrayValues: ['empty', 'empty', 12, 7, 22],
        highlightedIndexes: [4],
        pointers: [
          { name: 'h(22)', index: 2, tone: 'secondary' },
          { name: 'placed', index: 4, tone: 'accent' },
        ],
        variables: { key: 22, '22 % 5': 2, probes: 3, loadFactor: '0.6' },
        outputSoFar: [
          '12 → slot 2 (0 collisions)',
          '7 → slot 2 busy, probed slot 3',
          '22 → slots 2, 3 busy, placed at slot 4',
        ],
        operationLabel: 'insert(22): probes 2 → 3 → 4 (primary clustering)',
        explanation: 'Notice slots 2, 3, and 4 form a contiguous cluster — this buildup is called primary clustering.',
        traceRow: { step: 3, values: { Key: 22, 'h(k) = k % 5': 2, Probes: 3, 'Final Slot': 4 } },
      },
    ],
  },
  {
    id: 'graph-bfs',
    unitNumber: 4,
    title: 'Graph Traversal: Breadth-First Search (BFS)',
    category: 'Unit 4 · Graphs',
    description:
      'Traverse an unweighted graph from vertex 0 level by level using a FIFO queue and a visited[5] array. Edges: 0-1, 0-2, 1-3, 2-4.',
    visualMode: 'array',
    code: `// Edges: 0->{1,2}, 1->{3}, 2->{4}
visited[0] = 1; enqueue(0);
while (!isEmpty()) {
    int u = dequeue();
    printf("%d ", u);
    for each unvisited neighbor v of u:
        visited[v] = 1; enqueue(v);
}`,
    traceColumns: ['Step', 'Dequeued u', 'Queue After', 'BFS Order'],
    frames: [
      {
        stepNumber: 0,
        activeLine: 2,
        arrayValues: [1, 0, 0, 0, 0],
        cellLabels: ['v0', 'v1', 'v2', 'v3', 'v4'],
        highlightedIndexes: [0],
        pointers: [{ name: 'start', index: 0, tone: 'primary' }],
        variables: { queue: '[0]', level: 0 },
        outputSoFar: [],
        operationLabel: 'Mark visited[0] = 1 and enqueue(0)',
        explanation: 'The boxes above show the visited[5] array (1 = discovered, 0 = unvisited).',
      },
      {
        stepNumber: 1,
        activeLine: 7,
        arrayValues: [1, 1, 1, 0, 0],
        cellLabels: ['v0', 'v1', 'v2', 'v3', 'v4'],
        highlightedIndexes: [1, 2],
        pointers: [{ name: 'u=0', index: 0, tone: 'accent' }],
        variables: { dequeued: 0, queue: '[1, 2]', level: 1 },
        outputSoFar: ['visited order: 0'],
        operationLabel: 'Dequeue 0 → discover neighbors 1 and 2',
        explanation: 'All vertices at distance 1 from vertex 0 enter the queue before any distance-2 vertex.',
        traceRow: { step: 1, values: { Step: 1, 'Dequeued u': 0, 'Queue After': '[1, 2]', 'BFS Order': '0' } },
      },
      {
        stepNumber: 2,
        activeLine: 7,
        arrayValues: [1, 1, 1, 1, 0],
        cellLabels: ['v0', 'v1', 'v2', 'v3', 'v4'],
        highlightedIndexes: [3],
        pointers: [{ name: 'u=1', index: 1, tone: 'accent' }],
        variables: { dequeued: 1, queue: '[2, 3]', level: 1 },
        outputSoFar: ['visited order: 0, 1'],
        operationLabel: 'Dequeue 1 → discover neighbor 3',
        explanation: 'Because the queue is FIFO, vertex 2 (distance 1) will be processed before vertex 3 (distance 2).',
        traceRow: { step: 2, values: { Step: 2, 'Dequeued u': 1, 'Queue After': '[2, 3]', 'BFS Order': '0, 1' } },
      },
      {
        stepNumber: 3,
        activeLine: 7,
        arrayValues: [1, 1, 1, 1, 1],
        cellLabels: ['v0', 'v1', 'v2', 'v3', 'v4'],
        highlightedIndexes: [4],
        pointers: [{ name: 'u=2', index: 2, tone: 'accent' }],
        variables: { dequeued: 2, queue: '[3, 4]', level: 2 },
        outputSoFar: ['visited order: 0, 1, 2'],
        operationLabel: 'Dequeue 2 → discover neighbor 4',
        explanation: 'All vertices are now marked visited. Remaining queue items 3 and 4 print with no unvisited neighbors.',
        traceRow: { step: 3, values: { Step: 3, 'Dequeued u': 2, 'Queue After': '[3, 4]', 'BFS Order': '0, 1, 2' } },
      },
      {
        stepNumber: 4,
        activeLine: 5,
        arrayValues: [1, 1, 1, 1, 1],
        cellLabels: ['v0', 'v1', 'v2', 'v3', 'v4'],
        highlightedIndexes: [3, 4],
        pointers: [],
        variables: { queue: '[]', time: 'O(V + E)' },
        outputSoFar: ['visited order: 0, 1, 2, 3, 4'],
        operationLabel: 'Dequeue 3, then 4 → queue empty, BFS complete',
        explanation: 'Each vertex is enqueued once and each edge checked once (Adjacency List), giving O(V + E) time.',
        traceRow: { step: 4, values: { Step: 4, 'Dequeued u': '3, 4', 'Queue After': '[]', 'BFS Order': '0, 1, 2, 3, 4' } },
      },
    ],
  },
];

export function getVisualizerById(id: string): VisualizerTemplate | undefined {
  return VISUALIZER_TEMPLATES.find((t) => t.id === id);
}
