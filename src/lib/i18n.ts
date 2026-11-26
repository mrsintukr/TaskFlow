import { AppLanguage, AppLanguageSchema, TutorNextAction } from '../types/curriculum';

export const LANGUAGE_STORAGE_KEY = 'dsa_mentor_language_v1';

export interface LanguageOption {
  code: AppLanguage;
  shortLabel: string;
  nativeLabel: string;
  htmlLang: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English', htmlLang: 'en' },
  { code: 'bn', shortLabel: 'বাংলা', nativeLabel: 'বাংলা (Bengali)', htmlLang: 'bn' },
  { code: 'hinglish', shortLabel: 'Hinglish', nativeLabel: 'Hinglish', htmlLang: 'en-IN' },
];

export function parseLanguage(raw: string | null | undefined): AppLanguage {
  const parsed = AppLanguageSchema.safeParse(raw);
  return parsed.success ? parsed.data : 'en';
}

export function loadLanguage(): AppLanguage {
  if (typeof window === 'undefined') return 'en';
  try {
    return parseLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY));
  } catch {
    return 'en';
  }
}

export function saveLanguage(lang: AppLanguage): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage quota errors
  }
}

export interface UIStrings {
  nav: {
    dashboard: string;
    path: string;
    visualizer: string;
    pyq: string;
    progress: string;
    review: string;
    achievements: string;
    startLesson: string;
    continueLesson: string;
    languageLabel: string;
  };
  footer: {
    left: string;
    right: string;
  };
  status: {
    completed: string;
    in_progress: string;
    needs_review: string;
    not_started: string;
  };
  units: {
    unitWord: string;
    hoursShort: string;
    hoursLong: string;
    lessonsWord: string;
    interactiveLessons: string;
    stepsWord: string;
    minWord: string;
    allUnits: string;
    refresher: string;
  };
  dashboard: {
    heroTitle: string;
    heroSubtitle: string;
    continueLabel: string;
    upNextLabel: string;
    startLessonBtn: string;
    resumeLessonBtn: string;
    fullSyllabusBtn: string;
    unitWiseProgress: string;
    lessonsCompletedOf: (done: number, total: number, pct: number) => string;
    stepOf: (curr: number, total: number) => string;
    interactiveStepsCount: (count: number) => string;
    metricFirstAttempt: string;
    metricRecovered: string;
    metricExercises: string;
    metricDueRecall: string;
    openVisualizer: string;
    reviewConcepts: string;
    openReview: string;
    noReviewTitle: string;
    noReviewDesc: string;
    loopsRefresherLink: string;
    fromLesson: string;
    practiceBtn: string;
    recentActivity: string;
    noActivity: string;
  };
  path: {
    pageTitle: string;
    pageSubtitle: string;
    prerequisites: string;
    objectives: string;
    allUnitsCount: (count: number) => string;
    completedCount: (done: number, total: number, pct: number) => string;
    tracePrefix: string;
    stepsDone: (done: number, total: number) => string;
    startBtn: string;
    resumeBtn: string;
    reviewLessonBtn: string;
    refresherEyebrow: string;
    openRefresherBtn: string;
    creditsLabel: string;
    totalHoursLabel: string;
  };
  lesson: {
    backToPath: string;
    learningPath: string;
    lessonNumber: (seq: number) => string;
    stepIndicator: (curr: number, total: number) => string;
    connectionPrefix: string;
    keyIdea: string;
    cExample: string;
    checkAnswer: string;
    needHint: string;
    hintBtn: string;
    hintPrefix: string;
    showSmaller: string;
    hideSmaller: string;
    correctReasoning: string;
    notQuiteModel: string;
    correctShort: string;
    notQuiteShort: string;
    commonMixup: string;
    loopsFuzzyPrompt: string;
    openLoopsRefresher: string;
    dryRunReady: string;
    dryRunLocked: (visited: number, required: number) => string;
    previous: string;
    skipForNow: string;
    continueBtn: string;
    completeLessonBtn: string;
    completedBadge: string;
    finishedReviewBadge: string;
    objectiveCovered: string;
    stepsCompleted: string;
    firstAttemptAccuracy: string;
    delayedRecall: string;
    addedToReview: string;
    completeWord: string;
    nextPrefix: string;
    goToReview: string;
    revisitLesson: string;
    studyGuideHeading: string;
  };
  coding: {
    exampleInput: string;
    expectedReturn: string;
    resetStarter: string;
    runTests: string;
    getHint: string;
    nextHint: (curr: number, total: number) => string;
    allHintsShown: string;
    showSolution: string;
    confirmSolutionMsg: string;
    keepTrying: string;
    revealSolution: string;
    guidedHints: (curr: number, total: number) => string;
    referenceSolution: string;
    copyIntoEditor: string;
    syntaxIssue: string;
    allTestsPassed: (total: number) => string;
    someTestsPassed: (passed: number, total: number) => string;
    deterministicRunner: string;
    passed: string;
    failed: string;
    expectedWord: string;
    gotWord: string;
    hiddenEdgeFail: string;
  };
  visualizer: {
    eyebrow: string;
    title: string;
    subtitle: string;
    unitFilters: { id: number; label: string }[];
    previous: string;
    nextStep: string;
    play: string;
    pause: string;
    reset: string;
    stepOf: (curr: number, total: number) => string;
    keyboardHint: string;
    syncedCodeCaption: (line: number) => string;
    currentVariables: string;
    outputSoFar: string;
    noOutputYet: string;
    traceTable: string;
    recordedRows: (count: number) => string;
    stepForwardPrompt: string;
    slotPrefix: string;
  };
  mentor: {
    tabContext: string;
    tabTutor: string;
    cSyntaxReminder: string;
    syntaxRule1: string;
    syntaxRule2: string;
    syntaxRule3: string;
    lessonRefCode: string;
    keyTermsTitle: string;
    contextualMentor: string;
    groundedPrefix: string;
    groundedSuffix: string;
    explainSimpler: string;
    giveHint: (level: number) => string;
    whyWrong: string;
    askPlaceholder: string;
    preparing: string;
    builtInHint: string;
    likelyMixup: string;
    nextHint: string;
    openLoopsRefresher: string;
    openVisualizer: string;
    networkError: string;
    unavailableError: string;
    actionLabels: Record<TutorNextAction, string>;
  };
  review: {
    eyebrow: string;
    title: string;
    subtitle: string;
    learningSignals: string;
    lessonsFinished: string;
    firstAttemptAccuracy: string;
    retryRecoveries: string;
    exercisesSolved: string;
    recallAccuracy: string;
    hintsRequested: string;
    dueTab: (count: number) => string;
    allTab: (count: number) => string;
    nothingOverdue: string;
    nothingOverdueDesc: string;
    practiceAllBtn: string;
    recalledPreviously: string;
    needsAnotherPass: string;
    checkRecall: string;
    revisitLessonPrefix: string;
    recalledAccurately: string;
    worthRevisiting: string;
    savedProgressTitle: string;
    savedProgressDesc: string;
    resetProgress: string;
    confirmClearQuestion: string;
    cancel: string;
    confirmReset: string;
  };
  achievements: {
    eyebrow: string;
    title: string;
    subtitle: string;
    currentStreak: string;
    longestStreak: string;
    badgesEarned: string;
    activeDays: string;
    daySingular: string;
    dayPlural: string;
    last7DaysLabel: string;
    activeTodayLabel: string;
    practiceTodayPrompt: string;
    filterAll: string;
    categories: {
      lessons: string;
      streaks: string;
      data_structures: string;
      mastery: string;
    };
    earnedStatus: string;
    lockedStatus: string;
    continueToUnlock: string;
    openReviewToUnlock: string;
    dashboardSectionTitle: string;
    viewAllBtn: string;
    nextMilestoneLabel: string;
    allEarnedNote: string;
    toastEyebrow: string;
    toastViewAll: string;
    toastDismiss: string;
  };
  progressHub: {
    reviewSubtab: string;
    achievementsSubtab: string;
  };
  pyq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    statMastered: string;
    statHighYield: string;
    statGroupAAcc: string;
    statMisprints: string;
    pdfSourcesLabel: string;
    highYieldTitle: string;
    highYieldSubtitle: string;
    showHighYield: string;
    hideHighYield: string;
    appearancesLabel: (count: number) => string;
    repeatedTimes: (count: number) => string;
    marksShort: (marks: number) => string;
    groupAll: string;
    groupA: string;
    groupB: string;
    groupC: string;
    allYears: string;
    highYieldToggle: string;
    misprintToggle: string;
    searchPlaceholder: string;
    resetFilters: string;
    matchingCount: (count: number) => string;
    emptyFilterTitle: string;
    emptyFilterDesc: string;
    backToList: string;
    misprintGuardTitle: string;
    misprintPrinted: string;
    misprintVerified: string;
    checkMcqBtn: string;
    correctMcq: string;
    incorrectMcq: string;
    yourAnswerLabel: string;
    answerPlaceholder: string;
    charCount: (curr: number, max: number) => string;
    gradeAiBtn: string;
    explainAiBtn: string;
    gradingBusy: string;
    explainingBusy: string;
    aiResultHeading: string;
    aiWalkthroughHeading: string;
    aiStrengths: string;
    aiMissing: string;
    aiPitfalls: string;
    aiStepFeedback: string;
    aiOutline: string;
    aiExamTip: string;
    verdicts: {
      excellent: string;
      good: string;
      partial: string;
      needs_work: string;
      explanation: string;
    };
    showModelSolution: string;
    hideModelSolution: string;
    modelSolutionHeading: string;
    workedStepsHeading: string;
    rubricHeading: string;
    cSolutionHeading: string;
    markMasteredBtn: string;
    flagRevisionBtn: string;
    masteredLabel: string;
    needsReviewLabel: string;
    unseenLabel: string;
    reviseConceptHeading: string;
    openLessonBtn: string;
    openVisualizerBtn: string;
    lessonStripTitle: string;
    lessonStripSubtitle: string;
    practicePyqBtn: string;
    dashboardCardTitle: string;
    dashboardCardBtn: string;
    dashboardMisprintNote: (count: number) => string;
  };
  stageLabels: Record<string, string>;
}

export const UI_STRINGS: Record<AppLanguage, UIStrings> = {
  en: {
    nav: {
      dashboard: 'Dashboard',
      path: 'Learning Path',
      visualizer: 'Visualizer',
      pyq: 'PYQ Prep',
      progress: 'Progress',
      review: 'Review',
      achievements: 'Achievements',
      startLesson: 'Start Lesson',
      continueLesson: 'Continue Lesson',
      languageLabel: 'Language',
    },
    footer: {
      left: 'DSA Mentor · PCC-CS301 Data Structure & Algorithm (C)',
      right: 'Predict · Trace · Code · Recall',
    },
    status: {
      completed: 'Completed',
      in_progress: 'In progress',
      needs_review: 'Needs review',
      not_started: 'Not started',
    },
    units: {
      unitWord: 'Unit',
      hoursShort: 'hrs',
      hoursLong: 'Hours',
      lessonsWord: 'lessons',
      interactiveLessons: 'interactive lessons',
      stepsWord: 'steps',
      minWord: 'min',
      allUnits: 'All Units',
      refresher: 'Prerequisite Refresher',
    },
    dashboard: {
      heroTitle: 'Understand the idea. Trace it yourself. Code it confidently.',
      heroSubtitle:
        'Work through all four syllabus units in C — from asymptotic analysis and searching to stacks, queues, linked lists, trees, sorting, hashing, and graphs.',
      continueLabel: 'Continue where you left off',
      upNextLabel: 'Up next in your syllabus',
      startLessonBtn: 'Start lesson',
      resumeLessonBtn: 'Resume lesson',
      fullSyllabusBtn: 'Full syllabus path',
      unitWiseProgress: 'Unit-wise progress',
      lessonsCompletedOf: (done, total, pct) =>
        `${done} of ${total} lessons completed (${pct}%)`,
      stepOf: (curr, total) => `Step ${curr} of ${total}`,
      interactiveStepsCount: (count) => `${count} interactive steps`,
      metricFirstAttempt: 'First-attempt accuracy',
      metricRecovered: 'Recovered on retry',
      metricExercises: 'C exercises solved',
      metricDueRecall: 'Due for recall',
      openVisualizer: 'Open Dry-Run Visualizer',
      reviewConcepts: 'Review these concepts',
      openReview: 'Open Review',
      noReviewTitle: 'No concepts waiting for recall yet',
      noReviewDesc:
        'As you finish lessons across Units 1–4, short delayed-recall checks appear here so ideas stay sharp beyond one session.',
      loopsRefresherLink: 'Need a C for-loop refresher first?',
      fromLesson: 'From',
      practiceBtn: 'Practice',
      recentActivity: 'Recent activity',
      noActivity: 'Your recent answers, dry runs, and completed lessons will appear here.',
    },
    path: {
      pageTitle: 'Data Structure & Algorithm — Unit-wise Learning Path',
      pageSubtitle:
        'All four units of the PCC-CS301 syllabus are implemented with guided explanations, prediction checks, interactive dry-run traces, C coding exercises, and delayed recall questions.',
      prerequisites: 'Prerequisites',
      objectives: 'Course Objectives',
      allUnitsCount: (count) => `All Units (${count})`,
      completedCount: (done, total, pct) => `${done} / ${total} completed (${pct}%)`,
      tracePrefix: 'Trace',
      stepsDone: (done, total) => `${done} / ${total} steps done`,
      startBtn: 'Start',
      resumeBtn: 'Resume',
      reviewLessonBtn: 'Review lesson',
      refresherEyebrow: 'Prerequisite Refresher · CS 201 C Warmup',
      openRefresherBtn: 'Open refresher',
      creditsLabel: 'Credits',
      totalHoursLabel: 'Total Hours',
    },
    lesson: {
      backToPath: 'Back to Learning Path',
      learningPath: 'Learning Path',
      lessonNumber: (seq) => `Lesson ${seq}`,
      stepIndicator: (curr, total) => `Step ${curr} of ${total}`,
      connectionPrefix: 'Connection:',
      keyIdea: 'Key idea',
      cExample: 'C example',
      checkAnswer: 'Check answer',
      needHint: 'Need a hint?',
      hintBtn: 'Hint',
      hintPrefix: 'Hint:',
      showSmaller: 'Show smaller example',
      hideSmaller: 'Hide smaller example',
      correctReasoning: 'Correct reasoning',
      notQuiteModel: 'Not quite — check the mental model',
      correctShort: 'Correct',
      notQuiteShort: 'Not quite',
      commonMixup: 'Common mix-up:',
      loopsFuzzyPrompt: 'Loops feeling fuzzy? Take a 3-minute refresher before continuing.',
      openLoopsRefresher: 'Open For Loops Refresher',
      dryRunReady: 'Trace explored — ready to continue whenever you finish inspecting.',
      dryRunLocked: (visited, required) =>
        `Step through at least ${required} states to unlock Continue (${visited} / ${required} visited).`,
      previous: 'Previous',
      skipForNow: 'Skip for now',
      continueBtn: 'Continue',
      completeLessonBtn: 'Complete lesson',
      completedBadge: 'Lesson completed',
      finishedReviewBadge: 'Lesson finished · Marked for review',
      objectiveCovered: 'Objective covered:',
      stepsCompleted: 'Steps completed',
      firstAttemptAccuracy: 'First-attempt accuracy',
      delayedRecall: 'Delayed recall',
      addedToReview: 'Added to Review queue',
      completeWord: 'Complete',
      nextPrefix: 'Next:',
      goToReview: 'Go to Review Queue',
      revisitLesson: 'Revisit lesson',
      studyGuideHeading: 'Concept summary',
    },
    coding: {
      exampleInput: 'Example input',
      expectedReturn: 'Expected return',
      resetStarter: 'Reset starter code',
      runTests: 'Run tests',
      getHint: 'Get a hint',
      nextHint: (curr, total) => `Next hint (${curr}/${total})`,
      allHintsShown: 'All hints shown',
      showSolution: 'Show solution',
      confirmSolutionMsg:
        'Try at least one hint first if you have not yet. Reveal the reference solution now?',
      keepTrying: 'Keep trying',
      revealSolution: 'Reveal solution',
      guidedHints: (curr, total) => `Guided hints (${curr} of ${total})`,
      referenceSolution: 'Reference solution',
      copyIntoEditor: 'Copy into editor',
      syntaxIssue: 'Syntax or signature issue',
      allTestsPassed: (total) => `All ${total} tests passed`,
      someTestsPassed: (passed, total) => `${passed} of ${total} tests passed`,
      deterministicRunner: 'Deterministic test runner',
      passed: 'Passed',
      failed: 'Failed',
      expectedWord: 'Expected',
      gotWord: 'Got',
      hiddenEdgeFail:
        'Failed hidden edge-case check. Re-check boundary conditions and negative values.',
    },
    visualizer: {
      eyebrow: 'PCC-CS301 · Interactive Dry-Run Visualizer',
      title: 'Trace execution one step at a time',
      subtitle:
        'Step through arrays, stacks, circular queues, linked lists, BSTs, sorting, hashing, and BFS graphs across all four syllabus units.',
      unitFilters: [
        { id: 0, label: 'All Units' },
        { id: 1, label: 'Unit 1 · Searching' },
        { id: 2, label: 'Unit 2 · Stacks & Queues' },
        { id: 3, label: 'Unit 3 · Lists & Trees' },
        { id: 4, label: 'Unit 4 · Sort, Hash & Graph' },
      ],
      previous: 'Previous',
      nextStep: 'Next step',
      play: 'Play',
      pause: 'Pause',
      reset: 'Reset',
      stepOf: (curr, total) => `Step ${curr} / ${total}`,
      keyboardHint: 'Use Left / Right arrows or the buttons above',
      syncedCodeCaption: (line) => `Synchronized C code · Active line ${line}`,
      currentVariables: 'Current variables',
      outputSoFar: 'Output produced so far',
      noOutputYet: '(no output yet)',
      traceTable: 'Execution trace table',
      recordedRows: (count) => `${count} recorded ${count === 1 ? 'row' : 'rows'}`,
      stepForwardPrompt: 'Step forward to record values as the algorithm executes.',
      slotPrefix: 'Slot',
    },
    mentor: {
      tabContext: 'Code & Terms',
      tabTutor: 'Ask Mentor',
      cSyntaxReminder: 'C syntax reminder',
      syntaxRule1: 'arr[0] accesses the first element; arr[n - 1] accesses the last.',
      syntaxRule2:
        'for (int i = 0; i < n; i++) visits every valid index without going out of bounds.',
      syntaxRule3: 'End every statement with a semicolon (;) and return an int.',
      lessonRefCode: 'Lesson reference code',
      keyTermsTitle: 'Key terms in this lesson',
      contextualMentor: 'Contextual Mentor',
      groundedPrefix: 'Grounded in the current step (',
      groundedSuffix: '). Hints guide you without spoiling the solution.',
      explainSimpler: 'Explain simpler',
      giveHint: (level) => `Give hint (level ${level})`,
      whyWrong: 'Why was my answer wrong?',
      askPlaceholder: 'Ask about this step...',
      preparing: 'Preparing explanation for this step...',
      builtInHint: 'Built-in lesson hint:',
      likelyMixup: 'Likely mix-up:',
      nextHint: 'Next hint:',
      openLoopsRefresher: 'Open Loops Refresher',
      openVisualizer: 'Open Visualizer',
      networkError: 'Network error reaching the mentor service. Try again shortly.',
      unavailableError: 'Unable to reach the AI mentor right now.',
      actionLabels: {
        TRY_AGAIN: 'Suggested next step: Try answering again',
        SHOW_SMALLER_EXAMPLE: 'Suggested next step: Look at a smaller example',
        GIVE_HINT: 'Suggested next step: Use the hint above',
        START_DRY_RUN: 'Suggested next step: Open the dry-run visualizer',
        CONTINUE_LESSON: 'Suggested next step: Continue when ready',
        REVIEW_PREREQUISITE: 'Suggested next step: Review the C loops refresher',
      },
    },
    review: {
      eyebrow: 'PCC-CS301 · Delayed Recall & Understanding Signals',
      title: 'Review & Progress',
      subtitle:
        'Short recall checks revisit concepts across Units 1–4 without showing the original explanation, helping confirm what actually stuck.',
      learningSignals: 'Learning signals',
      lessonsFinished: 'Lessons finished',
      firstAttemptAccuracy: 'First-attempt accuracy',
      retryRecoveries: 'Retry recoveries',
      exercisesSolved: 'Exercises solved',
      recallAccuracy: 'Recall accuracy',
      hintsRequested: 'Hints requested',
      dueTab: (count) => `Due from completed lessons (${count})`,
      allTab: (count) => `All syllabus recall checks (${count})`,
      nothingOverdue: 'Nothing overdue for review right now',
      nothingOverdueDesc:
        'Complete lessons in Units 1–4 to unlock targeted recall checks, or switch to "All syllabus recall checks" to test yourself anytime.',
      practiceAllBtn: 'Practice all checks',
      recalledPreviously: 'Recalled previously',
      needsAnotherPass: 'Needs another pass',
      checkRecall: 'Check recall',
      revisitLessonPrefix: 'Revisit lesson:',
      recalledAccurately: 'Recalled accurately',
      worthRevisiting: 'Worth revisiting',
      savedProgressTitle: 'Saved local progress',
      savedProgressDesc:
        'Your progress, code drafts, and recall checks are automatically saved in this browser.',
      resetProgress: 'Reset progress',
      confirmClearQuestion: 'Clear all saved progress?',
      cancel: 'Cancel',
      confirmReset: 'Confirm reset',
    },
    achievements: {
      eyebrow: 'PCC-CS301 · Mastery Badges & Study Streaks',
      title: 'Badges & Achievements',
      subtitle:
        'Earn badges as you complete syllabus lessons, build daily study streaks, and master each core data structure in C.',
      currentStreak: 'Current streak',
      longestStreak: 'Longest streak',
      badgesEarned: 'Badges earned',
      activeDays: 'Active study days',
      daySingular: 'day',
      dayPlural: 'days',
      last7DaysLabel: 'Last 7 days activity',
      activeTodayLabel: 'Active today',
      practiceTodayPrompt: 'Solve any step today to extend your streak',
      filterAll: 'All badges',
      categories: {
        lessons: 'Lesson Milestones',
        streaks: 'Streaks',
        data_structures: 'Data Structures',
        mastery: 'Practice Craft',
      },
      earnedStatus: 'Earned',
      lockedStatus: 'In progress',
      continueToUnlock: 'Continue lesson',
      openReviewToUnlock: 'Practice in Review',
      dashboardSectionTitle: 'Badges & streaks',
      viewAllBtn: 'All achievements',
      nextMilestoneLabel: 'Closest next badge',
      allEarnedNote: 'Every PCC-CS301 badge unlocked — outstanding work.',
      toastEyebrow: 'Badge unlocked',
      toastViewAll: 'View badges',
      toastDismiss: 'Dismiss notification',
    },
    progressHub: {
      reviewSubtab: 'Review Queue',
      achievementsSubtab: 'Badges & Streaks',
    },
    pyq: {
      eyebrow: 'MAKAUT PCC-CS301 · Past Year Questions (2007–2022)',
      title: 'MAKAUT PYQ Exam Prep',
      subtitle:
        'Practice authentic Group A, B, and C questions from your uploaded MAKAUT Organizers, track high-yield repeats, catch book misprints, and get rubric-aligned AI grading.',
      statMastered: 'PYQs mastered',
      statHighYield: 'High-yield mastered',
      statGroupAAcc: 'Group A accuracy',
      statMisprints: 'Misprint traps reviewed',
      pdfSourcesLabel: 'Reference PDFs:',
      highYieldTitle: 'High-yield repeat frequency & mastery',
      highYieldSubtitle: 'Ranked by historical MAKAUT appearances (click any topic to filter)',
      showHighYield: 'Show repeat tracker',
      hideHighYield: 'Hide repeat tracker',
      appearancesLabel: (count) => `${count} exam years`,
      repeatedTimes: (count) => `Repeated ${count}×`,
      marksShort: (marks) => `${marks}M`,
      groupAll: 'All Groups',
      groupA: 'Group A · 1M',
      groupB: 'Group B · 5M',
      groupC: 'Group C · 15M',
      allYears: 'All years',
      highYieldToggle: 'High-yield (4+×)',
      misprintToggle: 'Misprint Guard',
      searchPlaceholder: 'Search topic, year, or keyword...',
      resetFilters: 'Reset filters',
      matchingCount: (count) => `${count} ${count === 1 ? 'question' : 'questions'}`,
      emptyFilterTitle: 'No PYQs match these filters',
      emptyFilterDesc: 'Broaden your group, unit, year, or search keyword to see matching MAKAUT questions.',
      backToList: 'Back to PYQ list',
      misprintGuardTitle: 'Exam Misprint Guard — Organizer Answer-Key Correction',
      misprintPrinted: 'Printed in Organizer:',
      misprintVerified: 'Verified correct answer:',
      checkMcqBtn: 'Check MCQ answer',
      correctMcq: 'Correct — marked as mastered',
      incorrectMcq: 'Not quite — flagged for revision',
      yourAnswerLabel: 'Your written exam answer (steps, trace, or C code)',
      answerPlaceholder:
        'Write your explanation, formula steps, dry-run trace, or C implementation here, then click Grade My Answer for a MAKAUT mark-scheme score...',
      charCount: (curr, max) => `${curr} / ${max} chars`,
      gradeAiBtn: 'Grade my answer (AI)',
      explainAiBtn: 'Explain step-by-step (AI)',
      gradingBusy: 'Grading against MAKAUT marking rubric...',
      explainingBusy: 'Preparing step-by-step exam walkthrough...',
      aiResultHeading: 'AI Rubric Evaluation',
      aiWalkthroughHeading: 'AI Step-by-Step Exam Walkthrough',
      aiStrengths: 'Strengths / Key scoring points',
      aiMissing: 'Missing rubric points',
      aiPitfalls: 'Common exam traps to avoid',
      aiStepFeedback: 'Step-by-step feedback',
      aiOutline: 'Exam-ready answer outline',
      aiExamTip: 'MAKAUT exam tip',
      verdicts: {
        excellent: 'Exam-ready',
        good: 'Solid answer',
        partial: 'Partial credit',
        needs_work: 'Needs revision',
        explanation: 'Guided walkthrough',
      },
      showModelSolution: 'Show Model Solution & Marking Scheme',
      hideModelSolution: 'Hide Model Solution & Marking Scheme',
      modelSolutionHeading: 'Verified Model Solution',
      workedStepsHeading: 'Step-by-step breakdown',
      rubricHeading: 'Marking scheme checklist',
      cSolutionHeading: 'Reference C implementation',
      markMasteredBtn: 'Mark as mastered',
      flagRevisionBtn: 'Flag for revision',
      masteredLabel: 'Mastered',
      needsReviewLabel: 'Needs revision',
      unseenLabel: 'Unattempted',
      reviseConceptHeading: 'Revise underlying concept',
      openLessonBtn: 'Open syllabus lesson',
      openVisualizerBtn: 'Open dry-run visualizer',
      lessonStripTitle: 'MAKAUT Exam PYQs for this lesson',
      lessonStripSubtitle: 'Practice past university questions mapped directly to this topic.',
      practicePyqBtn: 'Practice PYQ',
      dashboardCardTitle: 'MAKAUT PYQ Exam Prep',
      dashboardCardBtn: 'Open PYQ Prep',
      dashboardMisprintNote: (count) => `${count} verified Organizer answer-key typos corrected`,
    },
    stageLabels: {
      Connect: 'Connect',
      Explain: 'Explain',
      Demonstrate: 'Demonstrate',
      Predict: 'Predict',
      Trace: 'Trace',
      Practice: 'Practice',
      Checkpoint: 'Checkpoint',
      Refresher: 'Refresher',
      Check: 'Check',
      Ready: 'Ready',
    },
  },

  bn: {
    nav: {
      dashboard: 'ড্যাশবোর্ড',
      path: 'পাঠক্রম',
      visualizer: 'ভিজ্যুয়ালাইজার',
      pyq: 'PYQ প্রস্তুতি',
      progress: 'অগ্রগতি',
      review: 'রিভিউ',
      achievements: 'অর্জন',
      startLesson: 'পাঠ শুরু করুন',
      continueLesson: 'পাঠ চালিয়ে যান',
      languageLabel: 'ভাষা',
    },
    footer: {
      left: 'DSA Mentor · PCC-CS301 ডেটা স্ট্রাকচার ও অ্যালগরিদম (C)',
      right: 'অনুমান · ড্রাই-রান · কোড · পুনরালোচনা',
    },
    status: {
      completed: 'সম্পন্ন',
      in_progress: 'চলছে',
      needs_review: 'রিভিউ প্রয়োজন',
      not_started: 'শুরু হয়নি',
    },
    units: {
      unitWord: 'ইউনিট',
      hoursShort: 'ঘণ্টা',
      hoursLong: 'ঘণ্টা',
      lessonsWord: 'পাঠ',
      interactiveLessons: 'ইন্টারঅ্যাক্টিভ পাঠ',
      stepsWord: 'ধাপ',
      minWord: 'মিনিট',
      allUnits: 'সব ইউনিট',
      refresher: 'পূর্বশর্ত রিফ্রেশার',
    },
    dashboard: {
      heroTitle: 'ধারণা বুঝুন। নিজে ড্রাই-রান করুন। আত্মবিশ্বাসের সাথে কোড লিখুন।',
      heroSubtitle:
        'C ভাষায় PCC-CS301 সিলেবাসের চারটি ইউনিট ধাপে ধাপে শিখুন — Asymptotic Analysis ও Searching থেকে Stack, Queue, Linked List, Tree, Sorting, Hashing এবং Graph পর্যন্ত।',
      continueLabel: 'যেখান থেকে শেষ করেছিলেন',
      upNextLabel: 'সিলেবাসে পরবর্তী পাঠ',
      startLessonBtn: 'পাঠ শুরু করুন',
      resumeLessonBtn: 'পাঠ চালিয়ে যান',
      fullSyllabusBtn: 'সম্পূর্ণ সিলেবাস দেখুন',
      unitWiseProgress: 'ইউনিট অনুযায়ী অগ্রগতি',
      lessonsCompletedOf: (done, total, pct) =>
        `${total}টির মধ্যে ${done}টি পাঠ সম্পন্ন (${pct}%)`,
      stepOf: (curr, total) => `ধাপ ${curr} / ${total}`,
      interactiveStepsCount: (count) => `${count}টি ইন্টারঅ্যাক্টিভ ধাপ`,
      metricFirstAttempt: 'প্রথম চেষ্টায় সঠিকতা',
      metricRecovered: 'দ্বিতীয় চেষ্টায় সফল',
      metricExercises: 'C কোডিং সমাধান',
      metricDueRecall: 'বাকি রিভিউ প্রশ্ন',
      openVisualizer: 'ড্রাই-রান ভিজ্যুয়ালাইজার খুলুন',
      reviewConcepts: 'ধারণা পুনরালোচনা',
      openReview: 'রিভিউ খুলুন',
      noReviewTitle: 'এখন কোনো রিভিউ প্রশ্ন বাকি নেই',
      noReviewDesc:
        'ইউনিট ১–৪ এর পাঠ শেষ করলে এখানে সংক্ষিপ্ত রিকল প্রশ্ন যুক্ত হবে যাতে ধারণাগুলো দীর্ঘদিন মনে থাকে।',
      loopsRefresherLink: 'প্রথমে C for-loop রিফ্রেশার দেখতে চান?',
      fromLesson: 'পাঠ:',
      practiceBtn: 'অনুশীলন',
      recentActivity: 'সাম্প্রতিক কার্যক্রম',
      noActivity: 'আপনার সাম্প্রতিক উত্তর, ড্রাই-রান এবং সম্পন্ন পাঠ এখানে দেখা যাবে।',
    },
    path: {
      pageTitle: 'ডেটা স্ট্রাকচার ও অ্যালগরিদম — ইউনিট-ভিত্তিক পাঠক্রম',
      pageSubtitle:
        'PCC-CS301 সিলেবাসের চারটি ইউনিটের প্রতিটি বিষয় ধাপে ধাপে ব্যাখ্যা, অনুমান প্রশ্ন, ইন্টারঅ্যাক্টিভ ড্রাই-রান, C কোডিং অনুশীলন ও রিকল প্রশ্নসহ সাজানো হয়েছে।',
      prerequisites: 'পূর্বশর্ত (Prerequisites)',
      objectives: 'কোর্সের উদ্দেশ্য (Objectives)',
      allUnitsCount: (count) => `সব ইউনিট (${count})`,
      completedCount: (done, total, pct) => `${done} / ${total} সম্পন্ন (${pct}%)`,
      tracePrefix: 'ট্রেস করুন:',
      stepsDone: (done, total) => `${done} / ${total} ধাপ সম্পন্ন`,
      startBtn: 'শুরু করুন',
      resumeBtn: 'চালিয়ে যান',
      reviewLessonBtn: 'পুনরায় দেখুন',
      refresherEyebrow: 'পূর্বশর্ত রিফ্রেশার · CS 201 C অনুশীলন',
      openRefresherBtn: 'রিফ্রেশার খুলুন',
      creditsLabel: 'ক্রেডিট',
      totalHoursLabel: 'মোট ঘণ্টা',
    },
    lesson: {
      backToPath: 'পাঠক্রমে ফিরে যান',
      learningPath: 'পাঠক্রম',
      lessonNumber: (seq) => `পাঠ ${seq}`,
      stepIndicator: (curr, total) => `ধাপ ${curr} / ${total}`,
      connectionPrefix: 'পূর্বের ধারণার সাথে সংযোগ:',
      keyIdea: 'মূল ধারণা',
      cExample: 'C কোড উদাহরণ',
      checkAnswer: 'উত্তর যাচাই করুন',
      needHint: 'হিন্ট দরকার?',
      hintBtn: 'হিন্ট',
      hintPrefix: 'হিন্ট:',
      showSmaller: 'ছোট উদাহরণ দেখুন',
      hideSmaller: 'ছোট উদাহরণ লুকান',
      correctReasoning: 'সঠিক যুক্তি',
      notQuiteModel: 'পুরোপুরি ঠিক নয় — মূল ধারণাটি আবার দেখুন',
      correctShort: 'সঠিক',
      notQuiteShort: 'সঠিক নয়',
      commonMixup: 'সাধারণ ভুল ধারণা:',
      loopsFuzzyPrompt: 'লুপ নিয়ে বিভ্রান্তি হচ্ছে? এগিয়ে যাওয়ার আগে ৩ মিনিটের রিফ্রেশার দেখে নিন।',
      openLoopsRefresher: 'For Loops রিফ্রেশার খুলুন',
      dryRunReady: 'ড্রাই-রান দেখা সম্পন্ন — প্রস্তুত হলে পরবর্তী ধাপে যান।',
      dryRunLocked: (visited, required) =>
        `এগিয়ে যেতে অন্তত ${required}টি ধাপ ট্রেস করুন (${visited} / ${required} দেখা হয়েছে)।`,
      previous: 'আগের ধাপ',
      skipForNow: 'এখন এড়িয়ে যান',
      continueBtn: 'পরবর্তী ধাপ',
      completeLessonBtn: 'পাঠ শেষ করুন',
      completedBadge: 'পাঠ সম্পন্ন হয়েছে',
      finishedReviewBadge: 'পাঠ শেষ · রিভিউয়ের জন্য চিহ্নিত',
      objectiveCovered: 'শেখার লক্ষ্য:',
      stepsCompleted: 'সম্পন্ন ধাপ',
      firstAttemptAccuracy: 'প্রথম চেষ্টায় সঠিকতা',
      delayedRecall: 'বিলম্বিত পুনরালোচনা',
      addedToReview: 'রিভিউ তালিকায় যুক্ত হয়েছে',
      completeWord: 'সম্পন্ন',
      nextPrefix: 'পরবর্তী:',
      goToReview: 'রিভিউ পেজে যান',
      revisitLesson: 'পাঠ আবার দেখুন',
      studyGuideHeading: 'বাংলায় সংক্ষিপ্ত সারসংক্ষেপ',
    },
    coding: {
      exampleInput: 'উদাহরণ ইনপুট',
      expectedReturn: 'প্রত্যাশিত রিটার্ন',
      resetStarter: 'স্টার্টার কোড রিসেট করুন',
      runTests: 'টেস্ট চালান',
      getHint: 'হিন্ট নিন',
      nextHint: (curr, total) => `পরবর্তী হিন্ট (${curr}/${total})`,
      allHintsShown: 'সব হিন্ট দেখানো হয়েছে',
      showSolution: 'সমাধান দেখুন',
      confirmSolutionMsg:
        'আগে অন্তত একটি হিন্ট চেষ্টা করুন। এখনই রেফারেন্স সমাধান দেখতে চান?',
      keepTrying: 'আবার চেষ্টা করি',
      revealSolution: 'সমাধান দেখান',
      guidedHints: (curr, total) => `ধাপে ধাপে হিন্ট (${curr} / ${total})`,
      referenceSolution: 'রেফারেন্স সমাধান',
      copyIntoEditor: 'এডিটরে কপি করুন',
      syntaxIssue: 'সিনট্যাক্স বা ফাংশন সিগনেচার সমস্যা',
      allTestsPassed: (total) => `সব ${total}টি টেস্ট পাস করেছে`,
      someTestsPassed: (passed, total) => `${total}টির মধ্যে ${passed}টি টেস্ট পাস করেছে`,
      deterministicRunner: 'ডিটারমিনিস্টিক টেস্ট রানার',
      passed: 'পাস',
      failed: 'ফেল',
      expectedWord: 'প্রত্যাশিত',
      gotWord: 'পাওয়া গেছে',
      hiddenEdgeFail:
        'লুকানো এজ-কেস টেস্ট ফেল করেছে। বাউন্ডারি কন্ডিশন ও নেগেটিভ মান আবার যাচাই করুন।',
    },
    visualizer: {
      eyebrow: 'PCC-CS301 · ইন্টারঅ্যাক্টিভ ড্রাই-রান ভিজ্যুয়ালাইজার',
      title: 'প্রতিটি ধাপে কোড কীভাবে চলে তা দেখুন',
      subtitle:
        'চারটি ইউনিটের Array, Stack, Circular Queue, Linked List, BST, Sorting, Hashing এবং BFS Graph ধাপে ধাপে ট্রেস করুন।',
      unitFilters: [
        { id: 0, label: 'সব ইউনিট' },
        { id: 1, label: 'ইউনিট ১ · Searching' },
        { id: 2, label: 'ইউনিট ২ · Stack ও Queue' },
        { id: 3, label: 'ইউনিট ৩ · List ও Tree' },
        { id: 4, label: 'ইউনিট ৪ · Sort, Hash ও Graph' },
      ],
      previous: 'আগের ধাপ',
      nextStep: 'পরের ধাপ',
      play: 'চালান',
      pause: 'থামান',
      reset: 'রিসেট',
      stepOf: (curr, total) => `ধাপ ${curr} / ${total}`,
      keyboardHint: 'বাম / ডান অ্যারো কী বা উপরের বোতাম ব্যবহার করুন',
      syncedCodeCaption: (line) => `সিঙ্ক্রোনাইজড C কোড · সক্রিয় লাইন ${line}`,
      currentVariables: 'বর্তমান ভেরিয়েবলসমূহ',
      outputSoFar: 'এখন পর্যন্ত আউটপুট',
      noOutputYet: '(এখনও কোনো আউটপুট নেই)',
      traceTable: 'এক্সিকিউশন ট্রেস টেবিল',
      recordedRows: (count) => `${count}টি ধাপ রেকর্ড হয়েছে`,
      stepForwardPrompt: 'অ্যালগরিদমের মান দেখতে পরের ধাপে এগোন।',
      slotPrefix: 'স্লট',
    },
    mentor: {
      tabContext: 'কোড ও পরিভাষা',
      tabTutor: 'মেন্টরকে জিজ্ঞাসা করুন',
      cSyntaxReminder: 'C সিনট্যাক্স স্মরণিকা',
      syntaxRule1: 'arr[0] প্রথম উপাদান এবং arr[n - 1] শেষ উপাদান নির্দেশ করে।',
      syntaxRule2:
        'for (int i = 0; i < n; i++) বাউন্ডের বাইরে না গিয়ে প্রতিটি বৈধ ইনডেক্স ভিজিট করে।',
      syntaxRule3: 'প্রতিটি স্টেটমেন্টের শেষে সেমিকোলন (;) দিন এবং একটি int রিটার্ন করুন।',
      lessonRefCode: 'পাঠের রেফারেন্স কোড',
      keyTermsTitle: 'এই পাঠের মূল পরিভাষা',
      contextualMentor: 'প্রাসঙ্গিক এআই মেন্টর',
      groundedPrefix: 'বর্তমান ধাপের সাথে যুক্ত (',
      groundedSuffix: ')। সরাসরি উত্তর না দিয়ে বাংলায় ধাপে ধাপে সাহায্য করবে।',
      explainSimpler: 'আরও সহজভাবে বোঝান',
      giveHint: (level) => `হিন্ট দিন (স্তর ${level})`,
      whyWrong: 'আমার উত্তর ভুল হলো কেন?',
      askPlaceholder: 'এই ধাপ সম্পর্কে বাংলায় বা ইংরেজিতে প্রশ্ন করুন...',
      preparing: 'এই ধাপের ব্যাখ্যা তৈরি হচ্ছে...',
      builtInHint: 'পাঠের নিজস্ব হিন্ট:',
      likelyMixup: 'সম্ভাব্য বিভ্রান্তি:',
      nextHint: 'পরবর্তী হিন্ট:',
      openLoopsRefresher: 'Loops রিফ্রেশার খুলুন',
      openVisualizer: 'ভিজ্যুয়ালাইজার খুলুন',
      networkError: 'মেন্টর সার্ভিসে সংযোগে সমস্যা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।',
      unavailableError: 'এই মুহূর্তে এআই মেন্টর উপলব্ধ নয়।',
      actionLabels: {
        TRY_AGAIN: 'পরবর্তী পরামর্শ: আবার উত্তর দেওয়ার চেষ্টা করুন',
        SHOW_SMALLER_EXAMPLE: 'পরবর্তী পরামর্শ: ছোট উদাহরণটি দেখুন',
        GIVE_HINT: 'পরবর্তী পরামর্শ: উপরের হিন্টটি ব্যবহার করুন',
        START_DRY_RUN: 'পরবর্তী পরামর্শ: ড্রাই-রান ভিজ্যুয়ালাইজার খুলুন',
        CONTINUE_LESSON: 'পরবর্তী পরামর্শ: প্রস্তুত হলে পরবর্তী ধাপে যান',
        REVIEW_PREREQUISITE: 'পরবর্তী পরামর্শ: C Loops রিফ্রেশার দেখে নিন',
      },
    },
    review: {
      eyebrow: 'PCC-CS301 · বিলম্বিত পুনরালোচনা ও অগ্রগতি',
      title: 'রিভিউ ও অগ্রগতি',
      subtitle:
        'আসল ব্যাখ্যা না দেখেই ইউনিট ১–৪ এর মূল ধারণাগুলো সংক্ষিপ্ত প্রশ্নের মাধ্যমে যাচাই করুন।',
      learningSignals: 'শেখার সূচকসমূহ',
      lessonsFinished: 'সম্পন্ন পাঠ',
      firstAttemptAccuracy: 'প্রথম চেষ্টায় সঠিকতা',
      retryRecoveries: 'দ্বিতীয় চেষ্টায় সফল',
      exercisesSolved: 'কোডিং সমাধান',
      recallAccuracy: 'রিকল সঠিকতা',
      hintsRequested: 'ব্যবহৃত হিন্ট',
      dueTab: (count) => `সম্পন্ন পাঠের বাকি রিভিউ (${count})`,
      allTab: (count) => `সব সিলেবাস রিকল প্রশ্ন (${count})`,
      nothingOverdue: 'এই মুহূর্তে কোনো রিভিউ বাকি নেই',
      nothingOverdueDesc:
        'ইউনিট ১–৪ এর পাঠ শেষ করে রিকল প্রশ্ন আনলক করুন, অথবা যেকোনো সময় "সব সিলেবাস রিকল প্রশ্ন" ট্যাবে অনুশীলন করুন।',
      practiceAllBtn: 'সব প্রশ্ন অনুশীলন করুন',
      recalledPreviously: 'আগে সঠিকভাবে মনে ছিল',
      needsAnotherPass: 'আরেকবার দেখা প্রয়োজন',
      checkRecall: 'উত্তর যাচাই করুন',
      revisitLessonPrefix: 'পাঠ দেখুন:',
      recalledAccurately: 'সঠিকভাবে মনে আছে',
      worthRevisiting: 'আরেকবার ঝালিয়ে নেওয়া ভালো',
      savedProgressTitle: 'সংরক্ষিত লোকাল অগ্রগতি',
      savedProgressDesc:
        'আপনার অগ্রগতি, কোড ড্রাফট এবং রিভিউ রেকর্ড এই ব্রাউজারে স্বয়ংক্রিয়ভাবে সংরক্ষিত থাকে।',
      resetProgress: 'অগ্রগতি রিসেট করুন',
      confirmClearQuestion: 'সংরক্ষিত সব অগ্রগতি মুছে ফেলবেন?',
      cancel: 'বাতিল',
      confirmReset: 'রিসেট নিশ্চিত করুন',
    },
    achievements: {
      eyebrow: 'PCC-CS301 · দক্ষতার ব্যাজ ও প্রতিদিনের ধারা',
      title: 'ব্যাজ ও অর্জন',
      subtitle:
        'সিলেবাসের পাঠ সম্পন্ন করে, প্রতিদিনের অধ্যবসায়ের ধারা বজায় রেখে এবং প্রতিটি ডেটা স্ট্রাকচারে দক্ষতা অর্জন করে ব্যাজ সংগ্রহ করুন।',
      currentStreak: 'বর্তমান ধারা',
      longestStreak: 'সর্বোচ্চ ধারা',
      badgesEarned: 'অর্জিত ব্যাজ',
      activeDays: 'সক্রিয় অনুশীলন দিন',
      daySingular: 'দিন',
      dayPlural: 'দিন',
      last7DaysLabel: 'গত ৭ দিনের অনুশীলন',
      activeTodayLabel: 'আজ অনুশীলন হয়েছে',
      practiceTodayPrompt: 'ধারা বজায় রাখতে আজ যেকোনো একটি ধাপ সমাধান করুন',
      filterAll: 'সব ব্যাজ',
      categories: {
        lessons: 'পাঠের মাইলফলক',
        streaks: 'ধারাবাহিকতা',
        data_structures: 'ডেটা স্ট্রাকচার',
        mastery: 'অনুশীলন দক্ষতা',
      },
      earnedStatus: 'অর্জিত',
      lockedStatus: 'চলমান',
      continueToUnlock: 'পাঠে যান',
      openReviewToUnlock: 'রিভিউ অনুশীলন করুন',
      dashboardSectionTitle: 'ব্যাজ ও ধারাবাহিকতা',
      viewAllBtn: 'সব অর্জন দেখুন',
      nextMilestoneLabel: 'পরবর্তী নিকটতম ব্যাজ',
      allEarnedNote: 'PCC-CS301-এর প্রতিটি ব্যাজ অর্জিত হয়েছে — অসাধারণ!',
      toastEyebrow: 'নতুন ব্যাজ অর্জিত',
      toastViewAll: 'ব্যাজ দেখুন',
      toastDismiss: 'বন্ধ করুন',
    },
    progressHub: {
      reviewSubtab: 'রিভিউ তালিকা',
      achievementsSubtab: 'ব্যাজ ও ধারা',
    },
    pyq: {
      eyebrow: 'MAKAUT PCC-CS301 · বিগত বছরের প্রশ্ন (২০০৭–২০২২)',
      title: 'MAKAUT PYQ পরীক্ষা প্রস্তুতি',
      subtitle:
        'আপলোড করা MAKAUT Organizer থেকে গ্রুপ A, B ও C-এর আসল প্রশ্ন অনুশীলন করুন, পুনরাবৃত্তির হার দেখুন, বইয়ের ভুল উত্তর ধরুন এবং AI-এর মাধ্যমে ধাপে ধাপে মূল্যায়ন পান।',
      statMastered: 'আয়ত্ত PYQ',
      statHighYield: 'হাই-ইল্ড সম্পন্ন',
      statGroupAAcc: 'গ্রুপ A সঠিকতা',
      statMisprints: 'সংশোধিত ভুল উত্তর',
      pdfSourcesLabel: 'মূল রেফারেন্স PDF:',
      highYieldTitle: 'সবচেয়ে বেশি পুনরাবৃত্তি হওয়া টপিক ও দখল',
      highYieldSubtitle: 'MAKAUT পরীক্ষায় আসার সংখ্যা অনুযায়ী সাজানো (ফিল্টার করতে ক্লিক করুন)',
      showHighYield: 'রিপিট ট্র্যাকার দেখুন',
      hideHighYield: 'রিপিট ট্র্যাকার লুকান',
      appearancesLabel: (count) => `${count}টি পরীক্ষায় এসেছে`,
      repeatedTimes: (count) => `${count} বার এসেছে`,
      marksShort: (marks) => `${marks} নম্বর`,
      groupAll: 'সব গ্রুপ',
      groupA: 'গ্রুপ A · ১ নম্বর',
      groupB: 'গ্রুপ B · ৫ নম্বর',
      groupC: 'গ্রুপ C · ১৫ নম্বর',
      allYears: 'সব বছর',
      highYieldToggle: 'হাই-ইল্ড (৪+ বার)',
      misprintToggle: 'বইয়ের ভুল সংশোধন',
      searchPlaceholder: 'টপিক, বছর বা কীওয়ার্ড খুঁজুন...',
      resetFilters: 'ফিল্টার রিসেট',
      matchingCount: (count) => `${count}টি প্রশ্ন`,
      emptyFilterTitle: 'এই ফিল্টারে কোনো PYQ পাওয়া যায়নি',
      emptyFilterDesc: 'আরও প্রশ্ন দেখতে গ্রুপ, ইউনিট, বছর বা সার্চ শব্দ পরিবর্তন করুন।',
      backToList: 'প্রশ্ন তালিকায় ফিরুন',
      misprintGuardTitle: 'Exam Misprint Guard — Organizer বইয়ের ভুল উত্তর সংশোধন',
      misprintPrinted: 'বইয়ে ছাপা ভুল উত্তর:',
      misprintVerified: 'যাচাইকৃত সঠিক উত্তর:',
      checkMcqBtn: 'MCQ উত্তর যাচাই করুন',
      correctMcq: 'সঠিক — আয়ত্ত হিসেবে চিহ্নিত হয়েছে',
      incorrectMcq: 'ঠিক হয়নি — রিভিশনের জন্য চিহ্নিত',
      yourAnswerLabel: 'আপনার লিখিত পরীক্ষার উত্তর (ধাপ, ট্রেস বা C কোড)',
      answerPlaceholder:
        'এখানে আপনার ব্যাখ্যা, সূত্রের ধাপ, ড্রাই-রান বা C কোড লিখুন, তারপর MAKAUT নম্বর বিভাজন অনুযায়ী মূল্যায়ন পেতে "AI দিয়ে যাচাই" ক্লিক করুন...',
      charCount: (curr, max) => `${curr} / ${max} অক্ষর`,
      gradeAiBtn: 'AI দিয়ে যাচাই করুন',
      explainAiBtn: 'AI ধাপে ধাপে ব্যাখ্যা',
      gradingBusy: 'MAKAUT নম্বর বিভাজন অনুযায়ী উত্তর যাচাই হচ্ছে...',
      explainingBusy: 'বাংলায় ধাপে ধাপে সমাধান তৈরি হচ্ছে...',
      aiResultHeading: 'AI রুব্রিক মূল্যায়ন',
      aiWalkthroughHeading: 'AI ধাপে ধাপে পরীক্ষার ব্যাখ্যা',
      aiStrengths: 'ভালো দিক / মূল নম্বরদায়ক পয়েন্ট',
      aiMissing: 'বাদ পড়া রুব্রিক পয়েন্ট',
      aiPitfalls: 'পরীক্ষায় যে ভুল এড়িয়ে চলবেন',
      aiStepFeedback: 'ধাপে ধাপে মতামত',
      aiOutline: 'পরীক্ষায় পূর্ণ নম্বর পাওয়ার রূপরেখা',
      aiExamTip: 'MAKAUT পরীক্ষার টিপ',
      verdicts: {
        excellent: 'পরীক্ষার জন্য প্রস্তুত',
        good: 'ভালো উত্তর',
        partial: 'আংশিক নম্বর',
        needs_work: 'আরও অনুশীলন প্রয়োজন',
        explanation: 'ধাপে ধাপে ব্যাখ্যা',
      },
      showModelSolution: 'মডেল সমাধান ও নম্বর বিভাজন দেখুন',
      hideModelSolution: 'মডেল সমাধান লুকান',
      modelSolutionHeading: 'যাচাইকৃত মডেল সমাধান',
      workedStepsHeading: 'ধাপে ধাপে বিশ্লেষণ',
      rubricHeading: 'নম্বর বিভাজন চেকলিস্ট',
      cSolutionHeading: 'রেফারেন্স C কোড',
      markMasteredBtn: 'আয়ত্ত হিসেবে চিহ্নিত করুন',
      flagRevisionBtn: 'রিভিশনের জন্য রাখুন',
      masteredLabel: 'আয়ত্ত',
      needsReviewLabel: 'রিভিশন প্রয়োজন',
      unseenLabel: 'বাকি আছে',
      reviseConceptHeading: 'মূল ধারণা ঝালিয়ে নিন',
      openLessonBtn: 'সিলেবাস পাঠ খুলুন',
      openVisualizerBtn: 'ভিজ্যুয়ালাইজার খুলুন',
      lessonStripTitle: 'এই পাঠের MAKAUT বিগত বছরের প্রশ্ন',
      lessonStripSubtitle: 'এই টপিকের সরাসরি পরীক্ষায় আসা প্রশ্নগুলো অনুশীলন করুন।',
      practicePyqBtn: 'PYQ অনুশীলন',
      dashboardCardTitle: 'MAKAUT PYQ পরীক্ষা প্রস্তুতি',
      dashboardCardBtn: 'PYQ প্রস্তুতি খুলুন',
      dashboardMisprintNote: (count) => `Organizer বইয়ের ${count}টি যাচাইকৃত ভুল উত্তর সংশোধিত`,
    },
    stageLabels: {
      Connect: 'সংযোগ',
      Explain: 'ব্যাখ্যা',
      Demonstrate: 'উদাহরণ',
      Predict: 'অনুমান',
      Trace: 'ড্রাই-রান',
      Practice: 'অনুশীলন',
      Checkpoint: 'চেকপয়েন্ট',
      Refresher: 'রিফ্রেশার',
      Check: 'যাচাই',
      Ready: 'প্রস্তুত',
    },
  },

  hinglish: {
    nav: {
      dashboard: 'Dashboard',
      path: 'Syllabus',
      visualizer: 'Visualizer',
      pyq: 'PYQ Prep',
      progress: 'Progress',
      review: 'Review',
      achievements: 'Badges',
      startLesson: 'Lesson Shuru Karo',
      continueLesson: 'Aage Padho',
      languageLabel: 'Language',
    },
    footer: {
      left: 'DSA Mentor · PCC-CS301 Data Structure & Algorithm (C)',
      right: 'Predict · Dry-Run · Code · Revise',
    },
    status: {
      completed: 'Complete',
      in_progress: 'Chal raha hai',
      needs_review: 'Revise karo',
      not_started: 'Shuru nahi hua',
    },
    units: {
      unitWord: 'Unit',
      hoursShort: 'hrs',
      hoursLong: 'Hours',
      lessonsWord: 'lessons',
      interactiveLessons: 'interactive lessons',
      stepsWord: 'steps',
      minWord: 'min',
      allUnits: 'Saare Units',
      refresher: 'Prerequisite Refresher',
    },
    dashboard: {
      heroTitle: 'Concept samjho. Khud dry-run karo. Confidence se C code likho.',
      heroSubtitle:
        'PCC-CS301 syllabus ke chaaron units C mein step-by-step seekho — asymptotic analysis aur searching se lekar stacks, queues, linked lists, trees, sorting, hashing aur graphs tak.',
      continueLabel: 'Jahan chhoda tha wahin se shuru karo',
      upNextLabel: 'Syllabus mein agla lesson',
      startLessonBtn: 'Lesson shuru karo',
      resumeLessonBtn: 'Wahin se resume karo',
      fullSyllabusBtn: 'Poora syllabus dekho',
      unitWiseProgress: 'Unit-wise progress',
      lessonsCompletedOf: (done, total, pct) =>
        `${total} mein se ${done} lessons complete (${pct}%)`,
      stepOf: (curr, total) => `Step ${curr} / ${total}`,
      interactiveStepsCount: (count) => `${count} interactive steps`,
      metricFirstAttempt: 'First-attempt accuracy',
      metricRecovered: 'Retry mein sahi',
      metricExercises: 'C exercises solved',
      metricDueRecall: 'Pending recall',
      openVisualizer: 'Dry-Run Visualizer kholo',
      reviewConcepts: 'Ye concepts revise karo',
      openReview: 'Review kholo',
      noReviewTitle: 'Abhi koi pending recall check nahi hai',
      noReviewDesc:
        'Jaise hi aap Units 1–4 ke lessons complete karoge, short recall questions yahan dikhenge taaki concepts exam tak yaad rahein.',
      loopsRefresherLink: 'Pehle C for-loop refresher dekhna hai?',
      fromLesson: 'Lesson:',
      practiceBtn: 'Practice karo',
      recentActivity: 'Recent activity',
      noActivity: 'Aapke recent answers, dry runs aur completed lessons yahan dikhenge.',
    },
    path: {
      pageTitle: 'Data Structure & Algorithm — Unit-wise Syllabus Path',
      pageSubtitle:
        'PCC-CS301 ke chaaron units step-by-step explanations, prediction checks, dry-run visualizers, C coding exercises aur recall questions ke saath ready hain.',
      prerequisites: 'Prerequisites (Pehle kya aana chahiye)',
      objectives: 'Course Objectives',
      allUnitsCount: (count) => `Saare Units (${count})`,
      completedCount: (done, total, pct) => `${done} / ${total} complete (${pct}%)`,
      tracePrefix: 'Trace karo:',
      stepsDone: (done, total) => `${done} / ${total} steps done`,
      startBtn: 'Start karo',
      resumeBtn: 'Resume karo',
      reviewLessonBtn: 'Phir se dekho',
      refresherEyebrow: 'Prerequisite Refresher · CS 201 C Warmup',
      openRefresherBtn: 'Refresher kholo',
      creditsLabel: 'Credits',
      totalHoursLabel: 'Total Hours',
    },
    lesson: {
      backToPath: 'Syllabus Path par wapas jao',
      learningPath: 'Syllabus Path',
      lessonNumber: (seq) => `Lesson ${seq}`,
      stepIndicator: (curr, total) => `Step ${curr} / ${total}`,
      connectionPrefix: 'Pichle topic se link:',
      keyIdea: 'Main takeaway',
      cExample: 'C code example',
      checkAnswer: 'Answer check karo',
      needHint: 'Hint chahiye?',
      hintBtn: 'Hint',
      hintPrefix: 'Hint:',
      showSmaller: 'Chhota example dekho',
      hideSmaller: 'Chhota example chhupao',
      correctReasoning: 'Bilkul sahi logic',
      notQuiteModel: 'Thoda miss ho gaya — mental model ek baar phir dekho',
      correctShort: 'Sahi jawab',
      notQuiteShort: 'Abhi sahi nahi hai',
      commonMixup: 'Common confusion:',
      loopsFuzzyPrompt: 'Loops thode confusing lag rahe hain? 3-minute ka refresher kar lo.',
      openLoopsRefresher: 'For Loops Refresher kholo',
      dryRunReady: 'Dry-run dekh liya — jab ready ho tab aage badho.',
      dryRunLocked: (visited, required) =>
        `Continue unlock karne ke liye kam se kam ${required} states trace karo (${visited} / ${required} dekhe).`,
      previous: 'Pichla step',
      skipForNow: 'Abhi skip karo',
      continueBtn: 'Aage badho',
      completeLessonBtn: 'Lesson complete karo',
      completedBadge: 'Lesson complete ho gaya',
      finishedReviewBadge: 'Lesson khatam · Revision ke liye marked',
      objectiveCovered: 'Topic cover hua:',
      stepsCompleted: 'Steps complete',
      firstAttemptAccuracy: 'First-attempt accuracy',
      delayedRecall: 'Delayed recall',
      addedToReview: 'Review queue mein add ho gaya',
      completeWord: 'Complete',
      nextPrefix: 'Agla:',
      goToReview: 'Review Queue kholo',
      revisitLesson: 'Lesson phir se dekho',
      studyGuideHeading: 'Hinglish Quick Summary',
    },
    coding: {
      exampleInput: 'Example input',
      expectedReturn: 'Expected output',
      resetStarter: 'Starter code reset karo',
      runTests: 'Tests chalao',
      getHint: 'Hint lo',
      nextHint: (curr, total) => `Agla hint (${curr}/${total})`,
      allHintsShown: 'Saare hints dikh gaye',
      showSolution: 'Solution dekho',
      confirmSolutionMsg:
        'Agar abhi tak hint try nahi kiya toh pehle ek hint dekh lo. Kya abhi reference solution dikhayein?',
      keepTrying: 'Khud try karunga',
      revealSolution: 'Solution dikhao',
      guidedHints: (curr, total) => `Step-by-step hints (${curr} / ${total})`,
      referenceSolution: 'Reference solution',
      copyIntoEditor: 'Editor mein copy karo',
      syntaxIssue: 'Syntax ya function signature mein error hai',
      allTestsPassed: (total) => `Saare ${total} tests pass ho gaye`,
      someTestsPassed: (passed, total) => `${total} mein se ${passed} tests pass hue`,
      deterministicRunner: 'Deterministic test runner',
      passed: 'Passed',
      failed: 'Failed',
      expectedWord: 'Expected',
      gotWord: 'Mila',
      hiddenEdgeFail:
        'Hidden edge-case test fail hua. Boundary conditions aur negative numbers check karo.',
    },
    visualizer: {
      eyebrow: 'PCC-CS301 · Interactive Dry-Run Visualizer',
      title: 'Code ko ek-ek step chalte hue dekho',
      subtitle:
        'Chaaron syllabus units ke arrays, stacks, circular queues, linked lists, BST, sorting, hashing aur BFS graphs ko step-by-step trace karo.',
      unitFilters: [
        { id: 0, label: 'Saare Units' },
        { id: 1, label: 'Unit 1 · Searching' },
        { id: 2, label: 'Unit 2 · Stacks & Queues' },
        { id: 3, label: 'Unit 3 · Lists & Trees' },
        { id: 4, label: 'Unit 4 · Sort, Hash & Graph' },
      ],
      previous: 'Pichla',
      nextStep: 'Agla step',
      play: 'Play',
      pause: 'Pause',
      reset: 'Reset',
      stepOf: (curr, total) => `Step ${curr} / ${total}`,
      keyboardHint: 'Left / Right arrow keys ya upar ke buttons use karo',
      syncedCodeCaption: (line) => `Synced C code · Active line ${line}`,
      currentVariables: 'Current variables',
      outputSoFar: 'Ab tak ka output',
      noOutputYet: '(abhi koi output nahi)',
      traceTable: 'Execution trace table',
      recordedRows: (count) => `${count} ${count === 1 ? 'row' : 'rows'} record hue`,
      stepForwardPrompt: 'Algorithm ke values dekhne ke liye aage step karo.',
      slotPrefix: 'Slot',
    },
    mentor: {
      tabContext: 'Code & Terms',
      tabTutor: 'Mentor se poocho',
      cSyntaxReminder: 'C syntax reminder',
      syntaxRule1: 'arr[0] pehla element deta hai; arr[n - 1] aakhiri element deta hai.',
      syntaxRule2:
        'for (int i = 0; i < n; i++) out-of-bounds gaye bina har valid index visit karta hai.',
      syntaxRule3: 'Har statement ke end mein semicolon (;) lagao aur ek int return karo.',
      lessonRefCode: 'Lesson reference code',
      keyTermsTitle: 'Is lesson ke key terms',
      contextualMentor: 'Contextual AI Mentor',
      groundedPrefix: 'Is step ke context par based (',
      groundedSuffix: '). Seedha answer spoil kiye bina Hinglish mein guide karega.',
      explainSimpler: 'Aur simple samjhao',
      giveHint: (level) => `Hint do (level ${level})`,
      whyWrong: 'Mera answer galat kyun tha?',
      askPlaceholder: 'Is step ke baare mein poochho...',
      preparing: 'Is step ka explanation ready ho raha hai...',
      builtInHint: 'Lesson ka built-in hint:',
      likelyMixup: 'Possible confusion:',
      nextHint: 'Agla hint:',
      openLoopsRefresher: 'Loops Refresher kholo',
      openVisualizer: 'Visualizer kholo',
      networkError: 'Mentor service se connect nahi ho paya. Thodi der baad try karo.',
      unavailableError: 'Abhi AI mentor available nahi hai.',
      actionLabels: {
        TRY_AGAIN: 'Agla suggestion: Ek baar phir answer try karo',
        SHOW_SMALLER_EXAMPLE: 'Agla suggestion: Chhota example dekho',
        GIVE_HINT: 'Agla suggestion: Upar wala hint use karo',
        START_DRY_RUN: 'Agla suggestion: Dry-run visualizer kholo',
        CONTINUE_LESSON: 'Agla suggestion: Ready ho toh aage badho',
        REVIEW_PREREQUISITE: 'Agla suggestion: C loops refresher dekh lo',
      },
    },
    review: {
      eyebrow: 'PCC-CS301 · Delayed Recall & Understanding Signals',
      title: 'Review & Progress',
      subtitle:
        'Purane explanations dekhe bina Units 1–4 ke concepts short recall checks se test karo taaki pakka samajh check ho sake.',
      learningSignals: 'Learning signals',
      lessonsFinished: 'Lessons complete',
      firstAttemptAccuracy: 'First-attempt accuracy',
      retryRecoveries: 'Retry recoveries',
      exercisesSolved: 'Exercises solved',
      recallAccuracy: 'Recall accuracy',
      hintsRequested: 'Hints liye',
      dueTab: (count) => `Completed lessons ke due checks (${count})`,
      allTab: (count) => `Saare syllabus recall checks (${count})`,
      nothingOverdue: 'Abhi koi review overdue nahi hai',
      nothingOverdueDesc:
        'Units 1–4 ke lessons complete karke recall checks unlock karo, ya kabhi bhi "Saare syllabus recall checks" par switch karke practice karo.',
      practiceAllBtn: 'Saare checks practice karo',
      recalledPreviously: 'Pehle sahi yaad tha',
      needsAnotherPass: 'Ek baar aur dekho',
      checkRecall: 'Recall check karo',
      revisitLessonPrefix: 'Lesson dekho:',
      recalledAccurately: 'Bilkul sahi yaad raha',
      worthRevisiting: 'Ek baar phir revise kar lo',
      savedProgressTitle: 'Saved local progress',
      savedProgressDesc:
        'Aapka progress, code drafts aur recall checks is browser mein auto-save hote hain.',
      resetProgress: 'Progress reset karo',
      confirmClearQuestion: 'Saara saved progress clear kar dein?',
      cancel: 'Cancel',
      confirmReset: 'Reset confirm karo',
    },
    achievements: {
      eyebrow: 'PCC-CS301 · Mastery Badges & Study Streaks',
      title: 'Badges & Achievements',
      subtitle:
        'Lessons complete karke, rozana streak banaye rakh kar, aur har core data structure master karke badges unlock karo.',
      currentStreak: 'Current streak',
      longestStreak: 'Longest streak',
      badgesEarned: 'Badges unlock hue',
      activeDays: 'Active study din',
      daySingular: 'din',
      dayPlural: 'din',
      last7DaysLabel: 'Pichle 7 din ki activity',
      activeTodayLabel: 'Aaj practice hui',
      practiceTodayPrompt: 'Streak aage badhane ke liye aaj ek step solve karo',
      filterAll: 'Saare badges',
      categories: {
        lessons: 'Lesson Milestones',
        streaks: 'Streaks',
        data_structures: 'Data Structures',
        mastery: 'Practice Craft',
      },
      earnedStatus: 'Unlocked',
      lockedStatus: 'Progress mein',
      continueToUnlock: 'Lesson kholo',
      openReviewToUnlock: 'Review practice karo',
      dashboardSectionTitle: 'Badges & streaks',
      viewAllBtn: 'Saare badges dekho',
      nextMilestoneLabel: 'Sabse qareeb agla badge',
      allEarnedNote: 'PCC-CS301 ke saare badges unlock ho gaye — zabardast!',
      toastEyebrow: 'Naya badge unlock hua',
      toastViewAll: 'Badges dekho',
      toastDismiss: 'Band karo',
    },
    progressHub: {
      reviewSubtab: 'Review Queue',
      achievementsSubtab: 'Badges & Streaks',
    },
    pyq: {
      eyebrow: 'MAKAUT PCC-CS301 · Past Year Questions (2007–2022)',
      title: 'MAKAUT PYQ Exam Prep',
      subtitle:
        'Uploaded MAKAUT Organizers se asli Group A, B aur C questions practice karo, high-yield repeats track karo, book ke galat answers pakdo aur AI se step-by-step grading lo.',
      statMastered: 'PYQs mastered',
      statHighYield: 'High-yield mastered',
      statGroupAAcc: 'Group A accuracy',
      statMisprints: 'Misprints reviewed',
      pdfSourcesLabel: 'Reference PDFs:',
      highYieldTitle: 'High-yield repeat frequency & mastery',
      highYieldSubtitle: 'MAKAUT exam appearances ke hisaab se ranked (filter karne ke liye click karo)',
      showHighYield: 'Repeat tracker dikhao',
      hideHighYield: 'Repeat tracker chhupao',
      appearancesLabel: (count) => `${count} exam years`,
      repeatedTimes: (count) => `${count}× repeat`,
      marksShort: (marks) => `${marks}M`,
      groupAll: 'All Groups',
      groupA: 'Group A · 1M',
      groupB: 'Group B · 5M',
      groupC: 'Group C · 15M',
      allYears: 'Saare years',
      highYieldToggle: 'High-yield (4+×)',
      misprintToggle: 'Misprint Guard',
      searchPlaceholder: 'Topic, year ya keyword search karo...',
      resetFilters: 'Filters reset karo',
      matchingCount: (count) => `${count} questions`,
      emptyFilterTitle: 'In filters par koi PYQ nahi mila',
      emptyFilterDesc: 'Matching MAKAUT questions dekhne ke liye group, unit, year ya search clear karo.',
      backToList: 'PYQ list par wapas jao',
      misprintGuardTitle: 'Exam Misprint Guard — Organizer Answer-Key Correction',
      misprintPrinted: 'Organizer mein galat chhapa hai:',
      misprintVerified: 'Sahi verified answer:',
      checkMcqBtn: 'MCQ check karo',
      correctMcq: 'Bilkul sahi — mastered mark ho gaya',
      incorrectMcq: 'Galat — revision ke liye flag kiya gaya',
      yourAnswerLabel: 'Aapka written exam answer (steps, trace ya C code)',
      answerPlaceholder:
        'Apna explanation, formula steps, dry-run trace ya C code yahan likho, phir MAKAUT rubric score paane ke liye "Grade my answer (AI)" click karo...',
      charCount: (curr, max) => `${curr} / ${max} chars`,
      gradeAiBtn: 'Grade my answer (AI)',
      explainAiBtn: 'Step-by-step samjhao (AI)',
      gradingBusy: 'MAKAUT marking scheme ke hisaab se grade ho raha hai...',
      explainingBusy: 'Hinglish mein step-by-step walkthrough ban raha hai...',
      aiResultHeading: 'AI Rubric Evaluation',
      aiWalkthroughHeading: 'AI Step-by-Step Exam Walkthrough',
      aiStrengths: 'Achhe points / Key scoring ideas',
      aiMissing: 'Missing rubric points',
      aiPitfalls: 'Common exam galtiyan jinse bachna hai',
      aiStepFeedback: 'Step-by-step feedback',
      aiOutline: 'Full marks ke liye answer structure',
      aiExamTip: 'MAKAUT exam tip',
      verdicts: {
        excellent: 'Exam-ready',
        good: 'Solid answer',
        partial: 'Partial credit',
        needs_work: 'Revise karo',
        explanation: 'Guided walkthrough',
      },
      showModelSolution: 'Model Solution & Marking Scheme dikhao',
      hideModelSolution: 'Model Solution chhupao',
      modelSolutionHeading: 'Verified Model Solution',
      workedStepsHeading: 'Step-by-step breakdown',
      rubricHeading: 'Marking scheme checklist',
      cSolutionHeading: 'Reference C implementation',
      markMasteredBtn: 'Mastered mark karo',
      flagRevisionBtn: 'Revision ke liye flag karo',
      masteredLabel: 'Mastered',
      needsReviewLabel: 'Revise karo',
      unseenLabel: 'Unattempted',
      reviseConceptHeading: 'Concept revise karo',
      openLessonBtn: 'Syllabus lesson kholo',
      openVisualizerBtn: 'Dry-run visualizer kholo',
      lessonStripTitle: 'Is lesson ke MAKAUT Exam PYQs',
      lessonStripSubtitle: 'Is topic se jude asli university past-year sawal practice karo.',
      practicePyqBtn: 'PYQ practice karo',
      dashboardCardTitle: 'MAKAUT PYQ Exam Prep',
      dashboardCardBtn: 'PYQ Prep kholo',
      dashboardMisprintNote: (count) => `${count} verified Organizer answer-key typos theek kiye gaye`,
    },
    stageLabels: {
      Connect: 'Connect',
      Explain: 'Samjho',
      Demonstrate: 'Example',
      Predict: 'Predict',
      Trace: 'Dry-Run',
      Practice: 'Practice',
      Checkpoint: 'Checkpoint',
      Refresher: 'Refresher',
      Check: 'Check',
      Ready: 'Ready',
    },
  },
};

export function localizeStageLabel(stageLabel: string, lang: AppLanguage): string {
  return UI_STRINGS[lang].stageLabels[stageLabel] ?? stageLabel;
}
