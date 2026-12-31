// 站点文字与作品资料。每个项目按自然段展示，不显示写作框架。
export const profile = {
  name: 'Bryce',
  email: '1557635468@qq.com',
  github: 'https://github.com/Bryce-border',
  intro: '华南农业大学软件工程在读。做 AI Agent，也写后端。',
  status: '我正在寻找 2027 年暑期实习，方向是 AI Agent 与后端开发。如果你想了解我的项目，或是想找队友一起打比赛，欢迎来聊聊！',
};
export const projects = [
  {
    id: 'mclottery',
    title: 'McLottery Alchemist',
    subtitle: '麦当劳程序员创意开发大赛 · 麦当劳积分炼金术士',
    year: '2026',
    tags: ['Agent', 'WorkBuddy'],
    cover: 'mcd-challenge-banner.webp',
    desc: '把积分、抽奖和中奖记录整理成一个可交互的麦当劳 Agent Skill。',
    story: [
      '参加麦当劳程序员创意开发大赛，希望把日常积分和抽奖信息变成更容易使用的对话体验。',
      '围绕积分余额、到期风险、积分商城、抽奖活动和中奖记录组织能力，让用户先看清账户和活动信息，再决定下一步。',
      'McLottery Alchemist 运行在 WorkBuddy 上，也加入了 MCti 吃堡人格和干饭运势等轻量互动。事实数据依赖工具返回，娱乐内容单独标注，不把互动结果当成中奖承诺。',
      '项目获得了赛事奖项，并沉淀为可复用的 Agent Skill。',
    ],
    links: [
      ['GitHub 项目', 'https://github.com/Bryce-border/McLottery-Alchemist'],
      ['赛事仓库', 'https://github.com/M-China/mcd-developer-innovation-challenge'],
    ],
    proof: 'mclottery-award.png',
  },
  {
    id: 'bayhack',
    hidden: true,
    title: '灵语桥',
    subtitle: '大湾区黑客松 · 双人沟通应用',
    year: '2026',
    tags: ['全栈'],
    cover: 'bayhack.webp',
    coverAlt: '大湾区黑客松现场，三台设备正在展示灵语桥',
    desc: '一句「都行」，可能藏着两种期待。让两个人各自写下想法，再一起翻牌。',
    story: [
      '约好的晚饭临时改期，一个人以为对方不介意，另一个人却没能说出失落。',
      '让双方都能先写完自己的感受，再听对方怎么说。',
      '设计单人整理、双人同题和同步翻牌。双方提交后才能互看，最后一起写下约定。',
      '在大湾区黑客松现场演示了灵语桥。网页版支持同机练习，也能用两台设备扫码共读。',
    ],
    links: [
      ['体验网页版', 'https://le3334515-tech.github.io/lingyu-bridge/'],
      ['Gitee 项目', 'https://gitee.com/leetech666/bridge-of-spiritual-speech'],
    ],
  },
  {
    id: 'signbridge',
    title: '灵语桥 SignBridge',
    subtitle: '浏览器里的双向手语翻译',
    year: '2026',
    tags: ['AI Agent', '全栈'],
    cover: 'signbridge.jpg',
    video: 'signbridge-b.mp4',
    duration: '00:56',
    desc: '用摄像头把手语动作转成中文，或输入一句话，跟着线描图学着比。',
    story: [
      '手语动作会因语境改变含义，单看识别结果很容易误解说话人的意图。',
      '在浏览器里实现手语与普通话双向转换，让使用者有机会纠正不确定的翻译。',
      '让动作识别只给出候选与置信度，结合上下文组织语句。证据不足时请使用者确认，反向翻译则依次展示动作图。',
      '独立完成智能体涌现奖大赛参赛版本，整理了 50 个词条和 56 张线描图，串起 8 步工作流。',
    ],
    links: [
      ['QMuse Demo（需登录）', 'https://zusj7c0zw9lx.app.qmuse.pub/'],
      ['竖版短片 · 32 秒', 'assets/video/signbridge.mp4'],
    ],
  },
  {
    id: 'cooker',
    title: 'COOKer',
    subtitle: '会记住每个人忌口的饮食助手',
    year: '2026',
    tags: ['AI Agent', '全栈'],
    cover: 'cooker.jpg',
    video: 'cooker.mp4',
    duration: '02:05',
    promo: {
      id: 'cooker-promo',
      title: 'COOKer 宣传片《象形运动》',
      cover: 'motion.jpg',
      video: 'cooker-motion.mp4',
      duration: '01:39',
    },
    desc: '从冰箱里的食材出发，按人数调整食谱，列出还要买的东西。',
    story: [
      '家里有人不吃辣，有人不吃鸡肉，一道宫保鸡丁可能同时不合两个人的口味。',
      '让助手选菜时能兼顾每个人的忌口，并解释哪种食材和谁的偏好冲突。',
      '按成员保存偏好，对照原始菜谱逐项核对。按需加载外部工具，执行会改动订单的操作前要求确认。',
      '完成可演示的饮食 Agent，覆盖 372 道菜谱，接入 44 个远程工具，支持从选菜到生成采购清单的完整流程。',
    ],
    links: [['GitHub 仓库', 'https://github.com/Bryce-border/COOKer-agent']],
  },
  {
    id: 'mycoder',
    title: 'MyCoder',
    subtitle: '终端里的 Coding Agent',
    year: '2025',
    tags: ['AI Agent'],
    desc: '在独立的项目副本里修改代码、运行测试，合并前由开发者审阅差异。',
    story: [
      '多个 Agent 同时修改一个项目时，改动可能互相覆盖，工具的大段输出也会占满上下文。',
      '让多个任务并行推进，同时把最终合并的决定权留给开发者。',
      '把检索、计划、编辑与验证分开。使用独立的 Git worktree 隔离改动，分三级压缩长输出，合并前展示差异。',
      '实现 4 类子 Agent，最多支持 4 路并发，单次大输出可压缩约 85%。',
    ],
    links: [['GitHub 仓库', 'https://github.com/Bryce-border/MyCoder']],
  },
  {
    id: 'novamall',
    title: 'NovaMall',
    subtitle: 'Spring Cloud 商城后端',
    year: '2025',
    tags: ['后端'],
    desc: '从购物车到库存预占，处理高并发下的重复下单与消息投递。',
    story: [
      '促销时，多个用户同时购买最后一件商品，网络重试还可能让同一个请求到达两次。',
      '让库存校验和预扣成为一次操作，避免重复结算，并能追踪订单事件。',
      '用 Redis Lua 合并判断、用户去重和预扣；结算引入请求键唯一约束；通过本地 Outbox 和发布确认跟踪投递。',
      '实现 SKU 下单、购物车结算、库存预占与订单流转，并为重复结算提供幂等处理。',
    ],
    links: [['GitHub 仓库', 'https://github.com/Bryce-border/NovaMall']],
  },
];

export const notes = [
  {
    tag: 'Agent',
    title: '44 个工具，一次要给模型看多少个？',
    body: [
      'COOKer 接入了麦当劳和瑞幸的 44 个远程工具。用户说「我有鸡蛋和西红柿，晚饭怎么做」时，菜单查询、门店和点单接口的参数说明，跟眼前的任务毫无关系。',
      '我的做法是先让模型看到每组工具的用途。只有用户确实想点咖啡，才加载对应的工具定义。这样处理以后，增加一家店，不会让每次查家常菜都多背一份接口文档。',
      '另一个边界是授权。能看见下单工具，不代表可以下单。先展示将要执行的操作，等用户确认后，再按调用 ID 认领这次请求，避免重复执行。',
    ],
  },
  {
    tag: '开源',
    title: '一个并行分支失败，其他结果还存得下来吗？',
    body: [
      '假设两个分支同时运行：A 很快报错，B 已经拿到结果，正准备写入运行日志。如果上层一收到 A 的错误就关闭日志，B 做完的工作也会丢失。',
      '在 learn-claude-code 的修复里，我让工作流等已经启动的分支都结束，保存各自结果，再把错误抛给上层。等待的是已经在做的工作，并不意味着还要启动新任务。',
      '回归测试除了检查是否抛错，还要在结束后重新读日志，检查成功分支的结果和用量，并从断点恢复一次。这样才能确认下次运行不必重做已经成功的步骤。',
    ],
  },
  {
    tag: '后端',
    title: '秒杀里的 Lua 脚本到底解决了什么？',
    body: [
      '库存剩 1，两个人都先读库存，再分别扣减。两次读取都可能得到 1。问题出在「看见有货」和「把货留给我」之间还有空隙。',
      'NovaMall 把检查是否重复购买、判断剩余数量和预扣库存放进同一个 Redis Lua 脚本。执行期间，其他请求不能插进这几步之间。',
      '这段脚本的保证只到 Redis 为止。订单写库、消息发送仍然可能失败，所以结算还要用请求键去重，把待投递的事件和业务数据一起写进数据库，再根据发布确认更新投递状态。',
    ],
  },
  {
    tag: '全栈',
    title: '从 Vue 到 React，手语翻译里什么不该变？',
    body: [
      '为了让灵语桥 SignBridge 能在云端评测，我把本地 Vue 和 Fastify 版本迁移到 React 19 和 Hono 云函数。检验迁移结果时，最值得盯住的是使用者犹豫的那一刻。',
      '摄像头看到了动作，却没把握对应哪个词。此时界面要保留候选，让人选完再继续。要是组件一重绘就清掉候选，或者后端只返回得分最高的词，页面看起来一样，翻译的含义却变了。',
      '因此，验收时除了跑通识别成功的路径，还要刻意输入一个不够明确的动作，检查能否从候选回到原来的句子里。',
    ],
  },
];

export const skills = [
  {
    name: 'AI Agent',
    tools: ['Python', 'LangGraph', 'MCP', 'RAG', 'Pydantic'],
    text: '用 LangGraph 串起检索、工具调用和人工确认。让模型在需要时再读工具说明，把上下文留给眼前的问题。',
    projects: ['cooker', 'mycoder'],
  },
  {
    name: '后端开发',
    tools: ['Java', 'Spring Boot', 'Spring Cloud', 'MySQL', 'Redis', 'RabbitMQ'],
    text: '我从 Java 后端写起。在商城项目里，我把库存预扣放进 Redis，把订单和待发送的消息写进同一个数据库事务。',
    projects: ['novamall'],
  },
  {
    name: '前端交互',
    tools: ['TypeScript', 'Vue 3', 'React 19', 'Vite', 'Canvas'],
    text: '在手语翻译里，识别结果不确定时，我让使用者自己选词。界面要记得人刚才说到哪儿，选完可以接着说。',
    projects: ['signbridge'],
  },
  {
    name: '工程实践',
    tools: ['Docker', 'Git worktree', 'npm workspaces', 'Linux'],
    text: '在独立的工作目录里试验代码改动，运行测试，再把差异交给开发者审阅。并行任务不必争用同一份文件。',
    projects: ['mycoder'],
  },
];
export const experience = [
  {
    year: '2026',
    title: '麦当劳程序员创意开发大赛',
    detail: 'McLottery Alchemist · 获奖',
    project: 'mclottery',
  },
  { year: '2026', title: '大湾区黑客松', detail: '灵语桥 · 现场展示', project: 'bayhack' },
  {
    year: '2026',
    title: '智能体涌现奖大赛',
    detail: 'SignBridge 与 COOKer',
    body: [
      '为云端评测重写了手语翻译应用 SignBridge，把本地版本从 Vue 和 Fastify 迁移到 React 和 Hono 云函数。',
      '另一个参赛作品 COOKer 负责从选菜到采购的流程，选菜时会同时考虑每个家庭成员的过敏原和忌口。',
    ],
    projects: ['signbridge', 'cooker'],
  },
  {
    year: '2025',
    title: '美国大学生数学建模竞赛',
    detail: 'Honorable Mention',
    body: [
      '四天三夜里，我参与了建模、求解和英文论文写作，拿到了 Honorable Mention。',
      '最重要的收获是学会在信息不足时先写清楚假设，再动手计算。',
    ],
  },
];
export const contributions = [
  {
    title: 'learn-claude-code',
    detail: '修复并行任务结果丢失的问题',
    num: 571,
    url: 'https://github.com/shareAI-lab/learn-claude-code/pull/571',
  },
  {
    title: 'TencentDB-Agent-Memory',
    detail: '补齐混合检索的来源字段',
    num: 1348,
    url: 'https://github.com/TencentCloud/TencentDB-Agent-Memory/pull/1348',
  },
];
