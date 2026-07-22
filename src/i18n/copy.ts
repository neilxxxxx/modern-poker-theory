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
    login: string;
    register: string;
    logout: string;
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
  auth: {
    loginTitle: string;
    loginSubtitle: string;
    registerTitle: string;
    registerSubtitle: string;
    inviteCode: string;
    nickname: string;
    password: string;
    loginAction: string;
    registerAction: string;
    loggingIn: string;
    creatingAccount: string;
    loginFailed: string;
    registrationFailed: string;
    migrationSuccess: string;
    dismiss: string;
    needAccess: string;
    registerWithInvite: string;
    alreadyRegistered: string;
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
      switchToEnglish: 'English', switchToChinese: '中文', login: 'Login', register: 'Register', logout: 'Logout',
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
    auth: {
      loginTitle: 'Login', loginSubtitle: 'Continue with your nickname and password.', registerTitle: 'Register', registerSubtitle: 'Use your one-time invite code to create an account.',
      inviteCode: 'Invite code', nickname: 'Nickname', password: 'Password', loginAction: 'Login', registerAction: 'Register', loggingIn: 'Logging in…', creatingAccount: 'Creating account…',
      loginFailed: 'Login failed', registrationFailed: 'Registration failed', migrationSuccess: 'Your local progress was saved to this account.', dismiss: 'Dismiss', needAccess: 'Need access?', registerWithInvite: 'Register with an invite code', alreadyRegistered: 'Already registered?',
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
    nav: { home: '首页', learn: '学习', tools: '工具', progress: '进度', reference: '📖 术语表', switchToEnglish: 'English', switchToChinese: '中文', login: '登录', register: '注册', logout: '退出' },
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
    auth: {
      loginTitle: '登录', loginSubtitle: '使用昵称和密码继续学习。', registerTitle: '注册', registerSubtitle: '使用一次性邀请码创建账号。',
      inviteCode: '邀请码', nickname: '昵称', password: '密码', loginAction: '登录', registerAction: '注册', loggingIn: '登录中…', creatingAccount: '正在创建账号…',
      loginFailed: '登录失败', registrationFailed: '注册失败', migrationSuccess: '你的本地学习进度已保存到这个账号。', dismiss: '知道了', needAccess: '需要访问权限？', registerWithInvite: '使用邀请码注册', alreadyRegistered: '已经注册？',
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
