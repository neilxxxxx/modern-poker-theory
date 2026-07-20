import type { Module } from '../types';

export const ZH_MODULES: Module[] = [
  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 1: The Poker Universe
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'module1',
    title: '扑克宇宙',
    tagline: '从零开始——学习牌组、牌力排名和牌桌。',
    icon: '🃏',
    weekEquivalent: '第 1 周',
    badgeId: 'first-hand',
    belt: 'white',
    color: '#9ca3af',
    treatiseSections: [1],
    lessons: [
      {
        id: 'module1-lesson1',
        title: '一副扑克牌',
        estimatedMinutes: 5,
        xpReward: 10,
        keyTerms: [
          { term: '花色', definition: '四种牌类之一：黑桃 ♠、红桃 ♥、方块 ♦、梅花 ♣' },
          { term: '牌点', definition: '一张牌的数值：从 2 到 A（最高）' },
        ],
        sections: [
          {
            type: 'text',
            content: '一副标准扑克牌有 52 张牌。每张牌都有两个属性：**牌点**（数字或人头牌数值）和**花色**（符号类别）。',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '4 种花色是：♠ 黑桃、♥ 红桃、♦ 方块、♣ 梅花。没有任何花色比另一种更强——花色只在组成同花时有意义。',
          },
          {
            type: 'text',
            content: '13 个牌点从低到高依次为：**2, 3, 4, 5, 6, 7, 8, 9, T (Ten), J (Jack), Q (Queen), K (King), A (Ace)**。',
          },
          {
            type: 'card-demo',
            content: '这里是四张 A——每种花色各一张：',
            cards: [
              { rank: 'A', suit: 'spades' },
              { rank: 'A', suit: 'hearts' },
              { rank: 'A', suit: 'diamonds' },
              { rank: 'A', suit: 'clubs' },
            ],
          },
          {
            type: 'key-point',
            content: '4 种花色 × 13 个牌点 = 共 52 张牌。牌组中的每一张牌都是唯一的。',
          },
        ],
      },
      {
        id: 'module1-lesson2',
        title: '牌力排名',
        estimatedMinutes: 8,
        xpReward: 10,
        keyTerms: [
          { term: '牌型', definition: '由你的 2 张底牌 + 5 张公共牌组成的最佳 5 张牌组合' },
          { term: '皇家同花顺', definition: '同一花色的 A-K-Q-J-T——最强可能牌型' },
          { term: '踢脚牌', definition: '在相同等级牌型之间决定胜负的高牌' },
        ],
        sections: [
          {
            type: 'text',
            content: '在 Texas Hold\'em 中，每位玩家用自己的 2 张私有牌和 5 张公共牌的任意组合，组成最佳 5 张扑克手牌。以下是从强到弱的全部牌力排名：',
          },
          {
            type: 'table',
            content: '牌力排名（最好 → 最差）',
            tableData: {
              headers: ['排名', '名称', '示例', '出现频率'],
              rows: [
                ['1 (Best)', '皇家同花顺', 'A♠ K♠ Q♠ J♠ T♠', '极其罕见'],
                ['2', '同花顺', '9♥ 8♥ 7♥ 6♥ 5♥', '非常罕见'],
                ['3', '四条（Quads）', 'K♠ K♥ K♦ K♣ Q♠', '罕见'],
                ['4', '葫芦', 'J♠ J♥ J♦ 9♠ 9♥', '不常见'],
                ['5', '同花', 'A♣ T♣ 7♣ 4♣ 2♣', '不常见'],
                ['6', '顺子', 'Q♠ J♥ T♦ 9♣ 8♠', '中等'],
                ['7', '三条（Trips）', 'T♠ T♥ T♦ K♠ 7♣', '中等'],
                ['8', '两对', 'A♠ A♥ 8♦ 8♣ K♠', '常见'],
                ['9', '一对', 'Q♠ Q♥ 9♦ 7♣ 3♠', '非常常见'],
                ['10 (Worst)', '高牌', 'A♠ K♥ J♦ 7♣ 3♠', '最常见'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**示例：** 如果公共牌是 K♠ K♥ 7♦ 7♣ 2♠，而你持有 A♠ K♦，你有三条 K（用公共牌对子 + 你的 K 组成 trips）。如果你持有 7♠ 7♥，你会有四条 7——强得多！',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            content: '**记忆技巧：** 皇家 > 同花顺 > 四条 > 葫芦 > 同花 > 顺子 > 三条 > 两对 > 一对 > 无牌型。也可以记住英文顺序："Really Strong Four-legged Felines Sometimes Take Two Legs Once Naked"',
          },
        ],
      },
      {
        id: 'module1-lesson3',
        title: '一手牌如何进行',
        estimatedMinutes: 7,
        xpReward: 10,
        keyTerms: [
          { term: '底牌', definition: '只有你自己能看到的 2 张私有牌' },
          { term: '公共牌', definition: '发在牌桌中央、所有人共享的 5 张明牌' },
          { term: '底池', definition: '位于桌面中央、赢家拿走的全部钱（或筹码）' },
          { term: '盲注', definition: '发牌前强制投入的下注，用来创造初始行动' },
          { term: '翻牌前', definition: '第一轮下注，在任何公共牌亮出之前' },
          { term: '翻牌', definition: '最先发出的 3 张明公共牌' },
          { term: '转牌', definition: '第 4 张公共牌' },
          { term: '河牌', definition: '第 5 张也是最后一张公共牌' },
        ],
        sections: [
          {
            type: 'text',
            content: '一手 Texas Hold\'em 会经历四条**街**（下注轮）。我们逐步看一遍。',
          },
          {
            type: 'table',
            content: '牌局的四条街',
            tableData: {
              headers: ['街', '亮出的牌', '发生什么'],
              rows: [
                ['Preflop', '无（发 2 张底牌）', '玩家收到 2 张私有牌。小盲和大盲投入强制盲注。行动按顺序绕桌进行。'],
                ['Flop', '3 张公共牌', '3 张牌正面朝上发出。进入另一轮下注。'],
                ['Turn', '第 4 张公共牌', '再加入 1 张牌。下注额变大（在限注扑克中）。进入另一轮下注。'],
                ['River', '第 5 张公共牌', '最后一张牌。最后一轮下注。如果多名玩家仍在牌局中，则摊牌。'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**任何时候都可以弃牌。** 在任何下注轮的任何时点，你都可以弃牌（放弃这手牌）。这会损失你已经投入的筹码，但不会再承担更多风险。',
          },
          {
            type: 'text',
            content: '获胜的玩家拿走底池中的所有筹码。他们要么在摊牌时拥有最佳手牌获胜，要么在其他所有人弃牌后成为最后留下的玩家获胜。',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**示例牌局：** 你持有 A♠ K♦。Flop: K♠ 7♥ 2♣。你有顶对（一对 K）和 A 踢脚牌——一手强牌！Turn: T♦（一张 blank）。River: K♥。现在你有三条 K。你下注，对手弃牌。你赢得底池。',
          },
        ],
      },
      {
        id: 'module1-lesson4',
        title: '牌桌与位置',
        estimatedMinutes: 6,
        xpReward: 10,
        keyTerms: [
          { term: '位置', definition: '你相对于庄位按钮的座位——决定下注顺序' },
          { term: '按钮位（BTN）', definition: '庄家位置；翻牌后最后行动——最有力的座位' },
          { term: '盲位', definition: '小盲（SB）和大盲（BB）——推动行动的强制下注' },
          { term: 'UTG (Under the Gun)', definition: '翻牌前第一个行动的玩家——最弱位置' },
        ],
        sections: [
          {
            type: 'text',
            content: '在扑克中，**你坐在哪里极其重要**。牌桌有命名位置，位置决定下注顺序。**最后**行动是巨大优势，因为你能在决定前看到其他所有人的行动。',
          },
          {
            type: 'position-table',
            content: '带有位置名称的 9 人扑克桌',
          },
          {
            type: 'table',
            content: '位置层级（最强 → 最弱）',
            tableData: {
              headers: ['位置', '缩写', '翻牌后何时行动', '强度'],
              rows: [
                ['按钮位', 'BTN', '最后（最好）', '★★★★★'],
                ['Cutoff', 'CO', '倒数第二', '★★★★☆'],
                ['Hijack', 'HJ', '倒数第三', '★★★☆☆'],
                ['Lojack', 'LJ', '倒数第四', '★★☆☆☆'],
                ['Under the Gun +2', 'UTG+2', '前位', '★★☆☆☆'],
                ['Under the Gun +1', 'UTG+1', '前位', '★★☆☆☆'],
                ['Under the Gun', 'UTG', '第一（最差）', '★☆☆☆☆'],
                ['小盲', 'SB', '翻牌前倒数第二，翻牌后第一', '★☆☆☆☆'],
                ['大盲', 'BB', '翻牌前最后，翻牌后第二', '★★☆☆☆'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**按钮位为王。** 最后行动意味着你在决定前能看到其他所有人的行动。你拥有最大信息量。小盲正好相反——你在每条翻牌后街都最先行动，信息最少。',
          },
          {
            type: 'key-point',
            content: '在前位打得**更紧**（更少手牌）。在后位打得**更宽**（更多手牌）。这是位置的第一条规则。',
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 2: The Information Game
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'module2',
    title: '信息博弈',
    tagline: '停止只想一手牌。开始用范围思考。',
    icon: '🧠',
    weekEquivalent: '第 2 周',
    badgeId: 'range-ranger',
    belt: 'blue',
    color: '#3b82f6',
    treatiseSections: [1, 2],
    lessons: [
      {
        id: 'module2-lesson1',
        title: '扑克不是关于牌本身',
        estimatedMinutes: 6,
        xpReward: 10,
        keyTerms: [
          { term: '信息博弈', definition: '扑克的真实本质——管理对隐藏牌的不确定性' },
          { term: 'GTO', definition: 'Game Theory Optimal——一种不能被系统性剥削的策略' },
          { term: '剥削', definition: '偏离平衡打法，以便在对手犯可预测错误时获利' },
        ],
        sections: [
          {
            type: 'text',
            content: '大多数初学者认为扑克就是“拿到好牌”。他们错了。扑克是一种**信息博弈**——在隐藏信息下反复做决策的问题。',
          },
          {
            type: 'table',
            content: '扑克中每个元素真正意味着什么',
            tableData: {
              headers: ['表面特征', '实际含义'],
              rows: [
                ['牌', '私有信息'],
                ['下注', '信息传递 + 风险转移'],
                ['位置', '信息优势'],
                ['筹码深度', '未来威胁能力'],
                ['牌面结构', '权益分布转移'],
                ['范围', '隐藏手牌上的概率分布'],
                ['GTO', '这些分布上的均衡策略'],
                ['剥削', '从对手偏离中获利'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**弱玩家会问：** “我有顶对吗？”\n\n**强玩家会问：** “在这个牌面上，我的范围（range）相对于对手的范围是什么样子，哪些手牌想下注？”',
          },
          {
            type: 'key-point',
            content: 'GTO = 你的**防守基线**（不能被剥削）。剥削型打法（exploitative play）= 当对手犯错时你**赚钱**的方式。',
          },
        ],
      },
      {
        id: 'module2-lesson2',
        title: '思维升级：用范围思考',
        estimatedMinutes: 8,
        xpReward: 10,
        keyTerms: [
          { term: '范围', definition: '根据玩家行动，他们可能合理持有的完整手牌集合' },
          { term: '范围优势', definition: '当你的整体范围比对手范围拥有更多权益（equity）时' },
          { term: '牌面互动', definition: '公共牌与玩家可能范围连接得有多强' },
        ],
        sections: [
          {
            type: 'text',
            content: '扑克思维中最重要的转变，是从**单手牌思考**转向**范围思考**。',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**初学者想：** “我有 A♠Q♠。”\n\n**现代扑克想：** “我拿着翻牌前开池范围中的一个组合。在这个翻牌面上，我的范围相对于对手范围具有某些权益和坚果密度属性。”',
          },
          {
            type: 'text',
            content: '想象你在 Button 加注。Big Blind 跟注。你的按钮位加注范围很可能包含：强口袋对子（AA–TT）、中等对子（99–22）、强 broadway（AK, AQ, AJ）、同花 A（A2s+）、同花 K、同花连张。',
          },
          {
            type: 'text',
            content: '现在翻牌是 **A♣ 7♦ 2♠**。谁有范围优势？你（加注者）有——因为你的范围里有更多 Ace-x、更多 AA 和 AK。',
          },
          {
            type: 'text',
            content: '但如果翻牌是 **8♠ 7♠ 6♦**，现在 Big Blind 有优势——他们的范围中有更多 8-7、7-6、9-8 这类与协调牌面连接的手牌。',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: '**同一手牌会根据范围语境变强或变弱。** AA 在 A-7-2 彩虹面上非常强。AA 在 9-8-7 两同花面上则很脆弱。',
          },
          {
            type: 'key-point',
            content: '永远问：“在这个 BOARD 上，我的 RANGE 相对于他们的 RANGE 是什么样子？”——而不只是“我有什么？”',
          },
        ],
      },
      {
        id: 'module2-lesson3',
        title: '范围记号',
        estimatedMinutes: 6,
        xpReward: 10,
        keyTerms: [
          { term: 's (suited)', definition: '同花——例如 AKs 表示 A 和 K 是同一花色' },
          { term: 'o (offsuit)', definition: '不同花——例如 AKo 表示 A 和 K 是不同花色' },
          { term: 'A2s+', definition: '从 A2 到 AK 的所有同花 Ace-x 手牌' },
          { term: 'TT+', definition: '口袋 T 和所有更强对子（TT, JJ, QQ, KK, AA）' },
        ],
        sections: [
          {
            type: 'text',
            content: '扑克使用简写记号来紧凑描述范围。学习这些记号是必需的。',
          },
          {
            type: 'table',
            content: '范围记号参考',
            tableData: {
              headers: ['记号', '含义', '示例手牌'],
              rows: [
                ['AA', '恰好口袋 A', 'A♠A♥, A♠A♦, A♠A♣, A♥A♦, A♥A♣, A♦A♣'],
                ['AKs', '仅同花 Ace-King', 'A♠K♠, A♥K♥, A♦K♦, A♣K♣'],
                ['AKo', '仅不同花 Ace-King', '花色不同的 AK（12 个组合）'],
                ['AK', 'Ace-King（同花和不同花都包括）', '全部 16 个组合'],
                ['TT+', 'T 或更好（对子）', 'TT, JJ, QQ, KK, AA'],
                ['A2s+', '所有同花 A', 'A2s, A3s, A4s, ..., AKs'],
                ['87s', '同花 Eight-Seven', '只有同一花色的手牌'],
                ['JTo', '不同花 Jack-Ten', '只有不同花色组合'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'tip',
            content: '“+”符号表示“这手牌以及所有更强版本”。所以 JJ+ 表示 JJ, QQ, KK, AA。ATs+ 表示 ATs, AJs, AQs, AKs。',
          },
          {
            type: 'key-point',
            content: '把范围想成一**组手牌标签**，而不是单张牌。“我在 UTG 的加注范围里”意味着你可能持有这个集合中的任何手牌。',
          },
        ],
      },
      {
        id: 'module2-lesson4',
        title: '范围矩阵',
        estimatedMinutes: 7,
        xpReward: 10,
        keyTerms: [
          { term: '13×13 矩阵', definition: '所有 169 种可能起手牌类别的可视化表示' },
          { term: '对子对角线', definition: '从左上（AA）到右下（22）的对角线——全部口袋对子' },
          { term: '同花三角', definition: '矩阵右上三角——所有同花非对子手牌' },
          { term: '不同花三角', definition: '左下三角——所有不同花非对子手牌' },
        ],
        sections: [
          {
            type: 'text',
            content: '扑克恰好有 169 种独特起手牌类型。我们用一个 13×13 矩阵来组织它们，两条轴都是牌点（A 在左上，2 在右下）。',
          },
          {
            type: 'range-grid',
            content: '这是范围矩阵。对角线（左上到右下）包含口袋对子。对角线上方是同花手牌。对角线下方是不同花手牌。',
            rangeHighlight: [],
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**AA** 是左上角（最强对子）。**22** 是右下角（最弱对子）。**AKs** 就在 AA 右侧（同花手牌在右上）。**AKo** 就在 AA 下方（不同花手牌在左下）。',
          },
          {
            type: 'key-point',
            content: '你可以通过给这个矩阵中的格子上色来描述任何范围。更宽的范围（更多手牌）会填满更多格子。紧范围填得更少。',
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 3: Counting What Matters
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'module3',
    title: '计算真正重要的东西',
    tagline: '掌握组合数学（combinatorics）、EV、底池赔率（pot odds）与 MDF。',
    icon: '🔢',
    weekEquivalent: '第 3 周',
    badgeId: 'math-wizard',
    belt: 'blue',
    color: '#8b5cf6',
    treatiseSections: [3, 4, 5, 6],
    lessons: [
      {
        id: 'module3-lesson1',
        title: '组合数学：隐藏信息的算术',
        estimatedMinutes: 8,
        xpReward: 10,
        keyTerms: [
          { term: '组合（combos）', definition: '一手牌可被发出的不同具体组合数量' },
          { term: '口袋对子（pocket pair）', definition: '6 种组合 — 例如 AA 有 6 种发牌方式 (C(4,2) = 6)' },
          { term: '同花牌（suited hand）', definition: '4 种组合 — 每种花色各一种' },
          { term: '非同花牌（offsuit hand）', definition: '12 种组合 — 4 种花色 × 4 种花色减去 4 种同花 = 12' },
        ],
        sections: [
          {
            type: 'text',
            content: '德州扑克（Hold\'em）中共有 **1,326** 种可能的两张起手牌（52 选 2）。但我们会把它们归为 169 个类别。每个类别内部，具体牌面组合的数量并不相同。',
          },
          {
            type: 'table',
            content: '组合数量 — 三条核心规则',
            tableData: {
              headers: ['手牌类型', '示例', '组合数', '原因'],
              rows: [
                ['口袋对子', 'AA', '6', '从 4 种花色中选 2 张：C(4,2) = 6'],
                ['同花牌', 'AKs', '4', '每种花色一种（♠♥♦♣）'],
                ['非同花牌', 'AKo', '12', '总共 4×4=16，减去 4 种同花 = 12'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**AK 总计 = 16 种组合** = 4（AKs）+ 12（AKo）。这就是为什么非同花牌出现频率远高于同花牌 — 12 对 4。',
          },
          {
            type: 'text',
            content: '这很重要，因为**概率存在于组合中，而不是手牌标签中**。如果有人说“我把他放在 AK 上”，你应该想到“那最多是 16 种组合”。如果牌面上有 A♠，而你手持 A♦，对手范围（range）中剩余的 A 组合就更少。',
          },
          {
            type: 'key-point',
            content: '记住：**对子 = 6，同花 = 4，非同花 = 12。** 这三个数字是组合计数的基础。',
          },
        ],
      },
      {
        id: 'module3-lesson2',
        title: '阻断牌',
        estimatedMinutes: 6,
        xpReward: 10,
        keyTerms: [
          { term: '阻断牌（blocker）', definition: '你手中持有的一张牌，会减少对手可能拥有强牌的组合数量' },
          { term: '优秀诈唬阻断牌', definition: '阻断对手会跟注的强牌，同时不阻断他们会弃牌的弱牌' },
          { term: '反阻断牌（anti-blocker）', definition: '你的牌没有阻断对手会弃掉的牌 — 你希望对手仍然能够弃牌' },
        ],
        sections: [
          {
            type: 'text',
            content: '**阻断牌（blocker）**是你手中一张会从对手范围中移除某些可能手牌的牌。当你持有某张牌时，对手就不可能持有完全同一张牌。',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**牌面：K♠ Q♠ 7♦ 4♣ 2♠（三张黑桃）**\n\n如果你持有 **A♠**，对手就不可能用 A♠-x♠ 组成坚果同花。你“阻断”了坚果同花。这让 A♠ 成为一张强力诈唬牌。',
          },
          {
            type: 'table',
            content: '诈唬阻断牌检查清单',
            tableData: {
              headers: ['特征', '描述', '为什么重要'],
              rows: [
                ['阻断跟注牌', '你的牌位于对手强牌范围内', '能跟注你诈唬的坚果牌更少'],
                ['不阻断弃牌', '你的牌不在对手弱牌范围内', '仍有更多弱牌可以弃掉'],
                ['摊牌价值差', '若被边缘牌跟注，你的手牌会输', '纯诈唬 — 需要弃牌权益（fold equity）才能盈利'],
                ['可信的价值线', '你的下注模式能够代表强牌', '对手必须考虑你可能持有坚果牌'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: '**阻断牌不是魔法。** 它们只是更大 EV 计算中的小幅概率调整。一个把坚果组合从 12 降到 9 的阻断牌确实有帮助 — 但如果 EV 已经明显为负，阻断牌救不了你。',
          },
        ],
      },
      {
        id: 'module3-lesson3',
        title: '期望值（EV）',
        estimatedMinutes: 8,
        xpReward: 10,
        keyTerms: [
          { term: 'EV（期望值）', definition: '某个行动重复很多次后的平均盈利或亏损' },
          { term: '+EV', definition: '长期平均能够赚钱的决策' },
          { term: '-EV', definition: '长期平均会亏钱的决策' },
          { term: '诈唬盈亏平衡点', definition: '让一次诈唬盈利所需的最低弃牌频率' },
        ],
        sections: [
          {
            type: 'text',
            content: '每个扑克决策都有一个**期望值（EV）** — 如果你把这个决策重复数千次，它的平均结果是什么。EV 是唯一真正重要的记分牌。',
          },
          {
            type: 'formula',
            formulaLabel: '期望值公式',
            formula: 'EV = (probability of winning × amount won) − (probability of losing × amount lost)',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**诈唬示例：** Pot = $100。你用 $50 下注诈唬。\n\n你的风险：$50。若对手弃牌，你的回报：$100。\n\n盈亏平衡弃牌频率 = Bet ÷ (Pot + Bet) = 50 ÷ 150 = **33.3%**\n\n如果对手弃牌频率超过 33.3%，你的诈唬就是 +EV。',
          },
          {
            type: 'formula',
            formulaLabel: '诈唬盈亏平衡公式',
            formula: 'Required folds = Bet ÷ (Pot + Bet)',
          },
          {
            type: 'key-point',
            content: 'EV 不是关于赢下某一手牌 — 而是关于做出能在**数千次重复中**盈利的正确决策。你可以做出一次 +EV 跟注，却仍然输掉这一手。',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**例题 1：诈唬 EV**\nPot = $100。你用 $50 纯诈唬。对手 40% 的时候弃牌。\n\nEV = P(fold) × pot_won + P(call) × amount_lost\nEV = 0.40 × $100 + 0.60 × (−$50)\nEV = $40 − $30 = **+$10**\n\n这个诈唬是盈利的，因为对手弃牌足够频繁。',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**例题 2：价值下注 EV**\nPot = $80。你用 $60 做价值下注。对手用其范围的 50% 跟注。被跟注时，你 70% 的时候获胜（你对跟注范围的权益（equity））。\n\nEV = P(fold) × $80 + P(call) × [0.70 × ($80+$60+$60) − 0.30 × $60]\nEV = 0.50 × $80 + 0.50 × [0.70 × $200 − 0.30 × $60]\nEV = $40 + 0.50 × [$140 − $18]\nEV = $40 + $61 = **+$101**\n\n用强牌针对跟注范围做价值下注非常盈利。',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**例题 3：跟注 EV**\nPot = $100。对手下注 $50。你必须跟注 $50 来赢取 $150。\n\nRequired equity = 50 / (100 + 50 + 50) = 25%\n\n如果你的手牌相对对手下注范围有 28% 权益：\nEV(call) = 0.28 × $200 − 0.72 × $50 = $56 − $36 = **+$20**\n\n由于 28% > 25%，跟注具有正 EV。即使很小的权益优势也足够。',
          },
          {
            type: 'step-list',
            content: 'EV 计算流程（3 步）：',
            steps: [
              '**识别结果** — 如果对手弃牌、跟注、加注，会发生什么？',
              '**分配概率** — 根据对手范围与倾向估计每种结果发生的频率',
              '**计算：** EV = Σ [P(outcome) × payoff(outcome)] — 对所有结果求和',
            ],
          },
        ],
      },
      {
        id: 'module3-lesson4',
        title: '底池赔率（pot odds）',
        estimatedMinutes: 7,
        xpReward: 10,
        keyTerms: [
          { term: '底池赔率（pot odds）', definition: '底池大小与跟注金额的比例 — 告诉你跟注所需的最低权益' },
          { term: '所需权益（required equity）', definition: '让跟注盈利所需的最低胜率' },
          { term: '权益（equity）', definition: '如果发完所有剩余牌，你赢得底池的概率' },
        ],
        sections: [
          {
            type: 'text',
            content: '面对下注时，**底池赔率（pot odds）**会告诉你：为了让跟注盈利，你的手牌需要多少最低权益。',
          },
          {
            type: 'formula',
            formulaLabel: '所需权益公式',
            formula: 'Required equity = Call ÷ (Pot + Bet + Call)',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**示例：** Pot = $100。对手下注 $50。你必须跟注 $50。\n\nRequired equity = 50 ÷ (100 + 50 + 50) = 50 ÷ 200 = **25%**\n\n如果你的手牌对抗对手下注范围至少有 25% 胜率，跟注就是盈利的。',
          },
          {
            type: 'table',
            content: '下注尺度参考表',
            tableData: {
              headers: ['对手下注（底池百分比）', '跟注所需权益', '对手诈唬所需弃牌率', '你的 MDF'],
              rows: [
                ['33% pot', '20%', '25%', '75%'],
                ['50% pot', '25%', '33.3%', '66.7%'],
                ['100% pot', '33.3%', '50%', '50%'],
                ['200% pot', '40%', '66.7%', '33.3%'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: '**底池赔率 ≠ MDF。** 底池赔率回答：“这手牌能不能跟注？”MDF 回答：“我的范围必须继续多少？”这是两个不同问题，初学者经常混淆。',
          },
          {
            type: 'scenario',
            scenarioData: {
              pot: '$120',
              stacks: '$200 有效筹码',
              position: '你在 BB，对手在 BTN',
              action: 'Flop: K♠7♦2♣ — 你过牌，对手在转牌 9♥ 下注 $60（50% pot）。你持有 J♠T♠（同花听牌 + 卡顺听牌）。',
              board: [
                { rank: 'K', suit: 'spades' },
                { rank: '7', suit: 'diamonds' },
                { rank: '2', suit: 'clubs' },
                { rank: '9', suit: 'hearts' },
              ],
            },
            content: '逐步计算这个转牌同花听牌跟注的底池赔率。',
          },
          {
            type: 'step-list',
            content: '完整底池赔率决策流程：',
            steps: [
              '**数出牌（outs）** — 你有同花听牌（9 张黑桃 outs）+ Q 或 8 完成顺子的卡顺听牌（+4 outs，但其中 2 张与同花重叠）。约有 **12 张干净 outs**。',
              '**估算权益（2 倍法则）** — 在转牌：12 outs × 2 = 到河牌提升为成牌约有 ~24% 权益。',
              '**计算所需权益** — pot 是 $120，对手下注 $60：required equity = $60 / ($120 + $60 + $60) = 60/240 = **25%**。',
              '**比较：24% vs 25%** — 直接底池赔率略微不足。不过你还有隐含赔率（击中后未来还能下注赢钱）。结合位置与隐含赔率，这是一次边缘跟注或弃牌，取决于读牌。',
              '**决策** — 面对不狡猾且隐含赔率较好的对手，跟注可以辩护。面对不会在你击中同花后付钱的玩家，弃牌。',
            ],
          },
          {
            type: 'key-point',
            content: '底池赔率给出跟注所需的**最低**权益。隐含赔率（未来价值）可以让当前权益略微不足的跟注变得合理 — 但前提是你击中后对手仍会继续付钱。',
          },
        ],
      },
      {
        id: 'module3-lesson5',
        title: '最小防守频率（MDF）',
        estimatedMinutes: 6,
        xpReward: 10,
        keyTerms: [
          { term: 'MDF', definition: '最小防守频率（Minimum Defense Frequency）— 你的范围中必须继续的比例，用于防止对手自动盈利诈唬' },
          { term: '自动盈利诈唬', definition: '一种因你弃牌过多而盈利的诈唬，与其具体持有什么牌无关' },
          { term: '平衡对手', definition: '使用价值牌与诈唬最优混合策略的玩家' },
        ],
        sections: [
          {
            type: 'text',
            content: '最小防守频率（MDF）告诉你：面对下注时，你的**范围**（不只是当前这手牌）必须继续多少，才能防止对手用任意两张牌盈利诈唬。',
          },
          {
            type: 'formula',
            formulaLabel: '最小防守频率',
            formula: 'MDF = Pot ÷ (Pot + Bet)',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**示例：** Pot = $100。对手下注 $100。\n\nMDF = 100 ÷ 200 = **50%**\n\n你必须用至少 50% 的范围继续（跟注或加注）。如果你弃牌超过 50%，对手用任意牌诈唬都能盈利。',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: '**MDF 有局限！** 它假设面对的是平衡对手，并且处在类似河牌、没有未来街的局面。面对一个从不诈唬的玩家，按 MDF 频率防守意味着反复支付其价值牌。MDF 保护你对抗平衡 — 不是对抗诚实。',
          },
          {
            type: 'key-point',
            content: 'GTO 说：面对**平衡**对手，要防守得足够多。剥削型打法（exploitative play）说：如果对手不平衡（从不诈唬），就比 MDF 建议弃得更多。',
          },
        ],
      },
      {
        id: 'module3-lesson6',
        title: '权益与出牌：2 倍与 4 倍法则',
        estimatedMinutes: 10,
        xpReward: 15,
        keyTerms: [
          { term: '出牌（out）', definition: '发出后能完成你的听牌并让你成为最佳牌的一张牌' },
          { term: '4 倍法则', definition: '在翻牌：用 outs × 4 估算到河牌提升成牌的权益' },
          { term: '2 倍法则', definition: '在转牌：用 outs × 2 估算到河牌提升成牌的权益' },
          { term: '脏 out（dirty out）', definition: '一张能完成你的听牌、但很可能同时让对手形成更强牌的 out' },
          { term: '坚果同花听牌', definition: '你手中持有对应花色 A 的同花听牌 — 最强可能的同花听牌' },
        ],
        sections: [
          {
            type: 'text',
            content: '**出牌（out）**是牌堆中剩余的一张牌；如果它发出，就能让你的手牌成为最佳牌。准确知道 outs 能让你快速估算权益，并做出正确的底池赔率决策。',
          },
          {
            type: 'table',
            content: '常见听牌类型及其权益近似值：',
            tableData: {
              headers: ['听牌类型', 'Outs', '翻牌 → 河牌（×4）', '转牌 → 河牌（×2）'],
              rows: [
                ['同花听牌', '9', '~36%', '~18%'],
                ['两头顺听牌（OESD）', '8', '~32%', '~16%'],
                ['组合听牌：同花 + OESD', '15', '~60%', '~30%'],
                ['组合听牌：同花 + 卡顺', '12', '~48%', '~24%'],
                ['卡顺听牌', '4', '~16%', '~8%'],
                ['两张高牌（对成对牌）', '6', '~24%', '~12%'],
                ['暗三条听牌（口袋对子对两张高牌）', '2', '~8%', '~4%'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: '**脏 Outs：谨慎计算你数的牌**\n\n并非所有 outs 都是干净的。“脏 out”会完成你的听牌，但同时让对手形成更强的牌。\n\n示例：你在 K♠Q♠3♦ 牌面持有 T♠9♠。你有同花听牌（9 张 outs）。但能完成你顺子的 J，也会让持有 AJ 或 JT 的对手形成更强顺子。这个 J 对顺子来说是脏 out，虽然对同花仍然是干净 out。\n\n另外：如果你在听两对，而对手有葫芦听牌，你的一些两对 outs 也会提升他们的牌力。在这些情况下要下调 out 数量。',
          },
          {
            type: 'scenario',
            scenarioData: {
              pot: '$100',
              stacks: '$200 有效筹码',
              position: '你在 BB，对手是 BTN',
              action: 'Flop: A♠8♠3♦。对手下注 $50（50% pot）。你持有 J♠T♠。',
              board: [
                { rank: 'A', suit: 'spades' },
                { rank: '8', suit: 'diamonds' },
                { rank: '3', suit: 'diamonds' },
              ],
            },
            content: '你有坚果同花听牌（J♠T♠ — J♠ 是阻断最佳同花的强阻断牌）。我们来计算是否跟注。',
          },
          {
            type: 'step-list',
            content: '决策流程：',
            steps: [
              '**数 outs** — 同花有 9 张黑桃 outs。Q、K 给你一些顺子潜力，但在这个牌面上较边缘/偏脏。使用 **9 张干净 outs**。',
              '**应用 4 倍法则** — 9 × 4 = 到河牌提升成牌约有 ~36% 权益。',
              '**计算所需权益** — pot = $100，bet = $50：required = $50 / ($100+$50+$50) = 50/200 = **25%**。',
              '**比较** — 36% > 25%。你的权益显著高于所需权益。**跟注是正确的。**',
              '**考虑隐含赔率** — 如果转牌击中黑桃，对手通常会支付第二次下注。这让跟注比直接底池赔率显示的更盈利。',
            ],
          },
          {
            type: 'key-point',
            content: '**翻牌用 4 倍法则，转牌用 2 倍法则。** 这些是近似值 — 对典型听牌数量通常精确到 1-2%。在应用倍数前，始终仔细数 outs，并剔除脏 outs。',
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 4: Position Power
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'module4',
    title: '位置的力量',
    tagline: '位置是扑克中最大的结构性优势。',
    icon: '📍',
    weekEquivalent: '第 4 周',
    badgeId: 'position-pro',
    belt: 'purple',
    color: '#a855f7',
    treatiseSections: [9, 10, 11, 12],
    lessons: [
      {
        id: 'module4-lesson1',
        title: '位置层级',
        estimatedMinutes: 6,
        xpReward: 10,
        keyTerms: [
          { term: '有位置（IP）', definition: '在对手之后行动 — 先看到他们的行动再决定' },
          { term: '无位置（OOP）', definition: '在对手之前行动 — 被迫在信息更少的情况下决策' },
          { term: 'RFI', definition: 'Raise First In — 在你之前无人加注时率先加注入池' },
        ],
        sections: [
          {
            type: 'text',
            content: '位置是指在对手之后行动的结构性优势。它每一手、每一条街都值筹码。',
          },
          {
            type: 'position-table',
            content: '位置强度可视化',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**为什么 Button 是王者：** (1) 翻牌后每条街最后行动。(2) 只剩两名玩家需要击败（盲注位）。(3) 利用位置控制底池大小。(4) 可以盈利偷盲。(5) 更好实现权益 — 决策前能先看到对手过牌。',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: '**Small Blind 很尴尬：** 你已经投入了筹码（半个 BB），但翻牌后每条街都最先行动。尽管已经投入，你在翻牌后拥有的信息最少。在 SB 要打得紧。',
          },
        ],
      },
      {
        id: 'module4-lesson2',
        title: '按位置划分的开池范围',
        estimatedMinutes: 8,
        xpReward: 10,
        keyTerms: [
          { term: '开池范围（opening range）', definition: '翻牌前无人入池时，你选择加注的手牌集合' },
          { term: '线性范围（linear range）', definition: '从最强牌向下连续选择 — 主要目标是价值加注时使用' },
          { term: '极化范围（polarized range）', definition: '非常强的牌 + 诈唬 — 在加注以施加最大压力时使用' },
          { term: '压缩范围（condensed range）', definition: '包含许多中等强度手牌 — 典型于跟注范围' },
        ],
        sections: [
          {
            type: 'text',
            content: '翻牌前开池多宽取决于位置。核心原则：**前位更紧，后位更宽。**',
          },
          {
            type: 'table',
            content: '按位置划分的开池范围指南',
            tableData: {
              headers: ['位置', '开池宽度', '关键手牌', '避免'],
              rows: [
                ['UTG', '紧（~15%）', 'TT+, AJs+, KQs, AQo+', '弱非同花 A、弱 K、垃圾连张'],
                ['HJ', '中等偏紧（~20%）', '77+, ATs+, KJs+, QJs, AJo+', '弱非同花牌、不连贯垃圾牌'],
                ['CO', '中等（~25%）', '55+, A8s+, KTs+, QTs+, JTs', '非常弱的非同花牌'],
                ['BTN', '宽（~40–50%）', '大多数对子、Broadway、同花牌、同花连张', '只避开最差的垃圾牌'],
                ['SB', '加注或弃牌', '面对单一对手 BB 时宽范围加注，否则弃牌', '跛入通常较弱'],
                ['BB', '宽范围防守', '面对开池宽防守，尤其是小尺度开池', '被支配的垃圾牌、反向隐含赔率手牌'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**范围类型示例：**\n\n**线性（BTN 对 CO 3-bet）：** AK, KK, QQ, JJ, TT, AQs — 连续排列的强牌。\n\n**极化（BTN 对 CO 3-bet）：** KK, AA, AKs + A5s, A4s, 76s — 坚果牌 + 诈唬，跳过中等牌。',
          },
        ],
      },
      {
        id: 'module4-lesson3',
        title: 'BB 防守',
        estimatedMinutes: 6,
        xpReward: 10,
        keyTerms: [
          { term: 'BB 防守', definition: '在 BB 位置跟注（或再加注）一次开池加注' },
          { term: '折扣（discount）', definition: 'BB 已经投入 1BB，因此跟注的相对成本更低' },
          { term: '反向隐含赔率', definition: '一手牌经常形成第二好牌，输大底池、赢小底池的情况' },
        ],
        sections: [
          {
            type: 'text',
            content: 'BB 很独特：你已经投入 1BB，因此跟注一次开池加注只需要支付**差额**（如果有人加注到 3BB，你跟注的是 2BB，而不是 3BB）。这个折扣允许更宽的防守。',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '面对小尺度开池时，**防守要比直觉更宽**。BTN 开池到 2.5BB，而 BB 已有 1BB，意味着你获得 3.5:1.5 = 2.3:1 的底池赔率。许多手牌都值得跟注。',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: '**不要防守垃圾牌。** 避免：弱非同花不连贯手牌（T2o, 83o, 52o）、被支配手牌（K3o, J4o）、以及经常形成第二好牌的反向隐含赔率手牌。',
          },
        ],
      },
      {
        id: 'module4-lesson4',
        title: '筹码深度',
        estimatedMinutes: 7,
        xpReward: 10,
        keyTerms: [
          { term: '大盲（BB）', definition: '扑克中衡量筹码深度的标准单位' },
          { term: '深筹码（deep stacks）', definition: '100BB+ — 隐含赔率高，可玩手牌价值上升' },
          { term: '短筹码（short stacks）', definition: '低于 25BB — 弃牌权益变得关键，push/fold 策略占主导' },
          { term: '隐含赔率（implied odds）', definition: '你击中强牌后未来还能赢到的钱' },
        ],
        sections: [
          {
            type: 'text',
            content: '筹码深度 — 以大盲衡量 — 会从根本上改变哪些手牌有价值。',
          },
          {
            type: 'table',
            content: '不同筹码深度的战略特征',
            tableData: {
              headers: ['筹码深度', '战略模式', '价值上升的手牌'],
              rows: [
                ['100BB+', '深筹码扑克 — 隐含赔率主导', '同花连张、小对子、能形成坚果的手牌'],
                ['60BB', '标准锦标赛深度', '高牌手牌、对子、3-bet 底池更重要'],
                ['40BB', '压力增加', '打光筹码门槛变化，价值牌更强'],
                ['25BB', '再全下筹码深度', '开池尺度重要，全下压力增加'],
                ['15BB', 'Push/fold 模式', '高牌、口袋对子、阻断牌'],
                ['<10BB', '全下/弃牌紧急模式', '任何合理权益 + 弃牌权益'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**76s 深筹码 vs 短筹码：** 在 100BB 时，76s 是黄金 — 翻牌成顺时你可能赢下 100BB 底池。在 12BB 时，A5o 可能更好：它阻断 A，并且全下时有不错的高牌权益。',
          },
        ],
      },
      {
        id: 'module4-lesson5',
        title: '锦标赛 vs 现金局',
        estimatedMinutes: 5,
        xpReward: 10,
        keyTerms: [
          { term: 'ICM', definition: '独立筹码模型（Independent Chip Model）— 解释锦标赛筹码具有非线性金钱价值这一事实' },
          { term: '筹码 EV（Chip EV）', definition: '原始筹码价值 — 用于现金局' },
          { term: '$EV', definition: '美元期望值 — 用于锦标赛；会考虑奖金结构' },
        ],
        sections: [
          {
            type: 'text',
            content: '现金局使用**筹码 EV**：赢到的每一枚筹码都等于一枚筹码的价值。锦标赛使用 **$EV**（美元价值），由于奖金结构，其价值是非线性的。',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**ICM 现实：** 在锦标赛中筹码翻倍并不意味着奖金权益翻倍。生存本身有金钱价值。这会让你在泡沫期或奖金跳档附近跟注全下时紧得多。',
          },
          {
            type: 'key-point',
            content: '**锦标赛规则：** 主动进攻（全下）获得价值；跟注打光筹码损失价值。当你全下时，可以通过对手弃牌立即获胜。当你跟注全下时，必须摊牌获胜，而且还冒着被淘汰的风险。',
          },
        ],
      },
      {
        id: 'module4-lesson6',
        title: '按位置划分的翻牌前范围表',
        estimatedMinutes: 12,
        xpReward: 15,
        keyTerms: [
          { term: '开池范围（opening range）', definition: '在特定位置，你主动入池（率先加注）所使用的手牌集合' },
          { term: 'VPIP', definition: 'Voluntarily Put money In Pot — 玩家自愿投入底池的手牌百分比；识别松或紧玩家的关键数据' },
          { term: '线性 3-bet 范围', definition: '只包含你最强手牌的 3-bet 范围 — 价值牌偏重，没有诈唬' },
          { term: '极化 3-bet 范围', definition: '混合超强牌与诈唬的 3-bet 范围 — 要么是坚果，要么是空气，中间牌很少' },
          { term: '平跟范围（flatting range）', definition: '选择跟注加注而不是 3-bet 或弃牌的手牌 — 中等强度、可玩但不够强到 3-bet' },
        ],
        sections: [
          {
            type: 'text',
            content: '翻牌前核心原则很简单：**前位开池更紧，后位开池更宽。** 这是因为位置会贯穿整手牌 — 在 Button 打得更宽是盈利的，因为翻牌后每条街你都最后行动。',
          },
          {
            type: 'table',
            content: '按位置划分的近似开池范围（6-max，100BB，无 ante）：',
            tableData: {
              headers: ['位置', '开池 %', '示例手牌'],
              rows: [
                ['UTG (Under the Gun)', '~14%', 'TT+, AJs+, AQo+, KQs, QJs（最紧 — 还有 5 名玩家待行动）'],
                ['MP (Middle Position)', '~18%', '99+, ATs+, AJo+, KJs+, QJs（略宽）'],
                ['CO (Cutoff)', '~25%', '77+, A8s+, A9o+, KTs+, QTs+, JTs（位置更好，因此更宽）'],
                ['BTN (Button)', '~40%', '22+, A2s+, A5o+, K7s+, Q8s+, J8s+, T8s+, 97s+, 87s（非常宽 — 最佳位置）'],
                ['SB (Small Blind)', '~40%（加注或弃牌）', '类似 BTN 范围，但面对强前位开池更紧；使用加注或弃牌策略，避免跛入'],
                ['BB (Big Blind)', '面对 BTN 防守 ~45-55%', '由于价格优势宽范围跟注：22+、大多数同花牌、许多非同花 Broadway（已支付 1BB）'],
              ],
            },
          },
          {
            type: 'range-grid',
            content: 'UTG 开池范围（~14%）— 在还有 5 名玩家待行动时，这些是你可以盈利使用的手牌：',
            rangeHighlight: ['AA','KK','QQ','JJ','TT','AKs','AQs','AJs','ATs','AKo','AQo','KQs'],
          },
          {
            type: 'range-grid',
            content: 'BTN 开池范围（~40%）— 翻牌后最后行动，因此可以盈利使用更多手牌：',
            rangeHighlight: [
              'AA','KK','QQ','JJ','TT','99','88','77','66','55','44','33','22',
              'AKs','AQs','AJs','ATs','A9s','A8s','A7s','A6s','A5s','A4s','A3s','A2s',
              'AKo','AQo','AJo','ATo','A9o','A8o','A7o','A6o','A5o',
              'KQs','KJs','KTs','K9s','K8s','K7s',
              'KQo','KJo','KTo',
              'QJs','QTs','Q9s','Q8s',
              'QJo','QTo',
              'JTs','J9s','J8s',
              'JTo',
              'T9s','T8s','T7s',
              '98s','97s','96s',
              '87s','86s',
              '76s','75s',
              '65s','64s',
              '54s',
            ],
          },
          {
            type: 'range-grid',
            content: 'BB 面对 BTN 开池的防守范围（~50%）— 你获得 3:1 赔率，并且已经投入 1BB：',
            rangeHighlight: [
              'AA','KK','QQ','JJ','TT','99','88','77','66','55','44','33','22',
              'AKs','AQs','AJs','ATs','A9s','A8s','A7s','A6s','A5s','A4s','A3s','A2s',
              'AKo','AQo','AJo','ATo','A9o','A8o','A7o',
              'KQs','KJs','KTs','K9s','K8s','K7s','K6s','K5s',
              'KQo','KJo','KTo',
              'QJs','QTs','Q9s','Q8s','Q7s',
              'QJo','QTo','Q9o',
              'JTs','J9s','J8s','J7s',
              'JTo','J9o',
              'T9s','T8s','T7s','T6s',
              'T9o','T8o',
              '98s','97s','96s','95s',
              '98o','97o',
              '87s','86s','85s',
              '76s','75s','74s',
              '65s','64s',
              '54s','53s',
            ],
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**3-Bet 范围：线性 vs 极化**\n\n**线性 3-bet**（价值偏重）：你只用优质牌 3-bet — QQ+, AKs, AKo。简单但容易被剥削，因为你总是强牌。\n\n**极化 3-bet**：你用优质牌（QQ+, AKo, AKs）以及一些诈唬牌（A5s, A4s, T9s, 98s — 带阻断牌/权益的手牌）3-bet。你弃掉范围中间部分（AJo, KQs, 99）。这更难被剥削，因为你可能是坚果，也可能是空气。',
          },
          {
            type: 'key-point',
            content: '这些范围是**默认值，不是规则。** 面对紧弱玩家，可以进一步放宽。面对激进 3-bettor，要收紧开池范围。GTO 范围是基线 — 有读牌时就进行剥削。',
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 5: Reading the Board
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'module5',
    title: '阅读牌面',
    tagline: '每个翻牌都在讲故事。学会读懂它讲的是谁的故事。',
    icon: '🎯',
    weekEquivalent: '第 5 周',
    badgeId: 'board-reader',
    belt: 'purple',
    color: '#f59e0b',
    treatiseSections: [13, 14, 15],
    lessons: [
      {
        id: 'module5-lesson1',
        title: '翻牌后决策引擎',
        estimatedMinutes: 7,
        xpReward: 10,
        keyTerms: [
          { term: '翻牌后（postflop）', definition: '翻牌前之后的任何街（翻牌、转牌或河牌）' },
          { term: 'SPR（筹码底池比）', definition: '有效筹码除以底池大小 — 决定投入承诺阈值' },
        ],
        sections: [
          {
            type: 'text',
            content: '每次翻牌后决策前，强玩家都会在脑中跑一遍检查清单。多数初学者会直接跳到“我有顶对，我下注”。这很原始。',
          },
          {
            type: 'table',
            content: '10 步翻牌后决策引擎',
            tableData: {
              headers: ['步骤', '要问的问题'],
              rows: [
                ['1', '翻牌前范围是什么？'],
                ['2', '谁拥有范围优势？'],
                ['3', '谁拥有坚果优势？'],
                ['4', '谁有位置？'],
                ['5', '筹码底池比（SPR）是多少？'],
                ['6', '牌面结构如何影响权益分布？'],
                ['7', '我的范围中哪些手牌想下注？'],
                ['8', '哪种下注尺度能表达我范围的目标？'],
                ['9', '哪些手牌应该过牌？'],
                ['10', '对手如何偏离理论？'],
              ],
            },
          },
          {
            type: 'key-point',
            content: '仅这份检查清单就能让你领先多数休闲玩家。练习快速跑完它，直到变成自动反应。',
          },
        ],
      },
      {
        id: 'module5-lesson2',
        title: '牌面结构：静态 vs 动态',
        estimatedMinutes: 8,
        xpReward: 10,
        keyTerms: [
          { term: '静态牌面（static board）', definition: '转牌/河牌不太可能显著改变手牌强度的翻牌面' },
          { term: '动态牌面（dynamic board）', definition: '许多转牌/河牌会显著改变权益的翻牌面' },
          { term: '彩虹面（rainbow）', definition: '三张不同花色 — 不可能有同花听牌' },
          { term: '单花面（monotone）', definition: '三张牌同一花色 — 同花听牌危险最高' },
        ],
        sections: [
          {
            type: 'text',
            content: '牌面结构描述公共牌如何与玩家范围互动。最重要的维度是：**静态 vs 动态**。',
          },
          {
            type: 'board-demo',
            content: '静态牌面：A♣ 7♦ 2♠ — 顶对很可能保持强势，听牌有限',
            cards: [
              { rank: 'A', suit: 'clubs' },
              { rank: '7', suit: 'diamonds' },
              { rank: '2', suit: 'spades' },
            ],
          },
          {
            type: 'text',
            content: '**静态牌面**是干燥、不连贯、彩虹的翻牌面，坚果牌不太可能改变。A72 彩虹面：顶对几乎会始终是最佳牌型，听牌很少。',
          },
          {
            type: 'board-demo',
            content: '动态牌面：9♠ 8♠ 7♦ — 连贯、双色，可能有许多顺子与同花听牌',
            cards: [
              { rank: '9', suit: 'spades' },
              { rank: '8', suit: 'spades' },
              { rank: '7', suit: 'diamonds' },
            ],
          },
          {
            type: 'text',
            content: '**动态牌面**是连贯、同花或协调性强的翻牌面，许多转牌会显著改变手牌强度。9-8-7 两张黑桃：顺子可能完成，同花听牌继续发展，顶对可能被碾压。',
          },
          {
            type: 'table',
            content: '牌面结构参考',
            tableData: {
              headers: ['牌面类型', '示例', '翻牌前加注者策略', 'BB 跟注者策略'],
              rows: [
                ['干燥/静态', 'A72r, K83r, QQ4r', '频繁小下注', '经常过牌，用有权益的牌防守'],
                ['潮湿/动态', '987tt, JT8s, 654r', '更多过牌，下注更大', '更多领先下注，积极防守'],
                ['成对牌面', 'AA6r, KK4r, 772r', '频繁小下注（对手很难有三条）', '选择性抓诈唬'],
                ['高牌连贯', 'KQJr, QJTr', '混合策略，价值偏重', '坚果范围非常重要'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**第二组结构对比：Broadway vs 低牌成对**\n\nA♠K♠Q♦ — **高度动态**：三张 Broadway，两张黑桃制造顺子听牌（JT, J9, T9）、同花听牌（两张同花）以及许多两对组合。双方范围都与牌面强烈互动。\n\n2♥2♦7♣ — **超静态（低牌成对）**：对子立即减少顺子/同花可能性。双方范围中很少有手牌显著击中这个牌面。多数转牌后牌面看起来几乎一样。',
          },
          {
            type: 'board-demo',
            content: 'Broadway 密集、双色：动态 — 可能有许多听牌，范围互动强',
            cards: [
              { rank: 'A', suit: 'spades' },
              { rank: 'K', suit: 'spades' },
              { rank: 'Q', suit: 'diamonds' },
            ],
          },
          {
            type: 'board-demo',
            content: '低牌成对、彩虹：超静态 — 听牌极少，多数转牌改变很小',
            cards: [
              { rank: '2', suit: 'hearts' },
              { rank: '2', suit: 'diamonds' },
              { rank: '7', suit: 'clubs' },
            ],
          },
          {
            type: 'table',
            content: '什么让牌面变静态或动态：',
            tableData: {
              headers: ['因素', '让牌面更静态', '让牌面更动态'],
              rows: [
                ['连贯性', '有间隔（A72, K82）', '连续（876, T98）'],
                ['花色', '彩虹（三种不同花色）', '单花或双色'],
                ['牌高', '低牌（2-7）', '中张或 Broadway'],
                ['牌面对子', '成对牌面（AA7, 772）', '未成对牌面'],
              ],
            },
          },
        ],
      },
      {
        id: 'module5-lesson3',
        title: '范围优势 vs 坚果优势',
        estimatedMinutes: 7,
        xpReward: 10,
        keyTerms: [
          { term: '范围优势（range advantage）', definition: '你的整体范围比对手范围拥有更多权益（获胜更频繁）' },
          { term: '坚果优势（nut advantage）', definition: '在这个牌面上，你拥有更多最强可能手牌的组合' },
          { term: '封顶范围（capped range）', definition: '没有坚果牌的范围 — 对手知道你不可能有最佳牌' },
        ],
        sections: [
          {
            type: 'text',
            content: '范围优势与坚果优势是**不同概念**，并且会以不同方式影响策略。许多初学者会把它们混为一谈。',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**范围优势：** UTG 加注，BB 跟注。Flop: A♣ K♦ 4♠。\n\nUTG 范围中有更多 AA, KK, AK, AQ。UTG 拥有范围优势 — 其整体范围赢得更多权益。',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**坚果优势：** BTN 加注，BB 跟注。Flop: 7♠ 6♠ 5♦。\n\nBB 范围中有更多 9-8, 8-7, 7-6, 6-5, 5-5, 6-6, 7-7。BB 拥有坚果优势 — 在这个牌面上有更多最佳牌。',
          },
          {
            type: 'table',
            content: '不同优势类型的战略含义',
            tableData: {
              headers: ['局面', '典型策略'],
              rows: [
                ['范围优势，坚果优势弱', '频繁小下注 — 向对手范围的宽泛部分施压'],
                ['强坚果优势，极化', '更大下注 / 超池下注 — 从第二好牌中榨取价值'],
                ['没有优势，无位置', '更多过牌 — 保护范围，避免明牌化'],
                ['对手范围封顶', '施加更多压力 — 他们不可能持有坚果'],
                ['你的范围封顶', '更多抓诈唬，避免面对坚果牌膨胀底池'],
              ],
            },
          },
        ],
      },
      {
        id: 'module5-lesson4',
        title: '权益桶：给你的范围分类',
        estimatedMinutes: 10,
        xpReward: 15,
        keyTerms: [
          { term: '权益桶（equity bucket）', definition: '在特定牌面上，按相对权益强度对你范围内手牌进行分组的类别' },
          { term: '强价值牌（strong value）', definition: '你范围中前 ~5-10% 的手牌 — 想建立大底池的坚果与接近坚果牌' },
          { term: '抓诈唬牌（bluff-catcher）', definition: '具有摊牌价值（能击败诈唬）的中等强度手牌，但不足以价值下注' },
          { term: '空气牌（air）', definition: '摊牌价值接近为零的手牌 — 摊牌时输给对手范围中的大多数牌' },
          { term: '保护下注（protection bet）', definition: '用中等强度手牌下注，以拒绝听牌和更弱持牌实现权益，而非纯粹为了价值' },
        ],
        sections: [
          {
            type: 'text',
            content: '思考策略的一种强大方式，是把你范围中的每手牌归入一个**权益桶（equity bucket）**。你所在的桶决定你的自然行动 — 下注、过牌-跟注、过牌-弃牌或诈唬。',
          },
          {
            type: 'table',
            content: '5 个权益桶及其自然行动：',
            tableData: {
              headers: ['桶', '描述', '典型行动'],
              rows: [
                ['强价值', '坚果或接近坚果 — 你范围前 ~5-10%', '下注（尺度取决于牌面结构和对手范围）'],
                ['薄价值 / 中等强度', '强成牌，可能最好 — 顶对好踢脚、超对', '小尺度价值下注，或过牌诱导；保护与欺骗之间存在张力'],
                ['听牌', '尚未成牌但有权益 — 同花听牌、顺子听牌、组合听牌', '经常下注（半诈唬：弃牌权益 + 权益）或过牌-跟注（保护权益）'],
                ['抓诈唬牌', '弱成牌 — 能击败诈唬但输给价值下注', '过牌-跟注；很少领先下注；目标是便宜摊牌'],
                ['空气牌', '摊牌价值接近为零 — 未中听牌、无对子、弱高牌', '用阻断牌选择进行诈唬，或放弃'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**桶分布取决于范围**\n\n在 A♦7♠2♣（干燥、A 高牌面）：\n• **翻牌前加注者**的强价值桶很密集：AA, AK, AQ, AJ, AT, A7, A2。他们有许多顶对+ 手牌。\n• **BB 防守者**的强价值桶很稀薄：只有 77, 22（三条）。多数 Ax 手牌翻牌前会 3-bet，因此他们拥有较少。\n\n在 8♣7♣6♦（潮湿、连贯牌面）：\n• **BB** 的听牌桶很密集：T9, 95, 54，以及许多同花听牌。\n• **加注者**的听牌桶更弱 — 他们有超对（强价值桶），但连张手牌更少。',
          },
          {
            type: 'text',
            content: '关键洞见：**知道你的手牌属于哪个桶，就能知道你的自然行动。** 如果你的桶在这个牌面是强价值，就下注。如果是抓诈唬牌，就过牌-跟注。如果是带阻断牌的空气牌，考虑诈唬。如果是没有阻断牌的空气牌，放弃。',
          },
          {
            type: 'scenario',
            scenarioData: {
              pot: '$80',
              stacks: '$200 有效筹码',
              position: 'BTN vs BB，单次加注底池',
              action: 'Flop K♦8♠2♠。你持有 J♠T♠（同花听牌 + 后门顺子听牌）。',
              board: [
                { rank: 'K', suit: 'diamonds' },
                { rank: '8', suit: 'spades' },
                { rank: '2', suit: 'spades' },
              ],
            },
            content: '桶分析：K♦8♠2♠ 上的 J♠T♠ 是一个**强听牌**（同花有 9 张黑桃 outs）。如果一路过牌到摊牌，没有摊牌价值 — 这不是抓诈唬牌。自然行动：**半诈唬下注**，在拥有被跟注后权益的同时施加弃牌权益。',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**桶会随每条街的发牌而变化**\n\nK♦8♠2♠ 上的 J♠T♠：\n• Flop：强听牌桶 → 下注或过牌-跟注\n• Turn 发出 3♥（白板）：桶转向抓诈唬牌/空气牌（权益减少，弃牌权益下降）\n• Turn 发出 Q♠（同花完成）：桶转为**强价值** → 现在为价值下注\n\n你的手牌桶归属并不固定 — 发牌过程决定你处在哪里。',
          },
          {
            type: 'key-point',
            content: '在决定是否下注前，先问：“我在哪个桶里？”强价值 → 下注。听牌 → 半诈唬或过牌-跟注。抓诈唬牌 → 过牌-跟注。带阻断牌的空气牌 → 诈唬。无阻断牌的空气牌 → 放弃。',
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 6: Betting Language
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'module6',
    title: 'Betting Language',
    tagline: 'Every bet is a sentence. Learn the language.',
    icon: '💬',
    weekEquivalent: 'Weeks 5–6',
    badgeId: 'bet-sizer',
    belt: 'brown',
    color: '#d97706',
    treatiseSections: [16, 17, 18, 19],
    lessons: [
      {
        id: 'module6-lesson1',
        title: '7 Reasons to Bet',
        estimatedMinutes: 6,
        xpReward: 10,
        keyTerms: [
          { term: 'Value bet', definition: 'Bet to get called by worse hands — you want the call' },
          { term: 'Bluff', definition: 'Bet with a weak hand hoping opponent folds a better one' },
          { term: 'Equity denial', definition: 'Forcing opponent to fold hands with drawing equity they would otherwise realize' },
          { term: 'Protection', definition: 'Betting to prevent draws from cheaply seeing future cards' },
        ],
        sections: [
          {
            type: 'text',
            content: 'Old-school poker said: "Bet for value or bluff." Modern poker recognizes 7 reasons to bet, and your hand may bet for multiple reasons simultaneously.',
          },
          {
            type: 'table',
            content: 'The 7 Reasons to Bet',
            tableData: {
              headers: ['Reason', 'Goal', 'Example'],
              rows: [
                ['Value', 'Get called by worse hands', 'Top pair betting for calls from middle pair'],
                ['Equity denial', 'Force draws to fold or pay', 'Bet top pair on wet board to deny flush draws'],
                ['Fold equity', 'Make better hands fold', 'Bluff with missed draw on dry river'],
                ['Pot building', 'Build pot with strong hand advantage', 'C-bet with AA on A-high dry board'],
                ['Polarization', 'Represent a balanced betting range', 'Mix bluffs with value to stay unexploitable'],
                ['Force indifference', 'Put bluff-catchers in a tough spot', 'Bet sizing that makes KQ marginally indifferent'],
                ['Exploit over/underfolding', 'Exploit specific opponent tendencies', 'Bet more vs a player who folds too often to c-bets'],
              ],
            },
          },
          {
            type: 'key-point',
            content: 'Modern poker adds: "Bet because your **range** benefits from putting money in at this node" — not just because your specific hand is strong.',
          },
        ],
      },
      {
        id: 'module6-lesson2',
        title: 'Bet Sizing as Language',
        estimatedMinutes: 7,
        xpReward: 10,
        keyTerms: [
          { term: 'Overbet', definition: 'A bet larger than the pot size — maximizes pressure, requires strong range advantage' },
          { term: 'Range bet', definition: 'A small bet made with your entire range — suited to boards where you have strong range advantage' },
          { term: 'Pot-sized bet', definition: '100% of the pot — strong polarization signal' },
        ],
        sections: [
          {
            type: 'text',
            content: 'Bet size is a **language** that communicates your range\'s distribution. Different sizes mean different things about the hands you can have.',
          },
          {
            type: 'table',
            content: 'Bet Sizing Guide',
            tableData: {
              headers: ['Bet Size', 'Strategic Signal', 'When to Use'],
              rows: [
                ['25–33% pot', 'Range pressure, thin value, equity denial', 'Dry boards where you have range advantage; many weak hands need to fold or pay'],
                ['50–75% pot', 'Selective value and bluffing', 'Semi-polarized situations; both value and draws'],
                ['100% pot', 'Strong polarization', 'River or boards where you have nut advantage; denying drawing equity'],
                ['125–200% pot (overbet)', 'Maximum nut advantage, capped opponent', 'River spots where villain is capped and you have many nutted hands'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**Small bet example (A♣ 7♦ 2♠ — dry):** You raised preflop, BB calls. This board heavily favors your range. A 25–33% pot bet puts pressure on ALL of BB\'s weak hands cheaply.\n\n**Large bet example (river with flush complete):** You hold the nut flush with a capped opponent. A pot or overbet extracts maximum from second-best hands.',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: 'Overbets are NOT "I feel strong" bets. They are **range-geometry bets** — only valid when your range has many more nutted hands than villain\'s range and villain\'s range is capped.',
          },
          {
            type: 'scenario',
            scenarioData: {
              pot: '$100',
              stacks: '$300 effective',
              position: 'BTN vs BB, single-raised pot',
              action: 'BTN c-bets 33% ($33) on A♦7♠2♣ — a dry, ace-high board with range advantage.',
              board: [
                { rank: 'A', suit: 'diamonds' },
                { rank: '7', suit: 'spades' },
                { rank: '2', suit: 'clubs' },
              ],
            },
            content: '**Why 33%?** BTN has massive range advantage here (many Ax hands). The small bet applies pressure across the entire range cheaply — even weak hands like QJ, KQ, and T9 can profitably bet 33% to deny equity from BB\'s overcards and weak pairs. A large bet would be wasteful since villain has mostly weak, disconnected hands.',
          },
          {
            type: 'scenario',
            scenarioData: {
              pot: '$100',
              stacks: '$300 effective',
              position: 'BTN vs BB, single-raised pot',
              action: 'BTN bets 75% ($75) on 8♠7♠6♦ — a wet, connected board.',
              board: [
                { rank: '8', suit: 'spades' },
                { rank: '7', suit: 'spades' },
                { rank: '6', suit: 'diamonds' },
              ],
            },
            content: '**Why 75%?** This board is dynamic — villain has many two pairs, straights, and flush draws. A small bet would be called very wide (little fold equity on coordinated boards), then villain draws to their equity cheaply. A larger bet forces villain to pay a high price with draws and creates more fold equity against hands that have already connected.',
          },
          {
            type: 'scenario',
            scenarioData: {
              pot: '$350',
              stacks: '$180 (villain has $180 behind)',
              position: 'BTN vs BB, heads-up to the river',
              action: 'River: Q♣ completes no draws. BTN overbets 150% ($525) all-in into $350 pot.',
              board: [
                { rank: 'A', suit: 'spades' },
                { rank: 'K', suit: 'diamonds' },
                { rank: 'J', suit: 'clubs' },
                { rank: '4', suit: 'hearts' },
                { rank: 'Q', suit: 'clubs' },
              ],
            },
            content: '**Why overbet?** BTN has nut advantage on AKJxQ — the broadway completion strongly favors the preflop raiser\'s premium holdings (AA, KK, QQ, AK, AQ, KQ). To extract maximum value from hands like two pair or sets, and to make villain\'s bluff-catchers indifferent with a large bet. Overbets only make sense when your range\'s nut density is significantly higher than villain\'s.',
          },
        ],
      },
      {
        id: 'module6-lesson3',
        title: 'Continuation Betting',
        estimatedMinutes: 7,
        xpReward: 10,
        keyTerms: [
          { term: 'C-bet (continuation bet)', definition: 'A bet on the flop (or later street) by the preflop aggressor' },
          { term: 'C-bet frequency', definition: 'How often you bet as the preflop raiser on a given board texture' },
          { term: 'Delayed c-bet', definition: 'Checking the flop as aggressor, then betting the turn' },
        ],
        sections: [
          {
            type: 'text',
            content: 'A **continuation bet** (c-bet) is a bet by the preflop raiser on a later street, "continuing" their preflop aggression. Modern poker rejects automatic c-betting — you must think about each spot.',
          },
          {
            type: 'table',
            content: '6 Questions Before C-Betting',
            tableData: {
              headers: ['Question', 'If Yes →', 'If No →'],
              rows: [
                ['Does my range have advantage?', 'Lean toward betting', 'Check more often'],
                ['Does this board favor my opponent?', 'Check more', 'Bet more freely'],
                ['Am I in position?', 'Wider c-bet range', 'Tighter c-bet, protect checking range'],
                ['Is the board static or dynamic?', 'Bet small if static', 'Bet larger or check if dynamic'],
                ['What size does my range prefer?', 'Use appropriate size', 'Reconsider whether to bet'],
                ['What does THIS hand accomplish by betting?', 'Proceed with bet', 'Consider checking'],
              ],
            },
          },
          {
            type: 'table',
            content: 'C-Bet Board Guide',
            tableData: {
              headers: ['Board Type', 'C-Bet Approach', 'Example'],
              rows: [
                ['A-high dry rainbow', 'Frequent, small (25–33%)', 'A♦ 8♣ 3♠'],
                ['K-high dry rainbow', 'Frequent, small', 'K♠ 8♥ 3♦'],
                ['Paired dry boards', 'Frequent, small', 'Q♠ Q♣ 4♦'],
                ['Low connected two-tone', 'Check more, larger when you bet', '8♠ 7♠ 6♦'],
                ['Coordinated boards favoring BB', 'Check frequently', '5♣ 6♦ 7♣'],
              ],
            },
          },
        ],
      },
      {
        id: 'module6-lesson4',
        title: 'Donk Betting',
        estimatedMinutes: 5,
        xpReward: 10,
        keyTerms: [
          { term: 'Donk bet', definition: 'When the preflop CALLER leads into the preflop AGGRESSOR — opposite of standard c-bet dynamics' },
        ],
        sections: [
          {
            type: 'text',
            content: 'A **donk bet** is when the preflop caller bets first into the preflop aggressor. Old-school advice said "never donk." Modern theory says: rarely, but sometimes valid.',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: 'Big Blind may donk more on boards that heavily favor BB\'s range: low connected boards (5♣ 6♦ 7♣), turn cards completing BB\'s straights/two-pair, or spots where the aggressor checked back on the flop and became "capped" (revealing a weak range).',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: '**Beginner rule: avoid donk betting until you understand range shifts deeply.** Most beginner donk bets are information leaks — they give away hand strength without strategic purpose.',
          },
        ],
      },
      {
        id: 'module6-lesson5',
        title: '3-Bet Pot Postflop Strategy',
        estimatedMinutes: 10,
        xpReward: 15,
        keyTerms: [
          { term: 'SPR (Stack-to-Pot Ratio)', definition: 'Effective stack size divided by the pot size entering postflop — determines commitment thresholds' },
          { term: '3-bet pot (3BP)', definition: 'A pot where preflop action included a 3-bet (re-raise) and call, resulting in a larger pot and lower SPR than a single-raised pot' },
          { term: 'Commitment threshold', definition: 'The SPR at which putting in all remaining chips becomes mathematically correct for strong hands; typically SPR < 4 for top pair and below SPR 2 for overpairs' },
          { term: 'SRP (Single-raised pot)', definition: 'A pot with only one raise preflop — typically has SPR 8-12 at 100BB depth, giving more postflop flexibility' },
        ],
        sections: [
          {
            type: 'formula',
            formulaLabel: 'Stack-to-Pot Ratio',
            formula: 'SPR = Effective stack entering postflop ÷ Pot size entering postflop',
          },
          {
            type: 'table',
            content: 'SPR and its implications:',
            tableData: {
              headers: ['SPR', 'Typical scenario', 'Strategic implication'],
              rows: [
                ['< 2', 'Short-stacked, deep 3BP', 'Strong hands commit immediately; set-mining not profitable'],
                ['2 – 4', '3-bet pots at 100BB', 'One large bet commits stack; strong hands bet/commit; bluffing is expensive'],
                ['5 – 10', 'Single-raised pots', 'Multi-street flexibility; sets, draws, and made hands all have room to maneuver'],
                ['> 10', 'Deep stack or small pots', 'Speculative hands (sets, suited connectors) gain implied odds premium'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**Why 3-bet pots are different**\n\nIn a typical 100BB game, if BTN 3-bets to 9BB and BB calls:\n• Pot entering flop: ~19BB\n• Effective stack: ~91BB\n• **SPR ≈ 91/19 ≈ 4.8**\n\nCompare to a single-raised pot (BTN opens 2.5BB, BB calls):\n• Pot entering flop: ~6BB\n• Effective stack: ~97BB\n• **SPR ≈ 16**\n\nLow SPR in 3BPs means strong hands must commit quickly — slow-playing is nearly eliminated.',
          },
          {
            type: 'text',
            content: 'In a 3-bet pot, **IP (in-position, usually the 3-bettor)** and **OOP (out-of-position, the caller)** play very differently:\n\n**IP player** has range advantage (premium holdings, strong hands). They can bet their value hands immediately, pot-control with medium strength, and apply relentless pressure.\n\n**OOP player** has a difficult decision on nearly every street. With SPR ~4-5, they must check-call strong hands (because donk-betting reveals strength and kills stack-to-pot leverage) or check-raise with their very strongest holdings.',
          },
          {
            type: 'scenario',
            scenarioData: {
              pot: '$19 (entering flop)',
              stacks: '$91 effective',
              position: 'BTN is IP, BB is OOP. BTN had 3-bet to 9BB, BB called.',
              action: 'Flop K♦7♠2♣. BB checks.',
              board: [
                { rank: 'K', suit: 'diamonds' },
                { rank: '7', suit: 'spades' },
                { rank: '2', suit: 'clubs' },
              ],
            },
            content: 'BTN (IP) holds AA. SPR ≈ 4.8. **Decision: bet 40-50% pot.**\n\nWith SPR 4.8 and top overpair on a dry board, AA wants to build the pot. A 40% bet ($7.6) leaves ~SPR 2.7 on the turn — one more large bet commits the stack. Don\'t slow-play. The board is dry (villain rarely has 2-pair+ here), and protection from 7♠ draws is needed.',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: '**Low SPR and draws: a caution**\n\nIn a 3BP with SPR 4, even a strong flush draw (36% equity) is marginal vs a pot-sized bet. With SPR 4 and pot = $19, if villain bets $19 (pot-size):\n\nRequired equity = $19/($19+$19+$19) = 33%\n\nFlush draw has 36% equity — barely above break-even on direct pot odds, no implied odds benefit when SPR is already low. High-SPR implied odds disappear in 3BPs. Be cautious drawing in 3-bet pots.',
          },
          {
            type: 'key-point',
            content: '**In 3-bet pots: bet fast with strong hands, give up quickly with air, and be very selective with bluffs.** The low SPR punishes passive play with strong hands and makes bluffing expensive. When in doubt, simplify: bet or fold.',
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 7: The Full Game
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'module7',
    title: 'The Full Game',
    tagline: 'Turn, river, bluffing, and the art of equity realization.',
    icon: '🌊',
    weekEquivalent: 'Weeks 7–8',
    badgeId: 'river-shark',
    belt: 'brown',
    color: '#0ea5e9',
    treatiseSections: [20, 21, 22, 23, 24, 25],
    lessons: [
      {
        id: 'module7-lesson1',
        title: 'Turn Play',
        estimatedMinutes: 7,
        xpReward: 10,
        keyTerms: [
          { term: 'Double barrel', definition: 'Betting both flop and turn as the preflop aggressor' },
          { term: 'Barrel card', definition: 'A turn card that improves your hand\'s value or perceived range' },
          { term: 'Probe bet', definition: 'A bet by the caller when the preflop aggressor checked back the flop' },
        ],
        sections: [
          {
            type: 'text',
            content: 'The turn is where poker gets expensive. The pot is larger, ranges are narrower, and every decision carries more weight.',
          },
          {
            type: 'table',
            content: 'Turn Decision Framework',
            tableData: {
              headers: ['Question', 'Impact on Decision'],
              rows: [
                ['Did the turn card favor my range?', 'Yes → barrel; No → slow down or check'],
                ['Did it complete draws?', 'Yes → reconsider betting (villain may have improved)'],
                ['Does it give me new equity?', 'Yes (picked up draw) → good barrel'],
                ['Does it block villain\'s continues?', 'Yes → barrel pressure increases'],
                ['Is villain\'s range capped from flop action?', 'Yes → more pressure possible'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**Good barrel card:** You c-bet A♠ 5♠ on K♠ 8♦ 3♣. Turn: 2♠. You now have a nut-flush draw + wheel draw. Great barrel — adds real equity AND your range looks strong.\n\n**Bad barrel card:** You c-bet AK on 9♠ 8♠ 4♦. Turn: 7♠. This completes the spade flush and many straights for villain\'s suited/connected range. Slow down.',
          },
        ],
      },
      {
        id: 'module7-lesson2',
        title: 'River Polarization',
        estimatedMinutes: 8,
        xpReward: 10,
        keyTerms: [
          { term: 'Value hand', definition: 'A hand that profits by being called — it beats most of villain\'s calling range' },
          { term: 'Bluff', definition: 'A hand that only profits when villain folds — it loses at showdown to most calling hands' },
          { term: 'Bluff-catcher', definition: 'A hand that beats bluffs but loses to value bets — the marginal decision hand' },
          { term: 'Give-up', definition: 'A hand with so little equity vs villain\'s range that it checks and folds to any bet' },
        ],
        sections: [
          {
            type: 'text',
            content: 'The river is the purest game-theory street — no future cards, no drawing equity. Every hand falls into one of four categories.',
          },
          {
            type: 'table',
            content: 'The 4 River Hand Categories',
            tableData: {
              headers: ['Category', 'Action', 'Example (board: A♣ K♦ 8♠ 4♥ 2♣)'],
              rows: [
                ['Value', 'Bet for calls — wants to be called', 'AK (two pair), KK (set), A8 (two pair)'],
                ['Bluff', 'Bet hoping villain folds — can\'t win at showdown', 'Q♠J♠ (missed straight), 7♠6♠ (missed flush)'],
                ['Bluff-catcher', 'Check/call — beats bluffs, loses to value', 'KQ (second pair), A4 (two pair but weak)'],
                ['Give-up', 'Check/fold — too weak to call or bluff profitably', '5♠6♦ (total air, no blockers)'],
              ],
            },
          },
          {
            type: 'formula',
            formulaLabel: 'River Bluff Ratio (at equilibrium)',
            formula: 'Bluffs ÷ Value = Bet ÷ (Pot + Bet)',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**Pot-sized river bet equilibrium:** Bluffs/Value = 1:2. So your river betting range should be ⅔ value hands, ⅓ bluffs. If you bet pot-sized river with only value hands, villain can correctly fold all bluff-catchers.',
          },
        ],
      },
      {
        id: 'module7-lesson3',
        title: 'Bluff Selection',
        estimatedMinutes: 7,
        xpReward: 10,
        keyTerms: [
          { term: 'Bluff blocker', definition: 'A card in your hand that reduces villain\'s strongest calling hands' },
          { term: 'Anti-blocker', definition: 'Your hand doesn\'t block villain\'s weak folding hands — leaving them available to fold' },
          { term: 'Credible value line', definition: 'Your betting pattern makes sense for hands villain would need to worry about' },
        ],
        sections: [
          {
            type: 'text',
            content: 'Not all bluffs are created equal. A good river bluff has multiple favorable properties.',
          },
          {
            type: 'table',
            content: 'The 5-Item Bluff Selection Checklist',
            tableData: {
              headers: ['Property', 'Requirement', 'Why It Matters'],
              rows: [
                ['Blocks calls', 'Your cards overlap with villain\'s nutted calling hands', 'Reduces combos that beat you when called'],
                ['Unblocks folds', 'Your cards don\'t overlap with villain\'s folding hands', 'Leaves more hands available to fold'],
                ['Poor showdown value', 'Your hand loses to most of villain\'s range at showdown', 'If it had showdown value, checking is often better'],
                ['Credible value line', 'Your betting sequence represents hands villain fears', 'Villain must consider you might have value'],
                ['Fits all streets', 'Your actions make sense across flop/turn/river', 'Disconnected lines are transparent bluffs'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**Board: K♠ Q♠ 7♦ 4♣ 2♠ (three spades)**\n\n**Good bluff:** You hold A♠ J♦ — the A♠ blocks nut flush (A♠ x♠). Villain has fewer nutted calling hands. Your line credibly represents having flopped the flush draw and made it.\n\n**Bad bluff:** You hold J♠ T♠ — you actually have a strong flush and should value-bet! Or you hold A♦J♦ — no spade blocker means villain\'s flush combos are unblocked.',
          },
        ],
      },
      {
        id: 'module7-lesson4',
        title: 'Equity Realization',
        estimatedMinutes: 6,
        xpReward: 10,
        keyTerms: [
          { term: 'Equity realization', definition: 'The fraction of theoretical equity that converts to actual EV given position, playability, and future action' },
          { term: 'Implied odds', definition: 'Future money you can win when you hit a strong hand' },
          { term: 'Reverse implied odds', definition: 'Future money you can lose when you make second-best hands' },
        ],
        sections: [
          {
            type: 'text',
            content: 'Raw equity (win probability if all cards are dealt out) is NOT the same as actual EV. A hand can have 40% raw equity but realize far less.',
          },
          {
            type: 'table',
            content: 'Equity Realization Factors',
            tableData: {
              headers: ['Factor', 'Improves Realization', 'Hurts Realization'],
              rows: [
                ['Position', 'In position (IP)', 'Out of position (OOP)'],
                ['Hand type', 'Nut potential, clear draws', 'Dominated, no nut draws'],
                ['Playability', 'Easy decisions postflop', 'Reverse implied odds, awkward spots'],
                ['Suit strength', 'Suited hands', 'Offsuit hands'],
                ['Connectivity', 'Connected hands', 'Disconnected hands'],
                ['Blockers', 'Block opponent nuts', 'Block opponent folds'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**A2o vs 98s at 100BB:** A2o has decent raw equity (any ace-high showdown wins), but realizes equity poorly — out of position, dominated by AK/AQ/AJ, and makes weak two-pair often beaten by better two-pair. 98s has less raw equity but realizes better: makes straights, flushes, can bluff effectively, playable in many spots.',
          },
        ],
      },
      {
        id: 'module7-lesson5',
        title: 'Multiway Pots',
        estimatedMinutes: 5,
        xpReward: 10,
        keyTerms: [
          { term: 'Multiway', definition: 'Three or more players in the pot — dramatically changes strategy' },
          { term: 'Range collision', definition: 'When multiple players can have strong hands in the same range area' },
        ],
        sections: [
          {
            type: 'text',
            content: 'Multiway pots are NOT just heads-up poker with more players. The strategic dynamics change fundamentally.',
          },
          {
            type: 'table',
            content: 'How Multiway Changes Everything',
            tableData: {
              headers: ['Concept', 'Heads-Up', 'Multiway (3+ players)'],
              rows: [
                ['Bluffing frequency', 'Can bluff fairly often vs one opponent', 'Dramatically reduced — two people to bluff out'],
                ['Value threshold', 'Top pair usually strong enough to bet', 'Often need two pair or better to bet confidently'],
                ['Equity denial', 'Worth pursuing with one opponent', 'Harder to deny equity to two opponents simultaneously'],
                ['Nut advantage', 'Matters, but ranges can be balanced', 'Matters enormously — only very strong hands bet comfortably'],
                ['C-betting', 'Frequent on many boards', 'Much more selective — avoid c-bet air'],
              ],
            },
          },
          {
            type: 'key-point',
            content: '**Multiway rule:** Play more straightforwardly. Bet value-heavy, bluff less, avoid marginal stack-offs, respect raises. Prefer nut draws (flush draw with an Ace) over weak draws (gutshot with no backup).',
          },
        ],
      },
      {
        id: 'module7-lesson6',
        title: 'The Hand Review Framework',
        estimatedMinutes: 12,
        xpReward: 15,
        keyTerms: [
          { term: 'Hand review', definition: 'The off-table practice of analyzing past decisions to identify mistakes, correct reasoning, and extract transferable lessons' },
          { term: 'Spot taxonomy', definition: 'A specific, reusable way to categorize a hand situation by position, pot type, street, and board texture — defines what you\'re actually studying' },
          { term: 'Decision point', definition: 'The specific moment in a hand where a non-obvious choice was made — the unit of analysis in hand review' },
          { term: 'Leak', definition: 'A systematic error in your decision-making that costs you money repeatedly — the goal of hand review is to find and close leaks' },
        ],
        sections: [
          {
            type: 'text',
            content: 'Most poker improvement happens **off the table**. Playing more hands without reviewing them doesn\'t make you better — it makes your mistakes more ingrained. The players who improve fastest are the ones who review their decisions most carefully, not the ones who grind the most volume.',
          },
          {
            type: 'step-list',
            content: 'The 7-step hand review process:',
            steps: [
              '**Pick a specific spot** — not a random hand, but a recurring spot type. Example: "BTN c-bet on K-high dry boards." One spot reviewed deeply beats ten hands reviewed shallowly.',
              '**Write down what you did and why** — articulate your actual decision reasoning. "I bet because I had top pair" is too vague. "I bet 33% because this board heavily favors my range and I want to deny equity cheaply" is a real reason.',
              '**Identify the decision point(s)** — which street and which action had the highest uncertainty? That\'s the crux of the review.',
              '**Reconstruct your range** — what hands can you plausibly have in this spot, after your preflop action? This is your range at the decision point.',
              '**Reconstruct villain\'s range** — what does their action history reveal? Each bet, check, raise, or call eliminates portions of their range.',
              '**Apply the relevant framework** — EV calculation, pot odds check, MDF calculation, board texture analysis, equity bucket categorization. Use the tools this course taught.',
              '**Compare to a solver or training tool** — enter the spot in GTO Wizard or Simple Postflop. Note: (a) what you did, (b) what solver recommends, (c) the EV gap. Extract one invariant.',
            ],
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: '**Three common hand review mistakes:**\n\n1. **Reviewing results, not decisions** — "I lost the pot so I played badly." A correct fold that villain got lucky against is still a correct fold. Judge decisions on process, not outcome.\n\n2. **Only reviewing hands you played well** — confirmation bias. The most valuable reviews are the hands where you are genuinely unsure if you made the right call.\n\n3. **Being too vague** — "I should have bet the flop" is not actionable. "I should have bet 33% on this A-high dry board because I have range advantage and the check cedes equity to villain\'s gutshots" IS actionable.',
          },
          {
            type: 'text',
            content: 'The **spot taxonomy** is the most important concept in hand review. A spot is defined by:\n\n• **Position** (BTN vs BB, CO vs BTN, etc.)\n• **Pot type** (SRP = single-raised, 3BP = 3-bet pot)\n• **Street** (flop, turn, river)\n• **Board texture** (dry/wet, static/dynamic, paired/unpaired)\n• **Action sequence** (checked to, bet-called, bet-raised, etc.)\n\nOne thoroughly understood spot — with its strategy, its exceptions, and its invariants — is worth more than 100 hands reviewed as isolated incidents.',
          },
          {
            type: 'scenario',
            scenarioData: {
              pot: '$12 (entering flop at 100BB)',
              stacks: '$97 effective',
              position: 'BTN vs BB, single-raised pot',
              action: 'Flop K♦7♠2♣. BB checks. BTN bets $4 (33%). BB check-raises to $14.',
              board: [
                { rank: 'K', suit: 'diamonds' },
                { rank: '7', suit: 'spades' },
                { rank: '2', suit: 'clubs' },
              ],
            },
            content: 'BTN holds A♦K♣ (top pair, top kicker). Apply the review framework: (1) BTN range has massive range advantage on K72r → c-bet is correct. (2) 33% is correct size on this dry board. (3) BB check-raise narrows BB\'s range to Kx, 77, 22, and some bluffs. (4) AK needs ~36% equity vs check-raising range to call. (5) AK is likely near 55-65% equity vs this range (ahead of most Kx, crushed by sets). Call is correct with top two unless you have specific reads suggesting BB only check-raises sets.',
          },
          {
            type: 'key-point',
            content: '**Review spots, not hands.** One spot, understood thoroughly — its GTO baseline, its exploitative deviations, and why — is worth more than 1,000 hands skimmed quickly. The question to ask: "What is the correct strategy for this spot type, and why did I deviate from it?"',
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 8: Exploit Mode
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'module8',
    title: 'Exploit Mode',
    tagline: 'GTO protects you. Exploitation is where the money lives.',
    icon: '⚔️',
    weekEquivalent: 'Weeks 11–12',
    badgeId: 'exploit-master',
    belt: 'black',
    color: '#ef4444',
    treatiseSections: [26, 27, 28, 29, 30, 31, 32, 33],
    lessons: [
      {
        id: 'module8-lesson1',
        title: 'GTO vs Exploitative Play',
        estimatedMinutes: 6,
        xpReward: 10,
        keyTerms: [
          { term: 'GTO (Game Theory Optimal)', definition: 'An unexploitable strategy — no opponent can increase EV by deviating against it' },
          { term: 'Exploitative play', definition: 'Deviating from GTO to profit specifically from opponent mistakes' },
          { term: 'Nash equilibrium', definition: 'A strategy profile where neither player can improve by unilaterally changing strategy' },
        ],
        sections: [
          {
            type: 'text',
            content: 'GTO and exploitative play serve different purposes. Understanding their relationship is key to becoming a complete player.',
          },
          {
            type: 'table',
            content: 'GTO vs Exploit: The Core Distinction',
            tableData: {
              headers: ['', 'GTO', 'Exploitative'],
              rows: [
                ['Purpose', 'Defense — cannot be exploited', 'Offense — maximize profit from leaks'],
                ['Against balanced opponent', 'Maximally effective', 'No better than GTO'],
                ['Against leaky opponent', 'Leaves money on table', 'Maximally profitable'],
                ['Risk', 'Can be exploited in return', 'Requires correct leak identification'],
                ['Requires', 'Understanding equilibrium distributions', 'Reading opponents accurately'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: '**Exploit only when you can NAME the leak.** Bad exploit: "I feel like he\'s weak." Good exploit: "He folds 70% to flop c-bets in single-raised pots over 500 hands, so I increase c-bet frequency on range-advantage boards."',
          },
          {
            type: 'key-point',
            content: 'GTO is your **default**. Exploitative deviation is a **measured adjustment** based on observed, named, quantified opponent behavior.',
          },
        ],
      },
      {
        id: 'module8-lesson2',
        title: 'The Exploitation Matrix',
        estimatedMinutes: 8,
        xpReward: 10,
        keyTerms: [
          { term: 'Overfolder', definition: 'A player who folds too often — exploit by bluffing more frequently' },
          { term: 'Calling station', definition: 'A player who calls too much — exploit by value betting thinner and bluffing less' },
          { term: 'Population tendency', definition: 'A mistake made by most players at a given stakes level' },
        ],
        sections: [
          {
            type: 'text',
            content: 'Every opponent leak has a corresponding exploit. Learning to identify leaks and apply the right counter is the core skill of winning poker.',
          },
          {
            type: 'table',
            content: 'The Exploitation Matrix',
            tableData: {
              headers: ['Opponent Leak', 'Counter Exploit'],
              rows: [
                ['Folds too much to c-bets', 'C-bet more frequently, add bluffs to c-betting range'],
                ['Calls too much (calling station)', 'Value bet thinner, bluff much less or never'],
                ['3-bets too little preflop', 'Open wider — they won\'t punish you'],
                ['3-bets too much preflop', '4-bet bluff more, trap with nutted hands'],
                ['Never bluffs the river', 'Overfold bluff-catchers — their bets are all value'],
                ['Overbluffs the river', 'Bluff-catch wider with marginal hands'],
                ['Passive postflop', 'Bet for value relentlessly, don\'t slowplay'],
                ['Aggressive maniac', 'Induce with traps, call down with strong hands'],
                ['Limp-calls too much', 'Iso-raise with value-heavy range, deny them cheap entries'],
                ['Overfolds the big blind', 'Steal wide from BTN/CO/SB'],
                ['Defends BB too wide', 'Value bet postflop more — they miss the flop often'],
                ['Under-defends vs overbets', 'Overbet bluff more on rivers where they fold too much'],
              ],
            },
          },
        ],
      },
      {
        id: 'module8-lesson3',
        title: 'Population Tendencies',
        estimatedMinutes: 6,
        xpReward: 10,
        keyTerms: [
          { term: 'Population exploit', definition: 'An adjustment valid against most players at a given stakes level, without reading any individual' },
          { term: 'Fit-or-fold', definition: 'A player who bets when they connect with the board and folds when they miss — very exploitable' },
          { term: 'Nit', definition: 'An overly tight-passive player who rarely bluffs and plays only nutted hands' },
        ],
        sections: [
          {
            type: 'text',
            content: 'At lower stakes, entire player populations share common leaks. You can exploit these tendencies without needing hand-specific reads.',
          },
          {
            type: 'table',
            content: 'Common Low-Stakes Leaks and Adjustments',
            tableData: {
              headers: ['Common Leak', 'How to Exploit'],
              rows: [
                ['Under-3-betting preflop', 'Open wider — less re-raising pressure'],
                ['Calling too wide preflop', 'Play straightforward postflop, don\'t try to bluff them off equity'],
                ['Underbluffing rivers', 'Fold more to river bets — their range is value-heavy'],
                ['Overcalling small and medium bets', 'Value bet thinner and more frequently'],
                ['Overfolding to large river bets', 'Overbet bluff more on rivers'],
                ['Fit-or-fold on flop', 'C-bet wide on boards where they can\'t have connected'],
                ['Not protecting checking ranges', 'Float and attack — their checks are often weak'],
                ['Bet sizing reveals hand strength', 'Read their sizing — small bet = weak, large bet = strong (usually)'],
              ],
            },
          },
          {
            type: 'key-point',
            content: '**The money at low stakes is not in beautiful GTO mixing.** It\'s in recognizing obvious mistakes repeated thousands of times.',
          },
        ],
      },
      {
        id: 'module8-lesson4',
        title: 'Mental Game & Study',
        estimatedMinutes: 7,
        xpReward: 10,
        keyTerms: [
          { term: 'Variance', definition: 'Natural statistical swings — you can play correctly and lose for extended stretches' },
          { term: 'EV tracking', definition: 'Tracking your expected value separate from actual results — the true measure of performance' },
          { term: 'Solver workflow', definition: 'A systematic process for studying specific spots using GTO solvers' },
        ],
        sections: [
          {
            type: 'text',
            content: 'Poker has enormous variance. The professional mindset is: **your job is not to win today — it\'s to make +EV decisions repeatedly under uncertainty.**',
          },
          {
            type: 'table',
            content: 'Bankroll & Mental Game Principles',
            tableData: {
              headers: ['Principle', 'Why It Matters'],
              rows: [
                ['Never play with needed money', 'Scared money makes scared decisions'],
                ['Track EV, not just results', 'Good decisions + bad variance still shows in EV'],
                ['Review hands — both winning AND losing', 'Winning hands have leaks too; you need to find them'],
                ['Don\'t move up from one heater', 'A 300BB upswing is within normal variance'],
                ['Don\'t chase losses', 'Tilt compounds mistakes — it\'s a spiral'],
                ['Separate bad outcome from bad decision', 'You can lose with AA vs 72o and that\'s fine'],
              ],
            },
          },
          {
            type: 'table',
            content: '11-Step Solver Study Workflow',
            tableData: {
              headers: ['Step', 'Action'],
              rows: [
                ['1', 'Pick ONE spot (e.g., BTN raise vs BB call, 100BB)'],
                ['2', 'Define preflop ranges (simplified is fine)'],
                ['3', 'Set stack depth and pot size'],
                ['4', 'Define bet sizes for the tree'],
                ['5', 'Run or inspect the solution'],
                ['6', 'Study aggregate strategy frequencies'],
                ['7', 'Ask WHY the solver prefers certain actions'],
                ['8', 'Simplify into human rules: "On dry ace-high, bet small frequently"'],
                ['9', 'Compare your actual hands to the solution'],
                ['10', 'Identify: was my deviation theoretical error or valid exploit?'],
                ['11', 'Extract invariants — general rules that hold across many spots'],
              ],
            },
          },
          {
            type: 'key-point',
            content: 'Don\'t memorize solver frequencies. Extract **invariants** — general truths that hold across many spots. "Ace-high dry boards favor the preflop raiser" is an invariant. "Bet 33% on A72r with exactly QJo" is not.',
          },
        ],
      },
      {
        id: 'module8-lesson5',
        title: 'The Compressed Doctrine',
        estimatedMinutes: 8,
        xpReward: 10,
        keyTerms: [
          { term: 'Compressed doctrine', definition: 'The most essential MPT principles distilled into a single reference page' },
        ],
        sections: [
          {
            type: 'text',
            content: 'This is the one-page summary of everything you\'ve learned. The transformation from beginner to dangerous player.',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**PREFLOP**\n• Play tighter early position, wider late position\n• Button is money — play it aggressively\n• Big Blind defends wide but not absolute trash\n• 3-bet with coherent linear or polarized logic\n• Stack depth changes everything\n• In tournaments, calling off is more dangerous than shoving',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**FLOP**\n• Bet range advantage boards (dry/static with raiser advantage)\n• Check more on boards that smash the defender\n• Small bets pressure wide, weak ranges cheaply\n• Large bets need polarization justification\n• Multiway = bluff less, value more',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**TURN**\n• Barrel cards that favor your range or add equity to your hand\n• Slow down on cards that improve villain\'s calling range\n• Probe bet when villain\'s check-back capped their range\n• Protection matters more as the pot grows',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            content: '**RIVER**\n• Value or bluff. Medium hands mostly check.\n• Use blockers to select bluffs — block calls, unblock folds\n• Never bluff calling stations\n• Never hero-call underbluffing nits\n• MDF protects against balanced opponents, not honest ones',
          },
          {
            type: 'key-point',
            content: '**The hierarchy:** Rules → Math → Ranges → Game Theory → Solver Patterns → Human Exploits. The weak player asks: "What should I do with my hand?" The strong player asks: "What does my range want to do against villain\'s range on this texture, and how does their behavior let me deviate?"',
          },
        ],
      },
      {
        id: 'module8-lesson6',
        title: 'Bankroll Management & Variance',
        estimatedMinutes: 10,
        xpReward: 15,
        keyTerms: [
          { term: 'Bankroll', definition: 'The total amount of money set aside specifically for poker — separate from living expenses' },
          { term: 'Buy-in', definition: 'The amount you bring to a cash game table (typically 100 big blinds) or pay to enter a tournament' },
          { term: 'Downswing', definition: 'An extended period of losing results despite correct play — an inevitable feature of poker variance' },
          { term: 'Variance', definition: 'The natural fluctuation of poker results around your true win rate — the reason even strong players can lose for extended periods' },
          { term: 'Shot-taking', definition: 'Moving up in stakes temporarily with a portion of your bankroll to test if you can beat a higher level' },
          { term: 'Risk of ruin', definition: 'The probability of losing your entire bankroll before variance corrects — managed by maintaining sufficient buy-ins' },
        ],
        sections: [
          {
            type: 'text',
            content: 'Even a consistently +EV player can go broke with an inadequate bankroll. Variance is real — extended losing periods happen to everyone. Bankroll management is the mechanism that keeps you alive long enough for your edge to manifest over thousands of hands.',
          },
          {
            type: 'table',
            content: 'Recommended minimum bankrolls by format:',
            tableData: {
              headers: ['Format', 'Conservative minimum', 'Recommended'],
              rows: [
                ['NL Cash (6-max online)', '20 buy-ins', '30 buy-ins'],
                ['NL Cash (full ring, live)', '20 buy-ins', '25 buy-ins'],
                ['Multi-table tournaments (MTT)', '100 buy-ins', '150-200 buy-ins'],
                ['Spin & Go / Jackpot formats', '200 buy-ins', '300+ buy-ins'],
                ['Sit & Go (9-player)', '50 buy-ins', '75 buy-ins'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**Why downswings are normal**\n\nA solid online cash player winning at 5bb/100 hands with typical variance can experience:\n• A 5 buy-in downswing — happens multiple times per year\n• A 10 buy-in downswing — happens once or twice per year\n• A 15 buy-in downswing — happens every 1-2 years\n\nWithout 25-30 buy-ins, a single 10 buy-in downswing forces a move down in stakes — disrupting game selection, confidence, and momentum. **The bankroll exists to absorb variance, not to be risked entirely.**',
          },
          {
            type: 'step-list',
            content: 'Shot-taking protocol — how to move up stakes responsibly:',
            steps: [
              '**Build the bankroll** — have 30+ buy-ins at your current stake before attempting the next level.',
              '**Set a shot limit** — allocate exactly 5 buy-ins for the shot. If you lose them, drop back down immediately without debate.',
              '**Maintain a safety net** — keep 20+ buy-ins at your current (lower) stake as a fallback. Moving up does not mean abandoning your current game.',
              '**Evaluate after 20+ sessions** — results over fewer sessions are meaningless. Give the sample size time to develop before declaring success or failure.',
              '**Repeat** — if the shot succeeds and you have 30 buy-ins at the new stake, that\'s your base. If not, restock at the lower stake and try again.',
            ],
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: '**Underbankrolled players make systematically worse decisions.**\n\nWhen a single session loss represents a significant portion of your bankroll, fear enters your decisions — you fold hands you should call, you don\'t bluff when bluffing is correct, and you leave winning sessions early out of anxiety.\n\nA proper bankroll removes the fear. You stop playing your stack and start playing correctly.',
          },
          {
            type: 'key-point',
            content: '**Bankroll management is risk management.** The poker formula — make +EV decisions consistently — works over thousands of hands. Your only job is to stay in the game long enough for the math to work out. A properly sized bankroll is the tool that makes that possible.',
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 9: The Study Table
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'module9',
    title: 'The Study Table',
    tagline: 'Become a serious student — solver literacy, push/fold, game selection, mental game, and study systems.',
    icon: '📚',
    weekEquivalent: 'Weeks 13-14',
    badgeId: 'study-master',
    belt: 'black',
    color: '#6366f1',
    treatiseSections: [28, 29, 30, 31, 32, 33],
    lessons: [
      {
        id: 'module9-lesson1',
        title: 'Reading Solver Output',
        estimatedMinutes: 12,
        xpReward: 20,
        keyTerms: [
          { term: 'Node EV', definition: 'The expected value of a specific action at a specific decision point in a game tree — how many chips that action earns on average' },
          { term: 'Mixed strategy', definition: 'A solver recommendation to use multiple actions with a specific hand, at defined frequencies — reflects near-equal EV between options' },
          { term: 'EV loss', definition: 'The cost in expected value of deviating from the optimal solver strategy at a given node' },
          { term: 'Frequency', definition: 'In solver output, the percentage of the time a given action should be taken with a given hand' },
          { term: 'Invariant', definition: 'A strategic principle that holds broadly across many similar spots — more useful than memorizing specific frequencies' },
        ],
        sections: [
          {
            type: 'text',
            content: 'Modern solvers (GTO Wizard, PioSOLVER, Simple Postflop) have transformed how serious players study poker. Instead of arguing from intuition, players can now compare their decisions against computed equilibrium strategies. But solver output can be confusing without a framework for reading it.',
          },
          {
            type: 'table',
            content: 'Solver output anatomy — what each element means:',
            tableData: {
              headers: ['Output element', 'What it means', 'How to use it'],
              rows: [
                ['Action frequency (e.g., "Bet 66%: 38%")', '38% of your range should bet 66% pot in this spot', 'Tells you the overall strategy tendency — is this a check-heavy or bet-heavy spot?'],
                ['Hand EV (e.g., "AK♠: 1.42bb")', 'AK♠ expects to earn 1.42bb in this spot on average', 'Compare EVs of different hands in your range to see which prefer betting vs checking'],
                ['EV loss (e.g., "−0.08bb")', 'You lose 0.08bb by deviating from optimal with this hand', 'Small EV loss = both actions are close; large EV loss = you\'re making a significant mistake'],
                ['Range breakdown', 'Which hand categories prefer each action', 'Lets you understand WHY certain hands prefer certain actions — builds transferable understanding'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**Mixed strategies are not randomness**\n\nWhen a solver says "AK: bet 60%, check 40%" on a given board, it does NOT mean "randomly bet 60% of the time."\n\nIt means that with this specific hand, on this specific board, betting and checking have **nearly identical expected value**. The solver mixes to prevent exploitation — if you always bet AK here, a sharp opponent adjusts.\n\nIn practice, humans can\'t execute precise mixing frequencies. The takeaway: when solver says near-50/50 mixing, **both actions are roughly correct** — choose based on your read of the specific villain.',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: '**Don\'t memorize frequencies — extract invariants**\n\n"Bet 33% on A♦7♠2♣ with Q♣J♠ exactly 43% of the time" is not learnable and not useful.\n\n"Ace-high dry boards heavily favor the preflop raiser, who can bet their full range cheaply" IS an invariant — it applies to all A7x and A8x dry boards, all positions, and helps you make decisions in spots you\'ve never studied.\n\nFor every solver node you study, ask: "What **general principle** does this illustrate?"',
          },
          {
            type: 'step-list',
            content: 'How to study a solver node (5-step process):',
            steps: [
              '**Load the spot** — specify position, stack depth (100BB, 40BB, etc.), and board. Be precise: BTN vs BB, 100BB, SRP, K♦7♠2♣.',
              '**Read the overall strategy** — which action dominates? If solver checks 80% of the time IP, this is a check-back-heavy spot. That\'s the first invariant.',
              '**Find your highest-EV-loss hands** — sort hands by EV loss. The hands where you most deviate from optimal are your leaks in this spot.',
              '**Ask "why?"** — for each high-EV-loss hand, ask why solver prefers the other action. What property of this hand makes the other action better? This question builds understanding.',
              '**Write one invariant** — before closing the solver, write one principle you extracted. "Strong made hands want to protect on dynamic boards even at low SPR" or "Nut flush draws prefer semi-bluffing over check-calling when IP."',
            ],
          },
          {
            type: 'key-point',
            content: '**Solvers are microscopes, not rulebooks.** Use them to look at strategic situations in detail. Extract principles. Don\'t mistake the output for a memorizable recipe — it\'s a tool for understanding, not a script to follow.',
          },
        ],
      },
      {
        id: 'module9-lesson2',
        title: 'Short-Stack Push/Fold Strategy',
        estimatedMinutes: 10,
        xpReward: 20,
        keyTerms: [
          { term: 'Push/fold', definition: 'The pre-flop strategy used at short stacks (<15BB) where the only options are shoving all-in or folding' },
          { term: 'Nash push range', definition: 'The mathematically solved set of hands that should be shoved from each position at a given stack depth to maximize EV against unexploitable calling ranges' },
          { term: 'Calling range', definition: 'The set of hands that should call a shove — tighter than push ranges because calling risks elimination while shoving applies fold equity pressure' },
          { term: 'ICM pressure', definition: 'Independent Chip Model pressure — the tournament context where chip EV ≠ dollar EV, causing players to tighten ranges near the bubble or pay jumps' },
        ],
        sections: [
          {
            type: 'text',
            content: 'When your stack falls below **15 big blinds**, the game tree simplifies dramatically. Postflop play becomes nearly irrelevant because any commitment on the flop commits your stack. Pre-flop decisions become binary: **shove all-in or fold** (and sometimes call a shove).',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**Why push/fold?**\n\nWith 10BB and a standard open of 2.5BB, you\'d have 7.5BB behind — not enough to fold to a 3-bet without being pot-committed. The solution: skip the open-raise entirely and shove.\n\nShoving also applies fold equity that a min-raise doesn\'t — a 10BB shove forces villain to risk more than a 2.5BB open. This folds many marginal hands that would call a small raise.',
          },
          {
            type: 'table',
            content: 'Approximate Nash push ranges by position and stack depth (tournament, no ante):',
            tableData: {
              headers: ['Stack', 'UTG (tightest)', 'BTN (widest)', 'SB vs BB'],
              rows: [
                ['4BB', 'Any two cards', 'Any two cards', 'Any two cards'],
                ['7BB', 'TT+, AJs+, AQo+', '55+, A7s+, A9o+, KTs+, QJs', '44+, A5s+, A8o+, K9s+'],
                ['10BB', 'JJ+, ATs+, AJo+', '33+, A2s+, A7o+, K9s+, QTs+', '22+, A2s+, A5o+, K6s+'],
                ['15BB', 'QQ+, AKs, AQs', '22+, A2s+, most suited hands', '22+, A2s+, wide range'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**Calling ranges are tighter than push ranges**\n\nWhy? When you shove, you apply fold equity — villain might fold a better hand. When you call a shove, you get no fold equity. You need raw equity to justify calling.\n\nFor example, with 10BB in the BB facing a UTG shove, you need ~40% equity to call profitably (pot is ~21BB, call costs ~9BB).\n\n22 vs UTG\'s range (~TT+, ATs+, AJo+): approximately 36% equity. Close, but slightly -EV. Most charts fold 22 here. KQo has ~41% equity — a call.',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: '**ICM tightens everything near the bubble**\n\nWith 10BB on the money bubble (e.g., 10 players left, 9 get paid):\n• Shoving correctly with a borderline hand and losing busts you without any money\n• Even a +chip-EV shove can be -$EV if survival has high value\n\nPrinciple: **tighten push AND call ranges near the bubble** relative to pure Nash. The tighter the bubble (fewer spots to the money), the more you tighten. When you\'re already safely in the money, return to Nash.',
          },
          {
            type: 'key-point',
            content: '**At less than 15BB: shove or fold. The math is essentially solved.** Use Nash charts as your baseline. Deviate tighter near the bubble (ICM pressure), and deviate wider if the entire table is folding too much (exploitative adjustment).',
          },
        ],
      },
      {
        id: 'module9-lesson3',
        title: 'Rake, Game Selection & Table Dynamics',
        estimatedMinutes: 10,
        xpReward: 20,
        keyTerms: [
          { term: 'Rake', definition: 'The percentage of each pot taken by the house (casino or poker site) as their fee — typically 3-5% of pot online, capped at 1-3BB' },
          { term: 'Effective rake', definition: 'The total rake impact on your win rate — high rake at small stakes can eliminate a theoretical edge entirely' },
          { term: 'VPIP', definition: 'Voluntarily Put money In Pot — the percentage of hands a player plays; >35% suggests a loose player, <20% a very tight player' },
          { term: 'Game selection', definition: 'Choosing which tables, stakes, and formats to play to maximize your win rate — often more impactful than strategy improvements' },
          { term: 'Seat selection', definition: 'Choosing your seat at the table strategically — ideally with the weakest or most exploitable players to your right' },
        ],
        sections: [
          {
            type: 'formula',
            formulaLabel: 'Effective hourly rate',
            formula: 'Hourly rate = (winrate in bb/100) × (hands per hour) × (bb value in $) − rake paid per hour',
          },
          {
            type: 'text',
            content: 'Rake is the poker room\'s cut. Online, it\'s typically **3-5% of the pot**, capped at 1-3 big blinds. Live games often take **5-10%** with higher caps. This seems small, but over thousands of hands, rake significantly reduces win rates — and at microstakes, it can eliminate an edge entirely.',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: '**Rake changes optimal strategy**\n\nIn rake-free environments (or when studying solvers), some marginal preflop calls are slightly +EV. At 5% rake, those same calls can become -EV because villain\'s bet is partially "taxed."\n\nAt high-rake stakes:\n• Tighten preflop ranges (especially calling ranges) slightly\n• Bet more often when you have an edge — don\'t slow-play, as slow play increases the number of rake-generating pots you win nothing from\n• Win bigger pots (premium hands) to offset the rake burden',
          },
          {
            type: 'table',
            content: 'Game selection signals — how to identify soft vs hard tables:',
            tableData: {
              headers: ['Signal', 'Soft game (good for you)', 'Hard game (avoid)'],
              rows: [
                ['Average VPIP', '>35% (players playing many hands)', '<22% (everyone waiting for premiums)'],
                ['Preflop 3-bet%', '<5% (passive preflop)', '>10% (lots of 3-betting — aggressive)'],
                ['Limping frequency', 'High (players limp into pots)', 'Near zero (everyone raises or folds)'],
                ['Post-flop aggression', 'Low (passive calling stations)', 'High (frequent raises, probes, squeezes)'],
                ['Stack size variation', 'Mix of short/deep stacks', 'All players at 100BB (experienced)'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'tip',
            content: '**Seat selection matters**\n\nIdeal seating:\n• Sit **to the left** of the loosest/most aggressive player — you act after them, so their aggression hurts you less and you can isolate them more easily.\n• Sit **to the right** of the passive fish — you\'re in position against them, and you can isolate their limps.\n\nIf you can\'t get the ideal seat, wait for a seat change or table change rather than playing in a bad seat for hours.',
          },
          {
            type: 'key-point',
            content: '**Most players study strategy obsessively and ignore game selection entirely.** A winning player who picks the best available table will earn far more than one who plays excellent poker at a tough table. Game selection is the asymmetric edge that most players leave on the table.',
          },
        ],
      },
      {
        id: 'module9-lesson4',
        title: 'Mental Game & Tilt Prevention',
        estimatedMinutes: 10,
        xpReward: 20,
        keyTerms: [
          { term: 'Tilt', definition: 'A state of emotional or cognitive impairment that causes suboptimal decision-making at the poker table — often triggered by bad beats, coolers, or extended losing' },
          { term: 'A-game', definition: 'Your best possible decision-making state — when you\'re focused, thinking clearly, and executing your strategy optimally' },
          { term: 'C-game', definition: 'Your worst decision-making state — emotionally impaired, making systematic errors, often triggered by tilt, fatigue, or frustration' },
          { term: 'Results-oriented thinking', definition: 'Evaluating decisions based on their outcome rather than their process — the most common and damaging cognitive leak in poker' },
          { term: 'Stop-loss', definition: 'A pre-set session loss limit that triggers you to quit for the day, preventing tilt-driven deeper losses' },
        ],
        sections: [
          {
            type: 'table',
            content: 'Tilt taxonomy — types, triggers, and symptoms (based on Jared Tendler\'s framework):',
            tableData: {
              headers: ['Tilt type', 'Common trigger', 'Behavioral symptom'],
              rows: [
                ['Results tilt', 'Bad beats, coolers, losing sessions', 'Playing too many hands trying to "recover" losses'],
                ['Injustice tilt', 'Feeling cheated by luck or dealer', 'Overbluffing, calling down too wide, verbal frustration'],
                ['Entitlement tilt', '"I deserve to win this pot"', 'Refusing to fold strong hands, making hero calls out of ego'],
                ['Desperation tilt', 'Deep losing session, almost broke', 'Over-shoving, chasing losses with larger bets'],
                ['Boredom tilt', 'Passive game, few good hands', 'Playing weak hands for action, making creative plays without justification'],
                ['Confidence tilt', 'Extended winning followed by loss', 'Overestimating edge, playing above bankroll, ignoring fundamentals'],
              ],
            },
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**The A-game / C-game model (Jared Tendler)**\n\nEvery player has:\n• An **A-game** — your best possible strategy execution\n• A **C-game** — your worst (tilt-impaired, exhausted, unfocused)\n• A **B-game** — the average of your full range\n\nMental game work is not about pushing your A-game ceiling higher. It\'s about **raising your C-game floor** — so that even on bad days, you don\'t leak chips through tilt, bad decisions, or emotional play.\n\nThe biggest financial difference between a good and great player is often how bad their C-game is, not how good their A-game is.',
          },
          {
            type: 'step-list',
            content: 'Tilt prevention protocol:',
            steps: [
              '**Set a stop-loss before each session** — decide in advance: "If I lose X buy-ins, I\'m done for today." Remove the decision from your emotional state.',
              '**After a bad beat, pause before acting** — take 30-60 seconds before clicking or acting. The beat is irrelevant to the next decision.',
              '**Separate decisions from outcomes** — ask: "Was my decision correct?" A correct fold that got bad-beat is still correct. Judge yourself on process, not results.',
              '**Use the session reset** — if you feel tilt symptoms (elevated heart rate, irritation, playing faster), step away. Walk, breathe, reset. Return only when your decision-making is clear.',
              '**Review C-game sessions** — after sessions where you know you tilted, review what triggered it. Pattern recognition lets you catch tilt earlier in the future.',
            ],
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**Results-oriented thinking is the deepest leak**\n\nIt sounds like: "I should have folded — I lost the pot."\n\nBut if your fold was wrong at the time of the decision (given what you knew), the loss is irrelevant to the correctness of your choice. Poker is a game of repeated decision-making. Over thousands of decisions, correct process generates positive results.\n\nThe antidote: evaluate every decision by asking "Given my information and ranges at the time, was this the highest-EV action?" That question is answerable. "Should I have played differently to avoid losing this pot?" is not — the outcome is unknowable in advance.',
          },
          {
            type: 'key-point',
            content: '**Variance keeps bad players at the table.** If you won every time you had the best hand, bad players would quit and there would be no poker economy. Variance is not your enemy — it\'s the mechanism that makes the game profitable. Your job is to make correct decisions and let variance resolve over time.',
          },
        ],
      },
      {
        id: 'module9-lesson5',
        title: 'Building Your Study Routine',
        estimatedMinutes: 12,
        xpReward: 20,
        keyTerms: [
          { term: 'Study routine', definition: 'A structured, recurring schedule for off-table work — balancing play volume, hand review, and solver/training study' },
          { term: 'Volume', definition: 'The number of hands played — necessary for generating data and building pattern recognition, but insufficient for improvement without review' },
          { term: 'Spot taxonomy', definition: 'A specific hand situation defined by position, pot type, street, and board texture — the unit of effective study' },
          { term: 'Solver study', definition: 'Systematic use of GTO solvers to analyze specific spots, extract invariants, and identify decision errors' },
        ],
        sections: [
          {
            type: 'table',
            content: 'The three pillars of poker improvement:',
            tableData: {
              headers: ['Pillar', 'What it develops', 'Typical time allocation'],
              rows: [
                ['Volume (play)', 'Pattern recognition, real-time decision speed, reads on opponents', '50-60% of poker time'],
                ['Hand review', 'Finding leaks, identifying systematic errors, understanding specific mistakes', '25-30% of poker time'],
                ['Structured study', 'Solver literacy, theory depth, invariant extraction, strategic understanding', '15-20% of poker time'],
              ],
            },
          },
          {
            type: 'step-list',
            content: 'Daily review routine (15-30 minutes after each session):',
            steps: [
              '**Tag hands during play** — when you feel uncertain, mark the hand. Most HUD software has a hand-tagging feature; live players can note the key spots.',
              '**Write the spot taxonomy** — for each tagged hand, write: position, pot type (SRP/3BP), street, board, action sequence. This is the "address" of the spot.',
              '**Articulate your reasoning** — 2-3 sentences: "I bet/checked/called because..." Be specific about your read and logic.',
              '**Estimate correctness** — give it a gut-check score: "Confident I was right," "Probably right," "Genuinely unsure," "Probably wrong." The "genuinely unsure" hands go to solver study.',
              '**Prioritize flagged hands** — don\'t try to review everything. The high-uncertainty hands are where the most learning lives.',
            ],
          },
          {
            type: 'step-list',
            content: 'Weekly solver study routine (1-2 hours):',
            steps: [
              '**Pick ONE spot** from your flagged list — not a random hand, but a specific, recurring spot type. "BTN vs BB single-raised pot, K-high dry flop c-bet."',
              '**Load it in GTO Wizard or Simple Postflop** — set the parameters precisely.',
              '**Study the node thoroughly** — read overall strategy, find the 3-5 hands with highest EV loss, ask "why" for each.',
              '**Extract 1-2 invariants** — write them in your study log. "K-high dry boards are c-bet-heavy for BTN at all sizes" or "Medium pairs want to check-back to control pot size on dynamic boards."',
              '**Review your study log weekly** — re-read all invariants from the past month. Repetition builds the mental models that show up at the table.',
            ],
          },
          {
            type: 'callout',
            calloutType: 'tip',
            content: '**Recommended tools at each stage:**\n\n• **Beginners**: GTO Wizard free tier (training games, range exploration), Holdem Resources Calculator (free Nash push/fold)\n• **Intermediate**: GTO Wizard full subscription (solver + hand history import), ICMIZER (tournament ICM calculations)\n• **Advanced**: PioSOLVER or Simple Postflop (full solver for custom tree building), Solver sharing communities (pre-solved spot libraries)',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**Study log template** — copy this and use it weekly:\n\n| Date | Spot taxonomy | What I did | Solver recommendation | EV loss | Invariant extracted |\n|---|---|---|---|---|---|\n| 2024-01-15 | BTN vs BB, 100BB, SRP, K72r, c-bet decision | Bet 33% | Bet 33% (optimal) | 0 | K-high dry boards: BTN should bet full range small |\n| 2024-01-16 | BTN vs BB, 100BB, SRP, T98ss, c-bet decision | Bet 75% | Check 65% of range | −0.2bb | Wet boards with BB range advantage: BTN checks more |',
          },
          {
            type: 'key-point',
            content: '**The players who improve fastest are the ones who review most carefully, not the ones who play most volume.** Volume without review is just practicing your existing mistakes at high reps. One hour of focused review finds and fixes more leaks than 10 hours of unreviewed play.',
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 10: The Mathematics of Poker
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'module10',
    title: 'The Mathematics of Poker',
    tagline: 'Game theory, Nash equilibrium, and rigorous proofs of why GTO works.',
    icon: '∑',
    weekEquivalent: 'Weeks 15-16',
    badgeId: 'mathematician',
    belt: 'black',
    color: '#dc2626',
    treatiseSections: [7, 8, 9, 10],
    lessons: [
      // ── Lesson 1 ────────────────────────────────────────────────────────────
      {
        id: 'module10-lesson1',
        title: 'Poker as an Extensive Form Game',
        estimatedMinutes: 15,
        xpReward: 25,
        keyTerms: [
          { term: 'Extensive form game', definition: 'A mathematical representation of a sequential game as a tree, specifying players, actions, information, and payoffs at each decision point' },
          { term: 'Information set', definition: 'A set of game-tree nodes that a player cannot distinguish between — they know which information set they are in, but not which specific node' },
          { term: 'Strategy (game theory)', definition: 'A complete plan specifying an action (or probability distribution over actions) for every information set a player might reach' },
          { term: 'Imperfect information', definition: 'A game property where players do not observe all prior actions or private information — poker is an imperfect-information game' },
          { term: 'Behavioral strategy', definition: 'A strategy that specifies a probability distribution over actions independently at each information set — the standard strategy type in poker analysis' },
        ],
        sections: [
          {
            type: 'text',
            content: 'To reason rigorously about poker, we need a precise mathematical object that represents it. That object is the **extensive form game** — a framework developed by von Neumann and Morgenstern (1944) and formalized by Kuhn (1953). Every concept in GTO poker theory is a theorem about this object.',
          },
          {
            type: 'callout',
            calloutType: 'definition',
            content: '**Extensive Form Game**\nA finite extensive form game is a tuple (N, A, H, Z, χ, ρ, σ, u) where:\n• N = {1, 2, ..., n} is the set of players\n• H is the set of non-terminal histories (game nodes)\n• Z is the set of terminal histories (leaves of the game tree)\n• χ: H → 2^A assigns legal actions at each node\n• ρ: H → N assigns the acting player at each node\n• σ: H × A → H ∪ Z is the successor function\n• u = (u_1, ..., u_n) where u_i: Z → ℝ assigns utilities at terminal nodes\n• For each player i, I_i is a partition of their nodes into information sets',
          },
          {
            type: 'text',
            content: 'The **information partition** I_i is what makes poker hard. Each information set I ∈ I_i is a collection of nodes that player i cannot distinguish — they know which set they are in, but not which specific node within that set. This captures the fact that you cannot see your opponent\'s hole cards.',
          },
          {
            type: 'callout',
            calloutType: 'definition',
            content: '**Strategy in an Extensive Form Game**\nA behavioral strategy for player i is a function:\n  s_i: I_i → Δ(A)\nwhere Δ(A) is the set of probability distributions over legal actions at information set I.\n\nA pure strategy assigns probability 1 to exactly one action at each information set.\nA mixed (behavioral) strategy assigns positive probability to multiple actions at some information set.',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**Mapping poker onto this framework**\n\nIn a simplified 2-street heads-up NLHE game:\n• N = {IP, OOP} — two players\n• Hole cards are dealt privately, creating the fundamental information asymmetry\n• Information set of IP on the flop: all (flop, IP hole cards, opponent\'s preflop action) combinations — IP knows their cards and the board, but not OOP\'s hole cards\n• At each street: check, bet, call, fold, raise are the legal actions\n• Terminal nodes Z: showdown, or a player folds\n• u_IP(z) = chips won by IP at terminal node z; u_OOP(z) = −u_IP(z) (zero-sum)\n\nA strategy for IP is a function from every IP information set (board × IP hand × action history) to a probability distribution over {check, bet/size_1, bet/size_2, fold, raise}.',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**Why imperfect information changes everything**\n\nIn chess (perfect information), backward induction (Zermelo\'s theorem) guarantees an optimal deterministic strategy exists — just look ahead to all possible positions.\n\nIn poker (imperfect information), backward induction fails: at an information set with multiple nodes, you cannot compute the "value" of each node independently because you don\'t know which node you\'re at. The optimal strategy must be computed over the entire information set simultaneously — which requires equilibrium analysis, not simple tree search.',
          },
          {
            type: 'key-point',
            content: 'Poker is a finite two-player imperfect-information extensive form game. This mathematical object is what solvers compute equilibria for. Every GTO concept — ranges, mixing frequencies, MDF — is a property of the Nash equilibrium of this object.',
          },
        ],
      },
      // ── Lesson 2 ────────────────────────────────────────────────────────────
      {
        id: 'module10-lesson2',
        title: 'Mixed Strategies & The Indifference Principle',
        estimatedMinutes: 15,
        xpReward: 25,
        keyTerms: [
          { term: 'Best response', definition: 'A strategy s_i that maximizes player i\'s expected utility given the strategies s_{-i} of all other players' },
          { term: 'Nash equilibrium', definition: 'A strategy profile where every player\'s strategy is a best response to the strategies of all other players — no player can unilaterally improve their outcome' },
          { term: 'Indifference principle', definition: 'At a Nash equilibrium, if a player mixes between two actions with positive probability, those two actions must yield equal expected utility' },
          { term: 'Support (of a mixed strategy)', definition: 'The set of actions assigned positive probability by a mixed strategy' },
        ],
        sections: [
          {
            type: 'text',
            content: 'The **indifference principle** is the single most important theorem for understanding GTO poker. It explains why solvers produce mixed strategies, why you should mix with certain hands, and why a balanced opponent makes you indifferent. Here we prove it formally.',
          },
          {
            type: 'callout',
            calloutType: 'definition',
            content: '**Nash Equilibrium (2-player)**\nA strategy profile (s_1*, s_2*) is a Nash equilibrium if:\n  u_1(s_1*, s_2*) ≥ u_1(s_1, s_2*)  for all strategies s_1\n  u_2(s_1*, s_2*) ≥ u_2(s_1*, s_2)  for all strategies s_2\n\nEquivalently: s_i* is a best response to s_{-i}* for each i.',
          },
          {
            type: 'callout',
            calloutType: 'theorem',
            content: '**Indifference Principle**\nLet (s_1*, s_2*) be a Nash equilibrium. If player i mixes between actions a and b at information set I (i.e., s_i*(a|I) > 0 and s_i*(b|I) > 0), then:\n  EV_i(a | s_{-i}*) = EV_i(b | s_{-i}*)',
          },
          {
            type: 'callout',
            calloutType: 'proof',
            content: 'Suppose for contradiction that EV_i(a | s_{-i}*) > EV_i(b | s_{-i}*).\n\nLet ε = s_i*(b|I) > 0. Define strategy s_i\' identical to s_i* except at I: s_i\'(a|I) = s_i*(a|I) + ε, s_i\'(b|I) = 0.\n\nThen:\n  u_i(s_i\', s_{-i}*) = u_i(s_i*, s_{-i}*) + ε · [EV_i(a | s_{-i}*) − EV_i(b | s_{-i}*)]\n                     > u_i(s_i*, s_{-i}*)\n\nThis contradicts s_i* being a best response to s_{-i}*. The same argument shows EV_i(b) ≥ EV_i(a). Therefore EV_i(a) = EV_i(b).',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**Poker translation of the indifference principle**\n\nWhenever GTO play calls for mixing — c-betting some fraction of your range, for instance — it means the EV of c-betting and checking is exactly equal for the mixed hands.\n\nWhen a solver says "ATo: bet 33% with probability 0.42, check with probability 0.58", it means:\n  EV(bet 33% with ATo | opponent plays GTO) = EV(check with ATo | opponent plays GTO)\n\nThis also means: the opponent\'s GTO response makes you indifferent. If villain is playing GTO, you literally cannot do better by deviating with ATo — both options are equally good. The solver uses mixing to prevent exploitation.',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**Why pure strategies are exploitable**\n\nSuppose IP always c-bets the top 60% of their range and checks the bottom 40%. OOP now knows: any bet is from the top 60%, any check is from the bottom 40%. OOP can over-fold to bets (they know it\'s a strong range) and over-bluff when checked to (they know it\'s a weak range).\n\nMixing prevents this: if you bet hands across your full range at appropriate frequencies, OOP cannot extract information about your hand category from your action. This is the strategic value of mixed strategies — they make your actions information-neutral.',
          },
          {
            type: 'key-point',
            content: 'The indifference principle is the master key to GTO poker. If your opponent plays GTO, they mix in ways that make you indifferent at every decision point. Your best strategy is also a mixed strategy that makes them indifferent. The Nash equilibrium is where both indifference conditions are simultaneously satisfied.',
          },
        ],
      },
      // ── Lesson 3 ────────────────────────────────────────────────────────────
      {
        id: 'module10-lesson3',
        title: 'Zero-Sum Games & The Minimax Theorem',
        estimatedMinutes: 15,
        xpReward: 25,
        keyTerms: [
          { term: 'Zero-sum game', definition: 'A game where the sum of all players\' utilities at every terminal node equals zero — one player\'s gain is exactly another\'s loss' },
          { term: 'Minimax strategy', definition: 'The strategy that minimizes the maximum loss a player can suffer regardless of the opponent\'s strategy' },
          { term: 'Maximin strategy', definition: 'The strategy that maximizes a player\'s minimum guaranteed payoff — equivalent to minimax in zero-sum games' },
          { term: 'Game value', definition: 'The unique expected payoff at the Nash equilibrium of a two-player zero-sum game — both players\' minimax strategies achieve this value' },
          { term: 'Von Neumann\'s Minimax Theorem', definition: 'In every finite two-player zero-sum game, the minimax value equals the maximin value, and both are achieved by mixed strategies' },
        ],
        sections: [
          {
            type: 'text',
            content: 'Before GTO poker theory, von Neumann (1928) proved a theorem that establishes the mathematical foundation for all of it. The minimax theorem guarantees that every finite two-player zero-sum game has a solution — a pair of optimal strategies — and that this solution is a Nash equilibrium.',
          },
          {
            type: 'callout',
            calloutType: 'definition',
            content: '**Zero-Sum Game**\nA two-player game is zero-sum if for every terminal node z ∈ Z:\n  u_1(z) + u_2(z) = 0\n\nEquivalently, u_2 = −u_1: whatever player 1 wins, player 2 loses by exactly that amount.',
          },
          {
            type: 'callout',
            calloutType: 'theorem',
            content: '**Claim: Heads-up poker is zero-sum (ignoring rake)**\nAt every terminal node of a heads-up poker hand, the chips won by IP equal the chips lost by OOP and vice versa. Therefore u_IP(z) + u_OOP(z) = 0 for all z ∈ Z.',
          },
          {
            type: 'callout',
            calloutType: 'proof',
            content: 'At any terminal node, either:\n(a) A player folds: the folder loses exactly what they put in the pot; the other player wins exactly that amount. Sum = 0.\n(b) Showdown: the winner receives the entire pot; the loser receives nothing. The winner\'s gain = pot, the loser\'s gain = −(their contribution to pot). Sum over all contributions = 0.\n\nIn both cases, one player\'s gain equals the other\'s loss. Therefore u_IP + u_OOP = 0 at every terminal node.',
          },
          {
            type: 'callout',
            calloutType: 'theorem',
            content: '**Von Neumann\'s Minimax Theorem (1928)**\nFor every finite two-player zero-sum game:\n\n  max_{x ∈ Δ(S_1)} min_{y ∈ Δ(S_2)} u(x, y)  =  min_{y ∈ Δ(S_2)} max_{x ∈ Δ(S_1)} u(x, y)  =  V\n\nThis common value V is called the game value. Both players have mixed strategies x*, y* achieving this value simultaneously. Furthermore, (x*, y*) is a Nash equilibrium.',
          },
          {
            type: 'callout',
            calloutType: 'proof',
            content: 'Proof sketch (via Brouwer\'s fixed-point theorem):\n\n1. Define the best-response correspondence: BR_i(s_{-i}) = argmax_{s_i} u_i(s_i, s_{-i}).\n\n2. The strategy space Δ(S_1) × Δ(S_2) is a compact convex subset of ℝ^n.\n\n3. The best-response correspondence is upper hemicontinuous with convex values (since u is linear in mixed strategies).\n\n4. By Kakutani\'s fixed-point theorem (a generalization of Brouwer\'s), the joint best-response correspondence has a fixed point: a profile (x*, y*) where x* ∈ BR_1(y*) and y* ∈ BR_2(x*). This is a Nash equilibrium.\n\n5. In a zero-sum game, every Nash equilibrium achieves the same value V (since u_1 + u_2 = 0), so minimax = maximin = V.',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**What the minimax theorem means for poker**\n\nGTO strategy = minimax strategy. When you play GTO poker, you are playing the strategy that minimizes the maximum your opponent can earn against you — regardless of what they do.\n\nFormally: for your GTO strategy x*, and any opponent strategy y:\n  u_OOP(x*, y) ≤ V  (opponent cannot earn more than V against GTO)\n\nThis is why GTO is described as "unexploitable." It doesn\'t mean you win the most — it means you cannot be exploited. Against a GTO opponent, any deviation from GTO by either player is neutral or negative in EV.',
          },
          {
            type: 'key-point',
            content: 'Poker has a game value V. GTO strategies achieve this value simultaneously for both players. The minimax theorem guarantees GTO strategies exist. Solvers find approximations to these strategies. Playing GTO means your opponent cannot earn more than V per hand against you, no matter what they do.',
          },
        ],
      },
      // ── Lesson 4 ────────────────────────────────────────────────────────────
      {
        id: 'module10-lesson4',
        title: 'Deriving MDF & Alpha from First Principles',
        estimatedMinutes: 20,
        xpReward: 25,
        keyTerms: [
          { term: 'Alpha (α)', definition: 'The minimum fold frequency required for a bet to be immediately profitable as a pure bluff: α = B/(P+B)' },
          { term: 'MDF (Minimum Defense Frequency)', definition: 'The minimum fraction of your range that must continue to prevent the opponent\'s bluffs from being automatically profitable: MDF = P/(P+B) = 1 − α' },
          { term: 'Bluff-to-value ratio', definition: 'The optimal ratio of bluff combos to value combos in an equilibrium betting strategy: bluffs/value = B/(P+B)' },
          { term: 'Double indifference', definition: 'The Nash equilibrium condition for the river bluffing game: IP\'s strategy makes OOP indifferent AND OOP\'s strategy makes IP indifferent — simultaneously' },
        ],
        sections: [
          {
            type: 'text',
            content: 'We now derive the two most important poker formulas — MDF and the optimal bluff frequency — as Nash equilibrium conditions of a simplified river game. This is a complete proof from first principles.',
          },
          {
            type: 'callout',
            calloutType: 'definition',
            content: '**The River Bluffing Game**\nSetup:\n• Pot entering river = P > 0\n• IP acts first. IP has two hand types: VALUE (wins at showdown) and BLUFF (loses at showdown).\n• OOP has only BLUFF-CATCHERS (beats bluffs, loses to value hands)\n• IP\'s strategy: always bet B with value hands; bluff with probability p_b ∈ [0,1]\n• OOP\'s strategy: call with probability c ∈ [0,1] in response to a bet\n• If IP checks, the hand is checked down: value wins P, bluff wins 0.\n• Bet size B is fixed and known to both players.',
          },
          {
            type: 'callout',
            calloutType: 'theorem',
            content: '**Theorem: The unique Nash equilibrium of the River Bluffing Game is:**\n  c* = P/(P+B)   [OOP\'s equilibrium call frequency = MDF]\n  α* = B/(P+2B)  [equilibrium fraction of bets that are bluffs]\n\nEquivalently, the equilibrium bluff-to-value ratio is B/(P+B).',
          },
          {
            type: 'callout',
            calloutType: 'proof',
            content: '**Part 1: Derive c* (OOP\'s equilibrium calling frequency)**\n\nFor IP to be willing to bluff with positive probability, IP must be indifferent between bluffing and not bluffing (by the Indifference Principle).\n\nEV(IP bluffs, given OOP calls with probability c):\n  = P(OOP folds) · P + P(OOP calls) · (−B)\n  = (1−c)P − cB\n\nEV(IP does not bluff) = 0   [bluff checks back, always loses]\n\nSetting EV(bluff) = EV(no bluff):\n  (1−c)P − cB = 0\n  P − cP − cB = 0\n  P = c(P + B)\n  c* = P/(P+B)\n\nNote: MDF = c* = P/(P+B). The fold frequency is 1−c* = B/(P+B) = α (alpha).',
          },
          {
            type: 'callout',
            calloutType: 'proof',
            content: '**Part 2: Derive α* (IP\'s equilibrium bluff density)**\n\nLet α = fraction of IP\'s bets that are bluffs (i.e., α = bluff combos / total betting combos).\n\nFor OOP to be willing to call with positive probability, OOP must be indifferent between calling and folding (Indifference Principle).\n\nEV(OOP calls a bet, given fraction α are bluffs):\n  = P(IP bluff | bet) · (P+B) + P(IP value | bet) · (−B)\n  = α(P+B) + (1−α)(−B)\n  = α(P+B) − (1−α)B\n  = αP + αB − B + αB\n  = α(P + 2B) − B\n\nEV(OOP folds) = 0\n\nSetting EV(call) = EV(fold):\n  α(P+2B) − B = 0\n  α* = B/(P+2B)\n\nBluff-to-value ratio: α*/(1−α*) = [B/(P+2B)] / [(P+B)/(P+2B)] = B/(P+B).',
          },
          {
            type: 'callout',
            calloutType: 'proof',
            content: '**Part 3: Verify this is a Nash equilibrium**\n\nWe must show neither player can profitably deviate from (c*, α*).\n\nIf IP deviates to bluffing more (p_b > p_b*):\n  α > α*  →  EV(OOP calls) = α(P+2B)−B > 0  →  OOP should call 100%\n  At c=1: EV(IP bluffs) = (1−1)P − 1·B = −B < 0\n  IP loses on every bluff → deviation is not profitable.\n\nIf IP deviates to bluffing less (p_b < p_b*):\n  α < α*  →  EV(OOP calls) < 0  →  OOP should fold 100%\n  At c=0: EV(IP bluffs) = P > 0, but IP can always bluff more → not an equilibrium deviation\n  (IP would want to bluff more, moving back toward equilibrium).\n\nBy symmetry, OOP deviating from c* is also not profitable (verified by plugging into IP\'s EV).\n\nTherefore (c*, α*) is the unique Nash equilibrium of this game.',
          },
          {
            type: 'table',
            content: 'MDF and optimal bluff frequency for common bet sizes:',
            tableData: {
              headers: ['Bet size (% of pot)', 'MDF = P/(P+B)', 'Alpha = B/(P+B)', 'Bluff/value ratio = B/(P+B)'],
              rows: [
                ['25% pot (B = 0.25P)', '80%', '20%', '1 : 4 (20% bluffs)'],
                ['33% pot (B = 0.33P)', '75%', '25%', '1 : 3 (25% bluffs)'],
                ['50% pot (B = 0.5P)', '67%', '33%', '1 : 2 (33% bluffs)'],
                ['75% pot (B = 0.75P)', '57%', '43%', '3 : 4 (43% bluffs)'],
                ['100% pot (B = P)', '50%', '50%', '1 : 1 (50% bluffs)'],
                ['150% pot (B = 1.5P)', '40%', '60%', '3 : 2 (60% bluffs)'],
              ],
            },
          },
          {
            type: 'key-point',
            content: 'MDF and alpha are not arbitrary conventions — they are the unique Nash equilibrium conditions of the river bluffing game. Any defense frequency below MDF lets opponent bluff profitably with any two cards. Any bluff frequency above the equilibrium ratio makes calling +EV for the opponent. The equilibrium is a knife-edge where both players are simultaneously indifferent.',
          },
        ],
      },
      // ── Lesson 5 ────────────────────────────────────────────────────────────
      {
        id: 'module10-lesson5',
        title: 'Nash Equilibrium: Definition & Existence',
        estimatedMinutes: 15,
        xpReward: 25,
        keyTerms: [
          { term: 'Fixed point', definition: 'A point x* of a function f where f(x*) = x* — a self-consistent state that maps to itself' },
          { term: 'Brouwer\'s fixed-point theorem', definition: 'Any continuous function from a compact convex set to itself has at least one fixed point' },
          { term: 'Nash\'s existence theorem', definition: 'Every finite n-player game has at least one Nash equilibrium in mixed strategies' },
          { term: 'Best-response correspondence', definition: 'The mapping BR_i(s_{-i}) = argmax_{s_i} u_i(s_i, s_{-i}) — the set of best responses to a given opponent strategy' },
        ],
        sections: [
          {
            type: 'text',
            content: 'We have used Nash equilibria throughout this module, but we haven\'t proved they exist. John Nash\'s 1950 paper — a 2-page proof — established that every finite game has at least one Nash equilibrium in mixed strategies. The proof uses a fixed-point theorem that makes it one of the most elegant results in mathematics.',
          },
          {
            type: 'callout',
            calloutType: 'theorem',
            content: '**Nash\'s Existence Theorem (1950)**\nEvery finite n-player game has at least one Nash equilibrium in mixed strategies.',
          },
          {
            type: 'callout',
            calloutType: 'proof',
            content: 'Proof (via Kakutani\'s fixed-point theorem):\n\n1. Strategy space: The set of all mixed strategy profiles Δ = Δ(S_1) × ... × Δ(S_n) is a compact convex subset of ℝ^k (since each Δ(S_i) is a simplex).\n\n2. Best-response correspondence: Define φ: Δ → 2^Δ by\n     φ(s) = BR_1(s_{-1}) × ... × BR_n(s_{-n})\n   This maps each strategy profile to the set of best-response profiles.\n\n3. Properties of φ:\n   (a) φ(s) is non-empty for all s (best responses always exist by compactness)\n   (b) φ(s) is convex (since u_i is linear in s_i, any convex combination of best responses is also a best response)\n   (c) φ has a closed graph (follows from continuity of u_i)\n\n4. Kakutani\'s theorem: A correspondence satisfying (a)-(c) from a compact convex set to itself has a fixed point s* ∈ φ(s*).\n\n5. A fixed point s* satisfies: s_i* ∈ BR_i(s_{-i}*) for each i — which is exactly the definition of a Nash equilibrium.',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**What Nash\'s theorem guarantees for poker**\n\nNash\'s theorem tells us: a GTO solution to poker EXISTS. There is at least one strategy profile where neither player can do better by unilaterally changing strategy.\n\nWhat it doesn\'t guarantee:\n• Uniqueness of GTO strategies (there can be multiple Nash equilibria, though they share the same game value in zero-sum games)\n• Computability in reasonable time (full poker has ~10^160 information sets)\n• That the equilibrium is unique in terms of strategies (though the VALUE is unique by the minimax theorem)\n\nThis is why solvers use abstraction: they approximate Nash equilibria in a simplified game tree, then map those strategies back to real poker.',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**Uniqueness of game value but not strategies**\n\nIn our river bluffing game, the Nash equilibrium strategies are unique (c* = P/(P+B), α* = B/(P+2B)). But in larger games, different Nash equilibria can have different strategies while achieving the same game value.\n\nExample: If OOP can call with hand A or hand B interchangeably (they have equal equity), both mixing strategies are Nash equilibria. The game value V is the same, but the specific mixed strategy achieving it is not unique.\n\nFor practical GTO play, this matters: different solvers may produce different mixed strategies at the same spots while both being valid GTO solutions.',
          },
          {
            type: 'key-point',
            content: 'Nash\'s theorem guarantees GTO exists for all poker formats. The minimax theorem guarantees the game value is unique. Solvers search for approximate equilibria using regret minimization (CFR) over simplified game trees. The equilibrium exists — finding it efficiently is the computational challenge.',
          },
        ],
      },
      // ── Lesson 6 ────────────────────────────────────────────────────────────
      {
        id: 'module10-lesson6',
        title: 'The Clairvoyance Game: A Complete Nash Equilibrium',
        estimatedMinutes: 20,
        xpReward: 25,
        keyTerms: [
          { term: 'Clairvoyance game', definition: 'A simplified poker model where one player (IP) sees both hands — a key pedagogical tool for deriving GTO river strategies' },
          { term: 'Polarized range', definition: 'A range consisting of only nut hands and total bluffs — with no medium-strength hands. The optimal range structure for large river bets.' },
          { term: 'Bluff-catcher', definition: 'A hand that beats all bluffs but loses to all value hands in a polarized scenario' },
          { term: 'Game value (clairvoyance)', definition: 'The EV of the clairvoyance game to IP under Nash equilibrium play: V = P × B/(P+B) per hand (from value hands)' },
        ],
        sections: [
          {
            type: 'text',
            content: 'The **clairvoyance game** is the cleanest model of the river decision. We\'ll analyze it completely — specifying the game tree, finding Nash equilibrium strategies, computing the game value, and extracting the poker intuitions. This is a full worked example of game-theoretic analysis.',
          },
          {
            type: 'callout',
            calloutType: 'definition',
            content: '**The Clairvoyance Game (Formal Setup)**\n• Pot = P entering the river\n• IP is clairvoyant: IP sees both hole cards\n• IP holds either NUT (probability q) or BLUFF (probability 1−q)\n• OOP holds only BLUFF-CATCHER (beats bluff, loses to nut)\n• IP acts first: BET(B) or CHECK\n• OOP responds to a bet: CALL or FOLD\n• If CHECK: showdown at no cost. NUT wins P; BLUFF wins 0\n• Utilities: IP_utility = chips won relative to checking (so checking gives reference point 0 for bluffs, P for nuts)',
          },
          {
            type: 'step-list',
            content: 'Solving the clairvoyance game (5 steps):',
            steps: [
              '**Observe dominant strategy for value hands**: IP always bets nuts since betting weakly dominates checking (EV(bet B) = P+B if called, P if folded > EV(check) = P at showdown for all c ≥ 0). So p_v = 1 (always bet with nuts).',
              '**Find OOP\'s equilibrium calling frequency c***: IP must be indifferent between bluffing and checking back. Set EV(bluff bet) = EV(bluff check) = 0. Solving gives c* = P/(P+B) = MDF.',
              '**Find IP\'s equilibrium bluffing frequency p_b***: OOP must be indifferent between calling and folding. Let α* = fraction of IP bets that are bluffs. Set EV(OOP call) = EV(OOP fold) = 0. Solving gives α* = B/(P+2B) and bluff/value ratio = B/(P+B).',
              '**Compute the game value**: Under Nash equilibrium play, IP\'s EV from value hands = q · [c* · (P+B) + (1−c*) · P] = q · [P/(P+B) · (P+B) + B/(P+B) · P] = q · [P + PB/(P+B)] = q · P(P+2B)/(P+B). IP\'s EV from bluffs = 0 (by construction — IP is indifferent). Total game value V = q · P(P+2B)/(P+B).',
              '**Verify no profitable deviations exist**: (a) If IP bluffs more, OOP calls 100%, making bluffs −EV. (b) If IP bluffs less, OOP folds 100% to bets, but then IP would want to bluff more (gets P for free). (c) If OOP calls more than c*, IP never bluffs (EV(bluff) < 0), so OOP gains nothing from over-calling. The equilibrium is stable.',
            ],
          },
          {
            type: 'formula',
            formulaLabel: 'Nash Equilibrium Summary — Clairvoyance Game',
            formula: 'IP:  always bet value; bluff with frequency p_b* s.t. α* = B/(P+2B)\nOOP: call with frequency c* = P/(P+B)  [= MDF]\nValue: V = q · P(P+2B)/(P+B)',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**Why this model generalizes to real poker**\n\nReal river situations aren\'t perfectly polarized and OOP doesn\'t always have pure bluff-catchers. But the clairvoyance game\'s insights generalize:\n\n1. **Polarize your betting range on the river** — value hands and bluffs, not medium-strength hands (those check-call or check-fold more efficiently)\n2. **Size determines bluff frequency** — larger bets require more bluffs per value hand (ratio B/(P+B) grows with B), which is why overbets are bluff-heavy\n3. **MDF is always P/(P+B)** regardless of IP\'s hand distribution — it depends only on bet size relative to pot\n4. **The game value accrues to the player with nut advantage** — whoever has more nut hands extracts more value, even under optimal play by both sides',
          },
          {
            type: 'key-point',
            content: 'The clairvoyance game is the foundational model of river play. Every river concept in poker — polarization, MDF, bet sizing, bluff density — is a theorem about this model. Real poker is a generalization with more hand types, but the equilibrium structure is identical.',
          },
        ],
      },
      // ── Lesson 7 ────────────────────────────────────────────────────────────
      {
        id: 'module10-lesson7',
        title: 'Counterfactual Regret Minimization',
        estimatedMinutes: 18,
        xpReward: 25,
        keyTerms: [
          { term: 'Regret', definition: 'The difference between what a player earned and what they could have earned had they always played a specific action — measures how much a player "regrets" not having played differently' },
          { term: 'Regret matching', definition: 'The algorithm that selects actions proportional to their positive cumulative regret — actions with higher regret are played more often' },
          { term: 'Counterfactual regret (CFR)', definition: 'Regret calculated at each information set independently, using counterfactual reach probabilities — enables efficient regret minimization in extensive form games' },
          { term: 'Average strategy', definition: 'The time-average of all strategies played across CFR iterations — this average strategy converges to Nash equilibrium, not the current strategy' },
          { term: 'CFR convergence', definition: 'In two-player zero-sum games, CFR\'s average regret is bounded by O(√(|A|/T)), where T = iterations and |A| = number of actions' },
        ],
        sections: [
          {
            type: 'text',
            content: 'Nash equilibria exist (Lesson 5) and have the minimax property (Lesson 3). But how do we **find** them? For small games, linear programming works. For poker, a fundamentally different approach is needed: **Counterfactual Regret Minimization (CFR)**, developed by Zinkevich et al. (2007) and the algorithmic engine behind every modern poker solver.',
          },
          {
            type: 'callout',
            calloutType: 'definition',
            content: '**Regret (informal)**\nAfter T rounds of play, the regret of action a at information set I is:\n  R_T(a) = Σ_{t=1}^{T} [u_i(a, s_{-i}^t) − u_i(s_i^t, s_{-i}^t)]\n\nThis measures: how much more utility could player i have earned if they had played action a on every round t, versus what they actually earned?\n\nPositive regret → player wishes they had played a more often\nNegative regret → player does not regret playing a less',
          },
          {
            type: 'callout',
            calloutType: 'definition',
            content: '**Regret Matching**\nGiven cumulative regrets R_T(a) for each action a at information set I:\n\n  s_i(a | I) = R_T^+(a) / Σ_{a\'} R_T^+(a\')\n\nwhere R^+(x) = max(x, 0) (positive part).\n\nIn words: play actions proportional to how much you regret not having played them. Actions with zero or negative cumulative regret are played with zero probability.',
          },
          {
            type: 'callout',
            calloutType: 'theorem',
            content: '**CFR Convergence Theorem (Zinkevich et al., 2007)**\nIn a two-player zero-sum game, if both players use counterfactual regret minimization, the average strategy profile (s_1^avg, s_2^avg) satisfies:\n\n  max_{s_i} u_i(s_i, s_{-i}^avg) − u_i(s_i^avg, s_{-i}^avg) ≤ 2 · Δ_u · √(|A_i| / T)\n\nwhere Δ_u = range of utilities, |A_i| = number of actions, T = number of iterations.\n\nAs T → ∞, average regret → 0, and (s_1^avg, s_2^avg) → Nash equilibrium.',
          },
          {
            type: 'callout',
            calloutType: 'proof',
            content: 'Proof sketch (regret matching has vanishing average regret):\n\nKey insight: at each information set, we run an independent "online learning" algorithm. Regret matching is a no-regret algorithm — it is known that regret matching achieves average regret bounded by O(1/√T).\n\nIn extensive form games, we use counterfactual probabilities: the probability of reaching information set I if player i had tried to reach I (ignoring i\'s own actions). This decouples information sets and allows local regret minimization.\n\nThe Folk Theorem of no-regret learning: if all players play no-regret algorithms in a two-player zero-sum game, the joint average play profile converges to a Nash equilibrium. Since regret matching is no-regret, CFR converges.',
          },
          {
            type: 'callout',
            calloutType: 'example',
            content: '**CFR in the River Bluffing Game (3 iterations)**\n\nInitial strategy: IP bluffs 50%, OOP calls 50%.\n\nIteration 1: IP bluffs 50%, OOP calls 50%.\n  EV(IP bluff) = 0.5·P − 0.5·B. Say P=10, B=5: EV = 2.5. EV(no bluff) = 0. Regret(bluff) = +2.5.\n  EV(OOP call) = 0.5·(P+B) − 0.5·B = 5. EV(fold) = 0. Regret(call) = +5.\n\nIteration 2: Both players increase frequency of regret-leading action.\n  IP bluffs more (cumulative regret favors bluffing).\n  OOP calls more (cumulative regret favors calling).\n\nAfter T iterations: IP bluffs ~B/(P+B) = 33% of bets. OOP calls ~P/(P+B) = 67%.\nThe average strategies converge to the Nash equilibrium c* = 2/3, α* = 1/4.',
          },
          {
            type: 'callout',
            calloutType: 'concept',
            content: '**Why solvers don\'t play the current strategy — they track the average**\n\nA key subtlety: the current strategy at iteration T is not necessarily close to Nash equilibrium. It oscillates. The **average strategy** across all iterations converges.\n\nThis is why solver output represents the average strategy after millions of iterations, not the strategy from the final iteration.\n\nModern variants — CFR+ (2014), Deep CFR (2019), Monte Carlo CFR — improve convergence speed:\n• CFR+: zero negative regrets instead of just ignoring them → 2× faster convergence\n• Monte Carlo CFR: sample subtrees rather than traversing the full tree → scales to larger games\n• Deep CFR: neural networks approximate counterfactual values → handles games too large for tabular CFR',
          },
          {
            type: 'table',
            content: 'Solver algorithm comparison:',
            tableData: {
              headers: ['Algorithm', 'Year', 'Key idea', 'Game size'],
              rows: [
                ['Vanilla CFR', '2007', 'Full tree traversal with regret matching', 'Small games (~10^7 nodes)'],
                ['Monte Carlo CFR', '2009', 'Sample actions instead of full traversal', 'Medium games (~10^10 nodes)'],
                ['CFR+', '2014', 'Reset negative regrets to zero (faster convergence)', 'Medium-large games'],
                ['Deep CFR', '2019', 'Neural networks approximate value functions', 'Large abstracted games'],
                ['ReBeL / DREAM', '2020+', 'Recursive reasoning + deep learning hybrid', 'Near-full-scale NLHE'],
              ],
            },
          },
          {
            type: 'key-point',
            content: 'CFR is why GTO poker solutions exist. It converts the Nash equilibrium existence theorem into a practical algorithm: run regret matching at every information set, accumulate the average strategy, and the result converges to equilibrium. Modern solvers run millions of CFR iterations on abstracted game trees. When you use GTO Wizard or PioSOLVER, you\'re using a CFR approximation.',
          },
        ],
      },
    ],
  },
];
