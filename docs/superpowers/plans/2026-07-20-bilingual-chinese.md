# Bilingual Chinese Support Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add full English/Chinese language switching to MPT Academy while preserving the existing English course, stable progress IDs, and browser-language defaulting.

**Architecture:** Add a lightweight locale provider and localized copy/data access layer instead of an external i18n library. Keep stable IDs for modules, lessons, quizzes, badges, and progress records, and switch only user-facing strings by locale. Store the user's manual language choice in `localStorage`, falling back to browser language when no choice exists.

**Tech Stack:** React 19, Vite 8, TypeScript 6, React Router 7, Zustand, Tailwind CSS 4, static TypeScript data files.

## Global Constraints

- Supported locales are exactly `en` and `zh`.
- Locale resolution order is saved `localStorage` preference, then browser language where `zh-*` maps to `zh`, then fallback `en`.
- Do not add an i18n dependency or any new package dependency.
- Do not overwrite or stage the pre-existing uncommitted `package-lock.json` modification unless the user explicitly asks.
- Routes remain unchanged; do not create `/zh/...` route variants.
- Chinese translation style is professional Chinese with English terminology in parentheses for key concepts.
- Keep poker notation, card symbols, formula variables, and common abbreviations stable: `BTN`, `SB`, `BB`, `EV`, `GTO`, `MDF`, `AKs`, `AKo`, suits, ranks, and mathematical symbols.
- Progress data remains shared between languages by preserving IDs such as `module1`, `module1-lesson1`, quiz question IDs, and badge IDs.
- If a localized data lookup is missing, fall back to English for that item rather than breaking the page.
- Validate with `npm run build` and by running the Vite app locally.

---

## File Structure

Create or modify these files:

- Create: `src/i18n/locale.ts`
  - Pure locale helpers: `Locale`, `LOCALES`, `LOCALE_STORAGE_KEY`, `isLocale`, `detectBrowserLocale`, `resolveInitialLocale`.
- Create: `src/i18n/LocaleProvider.tsx`
  - React provider and hooks: `LocaleProvider`, `useLocale`, `useCopy`.
- Create: `src/i18n/copy.ts`
  - Localized UI copy table for navigation, pages, lesson chrome, quiz chrome, tools, progress, range grid, and lesson section labels.
- Modify: `src/main.tsx`
  - Wrap `<App />` with `<LocaleProvider>`.
- Modify: `src/components/layout/Navbar.tsx`
  - Use localized nav labels and render language toggle.
- Create: `src/data/modules.en.ts`
  - English module data moved from `src/data/modules.ts`.
- Create: `src/data/modules.zh.ts`
  - Chinese module data with the same module and lesson IDs.
- Modify: `src/data/modules.ts`
  - Export localized helpers while preserving English fallback exports for non-localized utilities.
- Create: `src/data/quizzes.en.ts`
  - English quiz data moved from `src/data/quizzes.ts`.
- Create: `src/data/quizzes.zh.ts`
  - Chinese quiz data with the same quiz question IDs and answer IDs.
- Modify: `src/data/quizzes.ts`
  - Export localized quiz helpers while preserving English fallback exports.
- Create: `src/data/badges.en.ts`
  - English badge data moved from `src/data/badges.ts`.
- Create: `src/data/badges.zh.ts`
  - Chinese badge data with the same badge IDs.
- Modify: `src/data/badges.ts`
  - Export localized badge helpers and keep `MODULE_BADGES` stable.
- Create: `src/data/levels.ts`
  - Localized level display names keyed by numeric level.
- Modify: `src/types/index.ts`
  - Keep data type definitions stable and loosen `LevelName` to `string` if needed by localized level display names.
- Modify: `src/pages/Landing.tsx`
  - Use localized modules and UI copy.
- Modify: `src/pages/Dashboard.tsx`
  - Use localized modules and UI copy.
- Modify: `src/pages/Lesson.tsx`
  - Use localized module lookup and UI copy.
- Modify: `src/pages/Quiz.tsx`
  - Use localized module lookup, quiz lookup, and UI copy.
- Modify: `src/pages/Tools.tsx`
  - Use localized tool labels, descriptions, quick references, and range-grid instructions.
- Modify: `src/pages/Progress.tsx`
  - Use localized modules, badges, level names, stats, headings, and progress labels.
- Modify: `src/pages/Reference.tsx`
  - Use localized modules and UI copy.
- Modify: `src/components/lessons/LessonContent.tsx`
  - Localize callout labels, section chrome labels, scenario row labels, flop/board labels, and key-point heading.
- Modify: `src/components/quiz/QuizEngine.tsx`
  - Localize quiz engine chrome while keeping scoring and progress logic unchanged.
- Modify: `src/components/tools/PotOddsCalc.tsx`
  - Localize calculator labels and explanatory note.
- Modify: `src/components/tools/EVCalculator.tsx`
  - Localize calculator labels and result copy.
- Modify: `src/components/poker/RangeGrid.tsx`
  - Localize legend labels and selected-hand count.
- Modify: `README.md`
  - Add a short Chinese bilingual-support note.

---

### Task 1: Add locale primitives and provider

**Files:**
- Create: `src/i18n/locale.ts`
- Create: `src/i18n/LocaleProvider.tsx`
- Create: `src/i18n/copy.ts`
- Modify: `src/main.tsx`

**Interfaces:**
- Produces: `type Locale = 'en' | 'zh'`
- Produces: `function resolveInitialLocale(savedLocale: string | null, browserLanguage: string): Locale`
- Produces: `function useLocale(): { locale: Locale; setLocale: (locale: Locale) => void }`
- Produces: `function useCopy(): UiCopy`
- Consumes: no project-specific interfaces from earlier tasks.

- [ ] **Step 1: Create pure locale helpers**

Write `src/i18n/locale.ts`:

```ts
export const LOCALES = ['en', 'zh'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_STORAGE_KEY = 'mpt-poker-locale';

export function isLocale(value: string | null | undefined): value is Locale {
  return value === 'en' || value === 'zh';
}

export function detectBrowserLocale(browserLanguage: string): Locale {
  return browserLanguage.toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

export function resolveInitialLocale(savedLocale: string | null, browserLanguage: string): Locale {
  if (isLocale(savedLocale)) return savedLocale;
  return detectBrowserLocale(browserLanguage);
}
```

- [ ] **Step 2: Create the complete UI copy object shape**

Write `src/i18n/copy.ts` with this initial full shape; later tasks will fill every key as components are wired:

```ts
import type { Locale } from './locale';

export type UiCopy = {
  nav: {
    home: string;
    learn: string;
    tools: string;
    progress: string;
    reference: string;
    switchToEnglish: string;
    switchToChinese: string;
  };
  common: {
    xp: string;
    module: string;
    modules: string;
    lesson: string;
    lessons: string;
    quiz: string;
    completed: string;
    complete: string;
    passed: string;
    done: string;
    start: string;
    review: string;
    continue: string;
    backToModules: string;
    moduleNotFound: string;
  };
  belts: Record<'white' | 'blue' | 'purple' | 'brown' | 'black', string>;
  landing: {
    heroLine1: string;
    heroLine2: string;
    subtitle: string;
    continueLearning: string;
    startLearning: string;
    openTools: string;
    lessonCompleted: (count: number) => string;
    pillars: Array<{ title: string; body: string }>;
    stats: Array<{ value: string; label: string }>;
    foundationEyebrow: string;
    foundationQuote: string;
    foundationAttribution: string;
    theoryBlocks: Array<{ title: string; desc: string }>;
    masterHeading: string;
    masterHeaders: { topic: string; where: string; why: string };
    masterRows: Array<{ topic: string; where: string; why: string }>;
    modulesHeading: string;
    targetHeading: string;
    targetQuote: string;
    targetAttribution: string;
    startModule1: string;
  };
  dashboard: {
    heading: string;
    subheading: string;
    completeLabel: string;
    start: string;
    review: string;
    continue: string;
    retakeQuiz: string;
    takeQuiz: string;
    unlockMessage: (moduleNumber: number) => string;
    lessonsCount: (count: number) => string;
  };
  lesson: {
    modulesBreadcrumb: string;
    quizPassed: string;
    takeModuleQuiz: string;
    unlockQuiz: (count: number) => string;
    minutes: (count: number) => string;
    completed: string;
    keyTerms: string;
    markComplete: (xp: number) => string;
    nextLesson: (title: string) => string;
  };
  lessonContent: {
    callouts: Record<'concept' | 'example' | 'warning' | 'tip' | 'definition' | 'theorem' | 'proof' | 'lemma', string>;
    rememberThis: string;
    flop: string;
    board: string;
    scenario: string;
    scenarioRows: { pot: string; stacks: string; position: string; action: string };
  };
  quiz: {
    moduleNotFound: string;
    finishLessonsFirst: string;
    finishLessonsBody: (count: number) => string;
    remainingLessons: string;
    continueLessons: string;
    comingSoon: string;
    headerTitle: (moduleTitle: string) => string;
    headerSubtitle: (count: number) => string;
    hand: string;
    board: string;
    hint: string;
    staticBoard: string;
    dynamicBoard: string;
    numericPlaceholder: string;
    submitAnswer: string;
    correct: string;
    incorrect: string;
    streakBonus: string;
    correctAnswer: string;
    thisBoardIs: string;
    explanation: string;
    seeResults: string;
    nextQuestion: string;
    correctCount: (correct: number, total: number) => string;
    passed: string;
    notQuite: string;
    perfectScore: string;
    xpSummary: (xp: number) => string;
    completionBonus: (perfect: boolean) => string;
    partialXp: string;
    retryQuiz: string;
    continueLearning: string;
  };
  tools: {
    heading: string;
    subheading: string;
    tabs: Record<'potodds' | 'ev' | 'range', { label: string; desc: string }>;
    rangeBuilder: string;
    rangeBuilderBody: string;
    quickReference: string;
    comboCounts: string;
    betSizeReference: string;
    comboRows: Array<{ label: string; value: string }>;
    betHeaders: { bet: string; reqEq: string; needFold: string; mdf: string };
    potOdds: {
      heading: string;
      potSize: string;
      villainsBet: string;
      mustCall: string;
      totalPot: string;
      requiredEquity: string;
      mdf: string;
      bluffNeedsFolds: string;
      requiredEquityFormula: string;
      mdfFormula: string;
      note: string;
    };
    ev: {
      heading: string;
      equity: string;
      potSize: string;
      callBetAmount: string;
      evCalling: string;
      evFolding: string;
      evAdvantage: string;
      bluffNeedsFold: string;
      positive: string;
      negative: string;
      breakEven: string;
    };
    rangeGrid: {
      pairs: string;
      suited: string;
      offsuit: string;
      selected: string;
      selectedHands: (count: number) => string;
    };
  };
  progress: {
    heading: string;
    stats: { totalXp: string; modulesComplete: string; dayStreak: string; lessonsDone: string };
    levelLine: (level: number, name: string) => string;
    xpToLevel: (current: string, needed: string, level: number) => string;
    maxLevel: string;
    badges: (unlocked: number, total: number) => string;
    unlockedOn: (date: string) => string;
    moduleProgress: string;
    quizScore: string;
    passed: string;
    lessonsProgress: (completed: number, total: number) => string;
    recentXp: string;
    startJourney: string;
    startJourneyBody: string;
    startModule1: string;
  };
  reference: {
    heading: string;
    subheading: string;
    totals: (terms: number, modules: number) => string;
    searchPlaceholder: string;
    allModules: string;
    resultCount: (count: number, search: string) => string;
    noTerms: string;
  };
};

export const UI_COPY: Record<Locale, UiCopy> = {
  en: {
    nav: {
      home: 'Home', learn: 'Learn', tools: 'Tools', progress: 'Progress', reference: '📖 Reference',
      switchToEnglish: 'English', switchToChinese: '中文',
    },
    common: {
      xp: 'XP', module: 'Module', modules: 'Modules', lesson: 'lesson', lessons: 'lessons', quiz: 'Quiz',
      completed: 'Completed', complete: 'Complete', passed: 'Passed', done: 'Done!', start: 'Start', review: 'Review',
      continue: 'Continue', backToModules: '← Back to modules', moduleNotFound: 'Module not found',
    },
    belts: { white: 'white belt', blue: 'blue belt', purple: 'purple belt', brown: 'brown belt', black: 'black belt' },
    landing: {
      heroLine1: 'Think in Ranges.', heroLine2: 'Play the Edges.',
      subtitle: 'An interactive course based on Modern Poker Theory by Michael Acevedo. Start from absolute zero — learn GTO concepts, combinatorics, and exploitative play through 10 progressive modules.',
      continueLearning: 'Continue Learning →', startLearning: 'Start Learning Free →', openTools: '🔧 Open Tools',
      lessonCompleted: count => `✓ ${count} lesson${count !== 1 ? 's' : ''} completed`,
      pillars: [
        { title: 'Range Thinking', body: 'Stop thinking about your hand. Start thinking about distributions, equity, and board interaction.' },
        { title: 'Math Foundations', body: 'Combinatorics, EV, pot odds, and MDF — the formulas that every decision is built on.' },
        { title: 'Exploitative Play', body: 'GTO is your defense. Exploitation is where the money lives. Learn when and how to deviate.' },
      ],
      stats: [
        { value: '50+', label: 'lessons' }, { value: '90+', label: 'quiz questions' }, { value: '10', label: 'modules' }, { value: '200+', label: 'key terms' },
      ],
      foundationEyebrow: 'The intellectual foundation',
      foundationQuote: 'The correct target: Become a solver-literate, range-based, exploit-capable poker decision maker.',
      foundationAttribution: '— distilled from Michael Acevedo\'s Modern Poker Theory (2019, D&B Publishing)',
      theoryBlocks: [
        { title: 'Elements of Theory', desc: 'EV, equity, Nash equilibrium, GTO vs exploitative, MDF, combinatorics, modern software.' },
        { title: 'Preflop Theory & Practice', desc: 'Opening ranges, 3-bet pots, push/fold, stack depth, tournament ICM, bankroll and variance.' },
        { title: 'Postflop Theory & Practice', desc: 'Equity buckets, bet sizing, board textures, c-betting, turn barrels, and river abstract models.' },
      ],
      masterHeading: 'What You\'ll Master',
      masterHeaders: { topic: 'Topic', where: 'Where', why: 'Why it matters' },
      masterRows: [
        { topic: 'Range thinking', where: 'Module 2', why: 'The foundational mental upgrade — stop thinking in hands' },
        { topic: 'Combinatorics & EV', where: 'Module 3', why: 'Every decision is a math problem; learn to calculate it' },
        { topic: 'Position & stack depth', where: 'Module 4', why: 'Context that changes which hands to play and how' },
        { topic: 'Board textures', where: 'Modules 5–6', why: 'Reading the battlefield before you act' },
        { topic: 'Turn & river play', where: 'Module 7', why: 'Where pots are won and lost' },
        { topic: 'Exploitation', where: 'Module 8', why: 'Where the real money is — punishing opponent errors' },
        { topic: 'Solver literacy & study', where: 'Module 9', why: 'How to keep improving beyond this course' },
      ],
      modulesHeading: '10 Modules, Zero to Dangerous', targetHeading: 'The Correct Target',
      targetQuote: 'Become a solver-literate, range-based, exploit-capable poker decision maker.',
      targetAttribution: '— inspired by Michael Acevedo\'s Modern Poker Theory', startModule1: 'Start Module 1 →',
    },
    dashboard: {
      heading: 'Learning Modules', subheading: 'Complete modules in order. Each quiz unlocks the next module.', completeLabel: '✓ Complete',
      start: 'Start', review: 'Review', continue: 'Continue', retakeQuiz: '✓ Retake Quiz', takeQuiz: 'Take Quiz →',
      unlockMessage: moduleNumber => `🔒 Complete Module ${moduleNumber} to unlock`, lessonsCount: count => `${count} lessons`,
    },
    lesson: {
      modulesBreadcrumb: 'Modules', quizPassed: '✓ Quiz Passed', takeModuleQuiz: 'Take Module Quiz →',
      unlockQuiz: count => `Complete all ${count} lessons to unlock quiz`, minutes: count => `~${count} min`, completed: '✓ Completed',
      keyTerms: '📖 Key Terms', markComplete: xp => `✓ Mark Complete (+${xp} XP)`, nextLesson: title => `Next: ${title} →`,
    },
    lessonContent: {
      callouts: { concept: '💡 Key Concept', example: '📝 Example', warning: '⚠️ Watch Out', tip: '✅ Quick Summary', definition: '📐 Definition', theorem: '📜 Theorem', proof: '🔍 Proof', lemma: 'Lemma' },
      rememberThis: '⭐ Remember This', flop: 'Flop', board: 'Board', scenario: '🃏 Scenario',
      scenarioRows: { pot: 'Pot', stacks: 'Stacks', position: 'Position', action: 'Action' },
    },
    quiz: {
      moduleNotFound: 'Module not found', finishLessonsFirst: 'Finish the lessons first!',
      finishLessonsBody: count => `Complete all ${count} lessons before taking the quiz.`, remainingLessons: 'Remaining lessons:', continueLessons: 'Continue Lessons →', comingSoon: 'Quiz coming soon!',
      headerTitle: moduleTitle => `${moduleTitle} — Quiz`, headerSubtitle: count => `${count} questions · Pass with 70%+ to complete the module`,
      hand: 'Hand:', board: 'Board:', hint: 'Hint:', staticBoard: '🪨 Static', dynamicBoard: '🌊 Dynamic', numericPlaceholder: 'Enter your answer', submitAnswer: 'Submit Answer',
      correct: '✓ Correct!', incorrect: '✗ Incorrect', streakBonus: '🔥 Streak bonus!', correctAnswer: 'Correct answer:', thisBoardIs: 'This board is:', explanation: 'Explanation',
      seeResults: 'See Results →', nextQuestion: 'Next Question →', correctCount: (correct, total) => `${correct} / ${total} correct`,
      passed: '✓ Quiz Passed!', notQuite: '✗ Not quite — keep studying!', perfectScore: '🏆 Perfect Score!', xpSummary: xp => `+${xp} XP`,
      completionBonus: perfect => `Includes +50 completion bonus${perfect ? ' + 100 perfect score bonus' : ''}`, partialXp: 'Partial XP earned', retryQuiz: 'Retry Quiz', continueLearning: 'Continue Learning',
    },
    tools: {
      heading: 'Interactive Tools', subheading: 'Practice the math and visualize ranges interactively.',
      tabs: { potodds: { label: '📊 Pot Odds', desc: 'Required equity & MDF' }, ev: { label: '⚖️ EV Calculator', desc: 'Expected value of decisions' }, range: { label: '🎯 Range Grid', desc: '13×13 interactive range builder' } },
      rangeBuilder: 'Range Builder', rangeBuilderBody: 'Click cells to select hands. Click and drag to paint multiple cells. Upper-right = suited, diagonal = pairs, lower-left = offsuit.',
      quickReference: 'Quick Reference', comboCounts: 'Combo Counts', betSizeReference: 'Bet Size Reference',
      comboRows: [
        { label: 'Pocket pair (e.g. AA)', value: '6 combos' }, { label: 'Suited hand (e.g. AKs)', value: '4 combos' }, { label: 'Offsuit hand (e.g. AKo)', value: '12 combos' }, { label: 'AK total (s + o)', value: '16 combos' },
      ],
      betHeaders: { bet: 'Bet', reqEq: 'Req EQ', needFold: 'Need fold', mdf: 'MDF' },
      potOdds: {
        heading: 'Pot Odds Calculator', potSize: 'Pot Size ($)', villainsBet: "Villain's Bet ($)", mustCall: 'You must call:', totalPot: 'Total pot if you call:',
        requiredEquity: 'Required equity to call:', mdf: 'MDF (must continue):', bluffNeedsFolds: "Villain's bluff needs folds:",
        requiredEquityFormula: 'Required equity = Call ÷ (Pot + Bet + Call)', mdfFormula: 'MDF = Pot ÷ (Pot + Bet)',
        note: 'Note: Pot odds asks "can THIS HAND call?" MDF asks "how much of MY RANGE must continue?"',
      },
      ev: {
        heading: 'EV Calculator', equity: 'Your Equity (%)', potSize: 'Pot Size ($)', callBetAmount: 'Your Call/Bet Amount (0 = check/call on last street)',
        evCalling: 'EV of calling/continuing:', evFolding: 'EV of folding:', evAdvantage: 'EV advantage of calling:', bluffNeedsFold: 'If bluffing, need villain to fold:',
        positive: '✓ Calling is +EV', negative: '✗ Calling is -EV (fold is better)', breakEven: '= Break even',
      },
      rangeGrid: { pairs: 'Pairs', suited: 'Suited', offsuit: 'Offsuit', selected: 'Selected', selectedHands: count => `${count} hand${count !== 1 ? 's' : ''} selected` },
    },
    progress: {
      heading: 'Your Progress', stats: { totalXp: 'Total XP', modulesComplete: 'Modules Complete', dayStreak: 'Day Streak', lessonsDone: 'Lessons Done' },
      levelLine: (level, name) => `Level ${level}: ${name}`, xpToLevel: (current, needed, level) => `${current} / ${needed} XP to Level ${level}`, maxLevel: 'Maximum level reached!',
      badges: (unlocked, total) => `Badges (${unlocked}/${total})`, unlockedOn: date => `Unlocked ${date}`, moduleProgress: 'Module Progress', quizScore: 'Quiz:', passed: '✓ Passed',
      lessonsProgress: (completed, total) => `${completed}/${total} lessons`, recentXp: 'Recent XP', startJourney: 'Start your journey!', startJourneyBody: 'Complete your first lesson to start earning XP.', startModule1: 'Start Module 1 →',
    },
    reference: {
      heading: '📖 Reference Glossary', subheading: 'All key terms from the MPT Academy curriculum — searchable and filterable.',
      totals: (terms, modules) => `${terms} terms across ${modules} modules`, searchPlaceholder: 'Search terms or definitions...', allModules: 'All modules',
      resultCount: (count, search) => `${count} result${count !== 1 ? 's' : ''}${search ? ` for "${search}"` : ''}`, noTerms: 'No terms found. Try a different search.',
    },
  },
  zh: {
    nav: { home: '首页', learn: '学习', tools: '工具', progress: '进度', reference: '📖 术语表', switchToEnglish: 'English', switchToChinese: '中文' },
    common: { xp: 'XP', module: '模块', modules: '模块', lesson: '课', lessons: '课', quiz: '测验', completed: '已完成', complete: '完成', passed: '已通过', done: '完成！', start: '开始', review: '复习', continue: '继续', backToModules: '← 返回模块', moduleNotFound: '找不到模块' },
    belts: { white: '白带', blue: '蓝带', purple: '紫带', brown: '棕带', black: '黑带' },
    landing: {
      heroLine1: '用范围思考。', heroLine2: '在边缘取胜。',
      subtitle: '一门基于 Michael Acevedo《Modern Poker Theory》的互动课程。从零开始学习 GTO 概念、组合数学（combinatorics）和剥削型打法（exploitative play），逐步完成 10 个模块。',
      continueLearning: '继续学习 →', startLearning: '免费开始学习 →', openTools: '🔧 打开工具', lessonCompleted: count => `✓ 已完成 ${count} 课`,
      pillars: [
        { title: '范围思维（range thinking）', body: '停止只看自己这手牌，开始思考分布、权益（equity）和牌面互动。' },
        { title: '数学基础', body: '组合数学（combinatorics）、期望值（EV）、底池赔率（pot odds）和最小防守频率（MDF）——每个决策背后的公式。' },
        { title: '剥削型打法（exploitative play）', body: 'GTO 是你的防守基线；剥削才是利润来源。学习何时以及如何偏离基线。' },
      ],
      stats: [{ value: '50+', label: '课程' }, { value: '90+', label: '测验题' }, { value: '10', label: '模块' }, { value: '200+', label: '关键术语' }],
      foundationEyebrow: '理论基础', foundationQuote: '正确目标：成为懂求解器（solver）、以范围为核心、具备剥削能力的扑克决策者。',
      foundationAttribution: '— 提炼自 Michael Acevedo《Modern Poker Theory》（2019，D&B Publishing）',
      theoryBlocks: [
        { title: '理论元素', desc: 'EV、权益（equity）、纳什均衡（Nash equilibrium）、GTO vs 剥削、MDF、组合数学和现代软件。' },
        { title: '翻前理论与实践', desc: '开局范围、3-bet 底池、push/fold、筹码深度、锦标赛 ICM、资金管理和波动。' },
        { title: '翻后理论与实践', desc: '权益桶（equity buckets）、下注尺度、牌面结构、持续下注（c-bet）、转牌二次开火和河牌抽象模型。' },
      ],
      masterHeading: '你将掌握什么', masterHeaders: { topic: '主题', where: '位置', why: '为什么重要' },
      masterRows: [
        { topic: '范围思维（range thinking）', where: '模块 2', why: '最基础的思维升级：停止只按单手牌思考' },
        { topic: '组合数学与 EV', where: '模块 3', why: '每个决策本质上都是数学问题；学会算清楚' },
        { topic: '位置与筹码深度', where: '模块 4', why: '这些上下文决定你该玩哪些牌、如何玩' },
        { topic: '牌面结构', where: '模块 5–6', why: '行动前先读懂战场' },
        { topic: '转牌与河牌打法', where: '模块 7', why: '大底池往往在这里赢下或输掉' },
        { topic: '剥削（exploitation）', where: '模块 8', why: '真正利润来自惩罚对手错误' },
        { topic: '求解器素养与学习系统', where: '模块 9', why: '学会在课程之外持续进步' },
      ],
      modulesHeading: '10 个模块，从零到危险', targetHeading: '正确目标', targetQuote: '成为懂求解器（solver）、以范围为核心、具备剥削能力的扑克决策者。',
      targetAttribution: '— 受 Michael Acevedo《Modern Poker Theory》启发', startModule1: '开始模块 1 →',
    },
    dashboard: { heading: '学习模块', subheading: '按顺序完成模块。每个测验通过后会解锁下一个模块。', completeLabel: '✓ 已完成', start: '开始', review: '复习', continue: '继续', retakeQuiz: '✓ 重做测验', takeQuiz: '参加测验 →', unlockMessage: moduleNumber => `🔒 完成模块 ${moduleNumber} 后解锁`, lessonsCount: count => `${count} 课` },
    lesson: { modulesBreadcrumb: '模块', quizPassed: '✓ 测验已通过', takeModuleQuiz: '参加模块测验 →', unlockQuiz: count => `完成全部 ${count} 课后解锁测验`, minutes: count => `约 ${count} 分钟`, completed: '✓ 已完成', keyTerms: '📖 关键术语', markComplete: xp => `✓ 标记完成（+${xp} XP）`, nextLesson: title => `下一课：${title} →` },
    lessonContent: { callouts: { concept: '💡 关键概念', example: '📝 示例', warning: '⚠️ 注意', tip: '✅ 快速总结', definition: '📐 定义', theorem: '📜 定理', proof: '🔍 证明', lemma: '引理' }, rememberThis: '⭐ 记住这一点', flop: '翻牌（flop）', board: '公共牌面（board）', scenario: '🃏 场景', scenarioRows: { pot: '底池', stacks: '筹码', position: '位置', action: '行动' } },
    quiz: { moduleNotFound: '找不到模块', finishLessonsFirst: '请先完成课程！', finishLessonsBody: count => `参加测验前，请先完成全部 ${count} 课。`, remainingLessons: '剩余课程：', continueLessons: '继续课程 →', comingSoon: '测验即将上线！', headerTitle: moduleTitle => `${moduleTitle} — 测验`, headerSubtitle: count => `${count} 道题 · 得分 70%+ 即可完成模块`, hand: '手牌：', board: '公共牌面：', hint: '提示：', staticBoard: '🪨 静态牌面', dynamicBoard: '🌊 动态牌面', numericPlaceholder: '输入你的答案', submitAnswer: '提交答案', correct: '✓ 正确！', incorrect: '✗ 不正确', streakBonus: '🔥 连胜奖励！', correctAnswer: '正确答案：', thisBoardIs: '这个牌面是：', explanation: '解释', seeResults: '查看结果 →', nextQuestion: '下一题 →', correctCount: (correct, total) => `${correct} / ${total} 正确`, passed: '✓ 测验通过！', notQuite: '✗ 还差一点——继续学习！', perfectScore: '🏆 满分！', xpSummary: xp => `+${xp} XP`, completionBonus: perfect => `包含 +50 完成奖励${perfect ? ' + 100 满分奖励' : ''}`, partialXp: '获得部分 XP', retryQuiz: '重做测验', continueLearning: '继续学习' },
    tools: { heading: '互动工具', subheading: '练习数学计算，并用可视化方式理解范围（range）。', tabs: { potodds: { label: '📊 底池赔率', desc: '所需权益与 MDF' }, ev: { label: '⚖️ EV 计算器', desc: '决策的期望值' }, range: { label: '🎯 范围矩阵', desc: '13×13 互动范围构建器' } }, rangeBuilder: '范围构建器', rangeBuilderBody: '点击格子选择手牌。按住并拖动可以涂选多个格子。右上角 = 同花，斜线 = 口袋对子，左下角 = 非同花。', quickReference: '快速参考', comboCounts: '组合数量', betSizeReference: '下注尺度参考', comboRows: [{ label: '口袋对子（例如 AA）', value: '6 个组合' }, { label: '同花手牌（例如 AKs）', value: '4 个组合' }, { label: '非同花手牌（例如 AKo）', value: '12 个组合' }, { label: 'AK 总计（s + o）', value: '16 个组合' }], betHeaders: { bet: '下注', reqEq: '所需 EQ', needFold: '所需弃牌', mdf: 'MDF' }, potOdds: { heading: '底池赔率计算器', potSize: '底池大小（$）', villainsBet: '对手下注（$）', mustCall: '你需要跟注：', totalPot: '跟注后的总底池：', requiredEquity: '跟注所需权益：', mdf: 'MDF（必须继续）：', bluffNeedsFolds: '对手诈唬需要你弃牌：', requiredEquityFormula: '所需权益 = 跟注额 ÷（底池 + 下注 + 跟注额）', mdfFormula: 'MDF = 底池 ÷（底池 + 下注）', note: '说明：底池赔率问的是“这手牌能不能跟注？”；MDF 问的是“我的范围（range）中有多少比例必须继续？”' }, ev: { heading: 'EV 计算器', equity: '你的权益（%）', potSize: '底池大小（$）', callBetAmount: '你的跟注/下注金额（0 = 最后一条街过牌/跟注）', evCalling: '跟注/继续的 EV：', evFolding: '弃牌的 EV：', evAdvantage: '跟注的 EV 优势：', bluffNeedsFold: '如果在诈唬，需要对手弃牌：', positive: '✓ 跟注是 +EV', negative: '✗ 跟注是 -EV（弃牌更好）', breakEven: '= 盈亏平衡' }, rangeGrid: { pairs: '对子', suited: '同花', offsuit: '非同花', selected: '已选择', selectedHands: count => `已选择 ${count} 手牌` } },
    progress: { heading: '你的进度', stats: { totalXp: '总 XP', modulesComplete: '已完成模块', dayStreak: '连续天数', lessonsDone: '已完成课程' }, levelLine: (level, name) => `等级 ${level}：${name}`, xpToLevel: (current, needed, level) => `${current} / ${needed} XP 距离等级 ${level}`, maxLevel: '已达到最高等级！', badges: (unlocked, total) => `徽章（${unlocked}/${total}）`, unlockedOn: date => `解锁于 ${date}`, moduleProgress: '模块进度', quizScore: '测验：', passed: '✓ 已通过', lessonsProgress: (completed, total) => `${completed}/${total} 课`, recentXp: '最近 XP', startJourney: '开始你的旅程！', startJourneyBody: '完成第一课即可开始获得 XP。', startModule1: '开始模块 1 →' },
    reference: { heading: '📖 术语表', subheading: 'MPT Academy 课程中的全部关键术语——可搜索、可按模块筛选。', totals: (terms, modules) => `${terms} 个术语，覆盖 ${modules} 个模块`, searchPlaceholder: '搜索术语或定义……', allModules: '全部模块', resultCount: (count, search) => `${count} 个结果${search ? `，关键词“${search}”` : ''}`, noTerms: '没有找到术语。请尝试其他搜索。' },
  },
};
```

- [ ] **Step 3: Create the provider and hooks**

Write `src/i18n/LocaleProvider.tsx`:

```tsx
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { UI_COPY, type UiCopy } from './copy';
import { LOCALE_STORAGE_KEY, resolveInitialLocale, type Locale } from './locale';

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function getBrowserLanguage() {
  return typeof navigator === 'undefined' ? 'en' : navigator.language;
}

function getSavedLocale() {
  return typeof localStorage === 'undefined' ? null : localStorage.getItem(LOCALE_STORAGE_KEY);
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => resolveInitialLocale(getSavedLocale(), getBrowserLanguage()));

  const value = useMemo<LocaleContextValue>(() => ({
    locale,
    setLocale: nextLocale => {
      localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
      setLocaleState(nextLocale);
    },
  }), [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale must be used inside LocaleProvider');
  return context;
}

export function useCopy(): UiCopy {
  const { locale } = useLocale();
  return UI_COPY[locale];
}
```

- [ ] **Step 4: Wrap the app**

Modify `src/main.tsx` so it imports and uses the provider:

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { LocaleProvider } from './i18n/LocaleProvider';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LocaleProvider>
      <App />
    </LocaleProvider>
  </StrictMode>,
);
```

- [ ] **Step 5: Verify build**

Run: `npm run build`

Expected: TypeScript and Vite build pass. If TypeScript reports an unused import or object-key mismatch in `copy.ts`, fix the exact reported key before continuing.

- [ ] **Step 6: Commit**

```bash
git status --short
git add src/i18n/locale.ts src/i18n/LocaleProvider.tsx src/i18n/copy.ts src/main.tsx
git commit -m "feat: add locale provider"
```

---

### Task 2: Add navbar language switching and localized level names

**Files:**
- Create: `src/data/levels.ts`
- Modify: `src/components/layout/Navbar.tsx`

**Interfaces:**
- Consumes: `useLocale()` and `useCopy()` from `src/i18n/LocaleProvider.tsx`.
- Produces: `function getLocalizedLevelName(locale: Locale, level: number): string`.

- [ ] **Step 1: Create localized level names**

Write `src/data/levels.ts`:

```ts
import type { Locale } from '../i18n/locale';

const LEVEL_NAMES: Record<Locale, Record<number, string>> = {
  en: {
    1: 'Fish',
    2: 'Calling Station',
    3: 'TAG Beginner',
    4: 'Range Reader',
    5: 'GTO Scholar',
    6: 'Exploit Expert',
    7: 'Poker Theorist',
  },
  zh: {
    1: '鱼（Fish）',
    2: '跟注站（Calling Station）',
    3: 'TAG 初学者',
    4: '范围读者（Range Reader）',
    5: 'GTO 学者',
    6: '剥削专家（Exploit Expert）',
    7: '扑克理论家（Poker Theorist）',
  },
};

export function getLocalizedLevelName(locale: Locale, level: number): string {
  return LEVEL_NAMES[locale][level] ?? LEVEL_NAMES.en[level] ?? LEVEL_NAMES.en[1];
}
```

- [ ] **Step 2: Localize navbar labels and add toggle**

Replace `src/components/layout/Navbar.tsx` with:

```tsx
import { Link, useLocation } from 'react-router-dom';
import { useProgressStore } from '../../store/progressStore';
import { getLevelForXP } from '../../types';
import { useCopy, useLocale } from '../../i18n/LocaleProvider';
import { getLocalizedLevelName } from '../../data/levels';

export function Navbar() {
  const { xp, streakDays } = useProgressStore();
  const level = getLevelForXP(xp);
  const location = useLocation();
  const { locale, setLocale } = useLocale();
  const copy = useCopy();
  const levelName = getLocalizedLevelName(locale, level.level);

  const navLinks = [
    { to: '/', label: copy.nav.home },
    { to: '/learn', label: copy.nav.learn },
    { to: '/tools', label: copy.nav.tools },
    { to: '/progress', label: copy.nav.progress },
    { to: '/reference', label: copy.nav.reference },
  ];

  const nextLocale = locale === 'en' ? 'zh' : 'en';

  return (
    <nav className="sticky top-0 z-50 bg-[#0d1f13]/95 backdrop-blur border-b border-[#2a4a30]">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="text-xl">🃏</span>
          <span className="font-bold text-[#c9a227] hidden sm:block">MPT Academy</span>
        </Link>

        <div className="flex items-center gap-1">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === link.to
                  ? 'bg-[#c9a227] text-black'
                  : 'text-[#9db89f] hover:text-[#f0ebe0] hover:bg-[#162b1a]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setLocale(nextLocale)}
            className="px-2.5 py-1 rounded-full border border-[#2a4a30] text-[#9db89f] hover:text-[#f0ebe0] hover:border-[#c9a227]/60 text-xs font-semibold transition-colors"
            aria-label={locale === 'en' ? copy.nav.switchToChinese : copy.nav.switchToEnglish}
          >
            {locale === 'en' ? '中文' : 'EN'}
          </button>

          {streakDays > 0 && (
            <div className="flex items-center gap-1 text-sm">
              <span>🔥</span>
              <span className="text-[#fb923c] font-bold">{streakDays}</span>
            </div>
          )}
          <Link to="/progress" className="flex items-center gap-1.5 bg-[#162b1a] border border-[#2a4a30] rounded-full px-3 py-1 hover:border-[#c9a227] transition-colors">
            <span className="text-[#c9a227] text-sm font-bold">{xp.toLocaleString()} {copy.common.xp}</span>
            <span className="text-[#9db89f] text-xs hidden sm:block">· {levelName}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
```

- [ ] **Step 3: Verify build and browser behavior**

Run: `npm run build`

Expected: build passes.

Run: `npm run dev`

Manual check:
- Open the app.
- Click the navbar language button.
- Expected: navbar labels and level name switch between English and Chinese.
- Refresh the page.
- Expected: selected language persists.

- [ ] **Step 4: Commit**

```bash
git status --short
git add src/data/levels.ts src/components/layout/Navbar.tsx
git commit -m "feat: add language switcher"
```

---

### Task 3: Split English data and add localized data access helpers

**Files:**
- Create: `src/data/modules.en.ts`
- Create: `src/data/modules.zh.ts`
- Modify: `src/data/modules.ts`
- Create: `src/data/quizzes.en.ts`
- Create: `src/data/quizzes.zh.ts`
- Modify: `src/data/quizzes.ts`
- Create: `src/data/badges.en.ts`
- Create: `src/data/badges.zh.ts`
- Modify: `src/data/badges.ts`

**Interfaces:**
- Consumes: `Locale` from `src/i18n/locale.ts`.
- Produces: `getModules(locale: Locale): Module[]`
- Produces: `getModule(locale: Locale, id: string): Module | undefined`
- Produces: `isModuleUnlocked(moduleId: string, passedModules: string[]): boolean`
- Produces: `getQuizzes(locale: Locale): Record<string, QuizQuestion[]>`
- Produces: `getQuiz(locale: Locale, moduleId: string): QuizQuestion[]`
- Produces: `getBadges(locale: Locale): Badge[]`
- Preserves: `MODULES`, `QUIZZES`, `BADGES`, and `MODULE_BADGES` English fallback exports.

- [ ] **Step 1: Move English module data without changing contents**

Run:

```bash
git mv src/data/modules.ts src/data/modules.en.ts
```

Then edit `src/data/modules.en.ts`:

- Rename `export const MODULES` to `export const EN_MODULES`.
- Keep `isModuleUnlocked` and `getModule` out of this file; they will be exported from `modules.ts`.

Expected top of file:

```ts
import type { Module } from '../types';

export const EN_MODULES: Module[] = [
```

- [ ] **Step 2: Create Chinese module data as an exact ID-preserving copy for wiring**

Create `src/data/modules.zh.ts` by copying the full content of `src/data/modules.en.ts` and changing only the exported constant name:

```ts
import type { Module } from '../types';

export const ZH_MODULES: Module[] = [
  // same objects and IDs as EN_MODULES; Task 7 through Task 10 translate all user-facing strings
];
```

Keep every `id`, `badgeId`, `belt`, `color`, `icon`, `treatiseSections`, card rank, card suit, `rangeHighlight`, numeric value, and formula variable unchanged.

- [ ] **Step 3: Recreate module access helpers with fallback**

Create the new `src/data/modules.ts`:

```ts
import type { Locale } from '../i18n/locale';
import type { Module } from '../types';
import { EN_MODULES } from './modules.en';
import { ZH_MODULES } from './modules.zh';

const MODULES_BY_LOCALE: Record<Locale, Module[]> = {
  en: EN_MODULES,
  zh: ZH_MODULES,
};

const MODULE_ORDER = EN_MODULES.map(m => m.id);

export const MODULES = EN_MODULES;

export function getModules(locale: Locale): Module[] {
  return MODULES_BY_LOCALE[locale] ?? EN_MODULES;
}

export function getModule(locale: Locale, id: string): Module | undefined {
  const localized = getModules(locale).find(m => m.id === id);
  return localized ?? EN_MODULES.find(m => m.id === id);
}

export function isModuleUnlocked(moduleId: string, passedModules: string[]): boolean {
  const index = MODULE_ORDER.indexOf(moduleId);
  if (index <= 0) return true;
  return passedModules.includes(MODULE_ORDER[index - 1]);
}
```

- [ ] **Step 4: Move English quiz data and add Chinese quiz shell**

Run:

```bash
git mv src/data/quizzes.ts src/data/quizzes.en.ts
```

Edit `src/data/quizzes.en.ts` so the export is:

```ts
import type { QuizQuestion } from '../types';

export const EN_QUIZZES: Record<string, QuizQuestion[]> = {
```

Create `src/data/quizzes.zh.ts` by copying `src/data/quizzes.en.ts` and changing the export to:

```ts
import type { QuizQuestion } from '../types';

export const ZH_QUIZZES: Record<string, QuizQuestion[]> = {
  // same module IDs, question IDs, option IDs, correct answers, numeric answers, tolerances, boards, and context cards as EN_QUIZZES
};
```

- [ ] **Step 5: Recreate quiz access helpers with fallback**

Create `src/data/quizzes.ts`:

```ts
import type { Locale } from '../i18n/locale';
import type { QuizQuestion } from '../types';
import { EN_QUIZZES } from './quizzes.en';
import { ZH_QUIZZES } from './quizzes.zh';

const QUIZZES_BY_LOCALE: Record<Locale, Record<string, QuizQuestion[]>> = {
  en: EN_QUIZZES,
  zh: ZH_QUIZZES,
};

export const QUIZZES = EN_QUIZZES;

export function getQuizzes(locale: Locale): Record<string, QuizQuestion[]> {
  return QUIZZES_BY_LOCALE[locale] ?? EN_QUIZZES;
}

export function getQuiz(locale: Locale, moduleId: string): QuizQuestion[] {
  return getQuizzes(locale)[moduleId] ?? EN_QUIZZES[moduleId] ?? [];
}
```

- [ ] **Step 6: Move English badge data and add Chinese badge shell**

Run:

```bash
git mv src/data/badges.ts src/data/badges.en.ts
```

Edit `src/data/badges.en.ts` so it exports only badge display data:

```ts
import type { Badge } from '../types';

export const EN_BADGES: Badge[] = [
```

Remove `MODULE_BADGES` from `badges.en.ts`; it will be in `badges.ts`.

Create `src/data/badges.zh.ts` by copying the English badge array and changing the export to:

```ts
import type { Badge } from '../types';

export const ZH_BADGES: Badge[] = [
  // same badge IDs and icons as EN_BADGES; Task 11 translates name, description, and unlockCondition
];
```

- [ ] **Step 7: Recreate badge access helpers and module mapping**

Create `src/data/badges.ts`:

```ts
import type { Locale } from '../i18n/locale';
import type { Badge } from '../types';
import { EN_BADGES } from './badges.en';
import { ZH_BADGES } from './badges.zh';

const BADGES_BY_LOCALE: Record<Locale, Badge[]> = {
  en: EN_BADGES,
  zh: ZH_BADGES,
};

export const BADGES = EN_BADGES;

export function getBadges(locale: Locale): Badge[] {
  return BADGES_BY_LOCALE[locale] ?? EN_BADGES;
}

export const MODULE_BADGES: Record<string, string> = {
  module1: 'first-hand',
  module2: 'range-ranger',
  module3: 'math-wizard',
  module4: 'position-pro',
  module5: 'board-reader',
  module6: 'bet-sizer',
  module7: 'river-shark',
  module8: 'exploit-master',
  module9: 'study-master',
  module10: 'mathematician',
};
```

- [ ] **Step 8: Verify imports still build**

Run: `npm run build`

Expected: build passes with the app still displaying English content for all data-backed pages.

- [ ] **Step 9: Commit**

```bash
git status --short
git add src/data/modules.ts src/data/modules.en.ts src/data/modules.zh.ts src/data/quizzes.ts src/data/quizzes.en.ts src/data/quizzes.zh.ts src/data/badges.ts src/data/badges.en.ts src/data/badges.zh.ts
git commit -m "refactor: add localized data access"
```

---

### Task 4: Wire localized data and UI copy into pages

**Files:**
- Modify: `src/pages/Landing.tsx`
- Modify: `src/pages/Dashboard.tsx`
- Modify: `src/pages/Lesson.tsx`
- Modify: `src/pages/Quiz.tsx`
- Modify: `src/pages/Progress.tsx`
- Modify: `src/pages/Reference.tsx`

**Interfaces:**
- Consumes: `useLocale()`, `useCopy()`, `getModules(locale)`, `getModule(locale, id)`, `getQuiz(locale, moduleId)`, `getBadges(locale)`, `getLocalizedLevelName(locale, level)`.
- Produces: pages whose visible chrome changes with the active locale.

- [ ] **Step 1: Update `Landing.tsx` imports and top-level data**

Replace these imports:

```tsx
import { MODULES } from '../data/modules';
```

with:

```tsx
import { getModules } from '../data/modules';
import { useCopy, useLocale } from '../i18n/LocaleProvider';
```

Inside `Landing()` add:

```tsx
const { locale } = useLocale();
const copy = useCopy();
const modules = getModules(locale);
```

Replace every `MODULES` reference in this component with `modules`.

- [ ] **Step 2: Replace `Landing.tsx` literal strings with copy keys**

Make these replacements in `Landing.tsx`:

```tsx
<h1>
  {copy.landing.heroLine1}
  <br />
  <span className="text-[#c9a227]">{copy.landing.heroLine2}</span>
</h1>
<p>{copy.landing.subtitle}</p>
{completedLessons.length > 0 ? copy.landing.continueLearning : copy.landing.startLearning}
{copy.landing.openTools}
{completedLessons.length > 0 && <div>{copy.landing.lessonCompleted(completedLessons.length)}</div>}
```

For mapped sections, replace the inline arrays with `copy.landing.pillars`, `copy.landing.stats`, `copy.landing.theoryBlocks`, and `copy.landing.masterRows`. Replace table headers with `copy.landing.masterHeaders`. Replace bottom CTA strings with `copy.landing.targetHeading`, `copy.landing.targetQuote`, `copy.landing.targetAttribution`, and `copy.landing.startModule1`.

- [ ] **Step 3: Update `Dashboard.tsx` localized data and copy**

Change imports:

```tsx
import { getModules, isModuleUnlocked } from '../data/modules';
import { useCopy, useLocale } from '../i18n/LocaleProvider';
```

Inside `Dashboard()` add:

```tsx
const { locale } = useLocale();
const copy = useCopy();
const modules = getModules(locale);
```

Replace `MODULES` with `modules`, heading/subheading with `copy.dashboard.heading` and `copy.dashboard.subheading`, completion label with `copy.dashboard.completeLabel`, lesson count with `copy.dashboard.lessonsCount(module.lessons.length)`, belt label with `copy.belts[module.belt]`, and action labels with `copy.dashboard.start`, `copy.dashboard.review`, `copy.dashboard.continue`, `copy.dashboard.retakeQuiz`, `copy.dashboard.takeQuiz`. Replace unlock text with `copy.dashboard.unlockMessage(index)`.

- [ ] **Step 4: Update `Lesson.tsx` localized module and copy**

Change imports:

```tsx
import { getModule } from '../data/modules';
import { useCopy, useLocale } from '../i18n/LocaleProvider';
```

Inside `Lesson()` add:

```tsx
const { locale } = useLocale();
const copy = useCopy();
const module = getModule(locale, moduleId ?? '');
```

Remove the old `const module = getModule(moduleId ?? '');`.

Replace not-found and chrome literals with `copy.common.moduleNotFound`, `copy.common.backToModules`, `copy.lesson.modulesBreadcrumb`, `copy.lesson.quizPassed`, `copy.lesson.takeModuleQuiz`, `copy.lesson.unlockQuiz(module.lessons.length)`, `copy.lesson.minutes(lesson.estimatedMinutes)`, `copy.lesson.completed`, `copy.lesson.keyTerms`, `copy.lesson.markComplete(lesson.xpReward)`, and `copy.lesson.nextLesson(module.lessons[activeLessonIndex + 1].title)`.

- [ ] **Step 5: Update `Quiz.tsx` localized module, quiz data, and copy**

Change imports:

```tsx
import { getModule } from '../data/modules';
import { getQuiz } from '../data/quizzes';
import { useCopy, useLocale } from '../i18n/LocaleProvider';
```

Inside `Quiz()` add:

```tsx
const { locale } = useLocale();
const copy = useCopy();
const module = getModule(locale, moduleId ?? '');
const questions = getQuiz(locale, moduleId ?? '');
```

Remove old `getModule(moduleId ?? '')` and `QUIZZES[moduleId ?? ''] ?? []` logic. Replace page strings with `copy.quiz.moduleNotFound`, `copy.common.backToModules`, `copy.quiz.finishLessonsFirst`, `copy.quiz.finishLessonsBody(module.lessons.length)`, `copy.quiz.remainingLessons`, `copy.quiz.continueLessons`, `copy.quiz.comingSoon`, `copy.quiz.headerTitle(module.title)`, and `copy.quiz.headerSubtitle(questions.length)`.

- [ ] **Step 6: Update `Progress.tsx` localized data and copy**

Change imports:

```tsx
import { getBadges } from '../data/badges';
import { getModules } from '../data/modules';
import { getLocalizedLevelName } from '../data/levels';
import { useCopy, useLocale } from '../i18n/LocaleProvider';
```

Inside `Progress()` add:

```tsx
const { locale } = useLocale();
const copy = useCopy();
const modules = getModules(locale);
const badges = getBadges(locale);
const levelName = getLocalizedLevelName(locale, level.level);
```

Replace `MODULES` with `modules`, `BADGES` with `badges`, and user-facing strings with `copy.progress.*`. For dates use:

```tsx
const unlockedDate = new Date(unlockedData.unlockedAt).toLocaleDateString(locale === 'zh' ? 'zh-CN' : 'en-US');
```

Then render `copy.progress.unlockedOn(unlockedDate)`.

- [ ] **Step 7: Update `Reference.tsx` localized modules and copy**

Change imports:

```tsx
import { getModules } from '../data/modules';
import { useCopy, useLocale } from '../i18n/LocaleProvider';
```

Inside `Reference()` add:

```tsx
const { locale } = useLocale();
const copy = useCopy();
const modules = getModules(locale);
```

Replace `MODULES` with `modules` throughout. Replace strings with `copy.reference.heading`, `copy.reference.subheading`, `copy.reference.totals(allTerms.length, modules.length)`, `copy.reference.searchPlaceholder`, `copy.reference.allModules`, `copy.reference.resultCount(filtered.length, search)`, and `copy.reference.noTerms`.

For sorting Chinese terms, change the sort calls to:

```ts
return terms.sort((a, b) => a.term.localeCompare(b.term, locale === 'zh' ? 'zh-CN' : 'en-US'));
```

and:

```ts
return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b, locale === 'zh' ? 'zh-CN' : 'en-US'));
```

Include `locale` in each `useMemo` dependency array where sorting or modules are used.

- [ ] **Step 8: Verify page wiring**

Run: `npm run build`

Expected: build passes.

Run: `npm run dev`

Manual check:
- Landing, dashboard, lesson, quiz, progress, and reference page chrome changes when toggling language.
- Module data may still appear English until the translation tasks are complete.
- Progress remains unchanged when switching languages.

- [ ] **Step 9: Commit**

```bash
git status --short
git add src/pages/Landing.tsx src/pages/Dashboard.tsx src/pages/Lesson.tsx src/pages/Quiz.tsx src/pages/Progress.tsx src/pages/Reference.tsx
git commit -m "feat: localize page chrome"
```

---

### Task 5: Localize reusable components and tools

**Files:**
- Modify: `src/components/lessons/LessonContent.tsx`
- Modify: `src/components/quiz/QuizEngine.tsx`
- Modify: `src/components/tools/PotOddsCalc.tsx`
- Modify: `src/components/tools/EVCalculator.tsx`
- Modify: `src/components/poker/RangeGrid.tsx`
- Modify: `src/pages/Tools.tsx`

**Interfaces:**
- Consumes: `useCopy()` from `src/i18n/LocaleProvider.tsx`.
- Produces: localized reusable component chrome without changing calculations, scoring, or range-grid hand notation.

- [ ] **Step 1: Localize lesson-renderer chrome**

In `src/components/lessons/LessonContent.tsx`, import `useCopy`:

```tsx
import { useCopy } from '../../i18n/LocaleProvider';
```

Move `CALLOUT_STYLES` labels from static values to copy lookup. Keep styles static:

```tsx
const CALLOUT_STYLES = {
  concept: { border: 'border-[#c9a227]', bg: 'bg-[#c9a227]/10', labelColor: 'text-[#c9a227]' },
  example: { border: 'border-blue-500', bg: 'bg-blue-900/20', labelColor: 'text-blue-400' },
  warning: { border: 'border-[#f87171]', bg: 'bg-red-900/20', labelColor: 'text-[#f87171]' },
  tip: { border: 'border-[#4ade80]', bg: 'bg-green-900/20', labelColor: 'text-[#4ade80]' },
  definition: { border: 'border-blue-400', bg: 'bg-blue-900/20', labelColor: 'text-blue-400' },
  theorem: { border: 'border-purple-400', bg: 'bg-purple-900/20', labelColor: 'text-purple-400' },
  proof: { border: 'border-slate-400', bg: 'bg-slate-900/20', labelColor: 'text-slate-300' },
  lemma: { border: 'border-amber-400', bg: 'bg-amber-900/20', labelColor: 'text-amber-400' },
};
```

Inside `LessonContent`, add:

```tsx
const copy = useCopy();
```

Replace:

```tsx
{style.label}
```

with:

```tsx
{copy.lessonContent.callouts[section.calloutType ?? 'concept']}
```

Replace `⭐ Remember This`, `Flop:`, `Board:`, `🃏 Scenario`, `Pot`, `Stacks`, `Position`, and `Action` with `copy.lessonContent.rememberThis`, `copy.lessonContent.flop`, `copy.lessonContent.board`, `copy.lessonContent.scenario`, and `copy.lessonContent.scenarioRows.*`.

- [ ] **Step 2: Localize quiz engine chrome**

In `src/components/quiz/QuizEngine.tsx`, import `useCopy`:

```tsx
import { useCopy } from '../../i18n/LocaleProvider';
```

Inside `QuizEngine`, add:

```tsx
const copy = useCopy();
```

Pass `copy.quiz` into summary:

```tsx
return <QuizSummary attempt={attempt} questions={questions} copy={copy.quiz} onRetry={() => navigate(0)} onContinue={() => navigate('/learn')} />;
```

Update `SummaryProps`:

```tsx
import type { UiCopy } from '../../i18n/copy';

type QuizCopy = UiCopy['quiz'];

interface SummaryProps {
  attempt: QuizAttempt;
  questions: QuizQuestion[];
  copy: QuizCopy;
  onRetry: () => void;
  onContinue: () => void;
}
```

Replace quiz strings with:

```tsx
copy.quiz.hand
copy.quiz.board
`${copy.quiz.hint} ${question.hint}`
copy.quiz.staticBoard
copy.quiz.dynamicBoard
copy.quiz.numericPlaceholder
copy.quiz.submitAnswer
copy.quiz.correct
copy.quiz.incorrect
copy.quiz.streakBonus
copy.quiz.correctAnswer
copy.quiz.thisBoardIs
copy.quiz.explanation
currentIndex === questions.length - 1 ? copy.quiz.seeResults : copy.quiz.nextQuestion
```

Inside `QuizSummary`, use `copy`:

```tsx
<div className="text-[#9db89f]">{copy.correctCount(correctCount, total)}</div>
{passed ? copy.passed : copy.notQuite}
{passed && attempt.score === 100 && <div className="text-sm mt-1 text-[#c9a227]">{copy.perfectScore}</div>}
<div className="text-[#c9a227] text-2xl font-bold">{copy.xpSummary(attempt.xpEarned)}</div>
{passed ? copy.completionBonus(attempt.score === 100) : copy.partialXp}
{copy.retryQuiz}
{copy.continueLearning}
```

- [ ] **Step 3: Localize `RangeGrid.tsx` legend**

Import and use copy:

```tsx
import { useCopy } from '../../i18n/LocaleProvider';
```

Inside `RangeGrid`, add:

```tsx
const copy = useCopy();
```

Replace legend labels with `copy.tools.rangeGrid.pairs`, `copy.tools.rangeGrid.suited`, `copy.tools.rangeGrid.offsuit`, `copy.tools.rangeGrid.selected`, and selected count with `copy.tools.rangeGrid.selectedHands(selected.size)`.

- [ ] **Step 4: Localize `Tools.tsx` page chrome**

Import and use copy:

```tsx
import { useCopy } from '../i18n/LocaleProvider';
```

Inside `Tools`, add:

```tsx
const copy = useCopy();
```

Replace the `tools` array with:

```tsx
const tools = [
  { id: 'potodds' as ActiveTool, ...copy.tools.tabs.potodds },
  { id: 'ev' as ActiveTool, ...copy.tools.tabs.ev },
  { id: 'range' as ActiveTool, ...copy.tools.tabs.range },
];
```

Replace page strings with `copy.tools.heading`, `copy.tools.subheading`, `copy.tools.rangeBuilder`, `copy.tools.rangeBuilderBody`, `copy.tools.quickReference`, `copy.tools.comboCounts`, and `copy.tools.betSizeReference`. Replace combo rows with `copy.tools.comboRows`. Replace footer header labels with `copy.tools.betHeaders.bet`, `copy.tools.betHeaders.reqEq`, `copy.tools.betHeaders.needFold`, and `copy.tools.betHeaders.mdf`.

- [ ] **Step 5: Localize `PotOddsCalc.tsx`**

Import and use copy:

```tsx
import { useCopy } from '../../i18n/LocaleProvider';
```

Inside `PotOddsCalc`, add:

```tsx
const copy = useCopy().tools.potOdds;
```

Replace literals with `copy.heading`, `copy.potSize`, `copy.villainsBet`, `copy.mustCall`, `copy.totalPot`, `copy.requiredEquity`, `copy.mdf`, `copy.bluffNeedsFolds`, `copy.requiredEquityFormula`, `copy.mdfFormula`, and `copy.note`.

- [ ] **Step 6: Localize `EVCalculator.tsx`**

Import and use copy:

```tsx
import { useCopy } from '../../i18n/LocaleProvider';
```

Inside `EVCalculator`, add:

```tsx
const copy = useCopy().tools.ev;
```

Replace literals with `copy.heading`, `copy.equity`, `copy.potSize`, `copy.callBetAmount`, `copy.evCalling`, `copy.evFolding`, `copy.evAdvantage`, `copy.bluffNeedsFold`, `copy.positive`, `copy.negative`, and `copy.breakEven`.

- [ ] **Step 7: Verify component wiring**

Run: `npm run build`

Expected: build passes.

Run: `npm run dev`

Manual check:
- Lesson callout labels switch languages.
- Quiz buttons, feedback, and summary switch languages.
- Tools page, calculators, and range grid legend switch languages.
- Calculator numeric outputs are unchanged after language switching.

- [ ] **Step 8: Commit**

```bash
git status --short
git add src/components/lessons/LessonContent.tsx src/components/quiz/QuizEngine.tsx src/components/tools/PotOddsCalc.tsx src/components/tools/EVCalculator.tsx src/components/poker/RangeGrid.tsx src/pages/Tools.tsx
git commit -m "feat: localize interactive components"
```

---

### Task 6: Translate module data in batches

**Files:**
- Modify: `src/data/modules.zh.ts`

**Interfaces:**
- Consumes: `ZH_MODULES` with the same structure as `EN_MODULES`.
- Produces: fully translated Chinese course data for all 10 modules.

Translation rules for every batch:

- Translate only user-facing strings: `title`, `tagline`, `weekEquivalent`, lesson `title`, key-term `term`, key-term `definition`, section `content`, table `headers`, table `rows`, `formulaLabel`, `steps`, and scenario text fields `pot`, `stacks`, `position`, `action`.
- Preserve exact values for `id`, `badgeId`, `belt`, `color`, `icon`, `treatiseSections`, `estimatedMinutes`, `xpReward`, `type`, `calloutType`, `cards`, `rank`, `suit`, `rangeHighlight`, formulas, and numeric values.
- Keep poker abbreviations and notation unchanged: `BTN`, `CO`, `HJ`, `UTG`, `SB`, `BB`, `GTO`, `EV`, `MDF`, `ICM`, `CFR`, `AKs`, `AKo`, `AA`, `T9s`.
- Use Chinese plus English parentheses for first appearances of core concepts: `范围（range）`, `权益（equity）`, `底池赔率（pot odds）`, `期望值（EV）`, `最小防守频率（MDF）`, `求解器（solver）`, `剥削型打法（exploitative play）`, `纳什均衡（Nash equilibrium）`.
- Keep markdown markers `**bold**`, backticks, and line breaks intact.
- Keep formulas in mathematical English notation unless the formula label is prose.

- [ ] **Step 1: Translate module metadata for all modules**

In `src/data/modules.zh.ts`, translate each top-level module `title`, `tagline`, and `weekEquivalent`. Use these module titles:

```ts
module1: '扑克宇宙'
module2: '信息博弈'
module3: '计算真正重要的东西'
module4: '位置的力量'
module5: '阅读牌面'
module6: '下注语言'
module7: '完整牌局'
module8: '剥削模式'
module9: '学习桌'
module10: '扑克数学'
```

Use `第 1 周` through `第 10 周` for `weekEquivalent`.

- [ ] **Step 2: Translate Module 1 and Module 2 lesson content**

Translate all user-facing strings under `id: 'module1'` and `id: 'module2'` in `src/data/modules.zh.ts` using the translation rules above.

Manual spot checks after editing:
- `module1-lesson1` title is Chinese.
- `module1-lesson2` hand-ranking table headers are Chinese while examples such as `A♠ K♠ Q♠ J♠ T♠` stay unchanged.
- `module2` uses `范围（range）` on first conceptual appearance.

Run: `npm run build`

Expected: build passes.

- [ ] **Step 3: Commit Modules 1-2 translation**

```bash
git status --short
git add src/data/modules.zh.ts
git commit -m "feat: translate Chinese modules 1 and 2"
```

- [ ] **Step 4: Translate Module 3 through Module 5 lesson content**

Translate all user-facing strings under `module3`, `module4`, and `module5`.

Manual spot checks after editing:
- Module 3 explains `组合数学（combinatorics）`, `期望值（EV）`, `底池赔率（pot odds）`, and `MDF` consistently.
- Module 4 keeps positions such as `BTN`, `SB`, `BB`, `UTG`, and `CO` unchanged.
- Module 5 keeps board card examples and rank notation unchanged.

Run: `npm run build`

Expected: build passes.

- [ ] **Step 5: Commit Modules 3-5 translation**

```bash
git status --short
git add src/data/modules.zh.ts
git commit -m "feat: translate Chinese modules 3 through 5"
```

- [ ] **Step 6: Translate Module 6 through Module 8 lesson content**

Translate all user-facing strings under `module6`, `module7`, and `module8`.

Manual spot checks after editing:
- Module 6 consistently uses `下注尺度（bet sizing）`, `持续下注（c-bet）`, and `3-bet 底池`.
- Module 7 keeps turn/river strategic terms clear and uses `转牌（turn）` and `河牌（river）` on first appearance.
- Module 8 consistently uses `剥削（exploit）`, `群体漏洞（population leaks）`, `资金管理（bankroll）`, and `波动（variance）`.

Run: `npm run build`

Expected: build passes.

- [ ] **Step 7: Commit Modules 6-8 translation**

```bash
git status --short
git add src/data/modules.zh.ts
git commit -m "feat: translate Chinese modules 6 through 8"
```

- [ ] **Step 8: Translate Module 9 and Module 10 lesson content**

Translate all user-facing strings under `module9` and `module10`.

Manual spot checks after editing:
- Module 9 uses `求解器（solver）`, `push/fold`, `游戏选择（game selection）`, and `心态游戏（mental game）` consistently.
- Module 10 keeps mathematical formulas, theorem names, symbols, and proof notation stable.
- `Indifference Principle`, `Minimax Theorem`, `Nash`, `Kakutani`, and `CFR` are translated with English parentheses on first appearance.

Run: `npm run build`

Expected: build passes.

- [ ] **Step 9: Commit Modules 9-10 translation**

```bash
git status --short
git add src/data/modules.zh.ts
git commit -m "feat: translate Chinese modules 9 and 10"
```

---

### Task 7: Translate quizzes and badges

**Files:**
- Modify: `src/data/quizzes.zh.ts`
- Modify: `src/data/badges.zh.ts`

**Interfaces:**
- Consumes: `ZH_QUIZZES` and `ZH_BADGES` shell data.
- Produces: fully translated Chinese quiz and badge display content.

- [ ] **Step 1: Translate quiz strings**

In `src/data/quizzes.zh.ts`, translate only these fields:

- `prompt`
- `options[].text`
- `explanation`
- `whyHint`
- `hint`
- `unit` only when it is prose; keep `%`, `$`, `bb`, and numeric units unchanged

Do not change:

- `id`
- `moduleId`
- `type`
- `difficulty`
- `xpReward`
- `correctOptionId`
- `correctAnswer`
- `tolerance`
- `board`
- `context.cards`
- `context.boardCards`
- option IDs `a`, `b`, `c`, `d`

- [ ] **Step 2: Verify quiz answer keys survived translation**

Run: `npm run build`

Expected: build passes.

Manual check in `src/data/quizzes.zh.ts`:
- `m1q1.correctOptionId` remains `'b'`.
- Board-classification questions still use `correctAnswer: 'static'` or `correctAnswer: 'dynamic'`.
- Numeric-input questions still have the same `correctAnswer` and `tolerance` values as English.

- [ ] **Step 3: Translate badge strings**

In `src/data/badges.zh.ts`, translate only:

- `name`
- `description`
- `unlockCondition`

Use these badge names:

```ts
'first-hand': '第一手牌'
'range-ranger': '范围巡游者（Range Ranger）'
'math-wizard': '数学巫师'
'position-pro': '位置专家'
'board-reader': '牌面读者'
'bet-sizer': '下注尺度师'
'river-shark': '河牌鲨鱼'
'exploit-master': '剥削大师'
'combo-crusher': '组合粉碎机'
'streak-master': '连胜大师'
'speed-demon': '速度恶魔'
'perfect-score': '满分'
'study-master': '学习大师'
'mathematician': '博弈论家（Game Theorist）'
```

Do not change `id` or `icon`.

- [ ] **Step 4: Verify translated quiz and badge rendering**

Run: `npm run build`

Expected: build passes.

Run: `npm run dev`

Manual check:
- Switch to Chinese.
- Open a module quiz.
- Prompt, options, feedback explanation, and summary chrome are Chinese.
- Open progress page.
- Badge names and unlock conditions are Chinese.

- [ ] **Step 5: Commit**

```bash
git status --short
git add src/data/quizzes.zh.ts src/data/badges.zh.ts
git commit -m "feat: translate Chinese quizzes and badges"
```

---

### Task 8: Add localized README note and final verification

**Files:**
- Modify: `README.md`

**Interfaces:**
- Consumes: completed bilingual runtime behavior from earlier tasks.
- Produces: a short documentation note and verified bilingual app behavior.

- [ ] **Step 1: Add README bilingual note**

In `README.md`, after the feature list, add this section:

```md
## Language Support / 语言支持

The app supports English and Simplified Chinese. On first visit, it follows the browser language: Chinese browsers see Chinese by default, and other browsers see English. Users can switch languages from the navbar, and the preference is saved locally.

本应用支持英文和简体中文。首次访问时会跟随浏览器语言：中文浏览器默认显示中文，其他语言默认显示英文。用户可以在导航栏切换语言，选择会保存在本地。
```

- [ ] **Step 2: Build verification**

Run: `npm run build`

Expected: build passes and produces `dist/`.

- [ ] **Step 3: Browser verification**

Run: `npm run dev`

Manual check with a clean `localStorage` value:

```js
localStorage.removeItem('mpt-poker-locale')
```

Check:
- With browser language Chinese or by manually switching to Chinese, landing page shows Chinese UI and Chinese module names.
- Switching to English restores English UI and English module names.
- Refresh preserves the manually selected language.
- Complete one lesson in English, switch to Chinese, and confirm the lesson remains complete.
- Take or open a quiz in Chinese and confirm options, feedback, and summary are Chinese.
- Search the reference glossary in Chinese and confirm Chinese terms appear.
- Tools page labels and calculator explanatory text switch languages while numeric calculations stay the same.
- Chinese long text wraps acceptably in module cards, lesson tables, quiz options, and progress badges.

- [ ] **Step 4: Confirm no unintended package-lock commit**

Run:

```bash
git status --short
```

Expected:
- App/source/README changes are either committed or staged for the final commit.
- The pre-existing `package-lock.json` modification may still appear as `M package-lock.json`; do not stage it.

- [ ] **Step 5: Commit final docs and verification changes**

```bash
git status --short
git add README.md
git commit -m "docs: document bilingual language support"
```

---

## Self-Review

### Spec Coverage

- Full English/Chinese support: covered by Tasks 1 through 8.
- Browser-language defaulting and persisted manual choice: covered by Task 1 and Task 2.
- No i18n dependency: enforced in Global Constraints and implemented by Tasks 1 through 5.
- Stable progress IDs: enforced in Global Constraints and data translation rules in Tasks 3, 6, and 7.
- UI copy coverage: covered by Tasks 1, 2, 4, and 5.
- Course data for all 10 modules: covered by Task 6.
- Quiz data: covered by Task 7.
- Badge and level labels: covered by Task 2 and Task 7.
- Reference glossary localized from key terms: covered by Task 4 and Task 6.
- Tools localized without changing math: covered by Task 5.
- Testing and browser verification: covered in each task and final Task 8.

### Placeholder Scan

No incomplete sections, deferred implementation notes, or ambiguous file targets remain. Translation tasks define exact fields to translate, exact fields to preserve, exact terminology style, and exact verification steps.

### Type Consistency

All later tasks consume names defined in earlier tasks: `Locale`, `useLocale`, `useCopy`, `UiCopy`, `getModules`, `getModule`, `getQuiz`, `getBadges`, and `getLocalizedLevelName`. The English fallback exports `MODULES`, `QUIZZES`, `BADGES`, and `MODULE_BADGES` remain available for existing imports during migration.
