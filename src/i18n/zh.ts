/**
 * 中文 UI 文案。结构必须与 en.ts 对应。
 */
export default {
  nav: {
    home: '主页',
    about: '关于我',
    news: '动态',
    publications: '发表论文',
    timeline: '时间线',
    life: '生活',
    gadgets: '小玩意儿',
  },
  navShort: {
    about: '关于',
    news: '动态',
    publications: '论文',
    timeline: '经历',
    life: '生活',
    gadgets: '工具',
  },
  actions: {
    switchToLight: '切换到浅色模式',
    switchToDark: '切换到深色模式',
    switchLanguage: '切换语言',
    moreOptions: '更多选项',
    switchToChinese: '简体中文',
    switchToEnglish: 'English',
    backToTop: '回到顶部',
  },
  about: {
    title: '你好，我是虞瑞麒。',
    interestsLabel: '兴趣',
  },
  news: {
    title: '动态',
    empty: '近期动态将陆续更新。',
    showMore: '查看更早动态',
    showLess: '收起动态',
  },
  timeline: {
    title: '我的时间线',
    categories: {
      paper: '研究论文',
      milestone: '学术经历',
      award: '荣誉获奖',
      build: '独立作品',
    },
    close: '关闭详情',
  },
  pubs: {
    title: '相关论文',
    readInChinese: '中文全文阅读',
    underReview: 'Under Review',
    links: {
      doi: 'DOI',
      journal: '期刊',
      paper: '论文',
      arxiv: 'arXiv',
      project: '项目页',
    },
  },
  life: {
    title: '生活',
    desc: '旅行、校园、朋友和那些值得被记住的日常。',
    filterLabel: '按分类筛选',
    empty: '还没有图片。把照片放进 src/assets/gallery/<分类>/ 下就会自动出现。',
    close: '关闭',
    all: '全部',
  },
  gadgets: {
    title: '小玩意儿',
    desc: '我自己设计的一些小程序与小工具，欢迎下载把玩。',
    download: '下载',
    tryItNow: '立即体验',
    opensInNewTab: '在新标签页打开',
  },
  playground: {
    title: '交互实验场',
    empty: '暂无正在预览的效果。',
  },
  footer: {
    rights: '保留所有权利。',
    lastUpdated: '最近更新：{{date}}',
  },
} as const
