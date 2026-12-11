import type { LocaleText } from './types'

export type TimelineEventCategory = 'milestone' | 'paper' | 'award' | 'build'

export type TimelineStickerKind = 'photo' | 'paper' | 'emblem' | 'stamp' | 'trophy'

export type TimelineEventLink =
  | { kind: 'external'; url: string; label: LocaleText }
  | { kind: 'route'; path: string; label: LocaleText }

export type ClusteredTimelineEvent = {
  id: string
  category: TimelineEventCategory
  stickerKind: TimelineStickerKind
  date: LocaleText
  title: LocaleText
  summary?: LocaleText
  /** Primary sticker image (uses public/ path resolved through imageSource). */
  image?: string
  /** Optional high-res image shown in lightbox when sticker itself is a stamp. */
  previewImage?: string
  /** Short label in the lower-left corner of the sticker. */
  badge?: string | LocaleText
  /** Stamp-style die-cut metadata (used when stickerKind === 'stamp'). */
  stamp?: {
    top: string
    main: string
    accent: 'peach' | 'ink'
  }
  link?: TimelineEventLink
  secondaryLink?: TimelineEventLink
}

export type ClusteredTimelineNode = {
  id: string
  year: string
  location: LocaleText
  leadEventId: string
  events: readonly ClusteredTimelineEvent[]
}

/**
 * 首页聚合贴纸时间线数据（按年份倒序）。
 * 每个时间节点突出一项代表经历，其余事件以小贴纸呈现。
 */
export const timelineNodes: readonly ClusteredTimelineNode[] = [
  {
    id: '2026',
    year: '2026',
    location: { zh: '新加坡 · 杭州', en: 'SG · Hangzhou' },
    leadEventId: 'ntu-vida-visit',
    events: [
      {
        id: 'ntu-vida-visit',
        category: 'milestone',
        stickerKind: 'photo',
        date: { zh: '2026.01 – 2026.04', en: 'Jan – Apr 2026' },
        title: {
          zh: '南洋理工大学 VIDA Lab 访学',
          en: 'Visiting Research @ VIDA Lab, NTU',
        },
        summary: {
          zh: '在新加坡南洋理工大学计算与数据科学学院 VIDA Lab 进行为期三个月的访问研究，师从王勇教授。',
          en: 'Three-month research visit at VIDA Lab, CCDS, Nanyang Technological University, supervised by Prof. Yong Wang.',
        },
        image: '/mbt/ntu.jpg',
        badge: { zh: 'NTU VIDA Lab 访学', en: 'VIDA Lab visit at NTU' },
        link: {
          kind: 'external',
          url: 'https://vida-lab.org/',
          label: { zh: '访问 VIDA Lab', en: 'Visit VIDA Lab' },
        },
      },
      {
        id: 'hypermooc-chi',
        category: 'paper',
        stickerKind: 'paper',
        date: { zh: '2026.01', en: 'Jan 2026' },
        title: {
          zh: 'HyperMOOC · ACM CHI 2026',
          en: 'HyperMOOC · ACM CHI 2026',
        },
        summary: {
          zh: '提出基于概念的嵌入式可视化，增强 MOOC 教学视频中的知识探索与理解体验。',
          en: 'Augmenting MOOC videos with concept-based embedded visualizations for interactive concept learning.',
        },
        image: '/pubs/hypermooc.png',
        badge: "CHI '26",
        link: {
          kind: 'external',
          url: 'https://hypermooc.github.io/HyperMOOC/',
          label: { zh: '项目主页', en: 'Project Page' },
        },
        secondaryLink: {
          kind: 'external',
          url: 'https://dl.acm.org/doi/epdf/10.1145/3772318.3791377',
          label: { zh: '论文 PDF', en: 'Paper PDF' },
        },
      },
      {
        id: 'coivis-tvcg',
        category: 'paper',
        stickerKind: 'paper',
        date: { zh: '2026.05', en: 'May 2026' },
        title: {
          zh: 'COIVis · IEEE TVCG 2026',
          en: 'COIVis · IEEE TVCG 2026',
        },
        summary: {
          zh: '基于眼动追踪数据的 MOOC 视频概念学习可视探索分析系统。',
          en: 'Eye-tracking-based visual exploration of concept learning in MOOC videos.',
        },
        image: '/pubs/coivis.png',
        badge: "TVCG '26",
        link: {
          kind: 'external',
          url: 'https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=11520564',
          label: { zh: '阅读论文', en: 'Read Paper' },
        },
      },
      {
        id: 'scholarships-2026',
        category: 'award',
        stickerKind: 'trophy',
        badge: { zh: '国家奖学金', en: 'Scholarship' },
        date: { zh: '2026.10', en: 'Oct 2026' },
        title: {
          zh: '2026年度硕士研究生国家奖学金',
          en: "2026 National Scholarship for Master's Students",
        },
      },
    ],
  },
  {
    id: '2025',
    year: '2025',
    location: { zh: '杭州', en: 'Hangzhou' },
    leadEventId: 'electricity-chinavis',
    events: [
      {
        id: 'electricity-chinavis',
        category: 'paper',
        stickerKind: 'paper',
        date: { zh: '2025', en: '2025' },
        title: {
          zh: '层次化电力负荷预测可视化系统',
          en: 'Electricity Forecasting Vis · ChinaVis',
        },
        summary: {
          zh: '基于多尺度 LSTM-KAN 模型的层次化电力消费预测可视分析系统（JoV · ChinaVis 2025）。',
          en: 'A hierarchical electricity consumption forecasting visualization system based on multi-scale LSTM-KAN (JoV · ChinaVis 2025).',
        },
        image: '/pubs/electricity-forecasting.png',
        badge: "ChinaVis '25",
        link: {
          kind: 'external',
          url: 'https://chinavis.org/2025/papers/A%20Hierarchical%20Electricity%20Consumption%20Forecasting%20Visualization%20System%20Based%20on%20Multi-scale%20LSTM-KAN%20Model.pdf',
          label: { zh: '阅读论文', en: 'Read Paper' },
        },
      },
    ],
  },
  {
    id: '2024',
    year: '2024',
    location: { zh: '杭州', en: 'Hangzhou' },
    leadEventId: 'hdu-master',
    events: [
      {
        id: 'hdu-master',
        category: 'milestone',
        stickerKind: 'photo',
        date: { zh: '2024.09', en: 'Sep 2024' },
        title: {
          zh: '攻读计算机科学与技术硕士',
          en: 'M.S. in Computer Science @ HDU',
        },
        summary: {
          zh: '开始在杭州电子科技大学攻读计算机科学与技术硕士学位，研究数据可视化与人机交互。',
          en: "Started my Master's program in Computer Science at Hangzhou Dianzi University, working on DataVis and HCI.",
        },
        image: '/mbt/hdu.jpg',
        badge: { zh: '杭电 · 计算机硕士', en: 'CS M.S. at HDU' },
      },
    ],
  },
  {
    id: '2023',
    year: '2023',
    location: { zh: '杭州', en: 'Hangzhou' },
    leadEventId: 'hdu-bachelor',
    events: [
      {
        id: 'hdu-bachelor',
        category: 'milestone',
        stickerKind: 'stamp',
        date: { zh: '2019.09 – 2023.06', en: 'Sep 2019 – Jun 2023' },
        title: {
          zh: '数字媒体技术学士学位',
          en: 'B.Eng. in Digital Media Technology',
        },
        summary: {
          zh: '在杭州电子科技大学获得数字媒体技术学士学位，奠定视觉设计与交互开发基础。',
          en: "Earned my Bachelor's degree in Digital Media Technology at Hangzhou Dianzi University.",
        },
        previewImage: '/mbt/hdu.jpg',
        badge: { zh: '数媒本科毕业', en: 'Digital Media BEng' },
        stamp: {
          top: 'B.ENG',
          main: '2023',
          accent: 'ink',
        },
      },
      {
        id: 'first-paper-2022',
        category: 'paper',
        stickerKind: 'paper',
        date: { zh: '2022.03', en: 'Mar 2022' },
        title: {
          zh: '表征学习驱动的多重网络图采样',
          en: 'Multi-Network Graph Sampling (J. ZJU)',
        },
        summary: {
          zh: '本科期间以第一作者发表于《浙江大学学报（理学版）》，迈出图可视分析研究第一步。',
          en: 'First-author paper in Journal of Zhejiang University – SCIENCE (2022), kicking off my visualization research.',
        },
        image: '/pubs/multi-network-graph-sampling.png',
        badge: "J. ZJU '22",
        link: {
          kind: 'external',
          url: 'https://www.academax.com/ZDXBLXB/doi/10.3785/j.issn.1008-9497.2022.03.002',
          label: { zh: '阅读论文', en: 'Read Paper' },
        },
      },
    ],
  },
] as const
