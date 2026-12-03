/* 读书笔记汇总 — 站点数据。新增书目：往 BOOKS 里加一条，字段照抄现有条目。 */
window.TAXONOMY = [
  { name: '文学小说', subs: ['当代小说','悬疑推理','科幻奇幻','言情','历史小说','散文随笔','诗歌','外国文学','古典文学（含古典诗词）','文学评论与研究'] },
  { name: '人文社科', subs: ['历史','哲学','社会学','政治与公共事务','经济通识','法律','文化研究','传记与回忆录','心理学'] },
  { name: '商业财经', subs: ['投资理财','企业管理','市场营销','产品与运营','职场技能','创业','经济与金融','商业传记'] },
  { name: '科学技术', subs: ['计算机与互联网','科普读物','数学','物理','生物','医学健康','工程技术','环境与能源'] },
  { name: '心理自助', subs: ['情绪管理','人际关系','个人成长','焦虑与抑郁','亲子沟通','习惯与效率'] },
  { name: '生活实用', subs: ['烹饪美食','健身运动','旅行','家居整理','育儿','养生保健','手工与园艺'] },
  { name: '教育学习', subs: ['教材教辅','考试备考','语言学习','学习方法','教师用书','留学与升学'] },
  { name: '儿童青少年', subs: ['绘本','儿童文学','儿童科普','儿童诗歌与童谣','青少年读物','益智游戏','家庭教育（家长用）'] },
  { name: '艺术设计', subs: ['绘画','摄影','音乐','设计','建筑','电影与戏剧','书法篆刻'] }
];
window.BOOKS = [
  {"id":"how-to-read-a-book","title":"如何阅读一本书","author":"莫提默·J. 艾德勒、查尔斯·范多伦","translator":"郝明义、朱衣","publisher":"商务印书馆","category":"教育学习","subcategory":"学习方法","tags":["主动阅读","分析阅读","主题阅读","选书"],"cover":"assets/cover-9787100040945.jpg","note":"how-to-read-a-book.html","updatedAt":"2026-12-03 17:15","weread":"","intro":"先明确阅读目的，再按目的选择阅读层次、按读物类型调整读法，最后通过选书、练习和重读持续提升理解力。"},
  {"id":"yujun-product-methodology","title":"俞军产品方法论","author":"俞军等","translator":"","publisher":"中信出版集团","category":"商业财经","subcategory":"产品与运营","tags":["产品经理","用户价值","交易模型","决策"],"cover":"assets/cover-28165041.jpg","note":"yujun-product-methodology.html","updatedAt":"2026-12-02 15:37","weread":"https://weread.qq.com/web/reader/1cc3252071adc3b11cc0162","intro":"以经济学的视角重述产品经理的工作：企业、用户与产品如何交换价值，交易模型如何解释各方的效用与成本，理性决策怎样落地，以及产品经理的选拔、能力成长与职业方向。"},
  {"id":"non-designers-design-book","title":"写给大家看的设计书（第4版）","author":"Robin Williams（罗宾·威廉姆斯）","translator":"苏金国、李盼等","publisher":"人民邮电出版社","category":"艺术设计","subcategory":"设计","tags":["平面设计","设计原则","色彩","排版"],"cover":"assets/cover-907758.jpg","note":"non-designers-design-book.html","updatedAt":"2026-12-01 16:10","weread":"https://weread.qq.com/web/reader/bd1326605dd9eebd18b21f1","intro":"从亲密性、对齐、重复、对比四条原则入手，讲解如何用色彩和字体建立层次，并通过名片、传单、简报、宣传册等实例练习组织版面。"},
  {
    id: 'cognition-awakening',
    title: '认知觉醒：开启自我改变的原动力',
    author: '周岭',
    publisher: '人民邮电出版社',
    category: '心理自助',
    subcategory: '个人成长',
    tags: ['认知升级', '自我改变', '学习方法'],
    cover: 'assets/cover-33628204.jpg',
    note: 'cognition-awakening.html',
    updatedAt: '2026-12-01 15:10',
    weread: 'https://weread.qq.com/web/reader/6a732ce07201202c6a7b30a',
    intro: '从大脑、潜意识与元认知解释人为什么容易回到旧习惯，再落到专注、学习、行动与情绪调节四类方法，以及早起、冥想、阅读、写作、运动五项日常练习，讨论怎样把主动选择变成持续改变。'
  },
  {
    id: 'simple-and-usable',
    title: '简约至上：交互式设计四策略（第2版）',
    author: '贾尔斯·科尔伯恩',
    translator: '李松峰',
    publisher: '人民邮电出版社',
    category: '艺术设计',
    subcategory: '设计',
    tags: ['交互设计', '产品设计', '简约'],
    cover: 'assets/cover-22806887.jpg',
    note: 'simple-and-usable.html',
    updatedAt: '2026-11-30 15:42',
    weread: 'https://weread.qq.com/web/reader/7e2323f0715c01677e2cdbf',
    intro: '追求简单易用是人类的本性，简单易用始终是赢得用户的关键，并决定了产品寿命。本书作者贾尔斯·科尔伯恩依托20多年交互式设计的探索与实践，提出了合理删除、分层组织、适时隐藏和巧妙转移这4个达成简约至上的策略，讲述了为什么应该站在主流用户一边，以及如何从他们的真实需求和期望出发，简化设计，提升易用性，创造出卓尔不群、历久弥新的用户体验。本书第1版出版后一直高居同类图书销量排行榜前列，被读者奉为交互设计和产品设计必读入门书。第2版根据近年来交互设计领域的实践和发展，对书中案例进行了全面更新，并在设计策略层面有更深入的探讨。'
  },
  {
    id: 'rapport',
    title: '阅人无数：突破沟通中的艰难时刻',
    author: '劳伦斯·艾莉森、艾米丽·艾莉森',
    translator: '侯奕茜',
    publisher: '中信出版集团',
    category: '心理自助',
    subcategory: '人际关系',
    tags: ['沟通表达', 'HEAR', '动物模型'],
    cover: 'assets/cover-38624739.jpg',
    note: 'rapport.html',
    updatedAt: '2026-12-01 11:13',
    weread: 'https://weread.qq.com/web/reader/23f32bc0724d5de323f52ee',
    intro: '面对有分歧、容易陷入对抗的谈话，怎样让双方还能围绕问题谈下去？两位作者以艰难对话为例，介绍建立亲和关系的 HEAR 四原则，以及用来辨认互动方式、调整自身回应的动物模型。'
  }
];
