// 每项 star 依次对应背景、目标、行动、结果；备用链接与演示只在有真实来源时展示。
window.SITE = {
  scenes: ['tide', 'orbit', 'bloom'],
  categories: ['全部', 'AI Agent', '全栈', '后端', '动效'],
  projects: [
    {
      id: 'bayhack', title: '灵语桥', subtitle: '大湾区黑客松 · 双人沟通应用', year: '2026',
      tags: ['全栈'], cover: 'bayhack.webp',
      desc: '一句「都行」，可能藏着两种期待。让两个人各自写下想法，再一起翻牌。',
      star: [
        '约好的晚饭临时改期，一个人以为对方不介意，另一个人却没能说出失落。',
        '让双方都能先写完自己的感受，再听对方怎么说。',
        '设计单人整理、双人同题和同步翻牌。双方提交后才能互看，最后一起写下约定。',
        '在大湾区黑客松现场演示了灵语桥。网页版支持同机练习，也能用两台设备扫码共读。'
      ],
      links: [['体验网页版','https://le3334515-tech.github.io/lingyu-bridge/'], ['Gitee 项目','https://gitee.com/leetech666/bridge-of-spiritual-speech']]
    },
    {
      id: 'signbridge', title: '灵语桥 SignBridge', subtitle: '浏览器里的双向手语翻译', year: '2026',
      tags: ['AI Agent','全栈'], cover: 'signbridge.jpg', video: 'signbridge-b.mp4', duration: '00:56',
      desc: '用摄像头把手语动作转成中文，或输入一句话，跟着线描图学着比。',
      star: [
        '手语动作会因语境改变含义，单看识别结果很容易误解说话人的意图。',
        '在浏览器里实现手语与普通话双向转换，让使用者有机会纠正不确定的翻译。',
        '让动作识别只给出候选与置信度，结合上下文组织语句。证据不足时请使用者确认，反向翻译则依次展示动作图。',
        '独立完成智能体涌现奖大赛参赛版本，整理了 50 个词条和 56 张线描图，串起 8 步工作流。'
      ],
      links: [['QMuse Demo（需登录）','https://zusj7c0zw9lx.app.qmuse.pub/'],['竖版短片 · 32 秒','assets/video/signbridge.mp4']]
    },
    {
      id: 'cooker', title: 'COOKer', subtitle: '会记住每个人忌口的饮食助手', year: '2026',
      tags: ['AI Agent', '全栈'], cover: 'cooker.jpg', video: 'cooker.mp4', duration: '02:05',
      desc: '从冰箱里的食材出发，按人数调整食谱，列出还要买的东西。',
      star: [
        '家里有人不吃辣，有人不吃鸡肉，一道宫保鸡丁可能同时不合两个人的口味。',
        '让助手选菜时能兼顾每个人的忌口，并解释哪种食材和谁的偏好冲突。',
        '按成员保存偏好，对照原始菜谱逐项核对。按需加载外部工具，执行会改动订单的操作前要求确认。',
        '完成可演示的饮食 Agent，覆盖 372 道菜谱，接入 44 个远程工具，支持从选菜到生成采购清单的完整流程。'
      ], links: [['GitHub 仓库','https://github.com/Bryce-border/COOKer-agent']]
    },
    {
      id: 'motion', title: '象形运动', subtitle: 'COOKer 动态视觉短片', year: '2026',
      tags: ['动效'], cover: 'motion.jpg', video: 'cooker-motion.mp4', duration: '01:39',
      desc: '把厨房里的动作拆成几何形状，再用定格节奏串起来。',
      star: [
        '菜谱里的「煮、烤、切、称」是动作，放在静态清单上却很难感受到它们的节奏。',
        '做一支不靠录屏讲解，也能看出烹饪过程的短片。',
        '用红色系和包豪斯式几何构图设计象形卡片，在时间轴上手工排列、控制动作之间的停顿。',
        '将 29 张卡片编排成一支约 99 秒的动态图形短片。'
      ], links: []
    },
    {
      id: 'mycoder', title: 'MyCoder', subtitle: '终端里的 Coding Agent', year: '2025', tags: ['AI Agent'],
      desc: '在独立的项目副本里修改代码、运行测试，合并前由开发者审阅差异。',
      star: [
        '多个 Agent 同时修改一个项目时，改动可能互相覆盖，工具的大段输出也会占满上下文。',
        '让多个任务并行推进，同时把最终合并的决定权留给开发者。',
        '把检索、计划、编辑与验证分开。使用独立的 Git worktree 隔离改动，分三级压缩长输出，合并前展示差异。',
        '实现 4 类子 Agent，最多支持 4 路并发，单次大输出可压缩约 85%。'
      ], links: [['GitHub 仓库','https://github.com/Bryce-border/MyCoder']]
    },
    {
      id: 'novamall', title: 'NovaMall', subtitle: 'Spring Cloud 商城后端', year: '2025', tags: ['后端'],
      desc: '从购物车到库存预占，处理高并发下的重复下单与消息投递。',
      star: [
        '促销时，多个用户同时购买最后一件商品，网络重试还可能让同一个请求到达两次。',
        '让库存校验和预扣成为一次操作，避免重复结算，并能追踪订单事件。',
        '用 Redis Lua 合并判断、用户去重和预扣；结算引入请求键唯一约束；通过本地 Outbox 和发布确认跟踪投递。',
        '实现 SKU 下单、购物车结算、库存预占与订单流转，并为重复结算提供幂等处理。'
      ], links: [['GitHub 仓库','https://github.com/Bryce-border/NovaMall']]
    }
  ],
  notes: [
    { tag: 'Agent', title: '44 个工具，一次要给模型看多少个？', body: [
      'COOKer 接入了麦当劳和瑞幸的 44 个远程工具。用户说「我有鸡蛋和西红柿，晚饭怎么做」时，菜单查询、门店和点单接口的参数说明，跟眼前的任务毫无关系。',
      '我的做法是先让模型看到每组工具的用途。只有用户确实想点咖啡，才加载对应的工具定义。这样处理以后，增加一家店，不会让每次查家常菜都多背一份接口文档。',
      '另一个边界是授权。能看见下单工具，不代表可以下单。先展示将要执行的操作，等用户确认后，再按调用 ID 认领这次请求，避免重复执行。'
    ] },
    { tag: '开源', title: '一个并行分支失败，其他结果还存得下来吗？', body: [
      '假设两个分支同时运行：A 很快报错，B 已经拿到结果，正准备写入运行日志。如果上层一收到 A 的错误就关闭日志，B 做完的工作也会丢失。',
      '在 learn-claude-code 的修复里，我让工作流等已经启动的分支都结束，保存各自结果，再把错误抛给上层。等待的是已经在做的工作，并不意味着还要启动新任务。',
      '回归测试除了检查是否抛错，还要在结束后重新读日志，检查成功分支的结果和用量，并从断点恢复一次。这样才能确认下次运行不必重做已经成功的步骤。'
    ] },
    { tag: '后端', title: '秒杀里的 Lua 脚本到底解决了什么？', body: [
      '库存剩 1，两个人都先读库存，再分别扣减。两次读取都可能得到 1。问题出在「看见有货」和「把货留给我」之间还有空隙。',
      'NovaMall 把检查是否重复购买、判断剩余数量和预扣库存放进同一个 Redis Lua 脚本。执行期间，其他请求不能插进这几步之间。',
      '这段脚本的保证只到 Redis 为止。订单写库、消息发送仍然可能失败，所以结算还要用请求键去重，把待投递的事件和业务数据一起写进数据库，再根据发布确认更新投递状态。'
    ] },
    { tag: '全栈', title: '从 Vue 到 React，手语翻译里什么不该变？', body: [
      '为了让灵语桥 SignBridge 能在云端评测，我把本地 Vue 和 Fastify 版本迁移到 React 19 和 Hono 云函数。检验迁移结果时，最值得盯住的是使用者犹豫的那一刻。',
      '摄像头看到了动作，却没把握对应哪个词。此时界面要保留候选，让人选完再继续。要是组件一重绘就清掉候选，或者后端只返回得分最高的词，页面看起来一样，翻译的含义却变了。',
      '因此，验收时除了跑通识别成功的路径，还要刻意输入一个不够明确的动作，检查能否从候选回到原来的句子里。'
    ] }
  ],
  skills: [
    ['Agent / AI','Python、LangGraph、MCP、RAG、Pydantic'],
    ['后端','Java、Spring Boot、Spring Cloud、MySQL、Redis、RabbitMQ'],
    ['前端','TypeScript、Vue 3、React 19、Vite、Canvas'],
    ['工程','Docker、Git worktree、npm workspaces、Linux']
  ],
  experience: [
    ['2026','大湾区黑客松 · 灵语桥','参赛演示','#work'],
    ['2026','智能体涌现奖大赛 · SignBridge 与 COOKer','独立开发'],
    ['2026','learn-claude-code · 并行结果持久化','PR #571 已合入','https://github.com/shareAI-lab/learn-claude-code/pull/571'],
    ['2026','TencentDB-Agent-Memory · 混合检索','PR #1348 已合入','https://github.com/TencentCloud/TencentDB-Agent-Memory/pull/1348'],
    ['2025','美国大学生数学建模竞赛','Honorable Mention']
  ]
};
