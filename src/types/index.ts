// 资源项类型
export interface Resource {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  tags: string[];
  icon?: string;
  isOfficial?: boolean;
  createdAt: Date;
  updatedAt: Date;
  author?: string;
  language?: 'zh' | 'en' | 'both';
}

// 资源分类类型
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  order: number;
}

// 标签类型
export interface Tag {
  id: string;
  name: string;
  slug: string;
  count: number;
}

// 搜索和筛选参数
export interface ResourceFilters {
  search?: string;
  category?: string;
  tags?: string[];
  language?: 'zh' | 'en' | 'both';
  sortBy?: 'popular' | 'recent' | 'name';
}

// 收藏项类型
export interface Bookmark extends Resource {
  bookmarkedAt: Date;
}

// 国际化文本
export type I18nKey = keyof typeof translations;

export const translations = {
  // 通用
  common: {
    search: '搜索资源...',
    submit: '提交',
    cancel: '取消',
    save: '保存',
    delete: '删除',
    edit: '编辑',
    back: '返回',
    loading: '加载中...',
    noResults: '暂无结果',
    seeMore: '查看更多',
  },
  // 导航
  nav: {
    home: '首页',
    categories: '分类',
    bookmarks: '我的收藏',
    submit: '提交资源',
    about: '关于',
    theme: '主题',
    language: '语言',
  },
  // 分类
  categories: {
    all: '全部',
    ai: '人工智能',
    dev: '开发工具',
    design: '设计资源',
    docs: '文档资料',
    tools: '实用工具',
    learning: '学习资源',
    community: '社区论坛',
    other: '其他',
  },
  // 资源卡片
  resource: {
    visit: '访问网站',
    copyLink: '复制链接',
    bookmark: '收藏',
    unbookmark: '取消收藏',
    share: '分享',
    tags: '标签',
    category: '分类',
    updated: '更新于',
  },
  // 提交表单
  submitForm: {
    title: '提交新资源',
    description: '填写资源信息',
    resourceTitle: '资源名称',
    resourceUrl: '资源链接',
    resourceDesc: '资源描述',
    selectCategory: '选择分类',
    selectTags: '选择标签',
    submitSuccess: '提交成功！',
  },
  // 主题
  theme: {
    light: '浅色',
    dark: '深色',
    system: '跟随系统',
  },
  // 语言
  language: {
    zh: '简体中文',
    en: 'English',
  },
  // 关于
  about: {
    title: '关于 OpenClaw',
    description: 'OpenClaw 是一个开源的资源导航网站，旨在为开发者、设计师和学习者提供优质资源的聚合平台。',
  },
} as const;

export const translationsEn = {
  common: {
    search: 'Search resources...',
    submit: 'Submit',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    back: 'Back',
    loading: 'Loading...',
    noResults: 'No results',
    seeMore: 'See more',
  },
  nav: {
    home: 'Home',
    categories: 'Categories',
    bookmarks: 'My Bookmarks',
    submit: 'Submit Resource',
    about: 'About',
    theme: 'Theme',
    language: 'Language',
  },
  categories: {
    all: 'All',
    ai: 'AI',
    dev: 'Development',
    design: 'Design',
    docs: 'Documentation',
    tools: 'Tools',
    learning: 'Learning',
    community: 'Community',
    other: 'Other',
  },
  resource: {
    visit: 'Visit',
    copyLink: 'Copy Link',
    bookmark: 'Bookmark',
    unbookmark: 'Unbookmark',
    share: 'Share',
    tags: 'Tags',
    category: 'Category',
    updated: 'Updated',
  },
  submitForm: {
    title: 'Submit New Resource',
    description: 'Fill in resource information',
    resourceTitle: 'Resource Title',
    resourceUrl: 'Resource URL',
    resourceDesc: 'Description',
    selectCategory: 'Select Category',
    selectTags: 'Select Tags',
    submitSuccess: 'Submitted successfully!',
  },
  theme: {
    light: 'Light',
    dark: 'Dark',
    system: 'System',
  },
  language: {
    zh: '简体中文',
    en: 'English',
  },
  about: {
    title: 'About OpenClaw',
    description: 'OpenClaw is an open-source resource navigation website aiming to provide a platform for developers, designers, and learners to discover high-quality resources.',
  },
} as const;
