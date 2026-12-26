// Popular Lenormand Oracle Spreads (雷诺曼神谕热门牌阵)
// Focused on 3-card spreads (主打三张连读阵) & single-card draws, plus classic 5-card & 9-card Box spreads.
window.ORACLE_SPREADS = [
  // ===== 三张主打 =====
  {
    id: 'ln-three-combo',
    name: '经典三张连读',
    subtitle: '起点 · 核心 · 走向',
    category: 'three',
    categoryLabel: '三张主打',
    featured: true,
    count: 3,
    tags: ['雷诺曼灵魂', '事件连读', '高频'],
    description: '雷诺曼最具特色的读法：以中间牌为核心主题，左右两张修饰它的来龙去脉，像一句话一样直白揭晓事件动态。',
    sampleQuestions: ['接下来几天这件事会怎样推进？', '我应该重点留意什么动向？'],
    layoutType: 'row-3',
    comboHint: '尝试将三张关键词从左到右连成一句自然的话，或以第 2 张为主角，看第 1、3 张如何修饰它。',
    positions: [
      { index: 0, label: '起点 / 修饰', short: '起点', hint: '触发事件的源头、背景或正在靠近的修饰能量。' },
      { index: 1, label: '核心主题', short: '核心', hint: '这件事当下的主角、焦点所在或最直接的呈现。' },
      { index: 2, label: '发展走向', short: '走向', hint: '接下来最可能落地的动作、变化或阶段结果。' }
    ]
  },
  {
    id: 'ln-three-timeline',
    name: '时间流三张',
    subtitle: '过去 · 现在 · 未来',
    category: 'three',
    categoryLabel: '三张主打',
    featured: true,
    count: 3,
    tags: ['经典通用', '趋势脉络'],
    description: '用直白具象的雷诺曼符号梳理一段事件从过去到现在、再到近期的清晰发展轨迹。',
    sampleQuestions: ['这个项目的整体趋势如何？', '我近期的运势脉络是什么？'],
    layoutType: 'row-3',
    comboHint: '从左至右顺读时间推进，观察吉/慎牌性如何演变。',
    positions: [
      { index: 0, label: '过去', short: '过去', hint: '已经发生并奠定当前局面的现实因素。' },
      { index: 1, label: '现在', short: '现在', hint: '此时此刻正在上演的核心处境。' },
      { index: 2, label: '未来', short: '未来', hint: '短期内最容易显现的现实结果或消息。' }
    ]
  },
  {
    id: 'ln-three-advice',
    name: '现状 · 建议 · 结果',
    subtitle: '实操决策三张',
    category: 'three',
    categoryLabel: '三张主打',
    featured: true,
    count: 3,
    tags: ['行动指南', '职场学业'],
    description: '聚焦现实可执行方案：先看清当下局面，再获取具体行动建议，最后预判落地结果。',
    sampleQuestions: ['面对这次工作机会我该怎么做？', '这件事怎么推进最稳妥？'],
    layoutType: 'row-3',
    comboHint: '把「建议」牌当成动作或策略，结合「结果」牌判断可行性。',
    positions: [
      { index: 0, label: '当前局势', short: '现状', hint: '眼下客观存在的条件、氛围与处境。' },
      { index: 1, label: '行动建议', short: '建议', hint: '最值得采取的具体做法或应对态度。' },
      { index: 2, label: '预期结果', short: '结果', hint: '按建议推进后较可能迎来的现实走向。' }
    ]
  },
  {
    id: 'ln-three-love',
    name: '感情三张阵',
    subtitle: '你 · 关系 · 对方',
    category: 'three',
    categoryLabel: '三张主打',
    featured: true,
    count: 3,
    tags: ['恋爱感情', '关系扫描'],
    description: '中间牌直接点出两人当下的关系焦点，两侧分别映射你与对方的现实状态与想法。',
    sampleQuestions: ['我和TA近期关系会怎样互动？', '对方目前对这段关系是什么态度？'],
    layoutType: 'row-3',
    comboHint: '中间牌代表两人联结的核心，向左连读看你的影响，向右连读看对方的状态。',
    positions: [
      { index: 0, label: '你的状态', short: '你', hint: '你在这段关系里的表现、需求或行动倾向。' },
      { index: 1, label: '关系核心', short: '关系', hint: '当前真正牵动双方互动的主题或事件。' },
      { index: 2, label: '对方状态', short: '对方', hint: '对方当下的真实处境、想法或回应方式。' }
    ]
  },
  {
    id: 'ln-three-block',
    name: '破局三角阵',
    subtitle: '问题 · 阻碍 · 转机',
    category: 'three',
    categoryLabel: '三张主打',
    featured: false,
    count: 3,
    tags: ['卡点排查', '解决思路'],
    description: '三角形结构快速拆解现实阻碍，帮你一眼定位真正卡住的地方与破局关键。',
    sampleQuestions: ['为什么这件事最近停滞不前？', '解决目前难题的突破口在哪里？'],
    layoutType: 'triangle',
    comboHint: '下方两张「阻碍」与「转机」直接作用于顶部「问题」，对比它们就能找到关键杠杆。',
    positions: [
      { index: 0, label: '核心问题', short: '问题', hint: '当下需要处理的真实事项或焦点。' },
      { index: 1, label: '现实阻碍', short: '阻碍', hint: '正在拖慢节奏、制造误会或损耗的干扰源。' },
      { index: 2, label: '关键转机', short: '转机', hint: '能帮你撬动局面、带来突破的资源或契机。' }
    ]
  },

  // ===== 单张快抽 =====
  {
    id: 'ln-single-daily',
    name: '每日一牌',
    subtitle: '单张现实提示',
    category: 'single',
    categoryLabel: '单张快抽',
    featured: true,
    count: 1,
    tags: ['每日灵感', '快速提醒'],
    description: '清晨或开启新一天时抽一张雷诺曼，用最直白的日常符号提前捕捉今日主题与消息。',
    sampleQuestions: ['今天最值得留意的人或事是什么？', '此时此刻给我一个现实小提醒'],
    layoutType: 'single',
    comboHint: '留意这张牌的日常具体意象，往往会在当天以意想不到的字面形式出现。',
    positions: [
      { index: 0, label: '今日提示', short: '提示', hint: '今天或当下最容易出现的主题、消息或能量。' }
    ]
  },
  {
    id: 'ln-single-yesno',
    name: '是与否快测',
    subtitle: '牌性 + 正逆位快判',
    category: 'single',
    categoryLabel: '单张快抽',
    featured: false,
    count: 1,
    tags: ['快问快答', '直觉倾向'],
    description: '结合雷诺曼本身「吉 / 慎 / 中性」牌性与当前正逆位，快速感受一个明确问题的倾向（仅供参考）。',
    sampleQuestions: ['本周主动联系TA会有好回应吗？', '这个小决定今天适合敲定吗？'],
    layoutType: 'single',
    comboHint: '吉牌正位偏肯定推进，慎牌或逆位提示多观望或先处理障碍。',
    positions: [
      { index: 0, label: '倾向答复', short: '答复', hint: '结合牌面吉慎属性、正逆位及关键词感受当下倾向。' }
    ]
  },

  // ===== 进阶热门牌阵 =====
  {
    id: 'ln-five-line',
    name: '五张时间线',
    subtitle: '深度事件演变 · 5张',
    category: 'advanced',
    categoryLabel: '进阶牌阵',
    featured: true,
    count: 5,
    tags: ['进阶连读', '故事脉络'],
    description: '雷诺曼超受欢迎的五连牌阵，比三张多出远因与过渡细节，像看一部五幕短剧一样清晰。',
    sampleQuestions: ['这个月我的工作/学习将如何展开？', '这件事从头到尾会经历什么？'],
    layoutType: 'row-5',
    comboHint: '以第 3 张为当下支点：1+2 看过去如何演变成现状，4+5 看现状如何推进至落点。',
    positions: [
      { index: 0, label: '远因背景', short: '远因', hint: '较早埋下的伏笔或起因。' },
      { index: 1, label: '近期发展', short: '近期', hint: '刚刚发生、仍在延续的变化。' },
      { index: 2, label: '当下核心', short: '核心', hint: '整个五张阵的绝对重心与当前焦点。' },
      { index: 3, label: '即将演变', short: '演变', hint: '接下来很快就会遇到的动态。' },
      { index: 4, label: '最终落点', short: '落点', hint: '阶段收束后的现实结果。' }
    ]
  },
  {
    id: 'ln-cross-five',
    name: '雷诺曼十字阵',
    subtitle: '四方定位剖析 · 5张',
    category: 'advanced',
    categoryLabel: '进阶牌阵',
    featured: false,
    count: 5,
    tags: ['经典十字', '全局定位'],
    description: '经典的五张十字结构，从过去、未来、深层根源与外在影响四个维度立体包围核心主题。',
    sampleQuestions: ['请全面解析我目前面临的核心课题', '这件事背后的隐藏因素是什么？'],
    layoutType: 'cross-5',
    comboHint: '横轴（左→中→右）看时间流；纵轴（下→中→上）看内在根基如何托起外在走向。',
    positions: [
      { index: 0, label: '当前核心', short: '核心', hint: '最中心的问题主体或关键状态。' },
      { index: 1, label: '过去影响', short: '过去', hint: '推动局势走到今天的过往因素。' },
      { index: 2, label: '外在/未来', short: '未来', hint: '即将浮现的外部结果或反馈。' },
      { index: 3, label: '上方/显性', short: '显性', hint: '摆在明面上的目标、期待或压力。' },
      { index: 4, label: '下方/根源', short: '根源', hint: '藏在水面下的底层原因或支撑力。' }
    ]
  },
  {
    id: 'ln-box-nine',
    name: '九宫格神谕阵',
    subtitle: '3×3 全景矩阵 · 9张',
    category: 'advanced',
    categoryLabel: '进阶牌阵',
    featured: false,
    count: 9,
    tags: ['大师经典', '全景洞察'],
    description: '雷诺曼最经典的微型大阵（3×3）：中间一行看现在、上行看思想期待、下行看现实基础，横竖斜皆可连读！',
    sampleQuestions: ['全面看看我接下来两个月的整体生活动态', '请全方位剖析这段关系或这个计划'],
    layoutType: 'grid-9',
    comboHint: '第 5 张为整盘心脏！横读：上排=想法/明面，中排=现实当下，下排=根基/隐藏；竖读：左=过去，中=当下，右=未来。',
    positions: [
      { index: 0, label: '过去·想法', short: '左上', hint: '过往留下的念头或公开背景。' },
      { index: 1, label: '当下·期待', short: '中上', hint: '当前头脑中最聚焦的愿景或明面压力。' },
      { index: 2, label: '未来·趋势', short: '右上', hint: '接下来将浮出水面的前景动向。' },
      { index: 3, label: '过去·行动', short: '左中', hint: '近期已经实际发生过的推进。' },
      { index: 4, label: '全局核心', short: '中心', hint: '整盘 9 张牌的能量心脏与主题焦点！' },
      { index: 5, label: '未来·发展', short: '右中', hint: '当下直接延伸出的下一步动态。' },
      { index: 6, label: '过去·根基', short: '左下', hint: '较早形成的习惯、隐患或支撑。' },
      { index: 7, label: '当下·潜因', short: '中下', hint: '尚未明说、但持续影响局面的底层力量。' },
      { index: 8, label: '最终落点', short: '右下', hint: '所有线索交汇后最可能的阶段结果。' }
    ]
  }
];
