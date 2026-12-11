/**
 * 英文 UI 文案。
 * 只放"框架级"界面文字——按钮、section 标题等。
 * 个人内容（姓名 / 时间线 / 论文等）在 src/data/*.ts 里。
 */
export default {
  nav: {
    home: 'Home',
    about: 'About',
    news: 'News',
    publications: 'Publications',
    timeline: 'Timeline',
    life: 'Life',
    gadgets: 'Gadgets',
  },
  navShort: {
    about: 'About',
    news: 'News',
    publications: 'Papers',
    timeline: 'Career',
    life: 'Life',
    gadgets: 'Tools',
  },
  actions: {
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    switchLanguage: 'Switch language',
    moreOptions: 'More options',
    switchToChinese: '简体中文',
    switchToEnglish: 'English',
    backToTop: 'Back to top',
  },
  about: {
    title: "Hi, I'm Ruiqi.",
    interestsLabel: 'Interests',
  },
  news: {
    title: 'News',
    empty: 'Recent updates coming soon.',
    showMore: 'Show earlier updates',
    showLess: 'Show less',
  },
  timeline: {
    title: 'Timeline',
    categories: {
      paper: 'Publication',
      milestone: 'Milestone',
      award: 'Honor',
      build: 'Build',
    },
    close: 'Close details',
  },
  pubs: {
    title: 'Publications',
    readInChinese: 'Read in Chinese',
    underReview: 'Under Review',
    links: {
      doi: 'DOI',
      journal: 'Journal',
      paper: 'Paper',
      arxiv: 'arXiv',
      project: 'Project',
    },
  },
  life: {
    title: 'Life',
    desc: 'Moments from travel, campus, friends, and everyday life.',
    filterLabel: 'Filter by category',
    empty: 'No photos yet — drop images into src/assets/gallery/<category>/ to see them here.',
    close: 'Close',
    all: 'All',
  },
  gadgets: {
    title: 'Gadgets',
    desc: 'Small apps and tools I designed and built — feel free to grab one.',
    download: 'Download',
    tryItNow: 'Try it now',
    opensInNewTab: 'opens in a new tab',
  },
  playground: {
    title: 'Playground',
    empty: 'No experiment on display yet.',
  },
  footer: {
    rights: 'All rights reserved.',
    lastUpdated: 'Last updated: {{date}}',
  },
} as const
