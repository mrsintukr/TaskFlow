import type { Lesson } from '../../types/curriculum.ts';

export const UNIT_2_LESSONS: Lesson[] = [
  {
    id: 'u2-01-adt-stack',
    stageId: 'unit-2',
    unitNumber: 2,
    unitTitle: 'Unit 2: Stacks and Queues',
    sequence: 6,
    title: 'ADT Stack & Operations (LIFO)',
    shortTitle: 'ADT Stack & Operations',
    learningObjective:
      'Trace push, pop, peek, overflow, and underflow on an array-backed stack and verify O(1) complexity.',
    estimatedMinutes: 5,
    prerequisites: ['Unit 1: Arrays & Operations'],
    language: 'c',
    keyTerms: [
      {
        term: 'LIFO (Last-In, First-Out)',
        definition: 'The most recently pushed item is always the first item removed by pop().',
      },
      {
        term: 'Overflow / Underflow',
        definition:
          'Overflow happens when pushing into a full stack (top == MAX - 1); underflow happens when popping an empty stack (top == -1).',
      },
    ],
    referenceCode: `#define MAX 100
int stack[MAX], top = -1;

void push(int x) {
    if (top == MAX - 1) return; // Overflow
    stack[++top] = x;
}
int pop() {
    if (top == -1) return -1;   // Underflow
    return stack[top--];
}`,
    steps: [
      {
        id: 'u2-1-connect',
        type: 'connect',
        stageLabel: 'Connect',
        title: 'Restricting array access to one end',
        body: 'An array lets you touch any index. A Stack intentionally restricts every insertion (push) and removal (pop) to a single end called top. That restriction turns function call tracking, undo history, and expression parsing into clean O(1) operations.',
        priorLink: 'Builds directly on array indexing from Unit 1',
      },
      {
        id: 'u2-1-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'Push, pop, and boundary guards',
        body: 'With an array of capacity MAX, initialize top = -1 to represent an empty stack. Before push(x), check if top == MAX - 1 (overflow); otherwise increment top and write stack[top] = x. Before pop(), check if top == -1 (underflow); otherwise read stack[top] and decrement top. Every operation runs in O(1) time without shifting elements.',
        keyTakeaway:
          'All core Stack ADT operations — push, pop, peek, isEmpty, isFull — execute in O(1) time.',
      },
      {
        id: 'u2-1-dryrun',
        type: 'dry_run',
        stageLabel: 'Trace',
        title: 'Dry-run Stack Push and Pop',
        prompt: 'Step through push(10), push(20), push(30), pop(), and push(40). Watch how top tracks the active end.',
        templateId: 'stack-ops',
        requiredStepsViewed: 4,
      },
      {
        id: 'u2-1-predict',
        type: 'prediction',
        stageLabel: 'Checkpoint',
        title: 'Trace a push/pop sequence',
        prompt: 'Starting from an empty stack, we run: push(5), push(8), pop(), push(12), push(3), pop(). What value is now at the top of the stack?',
        options: [
          {
            option: '12',
            isCorrect: true,
            explanation:
              'After push(5), push(8) → [5, 8]. pop() removes 8 → [5]. push(12), push(3) → [5, 12, 3]. pop() removes 3 → [5, 12], so top is 12.',
          },
          {
            option: '5',
            isCorrect: false,
            explanation: '5 is at the bottom (index 0); 12 was pushed after 5 and has not been popped.',
            misconception: 'Treating pop() as FIFO (removing from the bottom) instead of LIFO.',
          },
          {
            option: '3',
            isCorrect: false,
            explanation: '3 was removed by the final pop() call.',
          },
        ],
        hint: 'Write the stack contents left-to-right (bottom to top) after each operation.',
      },
    ],
    reviewQuestion: {
      id: 'rev-u2-01',
      lessonId: 'u2-01-adt-stack',
      lessonTitle: 'ADT Stack & Operations',
      concept: 'Stack overflow & underflow conditions',
      prompt: 'For a 0-indexed array stack of size MAX initialized with top = -1, which condition signals Stack Overflow?',
      options: [
        {
          option: 'top == MAX - 1',
          isCorrect: true,
          explanation: 'Indexes 0 through MAX - 1 are all filled when top equals MAX - 1.',
        },
        {
          option: 'top == MAX',
          isCorrect: false,
          explanation: 'Allowing top to reach MAX would already write out of bounds at stack[MAX].',
        },
        {
          option: 'top == -1',
          isCorrect: false,
          explanation: 'top == -1 indicates an empty stack (Underflow on pop).',
        },
      ],
    },
  },
  {
    id: 'u2-02-infix-to-postfix',
    stageId: 'unit-2',
    unitNumber: 2,
    unitTitle: 'Unit 2: Stacks and Queues',
    sequence: 7,
    title: 'Applications of Stacks: Infix to Postfix Conversion',
    shortTitle: 'Infix to Postfix Conversion',
    learningObjective:
      'Convert infix arithmetic expressions to postfix (Reverse Polish Notation) using an operator stack with precedence and parentheses rules.',
    estimatedMinutes: 6,
    prerequisites: ['Lesson 6: ADT Stack'],
    language: 'c',
    keyTerms: [
      {
        term: 'Infix vs Postfix',
        definition:
          'Infix places operators between operands (A + B * C); Postfix places operators after operands (A B C * +) so no parentheses are needed.',
      },
      {
        term: 'Operator Precedence',
        definition:
          'Priority order when deciding whether to pop from the stack: ^ (highest, right-associative), then * and /, then + and - (lowest).',
      },
    ],
    referenceCode: `// Infix to Postfix scan (O(n) time, O(n) stack space):
// 1. Operand -> append directly to output
// 2. '('     -> push onto stack
// 3. ')'     -> pop to output until '(' is popped
// 4. Operator -> pop operators with >= precedence, then push`,
    steps: [
      {
        id: 'u2-2-connect',
        type: 'connect',
        stageLabel: 'Connect',
        title: 'Why compilers convert expressions to postfix',
        body: 'Infix expressions like A + B * C require precedence rules and parentheses to avoid ambiguity. Postfix notation eliminates parentheses completely so a CPU or interpreter can evaluate an expression in one left-to-right pass.',
        priorLink: 'Applies the Stack ADT from Lesson 6',
      },
      {
        id: 'u2-2-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'The four Shunting-Yard rules',
        body: 'Scan tokens left to right: (1) Output operands immediately. (2) Push "(" onto the operator stack. (3) On ")", pop and output operators until matching "(" is discarded. (4) On an operator op, pop any top operator with higher or equal precedence (for left-associative +, -, *, /), then push op. At the end, pop all remaining operators. Each token is pushed and popped at most once → O(n) time.',
        keyTakeaway:
          'Operands always stay in their original relative order; only operators wait on the stack until their operands are ready.',
      },
      {
        id: 'u2-2-demo',
        type: 'code_example',
        stageLabel: 'Demonstrate',
        title: 'Tracing A + B * C',
        body: 'Watch why * waits on top of + and comes out first.',
        code: `// Input: A + B * C
// 'A' -> output: A        | stack: []
// '+' -> push '+'         | stack: [+]
// 'B' -> output: A B      | stack: [+]
// '*' -> '*' > '+' push   | stack: [+, *]
// 'C' -> output: A B C    | stack: [+, *]
// EOF -> pop '*', pop '+' | output: A B C * +`,
        language: 'c',
        annotations: [
          { line: 5, text: 'Because * has higher precedence than +, + stays on the stack.' },
          { line: 7, text: 'LIFO pops * before +, ensuring B * C happens before adding A.' },
        ],
      },
      {
        id: 'u2-2-predict',
        type: 'prediction',
        stageLabel: 'Predict',
        title: 'Convert an expression with parentheses',
        prompt: 'What is the postfix form of (A + B) * C?',
        options: [
          {
            option: 'A B + C *',
            isCorrect: true,
            explanation:
              'When ")" arrives, "+" is popped right after A and B (giving A B +). Then "*" is pushed, C is output, and "*" is popped at the end.',
          },
          {
            option: 'A B C * +',
            isCorrect: false,
            explanation: 'A B C * + is the postfix for A + B * C without parentheses.',
            misconception: 'Ignoring how parentheses force "+" to pop before "*" arrives.',
          },
          {
            option: '+ A B * C',
            isCorrect: false,
            explanation: 'Placing operators before operands produces prefix notation, not postfix.',
          },
        ],
        hint: 'When you hit ")", everything back to "(" must be popped before reading "*".',
      },
    ],
    reviewQuestion: {
      id: 'rev-u2-02',
      lessonId: 'u2-02-infix-to-postfix',
      lessonTitle: 'Infix to Postfix Conversion',
      concept: 'Infix-to-postfix complexity & stack rules',
      prompt: 'What is the time complexity of converting an infix expression of n tokens to postfix using a stack?',
      options: [
        {
          option: 'O(n), because each operator is pushed and popped at most once.',
          isCorrect: true,
          explanation: 'Even though an inner while loop pops operators, total pushes and pops across the whole scan are bounded by n.',
        },
        {
          option: 'O(n²), because of the nested while loop when popping operators.',
          isCorrect: false,
          explanation: 'Each operator can only be popped once across the entire run, making the amortized work O(n).',
        },
        {
          option: 'O(log n)',
          isCorrect: false,
          explanation: 'Every token in the expression must be read at least once.',
        },
      ],
    },
  },
  {
    id: 'u2-03-postfix-evaluation',
    stageId: 'unit-2',
    unitNumber: 2,
    unitTitle: 'Unit 2: Stacks and Queues',
    sequence: 8,
    title: 'Applications of Stacks: Postfix Expression Evaluation',
    shortTitle: 'Postfix Evaluation',
    learningObjective:
      'Evaluate postfix expressions in one left-to-right pass using an operand stack, preserving operand order for subtraction and division.',
    estimatedMinutes: 5,
    prerequisites: ['Lesson 7: Infix to Postfix Conversion'],
    language: 'c',
    keyTerms: [
      {
        term: 'Operand Stack',
        definition: 'Stores numeric values during postfix evaluation; each binary operator pops two operands and pushes one result.',
      },
      {
        term: 'Non-commutative order',
        definition:
          'When popping for - or /, the FIRST popped value is the right operand (b) and the SECOND popped value is the left operand (a): compute a - b.',
      },
    ],
    referenceCode: `// Postfix evaluation loop (O(n) time):
// Operand  -> push(value)
// Operator -> b = pop(); a = pop(); push(a op b);`,
    steps: [
      {
        id: 'u2-3-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'Evaluating postfix without parentheses',
        body: 'Scan the postfix tokens left to right. Push every number onto an operand stack. Whenever you see a binary operator (+, -, *, /), pop the top value as right operand b, pop the next value as left operand a, compute a op b, and push the result back. When the scan ends, the single value left on the stack is the answer.',
        keyTakeaway:
          'Always compute (second popped) op (first popped) so subtraction and division keep the right direction.',
      },
      {
        id: 'u2-3-short',
        type: 'short_answer',
        stageLabel: 'Predict',
        title: 'Evaluate a postfix expression',
        prompt: 'Evaluate the postfix expression: 5 3 2 * +   (Type only the resulting integer.)',
        code: `// Tokens: 5, 3, 2, *, +
// Step 1: push 5, push 3, push 2
// Step 2: '*' pops 2 and 3 -> pushes 6
// Step 3: '+' pops 6 and 5 -> pushes ?`,
        placeholder: 'e.g. 11',
        acceptedAnswers: ['11'],
        correctFeedback:
          '3 * 2 gives 6, then 5 + 6 gives 11. The stack finishes with [11].',
        incorrectFeedback:
          'First multiply the top two numbers (3 * 2 = 6), then add the remaining 5.',
        misconceptionHint: 'Remember * applies to the two most recently pushed numbers (3 and 2).',
        hint: '5 + (3 * 2) = ?',
      },
      {
        id: 'u2-3-checkpoint',
        type: 'checkpoint',
        stageLabel: 'Checkpoint',
        title: 'Watch out for subtraction order',
        prompt: 'What does the postfix expression 10 4 - evaluate to?',
        options: [
          {
            option: '6',
            isCorrect: true,
            explanation:
              'Push 10, push 4. First pop gives b = 4, second pop gives a = 10. Computing a - b gives 10 - 4 = 6.',
          },
          {
            option: '-6',
            isCorrect: false,
            explanation:
              'You computed first_pop - second_pop (4 - 10). The left operand was pushed earlier, so it is the second value popped.',
            misconception: 'Reversing left and right operands on non-commutative operators (- or /).',
          },
          {
            option: '14',
            isCorrect: false,
            explanation: 'The operator is subtraction (-), not addition (+).',
          },
        ],
        hint: 'Which number was pushed first (left operand) and which was pushed second (right operand)?',
      },
    ],
    reviewQuestion: {
      id: 'rev-u2-03',
      lessonId: 'u2-03-postfix-evaluation',
      lessonTitle: 'Postfix Expression Evaluation',
      concept: 'Operand pop order for non-commutative operators',
      prompt: 'When evaluating 20 5 / with a stack, the first pop returns 5 and the second pop returns 20. Which calculation is correct?',
      options: [
        {
          option: '20 / 5 = 4 (second_pop / first_pop)',
          isCorrect: true,
          explanation: 'The dividend (20) was pushed first, so it sits beneath the divisor (5).',
        },
        {
          option: '5 / 20 = 0 (first_pop / second_pop)',
          isCorrect: false,
          explanation: 'Reversing pop order swaps dividend and divisor.',
        },
        {
          option: 'Both orders always give the same integer.',
          isCorrect: false,
          explanation: 'Only commutative operators (+ and *) are order-independent.',
        },
      ],
    },
  },
  {
    id: 'u2-04-adt-simple-queue',
    stageId: 'unit-2',
    unitNumber: 2,
    unitTitle: 'Unit 2: Stacks and Queues',
    sequence: 9,
    title: 'ADT Queue & Simple Linear Queue Operations',
    shortTitle: 'ADT Queue & Simple Queue',
    learningObjective:
      'Trace FIFO enqueue and dequeue using front and rear pointers and diagnose the false-overflow flaw of a simple array queue.',
    estimatedMinutes: 5,
    prerequisites: ['Lesson 6: ADT Stack'],
    language: 'c',
    keyTerms: [
      {
        term: 'FIFO (First-In, First-Out)',
        definition: 'Items enter at the rear (enqueue) and leave from the front (dequeue) in arrival order.',
      },
      {
        term: 'False Overflow',
        definition:
          'In a simple linear array queue, rear reaches MAX - 1 even when earlier dequeues left empty slots before front.',
      },
    ],
    referenceCode: `int q[MAX], front = -1, rear = -1;
// enqueue(x): if (rear == MAX - 1) Overflow;
//             if (front == -1) front = 0;
//             q[++rear] = x;   // O(1)
// dequeue():  if (front == -1 || front > rear) Underflow;
//             return q[front++]; // O(1)`,
    steps: [
      {
        id: 'u2-4-connect',
        type: 'connect',
        stageLabel: 'Connect',
        title: 'Fair ordering with two ends',
        body: 'A stack uses one end (LIFO). A Queue uses two ends: new items join at rear (enqueue) and leave from front (dequeue). Print spoolers, CPU scheduling, and BFS graph search all rely on FIFO order.',
        priorLink: 'Contrasts FIFO two-end access against LIFO Stack access',
      },
      {
        id: 'u2-4-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'The simple linear queue and false overflow',
        body: 'In a simple array queue, enqueue increments rear and dequeue increments front — both run in O(1) time. The drawback: once rear hits MAX - 1, no new item can be enqueued even if front has moved forward and left unused slots at indexes 0, 1, 2.... That wasted space is called false overflow.',
        keyTakeaway:
          'Simple array queues achieve O(1) enqueue/dequeue but suffer from false overflow unless slots wrap around.',
        visualBoxes: [
          { index: 0, value: '—', label: 'wasted' },
          { index: 1, value: '—', label: 'wasted' },
          { index: 2, value: '30', highlight: true, label: 'front' },
          { index: 3, value: '40', highlight: true, label: 'rear (full!)' },
        ],
      },
      {
        id: 'u2-4-predict',
        type: 'checkpoint',
        stageLabel: 'Checkpoint',
        title: 'Diagnosing false overflow',
        prompt: 'A simple linear queue of capacity 4 runs: enqueue(10), enqueue(20), enqueue(30), enqueue(40), dequeue(), dequeue(), enqueue(50). What happens on enqueue(50)?',
        options: [
          {
            option: 'Overflow is reported even though 2 slots at indexes 0 and 1 are empty.',
            isCorrect: true,
            explanation:
              'rear is still at index 3 (MAX - 1). A linear queue never wraps rear back to index 0.',
          },
          {
            option: '50 is automatically placed at index 0.',
            isCorrect: false,
            explanation: 'Wrap-around requires a Circular Queue using modulo arithmetic — a simple linear queue does not wrap.',
            misconception: 'Assuming simple linear queues automatically reuse dequeued slots.',
          },
          {
            option: '50 overwrites 30 at index 2.',
            isCorrect: false,
            explanation: 'enqueue checks rear == MAX - 1 before writing.',
          },
        ],
        hint: 'Check what value rear holds after four enqueues.',
      },
    ],
    reviewQuestion: {
      id: 'rev-u2-04',
      lessonId: 'u2-04-adt-simple-queue',
      lessonTitle: 'ADT Queue & Simple Queue',
      concept: 'Simple queue limitation',
      prompt: 'What problem motivates replacing a simple linear array queue with a circular queue?',
      options: [
        {
          option: 'False overflow: unused slots freed before front cannot be reused once rear hits MAX - 1.',
          isCorrect: true,
          explanation: 'Circular indexing reclaims freed front slots in O(1) without shifting the whole array.',
        },
        {
          option: 'Simple queues are LIFO instead of FIFO.',
          isCorrect: false,
          explanation: 'Both simple and circular queues are FIFO.',
        },
        {
          option: 'Simple queues take O(n²) time to enqueue.',
          isCorrect: false,
          explanation: 'Simple array enqueue is O(1) until false overflow occurs.',
        },
      ],
    },
  },
  {
    id: 'u2-05-circular-priority-queue',
    stageId: 'unit-2',
    unitNumber: 2,
    unitTitle: 'Unit 2: Stacks and Queues',
    sequence: 10,
    title: 'Circular Queue & Priority Queue Operations',
    shortTitle: 'Circular & Priority Queues',
    learningObjective:
      'Trace circular queue wrap-around via (rear + 1) % MAX and compare Priority Queue implementation complexities.',
    estimatedMinutes: 6,
    prerequisites: ['Lesson 9: Simple Linear Queue'],
    language: 'c',
    keyTerms: [
      {
        term: 'Circular Queue',
        definition:
          'Treats the array as a ring: next index is (idx + 1) % MAX. Full condition: (rear + 1) % MAX == front.',
      },
      {
        term: 'Priority Queue',
        definition:
          'Every item carries a priority; dequeue removes the highest-priority item rather than the oldest arrival.',
      },
    ],
    referenceCode: `// Circular Queue wrap-around (O(1) time):
// Full:  (rear + 1) % MAX == front
// Next:  rear = (rear + 1) % MAX; q[rear] = x;
// Pop:   front = (front + 1) % MAX;`,
    steps: [
      {
        id: 'u2-5-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'Circular wrap-around and priority ordering',
        body: 'A Circular Queue fixes false overflow by replacing rear++ with rear = (rear + 1) % MAX (and similarly for front), keeping both enqueue and dequeue O(1). A Priority Queue changes the removal rule: instead of strict arrival order, dequeue always returns the highest-priority element. With an unsorted array, insert is O(1) and delete-max is O(n); with a sorted array, insert is O(n) and delete-max is O(1); with a binary heap, both run in O(log n).',
        keyTakeaway:
          'Circular queues reclaim array space in O(1); Priority queues trade insertion vs extraction cost depending on array vs heap backing.',
      },
      {
        id: 'u2-5-dryrun',
        type: 'dry_run',
        stageLabel: 'Trace',
        title: 'Dry-run Circular Queue wrap-around',
        prompt: 'Step through dequeue() followed by two enqueues on a 4-slot circular queue and watch rear wrap from 3 to 0.',
        templateId: 'circular-queue',
        requiredStepsViewed: 3,
      },
      {
        id: 'u2-5-checkpoint',
        type: 'checkpoint',
        stageLabel: 'Checkpoint',
        title: 'Circular index calculation & Priority Queue cost',
        prompt: 'In a circular queue of size MAX = 5 with front = 2 and rear = 4, where does the next enqueue place its element, and which Priority Queue backing gives O(log n) for BOTH insert and extract-max?',
        options: [
          {
            option: 'Index 0 ((4 + 1) % 5 = 0); Binary Heap gives O(log n) for both.',
            isCorrect: true,
            explanation:
              '(4 + 1) % 5 wraps cleanly to index 0 (not equal to front = 2, so space is available). A binary heap balances both insert and extract-max at O(log n).',
          },
          {
            option: 'Index 5; Unsorted array gives O(log n) for both.',
            isCorrect: false,
            explanation: 'Index 5 is out of bounds for MAX = 5, and unsorted array extract-max takes O(n).',
          },
          {
            option: 'Overflow because rear == MAX - 1; Sorted array gives O(log n) for both.',
            isCorrect: false,
            explanation: 'In a circular queue, rear == MAX - 1 is NOT full if front > 0; full is (rear + 1) % MAX == front.',
            misconception: 'Applying the linear queue overflow check to a circular queue.',
          },
        ],
        hint: 'Compute (4 + 1) % 5 and compare it with front = 2.',
      },
    ],
    reviewQuestion: {
      id: 'rev-u2-05',
      lessonId: 'u2-05-circular-priority-queue',
      lessonTitle: 'Circular Queue & Priority Queue',
      concept: 'Circular queue full check & Priority Queue trade-offs',
      prompt: 'When is a Circular Queue of capacity MAX (using front and rear indexes without a separate count) considered FULL?',
      options: [
        {
          option: '(rear + 1) % MAX == front',
          isCorrect: true,
          explanation: 'If advancing rear by one circular step would collide with front, the ring is full.',
        },
        {
          option: 'rear == MAX - 1',
          isCorrect: false,
          explanation: 'Slot 0 may still be free if front > 0.',
        },
        {
          option: 'front == rear',
          isCorrect: false,
          explanation: 'front == rear holds when exactly one element remains (or when empty if both are -1).',
        },
      ],
    },
  },
];
