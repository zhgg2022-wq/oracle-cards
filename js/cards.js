// Full 36-Card Classic Petit Lenormand Oracle Deck (原创古典铜版画风格 36 张雷诺曼神谕)
// Includes card number, traditional playing card insert, polarity (吉/慎/中性), and upright/reversed meanings.
// Note: Traditional Lenormand is read upright in combinations; reversed meanings are provided for the optional toggle.
window.ORACLE_DECK = [
  {
    id: 'ln01', number: 1, numLabel: '01', name: '骑士', en: 'The Rider',
    suit: 'hearts', suitSymbol: '♥', suitName: '红桃', playingCard: '♥ 9', polarity: 'neutral', polarityLabel: '中性偏吉',
    img: 'cards/01_rider.jpg',
    upright: { keywords: ['消息到来', '快速推进', '新访客', '行动力', '出发'], shortPhrase: '迅速到来的消息或新动向', summary: '好消息、邀约或新机会正在飞奔而来，也象征主动出击、出行或一个充满活力的人进入视野。' },
    reversed: { keywords: ['消息延迟', '扑空错位', '仓促奔波', '原地打转', '取消改期'], shortPhrase: '被拖延或来回折腾的消息', summary: '原本期待的回复、见面或进展可能推迟、改期，或因行动过急而徒劳奔波，先确认细节再动身。' }
  },
  {
    id: 'ln02', number: 2, numLabel: '02', name: '四叶草', en: 'The Clover',
    suit: 'diamonds', suitSymbol: '♦', suitName: '方块', playingCard: '♦ 6', polarity: 'positive', polarityLabel: '吉',
    img: 'cards/02_clover.jpg',
    upright: { keywords: ['小确幸', '好运机会', '轻松转机', '短期顺遂', '惊喜'], shortPhrase: '令人惊喜的小好运与机会', summary: '一阵轻盈的好运正在身边闪烁！虽然多属短期或小而美，但足够及时雨般地化解尴尬、带来好心情。' },
    reversed: { keywords: ['错失小机会', '运气短暂', '高兴太早', '轻敌大意', '小插曲'], shortPhrase: '转瞬即逝或差点错过的机会', summary: '机会窗口较短，别因犹豫或太乐观而错过；遇事多留一份稳妥准备，避免只寄希望于碰运气。' }
  },
  {
    id: 'ln03', number: 3, numLabel: '03', name: '船', en: 'The Ship',
    suit: 'spades', suitSymbol: '♠', suitName: '黑桃', playingCard: '♠ 10', polarity: 'neutral', polarityLabel: '中性偏吉',
    img: 'cards/03_ship.jpg',
    upright: { keywords: ['远行移动', '迈向新阶段', '贸易往来', '异地距离', '探索'], shortPhrase: '跨越距离的推进与探索', summary: '象征旅行、搬迁、跨城合作、海外业务或心态上的告别旧岸——事情正缓缓驶向更广阔的远方。' },
    reversed: { keywords: ['行程延误', '水土不服', '原地停泊', '思乡退缩', '计划受阻'], shortPhrase: '受阻或暂时搁浅的航程', summary: '出发计划、物流沟通或异地联络可能遇上逆风耽搁，此刻适合检修风帆、耐心等待好天气。' }
  },
  {
    id: 'ln04', number: 4, numLabel: '04', name: '房子', en: 'The House',
    suit: 'hearts', suitSymbol: '♥', suitName: '红桃', playingCard: '♥ K', polarity: 'positive', polarityLabel: '吉',
    img: 'cards/04_house.jpg',
    upright: { keywords: ['家宅安稳', '安全感', '私密空间', '稳固根基', '房地产'], shortPhrase: '踏实稳固的基础与归属', summary: '代表家庭、住所、房产以及内心踏实的避风港。目前局势稳固可靠，也适合回归舒适区休整。' },
    reversed: { keywords: ['家务烦心', '缺乏归属', '基础松动', '闭门不出', '内部摩擦'], shortPhrase: '家庭或根基上的小动摇', summary: '可能在居住、家庭沟通或心理安全感上感到有些紧绷与不安，把内部秩序理顺是当务之急。' }
  },
  {
    id: 'ln05', number: 5, numLabel: '05', name: '树', en: 'The Tree',
    suit: 'hearts', suitSymbol: '♥', suitName: '红桃', playingCard: '♥ 7', polarity: 'neutral', polarityLabel: '中性',
    img: 'cards/05_tree.jpg',
    upright: { keywords: ['身心健康', '缓慢扎根', '长期成长', '生命力', '耐心'], shortPhrase: '需要时间扎根的长期课题', summary: '与健康、精力、家族渊源及长周期发展紧密相关。节奏偏慢但根基越扎越深，适合静心养护。' },
    reversed: { keywords: ['精力透支', '作息失衡', '生长停滞', '急于求成', '旧疾提醒'], shortPhrase: '需要休养生息的能量预警', summary: '身体或心态可能已经发出疲惫信号，提示你放慢速度、调理作息，别在根基虚弱时硬撑推进。' }
  },
  {
    id: 'ln06', number: 6, numLabel: '06', name: '云', en: 'The Clouds',
    suit: 'clubs', suitSymbol: '♣', suitName: '梅花', playingCard: '♣ K', polarity: 'negative', polarityLabel: '慎',
    img: 'cards/06_clouds.jpg',
    upright: { keywords: ['迷雾困惑', '信息不明', '情绪多变', '短暂阴霾', '不确定'], shortPhrase: '暂时的迷雾与摇摆不定', summary: '局势暂被乌云遮蔽，容易看不明白对方意图或产生误判。不过云总会散开，暂缓重大拍板即可。' },
    reversed: { keywords: ['拨云见日', '困惑渐散', '真相明朗', '情绪平复', '走出纠结'], shortPhrase: '逐渐散去的阴霾与清醒', summary: '让人头疼的模糊感正在退场，光线重新透出来，你很快就能看清事实并做出更明智的判断。' }
  },
  {
    id: 'ln07', number: 7, numLabel: '07', name: '蛇', en: 'The Snake',
    suit: 'clubs', suitSymbol: '♣', suitName: '梅花', playingCard: '♣ Q', polarity: 'negative', polarityLabel: '慎',
    img: 'cards/07_snake.jpg',
    upright: { keywords: ['曲折复杂', '小心心机', '嫉妒竞争', '弯路迂回', '敏锐洞察'], shortPhrase: '需要拐弯应对的复杂局面', summary: '事情多半不能走直线，可能夹杂竞争、误导或隐藏动机。保持冷静警惕、讲求策略即可化解。' },
    reversed: { keywords: ['避开陷阱', '揭穿谎言', '蜕皮新生', '放松警惕', '少走弯路'], shortPhrase: '看破迂回后的轻松脱身', summary: '曾经让人不安的隐患或套路开始显露原形，也象征一次智慧的蜕皮——放下旧防备轻装前进。' }
  },
  {
    id: 'ln08', number: 8, numLabel: '08', name: '棺材', en: 'The Coffin',
    suit: 'diamonds', suitSymbol: '♦', suitName: '方块', playingCard: '♦ 9', polarity: 'negative', polarityLabel: '慎',
    img: 'cards/08_coffin.jpg',
    upright: { keywords: ['彻底结束', '告一段落', '停滞低谷', '情绪疲惫', '关门翻篇'], shortPhrase: '某个阶段的休止与翻篇', summary: '旧事物、旧关系或某段消耗迎来了清晰的句号。虽然伴随着失落或空虚，但结束也为新开始腾出空间。' },
    reversed: { keywords: ['拖延收尾', '走出低谷', '缓慢复苏', '不肯放下', '重启迹象'], shortPhrase: '抗拒翻篇或即将苏醒的转变', summary: '可能迟迟不愿告别早已耗尽的过去，或者正处于大病初愈、能量一点点回归的复苏边缘。' }
  },
  {
    id: 'ln09', number: 9, numLabel: '09', name: '花束', en: 'The Bouquet',
    suit: 'spades', suitSymbol: '♠', suitName: '黑桃', playingCard: '♠ Q', polarity: 'positive', polarityLabel: '吉',
    img: 'cards/09_bouquet.jpg',
    upright: { keywords: ['惊喜礼物', '赞美认可', '魅力吸引', '愉快邀约', '美好事物'], shortPhrase: '愉悦的赞美、礼物与好意', summary: '非常讨喜的一张吉牌！代表礼貌示好、惊喜小礼物、社交愉悦、颜值提升或令人欣喜的好结果。' },
    reversed: { keywords: ['礼貌客套', '惊喜打折', '期待落差', '过度注重外表', '延后收到'], shortPhrase: '稍微降温或偏客套的回应', summary: '对方的赞美或邀约可能偏于客套，或者期待中的好意略有推迟，保持平常心反而更轻松。' }
  },
  {
    id: 'ln10', number: 10, numLabel: '10', name: '镰刀', en: 'The Scythe',
    suit: 'diamonds', suitSymbol: '♦', suitName: '方块', playingCard: '♦ J', polarity: 'negative', polarityLabel: '慎',
    img: 'cards/10_scythe.jpg',
    upright: { keywords: ['突然切割', '果断决定', '收获收割', '警示锋芒', '意外转变'], shortPhrase: '干脆利落的突发切割与决断', summary: '快刀斩乱麻的强烈力量！可能是突然的告别、决策或小意外，但若用在断舍离上反而极其痛快。' },
    reversed: { keywords: ['犹豫拖延', '险险避开', '余波修复', '钝痛消耗', '缓期处理'], shortPhrase: '下不了决心切割或虚惊一场', summary: '锋利的风险有所缓和，但也可能是你面对早已该切断的问题一直拖延，反而带来慢性消耗。' }
  },
  {
    id: 'ln11', number: 11, numLabel: '11', name: '鞭子', en: 'The Whip',
    suit: 'clubs', suitSymbol: '♣', suitName: '梅花', playingCard: '♣ J', polarity: 'negative', polarityLabel: '慎',
    img: 'cards/11_whip.jpg',
    upright: { keywords: ['争执摩擦', '反复拉扯', '强烈冲动', '高压督促', '重复行为'], shortPhrase: '反复发生的摩擦与紧绷张力', summary: '代表口角争辩、激烈讨论、高强度重复工作或彼此间的拉扯。控制好情绪火药味、避免无休止内耗。' },
    reversed: { keywords: ['休战降温', '压抑怒火', '摆脱循环', '疲惫停歇', '和解契机'], shortPhrase: '逐渐平息的争执与重复模式', summary: '剑拔弩张的氛围正在退去，你开始觉得“再吵也没意义”，适合顺势降温、跳出无效循环。' }
  },
  {
    id: 'ln12', number: 12, numLabel: '12', name: '鸟', en: 'The Birds',
    suit: 'diamonds', suitSymbol: '♦', suitName: '方块', playingCard: '♦ 7', polarity: 'neutral', polarityLabel: '中性',
    img: 'cards/12_birds.jpg',
    upright: { keywords: ['聊天沟通', '电话短讯', '小幅焦虑', '双人互动', '八卦讨论'], shortPhrase: '频繁的沟通对话与轻微躁动', summary: '象征面谈、电话、语音、社交闲聊或一群人的热闹讨论，同时也可能夹杂着一点点唠叨与紧张感。' },
    reversed: { keywords: ['沟通不畅', '不想说话', '流言误会', '安静沉淀', '焦虑缓解'], shortPhrase: '略显沉默或容易传偏的交流', summary: '消息容易在传递中走样，或者你最近不想应付多余的寒暄，给自己留一点安静独处挺好。' }
  },
  {
    id: 'ln13', number: 13, numLabel: '13', name: '小孩', en: 'The Child',
    suit: 'spades', suitSymbol: '♠', suitName: '黑桃', playingCard: '♠ J', polarity: 'positive', polarityLabel: '吉',
    img: 'cards/13_child.jpg',
    upright: { keywords: ['全新开始', '单纯好奇', '小巧可爱', '初学尝试', '轻盈心态'], shortPhrase: '带着新手心态的崭新开始', summary: '象征新项目、新关系、孩子或年轻的活力。规模目前不大但充满朝气，用轻盈单纯的心态去拥抱吧。' },
    reversed: { keywords: ['略显幼稚', '准备不足', '依赖他人', '进度停留在起步', '任性冲动'], shortPhrase: '略显青涩或缺乏耐心的起步', summary: '想法可爱但可能还不够成熟稳妥，留意是否过于依赖别人或遇到小挫折就想退缩。' }
  },
  {
    id: 'ln14', number: 14, numLabel: '14', name: '狐狸', en: 'The Fox',
    suit: 'clubs', suitSymbol: '♣', suitName: '梅花', playingCard: '♣ 9', polarity: 'negative', polarityLabel: '慎',
    img: 'cards/14_fox.jpg',
    upright: { keywords: ['聪明机警', '职场谋生', '留意套路', '自我保护', '务实算计'], shortPhrase: '精明务实的考量与职场戒心', summary: '既代表日常工作、专业手腕与机灵变通，也提醒你面对过甜的承诺多留个心眼、别轻易交出底牌。' },
    reversed: { keywords: ['看穿诡计', '放下防备', '策略失灵', '弄巧成拙', '诚实面对'], shortPhrase: '过度算计或真相浮出水面', summary: '小聪明可能反而带来误会，或者原本藏着小心思的人露出破绽；回归坦诚务实反而最省心。' }
  },
  {
    id: 'ln15', number: 15, numLabel: '15', name: '熊', en: 'The Bear',
    suit: 'clubs', suitSymbol: '♣', suitName: '梅花', playingCard: '♣ 10', polarity: 'neutral', polarityLabel: '中性偏吉',
    img: 'cards/15_bear.jpg',
    upright: { keywords: ['强势实力', '财务资源', '上司长辈', '可靠保护', '大笔资金'], shortPhrase: '强大力量、靠山或财务能量', summary: '代表权威人士（老板、母亲、资方）、雄厚实力或财务收入状况。力量极大，既可庇护也需留意控制感。' },
    reversed: { keywords: ['控制过强', '固执强势', '财务吃紧', '靠山松动', '情绪压迫'], shortPhrase: '令人压力山大的掌控或开支', summary: '可能面对比较强硬难以沟通的对象，或在金钱预算上略显吃紧；守好自己的边界和节奏。' }
  },
  {
    id: 'ln16', number: 16, numLabel: '16', name: '星星', en: 'The Stars',
    suit: 'hearts', suitSymbol: '♥', suitName: '红桃', playingCard: '♥ 6', polarity: 'positive', polarityLabel: '吉',
    img: 'cards/16_stars.jpg',
    upright: { keywords: ['希望指引', '愿望顺遂', '灵感清晰', '网络传播', '理想蓝图'], shortPhrase: '被星光照亮的希望与清晰愿景', summary: '非常美好而清澈的吉牌！象征目标明确、网络/线上顺利、灵感绽放，也预示事情正朝着理想的轨迹推进。' },
    reversed: { keywords: ['短暂迷茫', '信心下滑', '期望过高', '方向模糊', '灵感枯竭'], shortPhrase: '暂时的失焦与自我怀疑', summary: '或许暂时看不清远方坐标或觉得现实和理想有落差，把大目标拆成眼前一步步就会重拾光芒。' }
  },
  {
    id: 'ln17', number: 17, numLabel: '17', name: '鹳鸟', en: 'The Stork',
    suit: 'hearts', suitSymbol: '♥', suitName: '红桃', playingCard: '♥ Q', polarity: 'positive', polarityLabel: '吉',
    img: 'cards/17_stork.jpg',
    upright: { keywords: ['正向升级', '变化迁移', '好转递进', '孕育新生', '搬迁晋升'], shortPhrase: '带来改善的温和变化与升级', summary: '象征让人松一口气的积极转变！可能是换环境、晋升、关系更进一步，或迎来全新阶段的好消息。' },
    reversed: { keywords: ['变化推迟', '抗拒挪动', '原地踏步', '来回折腾', '时机未熟'], shortPhrase: '尚未落地的变动或延迟升级', summary: '想改变的念头已经有了，但外部条件还在筹备中；再给它一点酝酿时间，不必急着催熟。' }
  },
  {
    id: 'ln18', number: 18, numLabel: '18', name: '狗', en: 'The Dog',
    suit: 'hearts', suitSymbol: '♥', suitName: '红桃', playingCard: '♥ 10', polarity: 'positive', polarityLabel: '吉',
    img: 'cards/18_dog.jpg',
    upright: { keywords: ['忠诚可靠', '挚友支持', '信任陪伴', '贵人帮助', '真诚合作'], shortPhrase: '值得信赖的友情与真诚支持', summary: '代表身边真正靠谱的朋友、伙伴或值得信赖的协助者。遇到困难时，善意与陪伴就在触手可及之处。' },
    reversed: { keywords: ['信任动摇', '过度依赖', '界限模糊', '疏于联络', '小误会'], shortPhrase: '略显疏离或需要校准的信任', summary: '并非一定有背叛，但提示你留意某段关系是否付出不对等，或别因一时疏忽冷落了在意你的人。' }
  },
  {
    id: 'ln19', number: 19, numLabel: '19', name: '高塔', en: 'The Tower',
    suit: 'spades', suitSymbol: '♠', suitName: '黑桃', playingCard: '♠ 6', polarity: 'neutral', polarityLabel: '中性',
    img: 'cards/19_tower.jpg',
    upright: { keywords: ['机构体制', '独处边界', '长远视野', '政府公司', '冷静隔离'], shortPhrase: '正式机构、规则或冷静的距离感', summary: '和塔罗里的雷击高塔不同，雷诺曼的高塔代表公司、学校、官方机构、独立自立以及高处冷静独处。' },
    reversed: { keywords: ['感到孤立', '体制束缚', '打破高墙', '沟通僵硬', '回避人群'], shortPhrase: '过高的心防或僵硬的规则阻力', summary: '可能把自己关在过于冷清的高墙里，或在流程审批/组织层级上感到压抑；试着放低一点姿态去沟通。' }
  },
  {
    id: 'ln20', number: 20, numLabel: '20', name: '花园', en: 'The Garden',
    suit: 'spades', suitSymbol: '♠', suitName: '黑桃', playingCard: '♠ 8', polarity: 'positive', polarityLabel: '吉',
    img: 'cards/20_garden.jpg',
    upright: { keywords: ['公开场合', '社交聚会', '社群网络', '人气曝光', '轻松氛围'], shortPhrase: '热闹的公开社交与人群互动', summary: '象征派对、活动、公开展示、朋友圈或线下面基。非常适合走出去扩大交际圈、亮相并收集反馈。' },
    reversed: { keywords: ['社交倦怠', '想躲清静', '舆论困扰', '活动取消', '表面热闹'], shortPhrase: '让人感到疲惫的公开社交场面', summary: '你可能暂时不想应付太多应酬或在意他人眼光，推掉无意义的局、享受片刻独处会舒服得多。' }
  },
  {
    id: 'ln21', number: 21, numLabel: '21', name: '山', en: 'The Mountain',
    suit: 'clubs', suitSymbol: '♣', suitName: '梅花', playingCard: '♣ 8', polarity: 'negative', polarityLabel: '慎',
    img: 'cards/21_mountain.jpg',
    upright: { keywords: ['明显阻碍', '延迟卡顿', '压力壁垒', '冷战距离', '需要绕行'], shortPhrase: '挡在面前的硬核阻力与延迟', summary: '实实在在的关卡、瓶颈或冷战感。与其一头撞上去耗尽精力，不如先停下来评估绕路或分步攀登。' },
    reversed: { keywords: ['阻碍松动', '翻越难关', '压力释放', '僵局破冰', '找到小路'], shortPhrase: '正在松动的障碍与突破希望', summary: '原本看似翻不过去的大山开始出现缓坡或转机，坚持和耐心正在把最难的一段慢慢熬过去。' }
  },
  {
    id: 'ln22', number: 22, numLabel: '22', name: '十字路口', en: 'The Crossroads',
    suit: 'diamonds', suitSymbol: '♦', suitName: '方块', playingCard: '♦ Q', polarity: 'neutral', polarityLabel: '中性',
    img: 'cards/22_crossroads.jpg',
    upright: { keywords: ['关键选择', '多元选项', '人生分岔', '决定时刻', '探索新路'], shortPhrase: '面临抉择与多个备选方案', summary: '前面出现了不只一条路！提示你需要结合真实需求主动做决定，而不必局限于二选一的狭隘视角。' },
    reversed: { keywords: ['犹豫不决', '选择焦虑', '来回摇摆', '错过路口', '方向不明'], shortPhrase: '举棋不定导致错过的决策窗口', summary: '一直权衡利弊却迟迟不敢落子最容易消耗精力；先排除最不想要的选项，答案往往立刻浮现。' }
  },
  {
    id: 'ln23', number: 23, numLabel: '23', name: '老鼠', en: 'The Mice',
    suit: 'clubs', suitSymbol: '♣', suitName: '梅花', playingCard: '♣ 7', polarity: 'negative', polarityLabel: '慎',
    img: 'cards/23_mice.jpg',
    upright: { keywords: ['暗中损耗', '焦虑侵蚀', '精力流失', '细节漏洞', '破财小耗'], shortPhrase: '一点点啃噬精力的损耗与焦虑', summary: '提示留意持续的小漏财、熬夜消耗、琐事烦心或暗处漏洞，越早堵住小窟窿损失就越小。' },
    reversed: { keywords: ['止损恢复', '压力减少', '发现漏洞', '重获安稳', '逐步修复'], shortPhrase: '停止内耗、堵住漏洞的好转', summary: '一直悄悄拖累你的烦心事正在被看见并停止扩大，好好休息、精简琐事能很快恢复元气。' }
  },
  {
    id: 'ln24', number: 24, numLabel: '24', name: '爱心', en: 'The Heart',
    suit: 'hearts', suitSymbol: '♥', suitName: '红桃', playingCard: '♥ J', polarity: 'positive', polarityLabel: '吉',
    img: 'cards/24_heart.jpg',
    upright: { keywords: ['真挚爱意', '心动热情', '善意关怀', '情绪饱满', '投入热爱'], shortPhrase: '温暖真诚的心意与热爱', summary: '象征爱情、喜欢、热情投入与发自内心的善意。无论感情还是事业，带着热爱去做都会发光。' },
    reversed: { keywords: ['略感失落', '情感保留', '付出不对等', '小心玻璃心', '短暂冷淡'], shortPhrase: '略微冷却或有所保留的心意', summary: '内心可能带着一点委屈或防备，不敢完全敞开；先温柔安抚自己，再判断值不值得继续投入。' }
  },
  {
    id: 'ln25', number: 25, numLabel: '25', name: '戒指', en: 'The Ring',
    suit: 'clubs', suitSymbol: '♣', suitName: '梅花', playingCard: '♣ A', polarity: 'positive', polarityLabel: '吉',
    img: 'cards/25_ring.jpg',
    upright: { keywords: ['承诺契约', '合作达成', '长期关系', '闭环循环', '婚姻盟约'], shortPhrase: '稳固的承诺、合约或合作关系', summary: '代表正式签约、达成共识、确认关系、结婚承诺或某个事情形成良性循环，是非常靠谱的绑定信号。' },
    reversed: { keywords: ['承诺松动', '延迟签约', '沟通分歧', '陷入死循环', '考虑解绑'], shortPhrase: '尚未敲定或需要重议的约定', summary: '合同细节、关系承诺或合作模式可能出现反复，先别急着一锤定音，把条件逐条看清更稳妥。' }
  },
  {
    id: 'ln26', number: 26, numLabel: '26', name: '书', en: 'The Book',
    suit: 'diamonds', suitSymbol: '♦', suitName: '方块', playingCard: '♦ 10', polarity: 'neutral', polarityLabel: '中性',
    img: 'cards/26_book.jpg',
    upright: { keywords: ['隐藏秘密', '学习研究', '未知信息', '专业知识', '尚未揭晓'], shortPhrase: '尚未公开的真相或值得学习的内容', summary: '既象征读书、备考、科研和专业积累，也提示当前仍有关键信息藏在合上的书页里，暂未完全公开。' },
    reversed: { keywords: ['秘密公开', '真相大白', '学习倦怠', '信息泄露', '看透谜底'], shortPhrase: '即将翻开公开的答案与真相', summary: '原本遮遮掩掩的消息正在浮出水面！也可能是时候放下光看不练的理论，把学到的知识用起来。' }
  },
  {
    id: 'ln27', number: 27, numLabel: '27', name: '信件', en: 'The Letter',
    suit: 'spades', suitSymbol: '♠', suitName: '黑桃', playingCard: '♠ 7', polarity: 'neutral', polarityLabel: '中性',
    img: 'cards/27_letter.jpg',
    upright: { keywords: ['书面消息', '文件通知', '邮件微信', '证书票据', '正式答复'], shortPhrase: '一封清晰的书面消息或文件', summary: '非常直白的牌！对应微信消息、邮件、Offer、合同文件、快递单据或正式通知，答案多以文字形式到达。' },
    reversed: { keywords: ['消息延误', '漏看信息', '误解措辞', '退回重改', '暂无音讯'], shortPhrase: '迟到、遗漏或产生误读的文字信息', summary: '留意邮件/消息是否发漏、表述产生歧义或审批退回修改，重要文件务必多核对一遍。' }
  },
  {
    id: 'ln28', number: 28, numLabel: '28', name: '男人', en: 'The Man',
    suit: 'hearts', suitSymbol: '♥', suitName: '红桃', playingCard: '♥ A', polarity: 'neutral', polarityLabel: '中性',
    img: 'cards/28_man.jpg',
    upright: { keywords: ['重要男性', '提问者本人', '理性阳刚', '主动推进', '关键人物'], shortPhrase: '画面中聚焦的男性或主动能量', summary: '通常代表提问者本人（若为男性）或局势里最重要的男性对象（伴侣、父亲、上司、朋友），也象征理性行动力。' },
    reversed: { keywords: ['暂缓主动', '态度内敛', '立场摇摆', '缺乏担当', '沟通隔阂'], shortPhrase: '暂时退居幕后或犹豫的男性角色', summary: '相关人物此刻可能有些犹豫、防备或不太主动，或者需要你收敛过度硬碰硬的阳刚推进方式。' }
  },
  {
    id: 'ln29', number: 29, numLabel: '29', name: '女人', en: 'The Woman',
    suit: 'spades', suitSymbol: '♠', suitName: '黑桃', playingCard: '♠ A', polarity: 'neutral', polarityLabel: '中性',
    img: 'cards/29_woman.jpg',
    upright: { keywords: ['重要女性', '提问者本人', '细腻直觉', '温和包容', '关键人物'], shortPhrase: '画面中聚焦的女性或细腻能量', summary: '通常代表提问者本人（若为女性）或局势里最重要的女性对象（伴侣、母亲、闺蜜、同事），也象征直觉感受力。' },
    reversed: { keywords: ['情绪波动', '过度敏感', '疏离保留', '忽略感受', '被动观望'], shortPhrase: '略显退缩或情绪敏感的女性角色', summary: '相关人物近期可能比较在意细节感受或暂时选择了观望，多一点真诚体察与温和倾听会很有效。' }
  },
  {
    id: 'ln30', number: 30, numLabel: '30', name: '百合', en: 'The Lily',
    suit: 'spades', suitSymbol: '♠', suitName: '黑桃', playingCard: '♠ K', polarity: 'positive', polarityLabel: '吉',
    img: 'cards/30_lily.jpg',
    upright: { keywords: ['和平宁静', '成熟智慧', '长久稳定', '优雅正直', '慢热舒缓'], shortPhrase: '沉静成熟的和谐与长久节奏', summary: '象征安宁、品德、经验丰富的长辈或导师，以及虽不热烈但极度舒心、经得起时间检验的稳定感。' },
    reversed: { keywords: ['进度太慢', '氛围冷清', '压抑隐忍', '缺乏激情', '意见陈旧'], shortPhrase: '略显寡淡或推进偏慢的平静感', summary: '事情虽然不至于出乱子，但可能因为太保守或缺少火花而显得沉闷，适度注入一点新鲜活力吧。' }
  },
  {
    id: 'ln31', number: 31, numLabel: '31', name: '太阳', en: 'The Sun',
    suit: 'diamonds', suitSymbol: '♦', suitName: '方块', playingCard: '♦ A', polarity: 'positive', polarityLabel: '大吉',
    img: 'cards/31_sun.jpg',
    upright: { keywords: ['大获成功', '光明清晰', '充沛活力', '喜悦自信', '好运加持'], shortPhrase: '驱散阴霾的灿烂成功与喜悦', summary: '雷诺曼中最耀眼的大吉牌！疑云散尽、前景明朗、实力发光，无论放在哪个牌位都能大幅提亮整盘局势。' },
    reversed: { keywords: ['光芒暂缓', '过度劳累', '略显失望', '高估把握', '延迟兑现'], shortPhrase: '稍有遮挡但依然存在的好结果', summary: '积极趋势并没有消失，只是可能推迟一点或需要先避免过度亢奋耗竭自己，保持踏实心态即可。' }
  },
  {
    id: 'ln32', number: 32, numLabel: '32', name: '月亮', en: 'The Moon',
    suit: 'hearts', suitSymbol: '♥', suitName: '红桃', playingCard: '♥ 8', polarity: 'positive', polarityLabel: '吉',
    img: 'cards/32_moon.jpg',
    upright: { keywords: ['认可名声', '直觉灵感', '浪漫情愫', '艺术创意', '情绪涌动'], shortPhrase: '被看见的声誉、浪漫与灵感', summary: '和塔罗里的迷雾月亮不同，雷诺曼的月亮代表才华被欣赏、名声上升、深刻直觉与柔和的浪漫吸引力！' },
    reversed: { keywords: ['情绪敏感', '过度在意眼光', '短暂低落', '幻想偏差', '荣誉延迟'], shortPhrase: '略微敏感起伏的情绪与期待', summary: '容易在夜晚思绪过多或太在意他人评价而内耗；回到真实感受与创作里，情绪会慢慢归于宁静。' }
  },
  {
    id: 'ln33', number: 33, numLabel: '33', name: '钥匙', en: 'The Key',
    suit: 'diamonds', suitSymbol: '♦', suitName: '方块', playingCard: '♦ 8', polarity: 'positive', polarityLabel: '大吉',
    img: 'cards/33_key.jpg',
    upright: { keywords: ['关键答案', '顺利解锁', '必然突破', '核心重点', '豁然开朗'], shortPhrase: '打开困局的关键钥匙与确认', summary: '极其有力的大吉牌！代表“就是这里/一定有解”，你马上就能抓到问题的核心锁眼并顺利破局。' },
    reversed: { keywords: ['差一点对上', '暂未开放', '忽略关键', '错过线索', '暂时受阻'], shortPhrase: '暂未找准位置的关键线索', summary: '其实解决办法就在手边，只是方式或时机还没完全对上齿槽，换个角度再试一次就会迎刃而解。' }
  },
  {
    id: 'ln34', number: 34, numLabel: '34', name: '鱼', en: 'The Fish',
    suit: 'diamonds', suitSymbol: '♦', suitName: '方块', playingCard: '♦ K', polarity: 'positive', polarityLabel: '吉',
    img: 'cards/34_fish.jpg',
    upright: { keywords: ['财运丰盛', '资源流动', '商业机会', '自由富足', '数量众多'], shortPhrase: '丰沛流动的财运、资源与机会', summary: '雷诺曼里经典的财富与流动性之牌！象征现金流进账、生意红火、自由选择权以及源源不断的机会。' },
    reversed: { keywords: ['收支波动', '破财提醒', '过度执着金钱', '机会流失', '情绪飘忽'], shortPhrase: '需要留心把控的财务流动波动', summary: '近期花销可能略多或回款稍慢，适合盘点账目、避免冲动消费，也别让焦虑牵着情绪游走。' }
  },
  {
    id: 'ln35', number: 35, numLabel: '35', name: '锚', en: 'The Anchor',
    suit: 'spades', suitSymbol: '♠', suitName: '黑桃', playingCard: '♠ 9', polarity: 'positive', polarityLabel: '吉',
    img: 'cards/35_anchor.jpg',
    upright: { keywords: ['稳稳落地', '长期坚持', '可靠保障', '事业稳定', '内心踏实'], shortPhrase: '尘埃落定的踏实稳定与保障', summary: '象征目标稳稳扎根、长期工作或关系走向安心可靠，终于可以长舒一口气、不再漂泊不定。' },
    reversed: { keywords: ['停滞固化', '过度执念', '漂泊不安', '拖住脚步', '难以松手'], shortPhrase: '显得沉重卡顿的停滞或执着', summary: '稳定过头可能变成了沉闷或把你钉在了不再适合的地方；分清哪些是安全感、哪些是束缚。' }
  },
  {
    id: 'ln36', number: 36, numLabel: '36', name: '十字架', en: 'The Cross',
    suit: 'clubs', suitSymbol: '♣', suitName: '梅花', playingCard: '♣ 6', polarity: 'negative', polarityLabel: '慎',
    img: 'cards/36_cross.jpg',
    upright: { keywords: ['沉重课题', '责任考验', '必经磨砺', '信念支撑', '痛苦转化'], shortPhrase: '带有责任重量的重要考验课题', summary: '提醒你面对一件分量不轻、难以轻易绕开的责任或人生课题。虽然费心费力，但熬过去后会收获强大韧性。' },
    reversed: { keywords: ['卸下重担', '苦尽甘来', '逃避责任', '压力减轻', '宽恕释怀'], shortPhrase: '慢慢卸下包袱后的轻松释怀', summary: '最压抑的一段考验正在松绑，你终于可以喘一口气、放下不必要的内疚与自责，轻装走向下一程。' }
  }
];
