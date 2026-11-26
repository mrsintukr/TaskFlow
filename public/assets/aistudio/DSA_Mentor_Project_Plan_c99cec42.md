# DSA Mentor --- Product & Build Plan

> **Working title:** DSA Mentor\
> **Product type:** Adaptive, interactive Data Structures & Algorithms
> learning platform\
> **Primary goal:** Help beginners genuinely understand DSA through
> small lessons, prediction questions, guided coding, dry runs, and
> gradual practice---not through long AI-generated lectures.

------------------------------------------------------------------------

## 1. Product vision

Build a learning product that feels like a thoughtful human programming
mentor sitting beside the learner.

A learner should never feel that they have been handed a 40-minute
lecture, a wall of generated text, or a random collection of LeetCode
problems. Instead, the product should guide them through a deliberate
sequence:

1.  Learn one small idea.
2.  See a concrete example.
3.  Predict what the code or algorithm will do.
4.  Get feedback that explains the reasoning.
5.  Trace the algorithm step by step.
6.  Write or modify a small piece of code.
7.  Solve a related problem independently.
8.  Revisit the concept later so it sticks.

The experience should be calm, clear, encouraging, and technically
accurate.

### Product promise

**Understand the idea. Trace it yourself. Code it confidently.**

### What this product is not

-   Not a generic AI chatbot with a DSA system prompt.
-   Not a video-course library.
-   Not a LeetCode clone.
-   Not a code-answer generator.
-   Not a dashboard full of meaningless streaks, points, badges, and
    animations.
-   Not a product that claims a learner understands something just
    because they clicked "Next."

------------------------------------------------------------------------

## 2. The teaching method: the core differentiator

The product should reproduce the strengths of patient one-to-one
tutoring.

### The lesson loop

Every lesson should follow a predictable structure, while allowing the
content to vary naturally.

  -----------------------------------------------------------------------
  Stage                   What the learner        What the system does
                          experiences             
  ----------------------- ----------------------- -----------------------
  1\. Connect             A short explanation     Activates prior
                          linked to something     knowledge
                          already learned         

  2\. Explain             One small concept in    Introduces only the
                          plain language          required idea

  3\. Demonstrate         A tiny example,         Makes the idea concrete
                          diagram, or code        
                          snippet                 

  4\. Predict             A question such as      Checks understanding
                          "What will happen       before revealing the
                          next?"                  answer

  5\. Explain feedback    Learner sees why their  Corrects the mental
                          answer is right or      model, not just the
                          wrong                   answer

  6\. Trace               Learner follows values, Makes invisible
                          indexes, pointers, or   execution visible
                          recursive calls         

  7\. Practice            A small coding or       Moves from recognition
                          reasoning task          to application

  8\. Checkpoint          A short independent     Determines whether to
                          task                    continue or review

  9\. Recall              A later question from   Strengthens long-term
                          an older lesson         retention
  -----------------------------------------------------------------------

### Teaching rules

These rules are product requirements, not optional writing guidelines.

1.  Teach one new concept at a time.
2.  Prefer short explanations over long lectures.
3.  Never introduce unexplained terminology without defining it.
4.  Use the smallest example that demonstrates the idea.
5.  Ask a question before showing the solution when appropriate.
6.  After an answer, explain the reasoning---not only "Correct" or
    "Incorrect."
7.  If the learner is wrong, identify the misconception gently and use a
    simpler example.
8.  Do not advance automatically just because the learner selected an
    answer.
9.  Distinguish memorization from understanding. Ask learners to
    predict, trace, explain, and modify.
10. Reuse familiar examples across lessons so the learner can focus on
    the new concept.
11. Increase difficulty gradually.
12. Never pretend the learner has mastered a topic based on one easy
    multiple-choice answer.

### Example interaction

**Concept:** Array indexing

Tutor:

> Imagine an array with five boxes. Each box stores one value. In C, the
> first box has index 0, not 1.

Then show:

``` c
int numbers[5] = {10, 20, 30, 40, 50};
```

Ask:

> What value is stored at `numbers[2]`?

After the learner answers, explain why. Then ask them to predict what
happens in a short loop. Only after that should the lesson introduce a
related coding exercise.

This interaction pattern---not a large language model by itself---is the
product.

------------------------------------------------------------------------

## 3. Target users and initial positioning

### First target segment

Beginners and early-stage programmers who:

-   Know little or some programming.
-   Find DSA explanations too fast or abstract.
-   Can follow examples but struggle to solve problems independently.
-   Want to prepare for coding interviews or university assessments.
-   Need a structured path rather than a list of topics.

### Initial user persona

**A beginner who knows basic C or Python but finds data structures and
algorithms confusing.**

They may understand loops and arrays but struggle to understand why
binary search works, how pointers connect nodes, or how recursion
unfolds.

### Positioning

Avoid positioning the product as "AI that teaches every programming
language and every computer science topic."

Start with a specific promise:

> A step-by-step DSA mentor that helps beginners understand algorithms
> by predicting, tracing, and coding them.

### Initial language strategy

Start with one language for the first complete learning path.
Recommended:

-   **C** if the initial curriculum should connect naturally to memory,
    pointers, structures, and linked lists.
-   **Python** if the first priority is reducing syntax friction for the
    broadest beginner audience.

Do not build multiple full language tracks in the MVP. Keep lesson
content language-aware so another language can be added later.

------------------------------------------------------------------------

## 4. MVP scope

The MVP should prove that learners can complete a structured topic and
understand it better---not that the platform has the largest feature
list.

### Must-have features

  -----------------------------------------------------------------------
  Feature                             MVP requirement
  ----------------------------------- -----------------------------------
  Guided learning path                A visible sequence of DSA topics
                                      and prerequisites

  Small lessons                       One concept per lesson

  Interactive questions               Multiple-choice, output prediction,
                                      and short-answer questions

  Detailed feedback                   Explain why an answer is right or
                                      wrong

  Code examples                       Syntax-highlighted, readable code

  Dry-run visualizer                  Step-by-step array and loop tracing

  Coding practice                     Small exercises with test cases

  Progress tracking                   Completed lessons, attempts, and
                                      topics needing review

  AI tutor                            Context-aware hints and
                                      explanations

  Resume learning                     Return to the last unfinished
                                      lesson
  -----------------------------------------------------------------------

### Explicitly out of scope for MVP

-   Multiplayer or social learning.
-   Public leaderboards.
-   Certificates.
-   Native mobile apps.
-   Video hosting.
-   A marketplace for instructors.
-   User-created courses.
-   Every DSA topic at launch.
-   A fully autonomous AI-generated curriculum.
-   Complex gamification.
-   A general-purpose coding agent that writes entire solutions.

### MVP success criteria

A small group of real beginners should be able to:

1.  Start a learning path without needing help.
2.  Complete a lesson without reading a long wall of text.
3.  Understand why their answers were right or wrong.
4.  Use a visual trace to explain an algorithm's steps.
5.  Solve a small related problem without immediately requesting the
    solution.
6.  Return later and resume where they stopped.

Measure these behaviors before optimizing sign-ups or page views.

------------------------------------------------------------------------

## 5. Initial curriculum

Build one coherent beginner path. Do not launch with dozens of
incomplete topics.

### Stage 0 --- Programming foundations

Prerequisite check:

-   Variables and data types
-   Conditions
-   Loops
-   Functions
-   Arrays
-   Basic input/output

If a learner struggles, provide a short prerequisite refresher instead
of assuming they know it.

### Stage 1 --- Understanding complexity

1.  Why do we analyze algorithms?
2.  Counting simple operations
3.  Understanding input size
4.  Big O intuition
5.  O(1), O(n), O(n²), and O(log n)
6.  Comparing two simple solutions

### Stage 2 --- Arrays and strings

1.  What an array represents in memory
2.  Indexing and traversal
3.  Insert and delete operations
4.  Linear search
5.  Reverse an array
6.  Find minimum and maximum
7.  Basic string traversal
8.  Two-pointer technique
9.  Prefix sums

### Stage 3 --- Searching and sorting

1.  Linear search recap
2.  Binary search intuition
3.  Binary search dry run
4.  Binary search implementation
5.  Bubble sort
6.  Selection sort
7.  Insertion sort
8.  Merge sort intuition and implementation
9.  Sorting trade-offs

### Stage 4 --- Recursion

1.  What a function call does
2.  Base case
3.  Recursive case
4.  Call stack visualization
5.  Factorial
6.  Sum of an array
7.  Recursion versus iteration

### Stage 5 --- Linked lists

1.  Why linked lists exist
2.  Nodes and pointers
3.  How nodes connect
4.  Traversal
5.  Insert at beginning
6.  Insert at end
7.  Delete a node
8.  Search in a linked list
9.  Reverse a linked list

### Stage 6 --- Stacks and queues

1.  Stack intuition and LIFO
2.  Push and pop
3.  Stack implementation
4.  Queue intuition and FIFO
5.  Enqueue and dequeue
6.  Circular queue
7.  Real-world applications

### Later curriculum

-   Hash tables
-   Trees and binary search trees
-   Heaps and priority queues
-   Graphs
-   Breadth-first search and depth-first search
-   Greedy algorithms
-   Backtracking
-   Dynamic programming
-   Interview problem patterns

**Curriculum rule:** Every topic must have prerequisites, learning
objectives, examples, checks for understanding, practice tasks, and
mastery criteria before it is marked complete.

------------------------------------------------------------------------

## 6. Core product experiences

### A. Learning dashboard

The dashboard should answer three questions:

1.  Where am I?
2.  What should I learn next?
3.  What should I revisit?

Suggested layout:

-   A simple "Continue learning" section.
-   Current learning path and topic.
-   A compact progress indicator.
-   A small "Review these concepts" section.
-   Recent activity.

Avoid a dashboard with ten charts and decorative statistics.

### B. Lesson workspace

This is the most important screen.

Suggested structure:

**Main learning area** - Lesson title. - Small progress indicator within
the lesson. - Explanation and example. - Interactive question or coding
task. - Feedback and next step.

**Optional side panel** - Current code. - Key terms. - A compact visual
trace.

On mobile, stack these sections vertically. Do not force a desktop IDE
layout onto a phone.

### C. Interactive dry-run visualizer

The visualizer should make execution understandable.

For an array traversal, show:

-   Array cells and their indexes.
-   Current index `i`.
-   Current value.
-   Current operation.
-   Output produced so far.
-   Next-step and previous-step controls.

For linked lists, show:

-   Individual nodes.
-   Data stored in each node.
-   Pointer connections.
-   The current pointer.
-   Changes after insertion or deletion.

For recursion, show:

-   Call stack frames.
-   Function arguments.
-   Base case.
-   Return values as calls unwind.

Start with array and loop visualization. Add linked-list and recursion
visualizers later.

### D. Coding practice workspace

MVP requirements:

-   Code editor with syntax highlighting.
-   Problem statement.
-   Example input and output.
-   Run button.
-   Test results.
-   Hint button.
-   "Show solution" only after an intentional action.

Do not use AI as the only judge of code correctness. Use deterministic
test cases for correctness.

### E. AI tutor

The AI tutor should know:

-   The learner's current topic.
-   The current lesson and learning objective.
-   Concepts already covered.
-   The exact question or code currently being discussed.
-   Previous attempts in the current lesson.
-   The allowed teaching style.

It should not invent progress or claim a concept has been mastered
without evidence.

------------------------------------------------------------------------

## 7. How AI should be used

Use AI to personalize explanations and provide contextual help. Do not
let AI invent the entire learning experience on every page load.

### Recommended hybrid model

**Human-authored, reviewed curriculum + AI-assisted tutoring.**

The core lesson sequence, correct answers, code examples, test cases,
and visualizer steps should be stored as structured content.

The model can:

-   Re-explain a concept in simpler language.
-   Give a progressive hint.
-   Explain a wrong answer.
-   Generate a similar practice example.
-   Answer a learner's question using the current lesson context.
-   Suggest a prerequisite lesson when a knowledge gap appears.

The model should not independently decide that an incorrect answer is
correct or alter the official lesson answer.

### AI tutor response contract

Use a predictable structured response:

``` json
{
  "message": "A short explanation for the learner.",
  "misconception": "The likely concept the learner is mixing up, or null.",
  "hint": "A small next hint, or null.",
  "next_action": "TRY_AGAIN",
  "should_advance": false
}
```

Possible `next_action` values:

-   `TRY_AGAIN`
-   `SHOW_SMALLER_EXAMPLE`
-   `GIVE_HINT`
-   `START_DRY_RUN`
-   `CONTINUE_LESSON`
-   `REVIEW_PREREQUISITE`

Validate model output on the server. If the output is invalid, show a
safe fallback rather than breaking the lesson.

### System instruction principles

The AI tutor must:

1.  Teach one concept at a time.
2.  Use beginner-friendly language.
3.  Keep the response proportionate to the learner's question.
4.  Never reveal the complete solution when a hint is requested.
5.  Explain the reason behind a correction.
6.  Ask only one useful follow-up question at a time.
7.  Use the provided curriculum as the source of truth.
8.  Never claim code was executed unless a code runner actually executed
    it.
9.  Never claim the learner has mastered a topic based on one response.
10. Avoid repetitive praise, fake enthusiasm, and generic motivational
    filler.

### Example hint progression

For a learner stuck on binary search:

-   Hint 1: "Which part of the sorted array could you safely ignore
    after checking the middle value?"
-   Hint 2: "Compare the target with the middle element. What does that
    comparison tell you?"
-   Hint 3: "If the target is larger, which half can no longer contain
    it?"

Only reveal the full solution when the learner explicitly asks or the
lesson reaches the solution stage.

------------------------------------------------------------------------

## 8. Avoiding the AI-slop experience

This is a product-quality requirement.

### Writing

Bad: \> Amazing! Let's embark on an exciting journey into the
fascinating world of arrays!

Better: \> An array stores multiple values of the same type. Each value
has an index, starting at 0 in C.

Writing rules:

-   No generic introductions.
-   No unnecessary emojis.
-   No fake excitement after every click.
-   No repeated "Great job!" messages.
-   No long paragraphs when a small example would work.
-   No unnecessary analogies that make the concept less precise.
-   Use natural, direct language.
-   Be encouraging without sounding theatrical.

### Interface

Avoid:

-   Every section inside a colorful card.
-   Excessive gradients and glowing borders.
-   Random icons beside every sentence.
-   Large empty hero sections inside the learning workspace.
-   Giant progress rings with no useful meaning.
-   Confetti for ordinary actions.
-   A chat bubble that dominates the entire screen.

Prefer:

-   Clear typography and hierarchy.
-   Restrained color.
-   Consistent spacing.
-   Subtle borders.
-   Readable code blocks.
-   Useful diagrams.
-   Small, meaningful progress indicators.
-   Keyboard-friendly controls.
-   Responsive layouts.

### Learning quality

A polished interface cannot compensate for weak teaching.

Every lesson must be reviewed for:

-   Technical correctness.
-   Appropriate prerequisite knowledge.
-   One clear learning objective.
-   A useful example.
-   A meaningful understanding check.
-   Correct feedback for every answer.
-   A suitable next exercise.

------------------------------------------------------------------------

## 9. Recommended technology stack

Keep the stack straightforward so one developer can build and maintain
it.

  -----------------------------------------------------------------------
  Layer                   Recommendation          Purpose
  ----------------------- ----------------------- -----------------------
  Frontend                Next.js with TypeScript Application and routing

  Styling                 Tailwind CSS            Consistent UI styling

  Components              Accessible component    Reusable interface
                          primitives              

  Code editor             Monaco Editor           Coding exercises

  Backend                 Next.js server routes   Secure API operations
                          initially               

  Database                Supabase Postgres       Users, lessons,
                                                  attempts, progress

  Authentication          Supabase Auth           Accounts and sessions

  AI                      Gemini API              Contextual tutoring and
                                                  hints

  Validation              Zod                     Validate requests and
                                                  AI responses

  Code execution          Add a sandboxed runner  Run learner code safely
                          after MVP               

  Hosting                 Vercel or a suitable    Deploy the web app
                          Node hosting provider   
  -----------------------------------------------------------------------

### Important architecture decisions

-   Keep Gemini API keys on the server. Never expose secrets in browser
    code.
-   Do not execute untrusted learner code inside the Next.js application
    server.
-   Use a separate sandboxed code-execution service when coding practice
    is introduced.
-   Store curriculum content separately from UI components.
-   Store correct answers and test cases as trusted application data.
-   Track AI usage and apply rate limits.
-   Keep provider-specific AI code behind a small service interface so
    the model can be changed later.

### Suggested repository structure

``` text
dsa-mentor/
├── app/
│   ├── (auth)/
│   ├── dashboard/
│   ├── learn/
│   │   └── [topic]/
│   ├── practice/
│   ├── api/
│   │   ├── tutor/
│   │   └── progress/
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── layout/
│   ├── learning/
│   ├── questions/
│   ├── visualizers/
│   └── code/
│
├── content/
│   ├── paths/
│   ├── topics/
│   └── lessons/
│
├── lib/
│   ├── ai/
│   ├── auth/
│   ├── db/
│   ├── curriculum/
│   ├── progress/
│   └── validation/
│
├── types/
├── tests/
├── public/
├── .env.example
├── README.md
└── package.json
```

This is a proposed structure, not a requirement to create every folder
on day one. Let the actual features determine when folders are needed.

------------------------------------------------------------------------

## 10. Data model

Start with a small relational model. Avoid building a complicated
learning analytics system before users exist.

### Main entities

**profiles** - `id` - `display_name` - `created_at`

**learning_paths** - `id` - `title` - `description` - `language` -
`published`

**topics** - `id` - `path_id` - `title` - `description` - `sequence` -
`prerequisites`

**lessons** - `id` - `topic_id` - `title` - `sequence` -
`learning_objective` - `content_json` - `estimated_minutes`

**questions** - `id` - `lesson_id` - `type` - `prompt` -
`options_json` - `correct_answer` - `feedback_json`

**exercises** - `id` - `lesson_id` - `prompt` - `starter_code` -
`test_cases` - `difficulty`

**lesson_attempts** - `id` - `user_id` - `lesson_id` - `question_id` -
`answer` - `is_correct` - `created_at`

**user_progress** - `id` - `user_id` - `lesson_id` - `status` -
`mastery_estimate` - `last_activity_at`

### Data rules

-   Use foreign keys.
-   Add indexes for common user and lesson lookups.
-   Enforce row-level security for user-owned records.
-   Never store API keys in database rows accessible to clients.
-   Do not store unnecessary personal data.
-   Keep curriculum content versioned so a lesson update does not
    silently corrupt historical progress.

A mastery estimate should be treated as a helpful signal, not an
objective measurement of intelligence or ability.

------------------------------------------------------------------------

## 11. Learning engine and progression logic

Do not use an LLM to decide every progression step.

### Deterministic lesson progression

A lesson can contain:

``` json
{
  "id": "array-indexing-01",
  "title": "Understanding array indexes",
  "objective": "Read values using array indexes",
  "steps": [
    {
      "type": "explanation",
      "content": "An array stores values in indexed positions."
    },
    {
      "type": "code_example",
      "code": "int values[3] = {10, 20, 30};"
    },
    {
      "type": "prediction",
      "question": "What is values[1]?",
      "options": ["10", "20", "30", "1"],
      "correct_answer": "20",
      "feedback": {
        "correct": "Index 1 refers to the second element.",
        "incorrect": "Remember that C array indexes start at 0."
      }
    }
  ]
}
```

This is an illustrative content format. Final schemas should be
validated with TypeScript types and Zod.

### Suggested progression rules

-   Correct first attempt: continue to the next step.
-   Incorrect attempt: explain the misconception and offer another
    example.
-   Repeated incorrect attempts: offer a prerequisite refresher or
    smaller example.
-   Successful trace: offer a related coding exercise.
-   Failed coding exercise: provide a hint based on the failing test,
    not the entire solution.
-   Completed lesson: schedule a review question for a later session.

Do not lock learners in endless remediation. Let them request an
explanation or move on, while making their understanding status clear.

### Mastery signals

Use multiple signals:

-   First-attempt accuracy.
-   Ability to explain a concept.
-   Dry-run accuracy.
-   Independent coding success.
-   Performance on a delayed review question.

Do not equate time spent on a page with mastery.

------------------------------------------------------------------------

## 12. Visualizer design

The visualizer is one of the strongest opportunities to make the product
feel different.

### First visualizer: arrays and loops

Input:

``` c
int values[4] = {5, 10, 15, 20};

for (int i = 0; i < 4; i++) {
    printf("%d\n", values[i]);
}
```

The visualizer should show each execution step:

  Step     `i`   `values[i]`   Output
  ------ ----- ------------- --------
  1          0             5        5
  2          1            10       10
  3          2            15       15
  4          3            20       20

Controls:

-   Previous step.
-   Next step.
-   Reset.
-   Play/pause.
-   Speed control.

The highlighted array cell and current code line should update together.

### Implementation approach

For the first version, do not attempt to visualize arbitrary C programs.
Create visualizers for a small set of supported lesson templates.

Each template should have:

-   Input data.
-   A sequence of execution states.
-   Current line or operation.
-   Values to highlight.
-   Explanation for the current step.

This is much safer and more predictable than trying to infer arbitrary
program execution.

------------------------------------------------------------------------

## 13. Code execution and safety

Code execution is useful, but it should not be rushed into the first
milestone.

### Initial version

Use fixed examples and predictable trace data. Allow learners to inspect
code and answer questions without executing arbitrary code.

### Later version

Add a sandboxed code runner that:

-   Runs code in an isolated environment.
-   Has CPU and memory limits.
-   Has execution timeouts.
-   Restricts network access.
-   Limits output size.
-   Cleans up execution environments.
-   Never runs submitted code with application-server privileges.

Use a reputable isolated execution provider or a properly configured
sandbox. Do not build an unsafe `exec()` endpoint.

### Test results

Show:

-   Passed tests.
-   Failed tests.
-   Expected output.
-   Actual output.
-   A useful hint.

Avoid exposing hidden test cases if the exercise is intended to assess
independent problem solving.

------------------------------------------------------------------------

## 14. UI/UX direction

### Visual personality

The product should feel like a focused learning tool, not a marketing
landing page.

Suggested direction:

-   Light neutral background.
-   Dark readable text.
-   One restrained accent color.
-   Clear typography.
-   Consistent code typography.
-   Minimal shadows.
-   Subtle transitions only where they help explain state changes.

### Main screens

1.  Landing page
2.  Sign-up and sign-in
3.  Learning dashboard
4.  Learning path
5.  Lesson workspace
6.  Dry-run visualizer
7.  Coding exercise
8.  Progress and review page
9.  Basic settings

### UX principles

-   The next action should be obvious.
-   Learners should be able to go back and review.
-   Never hide important explanations behind decorative interactions.
-   Preserve lesson state if the user refreshes.
-   Make keyboard navigation work.
-   Design for mobile from the beginning, even if desktop is the primary
    coding experience.
-   Use clear loading, empty, error, and retry states.
-   Avoid interrupting lessons with unnecessary pop-ups.

------------------------------------------------------------------------

## 15. Development roadmap

Build in vertical slices. Each phase should produce something usable.

### Phase 0 --- Product foundation

**Goal:** Establish the product rules before writing a large amount of
code.

Tasks: - Finalize the working name. - Confirm the first target
learner. - Choose the first programming language. - Define the first
learning path. - Write 5--8 lesson specifications. - Define the lesson
content schema. - Create simple wireframes for dashboard and lesson
workspace.

Deliverable: - Product specification. - Initial curriculum. -
Wireframes. - Repository setup plan.

### Phase 1 --- Frontend prototype

**Goal:** Make the learning experience work with static content.

Tasks: - Create the Next.js application. - Configure TypeScript and
Tailwind. - Build the app layout. - Build the dashboard. - Build the
learning path page. - Build the lesson workspace. - Build explanation,
code example, and question components. - Add answer feedback. - Add
responsive behavior.

Deliverable: - A learner can complete a small lesson without an AI
backend.

### Phase 2 --- Curriculum engine

**Goal:** Make lessons data-driven.

Tasks: - Define lesson and question types. - Store lessons in structured
files. - Render lesson steps from data. - Implement answer checking. -
Add deterministic feedback. - Add next-step and retry logic. - Add
prerequisite metadata. - Write tests for the lesson renderer and
progression logic.

Deliverable: - Add a new lesson by writing content data rather than
building a new page.

### Phase 3 --- First visualizer

**Goal:** Make one DSA concept visibly understandable.

Tasks: - Build the array visualizer. - Add index and value
highlighting. - Add previous/next controls. - Add reset and
play/pause. - Synchronize the code line and array state. - Add tests for
state transitions.

Deliverable: - A learner can step through array traversal and explain
what changes at each step.

### Phase 4 --- AI tutor integration

**Goal:** Add contextual assistance without handing control of the
curriculum to the model.

Tasks: - Create a server-side Gemini service. - Keep credentials in
environment variables. - Define tutor request and response schemas. -
Pass only relevant lesson context and learner attempts. - Implement
progressive hints. - Implement simpler explanations. - Validate
structured output. - Add rate limits and error handling. - Log model
errors without logging unnecessary personal data. - Add a fallback when
the model is unavailable.

Deliverable: - A learner can ask for help within a lesson and receive a
context-aware explanation.

### Phase 5 --- Accounts and progress

**Goal:** Make learning persistent across sessions.

Tasks: - Configure Supabase. - Add authentication. - Create profile and
progress tables. - Save attempts. - Save lesson completion. - Resume
unfinished lessons. - Add a review queue. - Configure row-level
security. - Test access boundaries.

Deliverable: - A learner can leave and return without losing progress.

### Phase 6 --- Coding exercises

**Goal:** Move from understanding examples to writing code.

Tasks: - Integrate Monaco Editor. - Add starter code. - Define exercise
test cases. - Add submission and result UI. - Add a safe sandboxed
runner. - Add progressive hints. - Add a solution reveal flow. - Test
malicious and resource-intensive submissions against the runner's
limits.

Deliverable: - Learners can solve small exercises and receive
deterministic test results.

### Phase 7 --- Pilot and refinement

**Goal:** Find out whether the product actually teaches.

Tasks: - Recruit 5--10 beginner learners. - Observe them completing
lessons. - Record where they hesitate or misunderstand. - Ask them to
explain concepts in their own words. - Check whether they can solve a
related task without help. - Fix confusing explanations. - Remove
unnecessary interface elements. - Improve lesson pacing.

Deliverable: - A refined learning experience based on real learner
behavior.

------------------------------------------------------------------------

## 16. Suggested first milestone: one complete learning journey

Do not try to build the entire curriculum before testing the product.

Build this small journey first:

**Topic: Arrays in C**

1.  What is an array?
2.  Array indexes.
3.  Read a value using an index.
4.  Traverse an array with a loop.
5.  Predict the output of a loop.
6.  Dry-run the loop.
7.  Find the largest element.
8.  Complete a small coding exercise.
9.  Answer a delayed review question.

This journey is enough to test the core teaching loop, lesson engine,
visualizer, and feedback design.

Only expand to linked lists or trees after this journey feels genuinely
useful.

------------------------------------------------------------------------

## 17. Quality assurance and evaluation

### Content tests

For every lesson, verify:

-   The explanation is technically correct.
-   The example compiles or is otherwise valid for its stated language.
-   Every question has an unambiguous answer.
-   Every answer option has accurate feedback.
-   The difficulty matches the prerequisites.
-   The next step follows logically.

### Application tests

Test:

-   Lesson loading.
-   Answer submission.
-   Correct and incorrect feedback.
-   Retry behavior.
-   Previous and next navigation.
-   Refresh and resume.
-   Mobile layouts.
-   AI timeouts and malformed responses.
-   Authentication and data permissions.
-   Code-runner timeouts and output limits.

### Learning metrics

Track a small number of meaningful metrics:

  Metric                         What it tells you
  ------------------------------ --------------------------------------------------
  Lesson completion              Whether learners can get through the experience
  First-attempt accuracy         Whether the explanation prepared them
  Retry success                  Whether feedback helps correct misunderstandings
  Independent exercise success   Whether they can apply the concept
  Delayed review accuracy        Whether learning lasts beyond the session
  Hint usage                     Where learners need more support

Do not optimize for daily active users or streak length at the expense
of actual learning.

### Pilot questions

After a lesson, ask learners:

-   What did you understand that you did not understand before?
-   Which step was confusing?
-   Could you explain the concept without looking at the lesson?
-   Could you solve a similar problem independently?
-   Did the tutor feel helpful, or did it feel like generic AI text?

------------------------------------------------------------------------

## 18. Risks and how to manage them

  -----------------------------------------------------------------------
  Risk                                Mitigation
  ----------------------------------- -----------------------------------
  AI gives incorrect explanations     Curriculum is source of truth;
                                      validate outputs and use
                                      deterministic answers

  Product feels like generic AI       Strong lesson design, custom
                                      visualizers, concise writing,
                                      reviewed content

  Too many features delay launch      Finish one learning journey before
                                      expanding

  Learners guess MCQ answers          Include tracing, explanation, and
                                      independent coding checks

  Code execution creates security     Use an isolated runner with strict
  risks                               limits

  Curriculum becomes inconsistent     Use content schemas and lesson
                                      review checklists

  AI costs grow                       Use deterministic lesson flow; call
                                      AI only when it adds value

  Learners get stuck                  Progressive hints, smaller
                                      examples, and prerequisite
                                      refreshers

  Progress metrics overstate mastery  Use multiple evidence signals and
                                      delayed review
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 19. Instructions for building with Gemini Neon

Use Gemini Neon as a coding assistant, but do not ask it to generate the
entire application in one prompt.

Work through small, verifiable milestones.

### Working rules for the coding agent

1.  Inspect the repository before changing files.
2.  Read the current product plan and relevant source files.
3.  Propose a short implementation plan before a large change.
4.  Implement one vertical slice at a time.
5.  Do not replace working architecture without a reason.
6.  Keep components small and reusable.
7.  Use strict TypeScript types.
8.  Validate external and model-generated data.
9.  Add tests for important logic.
10. Run lint, type checks, and relevant tests after changes.
11. Report files changed and commands run.
12. Do not claim a test passed unless it was actually run.
13. Do not add dependencies without explaining why.
14. Do not add placeholder functionality that looks complete but does
    nothing.
15. Ask before making a major product or architecture decision that
    conflicts with this plan.

### Recommended implementation sequence

Ask Gemini Neon to work on one task at a time:

1.  Repository inspection and setup.
2.  App shell and navigation.
3.  Lesson workspace with static content.
4.  Question and feedback components.
5.  Data-driven lesson renderer.
6.  First array visualizer.
7.  Progress persistence.
8.  Gemini tutor endpoint.
9.  Coding exercise interface.
10. Sandboxed execution integration.

### First prompt for Gemini Neon

Copy this prompt after placing this plan in the repository as
`PROJECT_PLAN.md`:

``` text
You are the senior full-stack engineer helping me build DSA Mentor.

Read PROJECT_PLAN.md completely before doing anything.

Our product is a structured, interactive DSA learning platform. It must teach like a patient human programming mentor: one concept at a time, short explanations, concrete examples, prediction questions, detailed feedback, dry runs, and gradual coding practice.

Important product principles:
- This is not a generic AI chatbot.
- Curriculum content and answer checking must be deterministic and reviewed.
- AI is an optional contextual tutor, not the source of truth for the curriculum.
- Avoid generic AI-generated copy, excessive gradients, unnecessary cards, fake gamification, and decorative UI.
- Build one complete learning journey before expanding the curriculum.

For this first task, do not build the entire product.

1. Inspect the existing repository and report its current structure and technology.
2. Compare it with PROJECT_PLAN.md.
3. Identify missing setup and any important conflicts.
4. Propose a minimal implementation plan for Phase 1.
5. Wait for approval before making substantial changes.

If the repository is empty, recommend the minimal setup needed for the stack in PROJECT_PLAN.md.

Throughout development:
- Use TypeScript.
- Keep components reusable but avoid premature abstraction.
- Validate data.
- Add tests for important logic.
- Run relevant checks after implementation.
- Never claim a command or test succeeded unless you ran it.
- Keep me informed about files changed and decisions made.
```

### Prompt template for each later task

``` text
Read PROJECT_PLAN.md and inspect the current implementation.

Implement only this task:
[INSERT ONE SPECIFIC TASK]

Requirements:
- Preserve the existing architecture unless a change is necessary.
- Follow the product's teaching and UI principles.
- Use strict TypeScript and validate external data.
- Include appropriate tests.
- Do not implement unrelated features.
- Run relevant checks and report their actual results.

Before editing, briefly explain your implementation approach.
After editing, report:
1. What changed.
2. Files created or modified.
3. Tests and commands actually run.
4. Any known limitations.
5. The next logical task.
```

------------------------------------------------------------------------

## 20. Definition of a successful first release

The first release is ready for a small pilot when:

-   A beginner can enter the platform and start the Arrays in C path.
-   Lessons introduce one idea at a time.
-   Questions provide meaningful feedback for both correct and incorrect
    answers.
-   The learner can dry-run array traversal.
-   The learner can complete a small coding exercise.
-   Progress survives refresh and a later visit.
-   AI hints are contextual and do not reveal full solutions
    prematurely.
-   The interface works on desktop and mobile.
-   Core flows have automated tests.
-   No unsafe code execution is exposed.

The first release does not need every DSA topic, certificates,
leaderboards, or a sophisticated AI agent.

------------------------------------------------------------------------

## 21. Product principle to protect

The most important thing to protect as this product grows:

**Do not optimize for how much content the AI can generate. Optimize for
how much the learner can understand and do independently.**

If the learner can explain an array traversal, trace a linked list
insertion, reason about binary search, and eventually solve a problem
without being handed the answer, the product is doing its job.

Start small. Make the first learning journey excellent. Then expand.
