import type { Lesson } from '../../types/curriculum.ts';

export const UNIT_3_LESSONS: Lesson[] = [
  {
    id: 'u3-01-singly-linked-list',
    stageId: 'unit-3',
    unitNumber: 3,
    unitTitle: 'Unit 3: Linked Lists & Trees',
    sequence: 11,
    title: 'Singly Linked Lists: Memory Representation, Traversal & Search',
    shortTitle: 'Singly Linked Lists & Traversal',
    learningObjective:
      'Represent self-referential nodes in C, explain non-contiguous memory allocation, and trace O(n) traversal and search.',
    estimatedMinutes: 6,
    prerequisites: ['Unit 1: Arrays', 'C Pointers & Structs'],
    language: 'c',
    keyTerms: [
      {
        term: 'Self-referential struct',
        definition:
          'A C struct containing a pointer to its own type (struct Node *next) so nodes can chain together dynamically.',
      },
      {
        term: 'head & NULL terminator',
        definition:
          'head points to the first node; the last node stores next = NULL to mark the end of the list.',
      },
    ],
    referenceCode: `struct Node {
    int data;
    struct Node *next;
};
// Traverse / Search: O(n) time, O(1) space
struct Node *curr = head;
while (curr != NULL) {
    if (curr->data == key) return curr;
    curr = curr->next;
}`,
    steps: [
      {
        id: 'u3-1-connect',
        type: 'connect',
        stageLabel: 'Connect',
        title: 'Breaking free from fixed contiguous blocks',
        body: 'In Unit 1 you saw that inserting at index 0 of an array shifts all n elements, and array capacity is fixed upfront. A Linked List allocates each node separately on the heap and chains them with pointers.',
        priorLink: 'Solves fixed-size and O(n) front-insertion limits of arrays',
      },
      {
        id: 'u3-1-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'Nodes, next pointers, and sequential access',
        body: 'Each Singly Linked List node holds two parts: data and a pointer next storing the memory address of the following node. Because nodes are not contiguous in memory, you cannot compute the address of node k directly — traversal and searching always walk from head via curr = curr->next in O(n) time.',
        keyTakeaway:
          'Linked lists trade away O(1) random indexing in exchange for dynamic growth and O(1) pointer-based front insertion.',
      },
      {
        id: 'u3-1-dryrun',
        type: 'dry_run',
        stageLabel: 'Trace',
        title: 'Dry-run Linked List traversal and head insertion',
        prompt: 'Step through pointer traversal from head to NULL, then watch how inserting 5 at head updates only two pointers.',
        templateId: 'linked-list-traverse',
        requiredStepsViewed: 4,
      },
      {
        id: 'u3-1-checkpoint',
        type: 'checkpoint',
        stageLabel: 'Checkpoint',
        title: 'Why not Binary Search on a Singly Linked List?',
        prompt: 'Even if a Singly Linked List is sorted in ascending order, why does Binary Search NOT give O(log n) lookup?',
        options: [
          {
            option: 'Finding the middle node requires walking pointers from head in O(n) time instead of O(1) indexing.',
            isCorrect: true,
            explanation:
              'Binary search depends on O(1) random access to arr[mid]. A linked list lacks direct indexing.',
          },
          {
            option: 'Linked lists cannot store sorted integers.',
            isCorrect: false,
            explanation: 'Linked lists can store sorted values, but accessing the midpoint still costs O(n).',
          },
          {
            option: 'Pointers cannot be compared against NULL.',
            isCorrect: false,
            explanation: 'Comparing pointers against NULL is standard C.',
          },
        ],
        hint: 'What operation does Binary Search perform at the start of every iteration?',
      },
    ],
    reviewQuestion: {
      id: 'rev-u3-01',
      lessonId: 'u3-01-singly-linked-list',
      lessonTitle: 'Singly Linked Lists & Traversal',
      concept: 'Linked list vs array access trade-off',
      prompt: 'What is the time complexity of reading the k-th element in a Singly Linked List vs a C array?',
      options: [
        {
          option: 'Linked list: O(n) · Array: O(1)',
          isCorrect: true,
          explanation: 'Arrays compute base + k*sizeof(int) directly; linked lists must follow k next pointers from head.',
        },
        {
          option: 'Linked list: O(1) · Array: O(n)',
          isCorrect: false,
          explanation: 'That reverses the two structures.',
        },
        {
          option: 'Both are O(1)',
          isCorrect: false,
          explanation: 'Only contiguous arrays support O(1) direct index lookup.',
        },
      ],
    },
  },
  {
    id: 'u3-02-sll-ops-linked-stack-queue',
    stageId: 'unit-3',
    unitNumber: 3,
    unitTitle: 'Unit 3: Linked Lists & Trees',
    sequence: 12,
    title: 'Linked List Insertion, Deletion & Linked Stack/Queue',
    shortTitle: 'Insert, Delete & Linked Stack/Queue',
    learningObjective:
      'Order pointer updates safely during insertion and deletion, and implement dynamic Stacks and Queues using linked nodes.',
    estimatedMinutes: 6,
    prerequisites: ['Lesson 11: Singly Linked Lists'],
    language: 'c',
    keyTerms: [
      {
        term: 'Pointer re-linking order',
        definition:
          'Always attach newNode->next to the existing chain BEFORE overwriting head or prev->next, or the rest of the list is leaked.',
      },
      {
        term: 'Linked Stack & Linked Queue',
        definition:
          'Stack uses head for O(1) push/pop; Queue maintains both front (head) and rear (tail) pointers for O(1) enqueue/dequeue with no fixed MAX.',
      },
    ],
    referenceCode: `// Delete node after prev:
struct Node *victim = prev->next;
prev->next = victim->next;
free(victim);`,
    steps: [
      {
        id: 'u3-2-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'Pointer order prevents memory leaks',
        body: 'Inserting at head takes O(1): set newNode->next = head, then head = newNode. Inserting at the end takes O(n) without a tail pointer (or O(1) with tail). Deleting a node requires keeping a pointer to the predecessor prev, re-linking prev->next = victim->next, and calling free(victim). Using this same pattern, a Linked Stack pushes/pops at head in O(1), and a Linked Queue dequeues at front and enqueues at rear in O(1) without ever hitting array overflow.',
        keyTakeaway:
          'Never overwrite the only pointer to the remaining list before saving it in newNode->next or a temporary pointer.',
      },
      {
        id: 'u3-2-predict',
        type: 'prediction',
        stageLabel: 'Predict',
        title: 'Spot the broken insertion order',
        prompt: 'What happens if you insert newNode at the front of a linked list in the WRONG order shown below?',
        code: `head = newNode;
newNode->next = head;`,
        options: [
          {
            option: 'newNode points to itself (infinite self-loop) and the original list is lost in memory.',
            isCorrect: true,
            explanation:
              'Overwriting head first erases the address of the old first node. Then newNode->next = head points newNode straight back to itself.',
          },
          {
            option: 'It inserts newNode cleanly at the front.',
            isCorrect: false,
            explanation: 'C executes statements top to bottom; by line 2, head already equals newNode.',
            misconception: 'Forgetting that line 1 immediately destroys the old value of head.',
          },
          {
            option: 'It inserts newNode at the end of the list.',
            isCorrect: false,
            explanation: 'It never traverses to the end; it creates a cycle at head.',
          },
        ],
        hint: 'Trace what head holds right after line 1 runs.',
      },
      {
        id: 'u3-2-checkpoint',
        type: 'checkpoint',
        stageLabel: 'Checkpoint',
        title: 'Linked representation of a Queue',
        prompt: 'To guarantee O(1) for BOTH enqueue and dequeue in a Singly Linked Queue, which end should front and rear point to?',
        options: [
          {
            option: 'front at head (O(1) dequeue) and rear at tail (O(1) enqueue).',
            isCorrect: true,
            explanation:
              'Removing at head needs only front = front->next (O(1)), and appending at tail needs only rear->next = node; rear = node (O(1)).',
          },
          {
            option: 'front at tail and rear at head.',
            isCorrect: false,
            explanation:
              'Removing the tail of a singly linked list requires finding the second-to-last node, which takes O(n) time.',
            misconception: 'Assuming deletion at the tail of a singly linked list is O(1).',
          },
          {
            option: 'Keep only head and walk to the end on every enqueue.',
            isCorrect: false,
            explanation: 'Walking to the end makes every enqueue O(n) instead of O(1).',
          },
        ],
        hint: 'In a singly linked list, which end can you delete from in O(1) without a previous pointer?',
      },
    ],
    reviewQuestion: {
      id: 'rev-u3-02',
      lessonId: 'u3-02-sll-ops-linked-stack-queue',
      lessonTitle: 'Linked List Ops & Linked Stack/Queue',
      concept: 'Safe pointer order for head insertion',
      prompt: 'Which two lines correctly insert newNode at the beginning of a Singly Linked List?',
      options: [
        {
          option: 'newNode->next = head; head = newNode;',
          isCorrect: true,
          explanation: 'Preserves the existing list address in newNode->next before updating head.',
        },
        {
          option: 'head = newNode; newNode->next = head;',
          isCorrect: false,
          explanation: 'Creates a self-loop and leaks the rest of the list.',
        },
        {
          option: 'head->next = newNode; head = newNode;',
          isCorrect: false,
          explanation: 'Drops everything after the old head and crashes when head is NULL.',
        },
      ],
    },
  },
  {
    id: 'u3-03-header-doubly-circular-ll',
    stageId: 'unit-3',
    unitNumber: 3,
    unitTitle: 'Unit 3: Linked Lists & Trees',
    sequence: 13,
    title: 'Header Nodes, Doubly Linked Lists & Circular Linked Lists',
    shortTitle: 'Header, Doubly & Circular Lists',
    learningObjective:
      'Explain header sentinel nodes, bidirectional pointer updates in Doubly Linked Lists, and tail-to-head wrap in Circular Linked Lists.',
    estimatedMinutes: 6,
    prerequisites: ['Lesson 12: Singly Linked List Operations'],
    language: 'c',
    keyTerms: [
      {
        term: 'Header (Sentinel) Node',
        definition:
          'A permanent dummy node before the first real data node so empty-list and head-insertion edge cases disappear.',
      },
      {
        term: 'Doubly Linked List (DLL)',
        definition:
          'Each node stores both prev and next pointers, enabling two-way traversal and O(1) deletion when given a pointer to the target node.',
      },
      {
        term: 'Circular Linked List (CLL)',
        definition:
          'The last node’s next points back to head instead of NULL — ideal for round-robin CPU scheduling.',
      },
    ],
    referenceCode: `struct DNode {
    int data;
    struct DNode *prev;
    struct DNode *next;
};
// Deleting a middle DNode *p in O(1):
p->prev->next = p->next;
p->next->prev = p->prev;
free(p);`,
    steps: [
      {
        id: 'u3-3-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'Three structural extensions of Linked Lists',
        body: '1) A Header Node sits permanently at the front (often storing metadata like node count) so head is never NULL. 2) A Doubly Linked List adds a prev pointer to every node: extra memory per node buys backward traversal and O(1) deletion of any given node pointer. 3) A Circular Linked List links tail->next = head (no NULL terminator), so keeping a single tail pointer allows O(1) insertion at BOTH front (tail->next) and back!',
        keyTakeaway:
          'Each list variant trades a small amount of pointer overhead to simplify edge cases or accelerate specific operations.',
      },
      {
        id: 'u3-3-predict',
        type: 'prediction',
        stageLabel: 'Predict',
        title: 'Circular Linked List loop termination',
        prompt: 'When traversing a non-empty Circular Linked List starting at curr = head, what bug occurs if you write while (curr != NULL)?',
        options: [
          {
            option: 'An infinite loop, because no node in a Circular Linked List has next == NULL.',
            isCorrect: true,
            explanation:
              'Because tail->next loops back to head, traversal must use a do-while loop stopping when curr == head again.',
          },
          {
            option: 'It prints only the first node and exits.',
            isCorrect: false,
            explanation: 'Since curr is never NULL, the loop never exits.',
          },
          {
            option: 'It skips the last node.',
            isCorrect: false,
            explanation: 'It visits every node repeatedly forever.',
          },
        ],
        hint: 'What does tail->next point to in a Circular Linked List?',
      },
      {
        id: 'u3-3-checkpoint',
        type: 'checkpoint',
        stageLabel: 'Checkpoint',
        title: 'Doubly Linked List deletion advantage',
        prompt: 'Given a direct pointer p to a node in the middle of a list (not head or tail), what is the deletion complexity in a Doubly Linked List vs a Singly Linked List?',
        options: [
          {
            option: 'Doubly Linked List: O(1) · Singly Linked List: O(n) to find predecessor',
            isCorrect: true,
            explanation:
              'In a DLL, p->prev gives immediate O(1) access to the predecessor. In a standard SLL, you must walk from head to find prev.',
          },
          {
            option: 'Both are O(n)',
            isCorrect: false,
            explanation: 'DLL avoids scanning from head thanks to p->prev.',
          },
          {
            option: 'Singly Linked List is faster because it updates fewer pointers.',
            isCorrect: false,
            explanation: 'Updating 2 extra pointers is O(1), far faster than scanning O(n) nodes to locate prev.',
          },
        ],
        hint: 'Ask what pointer you need to unlink node p cleanly.',
      },
    ],
    reviewQuestion: {
      id: 'rev-u3-03',
      lessonId: 'u3-03-header-doubly-circular-ll',
      lessonTitle: 'Header, Doubly & Circular Linked Lists',
      concept: 'Circular list termination & DLL benefits',
      prompt: 'In a Circular Singly Linked List where you store only a pointer to tail, what is the time complexity of inserting a node at the FRONT (before head)?',
      options: [
        {
          option: 'O(1), because tail->next already points directly to head.',
          isCorrect: true,
          explanation: 'Set newNode->next = tail->next; tail->next = newNode; — no traversal needed.',
        },
        {
          option: 'O(n), because you must walk around the circle to reach head.',
          isCorrect: false,
          explanation: 'tail->next IS head, so you already have instant access to both ends.',
        },
        {
          option: 'O(log n)',
          isCorrect: false,
          explanation: 'Pointer updates take constant O(1) time.',
        },
      ],
    },
  },
  {
    id: 'u3-04-trees-binary-threaded',
    stageId: 'unit-3',
    unitNumber: 3,
    unitTitle: 'Unit 3: Linked Lists & Trees',
    sequence: 14,
    title: 'Tree Terminologies, Binary Trees, Threaded Trees & Applications',
    shortTitle: 'Trees, Binary & Threaded Trees',
    learningObjective:
      'Define tree terminology, distinguish binary tree types, explain Threaded Binary Trees, and identify core applications.',
    estimatedMinutes: 6,
    prerequisites: ['Lesson 11: Linked Nodes'],
    language: 'c',
    keyTerms: [
      {
        term: 'Root, Leaf, Height, Depth',
        definition:
          'Root has no parent; leaves have 0 children; depth counts edges from root to a node; height counts edges on the longest path from a node down to a leaf.',
      },
      {
        term: 'Threaded Binary Tree',
        definition:
          'Replaces wasted NULL child pointers with "threads" pointing to the node’s inorder predecessor/successor so inorder traversal runs in O(1) extra space without recursion or a stack.',
      },
      {
        term: 'Binary Tree Applications',
        definition:
          'Expression trees (parsing arithmetic), Huffman coding trees (compression), binary heaps (priority queues), and syntax/decision trees.',
      },
    ],
    referenceCode: `struct TreeNode {
    int data;
    struct TreeNode *left;
    struct TreeNode *right;
};
// Max nodes at level L (root at L=0): 2^L
// Max nodes in height h tree: 2^(h+1) - 1`,
    steps: [
      {
        id: 'u3-4-connect',
        type: 'connect',
        stageLabel: 'Connect',
        title: 'Moving from linear chains to hierarchies',
        body: 'Every node in a linked list points to one next node. Letting each node point to up to TWO children (left and right) creates a Binary Tree — unlocking hierarchical organization and logarithmic search depth.',
        priorLink: 'Generalizes linked-list nodes to non-linear branching',
      },
      {
        id: 'u3-4-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'Binary Tree properties & Threaded Binary Trees',
        body: 'In a Binary Tree with n nodes, there are 2n child pointer fields, yet only n - 1 edges — meaning n + 1 pointers are NULL! A Threaded Binary Tree repurposes those NULL pointers (guarded by boolean thread flags) to point directly to inorder predecessors/successors, enabling fast inorder traversal without recursion or an explicit stack. Binary trees power expression evaluation trees, Huffman compression, and heaps.',
        keyTakeaway:
          'An n-node binary tree always has exactly n + 1 NULL links; threading turns them into O(1)-space traversal shortcuts.',
      },
      {
        id: 'u3-4-short',
        type: 'short_answer',
        stageLabel: 'Predict',
        title: 'Count NULL pointers in a binary tree',
        prompt: 'A standard Binary Tree has 7 nodes. Exactly how many NULL child pointers does it contain in total? Type only the number.',
        placeholder: 'e.g. 8',
        acceptedAnswers: ['8'],
        correctFeedback:
          '7 nodes have 2 × 7 = 14 pointer fields. Only 7 - 1 = 6 pointers link to child nodes, leaving 14 - 6 = 8 NULL pointers (always n + 1).',
        incorrectFeedback:
          'Each of the 7 nodes has 2 child pointers (14 total), and every node except the root has 1 incoming edge (6 used pointers).',
        misconceptionHint: 'Use total pointers (2n) minus used edges (n - 1) = n + 1.',
        hint: 'Compute n + 1 when n = 7.',
      },
      {
        id: 'u3-4-checkpoint',
        type: 'checkpoint',
        stageLabel: 'Checkpoint',
        title: 'Purpose of Threaded Binary Trees',
        prompt: 'What is the main advantage of a Threaded Binary Tree over a standard Binary Tree?',
        options: [
          {
            option: 'Inorder traversal can run iteratively in O(1) extra space without recursion or an explicit stack.',
            isCorrect: true,
            explanation:
              'Right threads point directly to the inorder successor, eliminating stack frames during traversal.',
          },
          {
            option: 'It reduces the number of nodes in the tree by half.',
            isCorrect: false,
            explanation: 'Threading keeps the exact same nodes; it only repurposes existing NULL pointers.',
          },
          {
            option: 'It makes insertion always O(1).',
            isCorrect: false,
            explanation: 'Insertion still has to locate the position and maintain thread links.',
          },
        ],
        hint: 'Recall what normally takes O(h) extra memory during recursive inorder traversal.',
      },
    ],
    reviewQuestion: {
      id: 'rev-u3-04',
      lessonId: 'u3-04-trees-binary-threaded',
      lessonTitle: 'Trees, Binary & Threaded Trees',
      concept: 'Tree height & binary tree properties',
      prompt: 'A Full (Strict) Binary Tree is defined as a binary tree where every node has:',
      options: [
        {
          option: 'Either 0 or 2 children (never exactly 1 child).',
          isCorrect: true,
          explanation: 'Full/strict binary trees forbid single-child nodes; Complete binary trees fill levels left to right.',
        },
        {
          option: 'Exactly 2 children, including all leaves.',
          isCorrect: false,
          explanation: 'Leaves by definition have 0 children.',
        },
        {
          option: 'At most 1 child.',
          isCorrect: false,
          explanation: 'That describes a degenerate/skewed tree (essentially a linked list).',
        },
      ],
    },
  },
  {
    id: 'u3-05-bst-operations',
    stageId: 'unit-3',
    unitNumber: 3,
    unitTitle: 'Unit 3: Linked Lists & Trees',
    sequence: 15,
    title: 'Binary Search Tree (BST): Operations, Traversals & Complexity',
    shortTitle: 'Binary Search Tree (BST)',
    learningObjective:
      'Trace BST search, insertion, 3-case deletion, inorder sorted traversal, and distinguish O(log n) balanced vs O(n) skewed complexity.',
    estimatedMinutes: 7,
    prerequisites: ['Lesson 14: Binary Trees'],
    language: 'c',
    keyTerms: [
      {
        term: 'BST Invariant',
        definition:
          'For every node x: all keys in x->left are strictly smaller than x->data, and all keys in x->right are larger than x->data.',
      },
      {
        term: 'Inorder Traversal (L-Root-R)',
        definition: 'Visiting Left, Root, then Right on a BST always outputs all keys in ascending sorted order.',
      },
      {
        term: 'Inorder Successor',
        definition:
          'The smallest key in a node’s right subtree — used to replace a deleted node that has 2 children.',
      },
    ],
    referenceCode: `// BST Traversals (all O(n) time):
// Preorder:  Root -> Left -> Right
// Inorder:   Left -> Root -> Right  (sorted!)
// Postorder: Left -> Right -> Root`,
    steps: [
      {
        id: 'u3-5-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'BST Search, Insert, and 3-Case Deletion',
        body: 'A BST enforces left < node < right everywhere. Search and Insert follow one root-to-leaf path in O(h) time. Deletion has 3 cases: (1) Leaf node → simply free it. (2) One child → bypass the node by linking parent to that child. (3) Two children → copy the inorder successor (minimum of right subtree) into the node, then delete that successor (which has at most 1 child).',
        keyTakeaway:
          'BST operations run in O(h): O(log n) when balanced, but degrade to O(n) if sorted input creates a skewed chain.',
      },
      {
        id: 'u3-5-dryrun',
        type: 'dry_run',
        stageLabel: 'Trace',
        title: 'Dry-run BST Search Path',
        prompt: 'Step through searching for key 35 in a BST rooted at 40 and watch entire subtrees get discarded at each branch.',
        templateId: 'bst-search',
        requiredStepsViewed: 3,
      },
      {
        id: 'u3-5-predict',
        type: 'prediction',
        stageLabel: 'Checkpoint',
        title: 'Worst-case BST insertion order',
        prompt: 'What shape and search complexity result if you insert keys 10, 20, 30, 40, 50 in ascending order into an ordinary (unbalanced) BST?',
        options: [
          {
            option: 'A right-skewed chain of height n - 1, degrading search to O(n).',
            isCorrect: true,
            explanation:
              'Each larger key always goes to the right child, forming a degenerate linked list with O(n) worst-case lookup.',
          },
          {
            option: 'A perfectly balanced tree with O(log n) search.',
            isCorrect: false,
            explanation: 'An ordinary BST does not rebalance itself; that is why AVL Trees exist in the next lesson.',
            misconception: 'Assuming ordinary BSTs automatically stay balanced.',
          },
          {
            option: 'A tree where all nodes are leaves.',
            isCorrect: false,
            explanation: 'Only the final node (50) is a leaf; all earlier nodes have one right child.',
          },
        ],
        hint: 'Trace where 20 goes relative to 10, then where 30 goes relative to 20...',
      },
    ],
    reviewQuestion: {
      id: 'rev-u3-05',
      lessonId: 'u3-05-bst-operations',
      lessonTitle: 'Binary Search Tree (BST)',
      concept: 'BST traversals & 2-child deletion',
      prompt: 'Which traversal of a Binary Search Tree always visits keys in ascending sorted order?',
      options: [
        {
          option: 'Inorder traversal (Left → Root → Right)',
          isCorrect: true,
          explanation: 'Visiting all smaller keys in the left subtree before the root and larger keys after produces sorted output.',
        },
        {
          option: 'Preorder traversal (Root → Left → Right)',
          isCorrect: false,
          explanation: 'Preorder visits the root before smaller keys in its left subtree.',
        },
        {
          option: 'Postorder traversal (Left → Right → Root)',
          isCorrect: false,
          explanation: 'Postorder visits the root after larger keys in its right subtree.',
        },
      ],
    },
  },
  {
    id: 'u3-06-avl-btree-bplustree',
    stageId: 'unit-3',
    unitNumber: 3,
    unitTitle: 'Unit 3: Linked Lists & Trees',
    sequence: 16,
    title: 'AVL Trees, B Trees & B+ Trees',
    shortTitle: 'AVL, B Tree & B+ Tree',
    learningObjective:
      'Compute AVL balance factors, identify LL/RR/LR/RL rotations, and contrast B Trees vs B+ Trees for disk-based indexing.',
    estimatedMinutes: 7,
    prerequisites: ['Lesson 15: Binary Search Tree'],
    language: 'c',
    keyTerms: [
      {
        term: 'AVL Balance Factor (BF)',
        definition:
          'BF(node) = height(left) - height(right). Every AVL node must maintain BF ∈ {-1, 0, +1}, guaranteeing height O(log n).',
      },
      {
        term: 'B Tree (Order m)',
        definition:
          'A self-balancing multi-way search tree where all leaves sit at the same depth and keys + data pointers can reside in both internal and leaf nodes.',
      },
      {
        term: 'B+ Tree',
        definition:
          'A B Tree variant where ALL actual data records reside only in linked leaf nodes, giving higher branching factor and fast sequential range queries.',
      },
    ],
    referenceCode: `// AVL Balance Factor & Rotations (O(log n) worst-case):
// BF = height(left) - height(right)
// BF > +1 & key < left->key  -> LL (Single Right Rotation)
// BF < -1 & key > right->key -> RR (Single Left Rotation)
// BF > +1 & key > left->key  -> LR (Left then Right Rotation)
// BF < -1 & key < right->key -> RL (Right then Left Rotation)`,
    steps: [
      {
        id: 'u3-6-connect',
        type: 'connect',
        stageLabel: 'Connect',
        title: 'Preventing O(n) skew in memory and on disk',
        body: 'In Lesson 15 you saw sorted inserts turn a BST into an O(n) chain. AVL Trees fix this in RAM via rotations; B Trees and B+ Trees extend balancing to wide multi-way nodes to minimize slow disk reads in databases and file systems.',
        priorLink: 'Fixes worst-case skew of plain BSTs from Lesson 15',
      },
      {
        id: 'u3-6-explain',
        type: 'explain',
        stageLabel: 'Explain',
        title: 'AVL rotations and Multi-way B / B+ Trees',
        body: 'In an AVL tree, after every insert or delete we check Balance Factor = height(left) - height(right). If |BF| > 1, one of four O(1) rotations (LL, RR, LR, RL) restores balance, guaranteeing O(log n) search, insert, and delete. When data lives on disk, a B Tree of order m packs up to m - 1 keys per node so tree height stays tiny (3–4 disk reads for millions of records). A B+ Tree improves further by storing data ONLY in leaf nodes connected as a linked list, making range queries (e.g., marks BETWEEN 70 AND 90) effortless.',
        keyTakeaway:
          'AVL guarantees O(log n) binary height via rotations; B+ Trees keep all records in linked leaves for minimal disk I/O and fast range scans.',
      },
      {
        id: 'u3-6-predict',
        type: 'prediction',
        stageLabel: 'Predict',
        title: 'Choose the right AVL rotation',
        prompt: 'Keys 10, 20, and 30 are inserted sequentially into an empty AVL tree. Which imbalance occurs at root 10, and which rotation fixes it?',
        options: [
          {
            option: 'RR imbalance (BF = -2) → Single Left Rotation makes 20 the new root.',
            isCorrect: true,
            explanation:
              '30 was inserted into the Right subtree of the Right child (20). One left rotation lifts 20 above 10 (left) and 30 (right).',
          },
          {
            option: 'LL imbalance (BF = +2) → Single Right Rotation.',
            isCorrect: false,
            explanation: 'Keys grew to the right (10 → 20 → 30), giving negative BF = 0 - 2 = -2 (RR case).',
            misconception: 'Reversing left vs right rotation cases.',
          },
          {
            option: 'LR imbalance → Double rotation.',
            isCorrect: false,
            explanation: 'Double rotation is only needed for zigzag insertions such as 30, 10, 20 (LR) or 10, 30, 20 (RL).',
          },
        ],
        hint: 'Trace which child side 20 and 30 attach to: left or right?',
      },
      {
        id: 'u3-6-checkpoint',
        type: 'checkpoint',
        stageLabel: 'Checkpoint',
        title: 'B Tree vs B+ Tree in databases',
        prompt: 'Why do relational database indexes overwhelmingly prefer B+ Trees over standard B Trees?',
        options: [
          {
            option: 'Internal nodes hold only routing keys (higher fan-out, shorter height), and linked leaf nodes enable fast sequential range scans.',
            isCorrect: true,
            explanation:
              'Keeping records exclusively in linked leaves packs more keys per disk block and lets range queries walk across leaves without climbing back up the tree.',
          },
          {
            option: 'B+ Trees do not need to stay balanced.',
            isCorrect: false,
            explanation: 'All leaf nodes in both B Trees and B+ Trees stay at the exact same depth.',
          },
          {
            option: 'B+ Trees only allow 2 children per node.',
            isCorrect: false,
            explanation: 'Both B Trees and B+ Trees are multi-way trees with high branching factor m.',
          },
        ],
        hint: 'Compare where actual data pointers live in a B Tree versus a B+ Tree.',
      },
    ],
    reviewQuestion: {
      id: 'rev-u3-06',
      lessonId: 'u3-06-avl-btree-bplustree',
      lessonTitle: 'AVL Trees, B Trees & B+ Trees',
      concept: 'AVL balance factor & B+ Tree structure',
      prompt: 'Which set of Balance Factor values is legal for every node in a valid AVL tree?',
      options: [
        {
          option: '{-1, 0, +1}',
          isCorrect: true,
          explanation: 'Any node with |height(left) - height(right)| >= 2 triggers a rotation.',
        },
        {
          option: '{0} only',
          isCorrect: false,
          explanation: 'Requiring BF = 0 everywhere would only permit perfect power-of-2 trees.',
        },
        {
          option: '{-2, -1, 0, +1, +2}',
          isCorrect: false,
          explanation: '-2 and +2 signal an imbalance that must be rotated immediately.',
        },
      ],
    },
  },
];
