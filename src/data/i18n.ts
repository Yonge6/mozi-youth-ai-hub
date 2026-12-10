export type LangMode = 'zh' | 'en';

export interface BiText {
  zh: string;
  en: string;
}

export interface SiteStrings {
  brandTitle: BiText;
  brandSub: BiText;
  nav: {
    roles: BiText;
    catalog: BiText;
    subtitles: BiText;
    roadmap: BiText;
    tips: BiText;
  };
  hero: {
    badge: BiText;
    titlePrefix: BiText;
    titleHighlight: BiText;
    subtitle: BiText;
    stats: {
      verified: BiText;
      noCode: BiText;
      noLogin: BiText;
      lessonPlans: BiText;
    };
  };
  roleSection: {
    guideSuffix: BiText;
    picksLabel: BiText;
    pickCta: BiText;
  };
  catalog: {
    title: BiText;
    desc: BiText;
    matchPrefix: BiText;
    matchUnit: BiText;
    searchPlaceholder: BiText;
    onlyNoLogin: BiText;
    onlyLessonPlans: BiText;
    reset: BiText;
    ageLabel: BiText;
    formatLabel: BiText;
    providerLabel: BiText;
    codingLabel: BiText;
    emptyTitle: BiText;
    emptySub: BiText;
    showAll: BiText;
    inspectBtn: BiText;
    visitBtn: BiText;
    noLoginBadge: BiText;
    noCodeFact: BiText;
    codingFact: BiText;
    lessonPlanFact: BiText;
    roleTipLabel: {
      parent: BiText;
      student: BiText;
      teacher: BiText;
    };
  };
  modal: {
    ageLabel: BiText;
    durationLabel: BiText;
    languageLabel: BiText;
    requirementsLabel: BiText;
    subtitleTitle: BiText;
    highlightsTitle: BiText;
    glossaryTitle: BiText;
    threeRoleTitle: BiText;
    parentCard: BiText;
    studentCard: BiText;
    teacherCard: BiText;
    copyUrl: BiText;
    copiedUrl: BiText;
    goOfficial: BiText;
    closeAria: BiText;
  };
  subtitleGuide: {
    title: BiText;
    desc: BiText;
    badge: BiText;
    cards: Array<{
      id: string;
      tag: BiText;
      title: BiText;
      summary: BiText;
      steps: BiText[];
      accent: 'blue' | 'green' | 'amber';
    }>;
  };
  roadmap: {
    title: BiText;
    desc: BiText;
  };
  tips: {
    title: BiText;
    desc: BiText;
  };
  footer: {
    brand: BiText;
    note: BiText;
    countLabel: BiText;
    backToTop: BiText;
  };
}

export const SITE_STRINGS: SiteStrings = {
  brandTitle: {
    zh: '墨子AI造物 · 全球儿童与青少年 AI 课程导航',
    en: 'Mozi AI Maker · Global Kids & Teens AI Hub',
  },
  brandSub: {
    zh: '哈佛 · MIT · 斯坦福 · Google · Code.org 免费资源库',
    en: 'Harvard · MIT · Stanford · Google · Code.org Free Directory',
  },
  nav: {
    roles: { zh: '角色专区', en: 'Roles' },
    catalog: { zh: '课程目录', en: 'Courses' },
    subtitles: { zh: '双语字幕方案', en: 'Subtitles' },
    roadmap: { zh: '学习路线', en: 'Roadmap' },
    tips: { zh: '使用贴士', en: 'Tips' },
  },
  hero: {
    badge: {
      zh: '全球名校与科技巨头免费官方资源 · 覆盖小学至高中及教师',
      en: 'Top Global Universities & Tech Leaders · Free AI Resources from Early Years to High School',
    },
    titlePrefix: {
      zh: '全球儿童与青少年 AI 课程',
      en: 'Global Kids & Teens AI',
    },
    titleHighlight: {
      zh: '一站式中文导航',
      en: 'Learning Hub',
    },
    subtitle: {
      zh: '精选哈佛大学（× Common Sense）、MIT、斯坦福、Google、赫尔辛基大学、Code.org 等机构的免费儿童与青少年 AI 课程、零代码实验与开源教案。按家长、学生、老师视角和学段清晰分类，并附双语字幕与词汇卡。',
      en: 'Curating free AI courses for kids and teens, code-free labs, and open lesson plans from Harvard, MIT, Stanford, Google, University of Helsinki, and Code.org—organized for parents, students, and teachers.',
    },
    stats: {
      verified: { zh: '全球核验核心资源', en: 'Verified Global Resources' },
      noCode: { zh: '零代码入门友好', en: 'Code-Free Friendly' },
      noLogin: { zh: '免注册打开即体验', en: 'No-Login Direct Access' },
      lessonPlans: { zh: '含完整教案或指南', en: 'With Lesson Plans / Guides' },
    },
  },
  roleSection: {
    guideSuffix: { zh: '专属上手指南', en: 'Quick-Start Guide' },
    picksLabel: { zh: '优先推荐从这 2 个开始', en: 'Top 2 Recommended Starting Points' },
    pickCta: { zh: '查看双语导读与字幕方法', en: 'View bilingual guide & subtitle tips' },
  },
  catalog: {
    title: { zh: '课程与工具目录', en: 'Courses & Tools Directory' },
    desc: {
      zh: '按学段、学习形式和门槛组合筛选，点击卡片查看中英双语导读、词汇表与字幕攻略',
      en: 'Filter by age, format, and access level. Open any card for bilingual guides, glossaries, and subtitle tips.',
    },
    matchPrefix: { zh: '共匹配', en: 'Showing' },
    matchUnit: { zh: '项资源', en: 'resources' },
    searchPlaceholder: {
      zh: '搜索课程、机构或主题',
      en: 'Search courses or topics',
    },
    onlyNoLogin: { zh: '仅看免注册直玩', en: 'No Login Needed' },
    onlyLessonPlans: { zh: '含免费教案/指南', en: 'Includes Lesson Plans' },
    reset: { zh: '重置筛选', en: 'Reset' },
    ageLabel: { zh: '适用学段', en: 'Age Group' },
    formatLabel: { zh: '资源形式', en: 'Format' },
    providerLabel: { zh: '出品机构', en: 'Institution' },
    codingLabel: { zh: '编程门槛', en: 'Coding Level' },
    emptyTitle: { zh: '没有找到同时满足当前条件的资源', en: 'No resources match your current filters' },
    emptySub: {
      zh: '可以尝试切换“全部视角”或放宽学段与筛选标签',
      en: 'Try switching back to All Roles or clearing some filter chips.',
    },
    showAll: { zh: '显示全部资源', en: 'Show All Resources' },
    inspectBtn: { zh: '双语详情 & 字幕', en: 'Bilingual Details' },
    visitBtn: { zh: '访问官网', en: 'Visit Site' },
    noLoginBadge: { zh: '免注册', en: 'No Login' },
    noCodeFact: { zh: '零代码入门', en: 'Code-Free' },
    codingFact: { zh: '含 Python 编程', en: 'Python Coding' },
    lessonPlanFact: { zh: '含教案/指南', en: 'Lesson Plans' },
    roleTipLabel: {
      parent: { zh: '给家长的建议', en: 'Tip for Parents' },
      student: { zh: '给学生的提示', en: 'Tip for Students' },
      teacher: { zh: '给老师的用法', en: 'Tip for Teachers' },
    },
  },
  modal: {
    ageLabel: { zh: '适合年龄', en: 'Age Range' },
    durationLabel: { zh: '建议时长', en: 'Duration' },
    languageLabel: { zh: '语言与翻译', en: 'Language & Translation' },
    requirementsLabel: { zh: '上手条件', en: 'Requirements' },
    subtitleTitle: { zh: '如何开启中英双语字幕 / 对照翻译', en: 'How to Enable Bilingual Subtitles / Translation' },
    highlightsTitle: { zh: '课程核心亮点与收获', en: 'Key Highlights & Learning Outcomes' },
    glossaryTitle: { zh: '本课高频中英 AI 词汇（学前速览）', en: 'Key Bilingual AI Glossary' },
    threeRoleTitle: { zh: '三方视角实用建议', en: 'Advice for Parents, Students & Teachers' },
    parentCard: { zh: '给家长', en: 'Parents' },
    studentCard: { zh: '给学生', en: 'Students' },
    teacherCard: { zh: '给老师', en: 'Teachers' },
    copyUrl: { zh: '复制网址', en: 'Copy URL' },
    copiedUrl: { zh: '已复制', en: 'Copied' },
    goOfficial: { zh: '前往官方页面', en: 'Open Official Page' },
    closeAria: { zh: '关闭弹窗', en: 'Close modal' },
  },
  subtitleGuide: {
    badge: { zh: '解决英文门槛 · 零成本合规方案', en: 'Overcoming the Language Barrier · Practical & Legal' },
    title: { zh: '英文课程如何看「中英双语字幕」？', en: 'How to Add Bilingual Subtitles to English Courses' },
    desc: {
      zh: '海外高校与科技机构的原版视频多托管在官方平台；通过以下 3 种合规方法，家长、学生和老师即可实现无障碍中英双语学习。',
      en: 'Official videos from global universities and tech leaders stay hosted on their platforms. Use these 3 practical, copyright-safe methods for seamless bilingual learning.',
    },
    cards: [
      {
        id: 'video-subs',
        tag: { zh: '视频课程首选', en: 'Best for Video Courses' },
        title: { zh: 'YouTube / Coursera 一键双语字幕', en: 'One-Click Bilingual Subtitles on Video Platforms' },
        summary: {
          zh: '适用于 Experience AI 教学视频、AI Quests 研究员访谈、Grow with Google 与 Google Cloud 微课。',
          en: 'Works for Experience AI videos, AI Quests researcher clips, Grow with Google, and Google Cloud courses.',
        },
        steps: [
          {
            zh: 'YouTube 原生法：点击视频右下角「字幕 CC」→「设置 ⚙️」→「字幕」→「自动翻译」→ 选择「中文（简体）」。',
            en: 'YouTube built-in: Click CC → Settings ⚙️ → Subtitles → Auto-translate → Chinese (Simplified).',
          },
          {
            zh: '双语对照进阶：在 Chrome / Edge 安装「沉浸式翻译」或「Trancy / Language Reactor」扩展，即可同时显示中英双行字幕。',
            en: 'Dual subtitles: Install Immersive Translate, Trancy, or Language Reactor in Chrome/Edge to view English + Chinese side-by-side.',
          },
          {
            zh: 'Coursera 平台（如 AI Essentials）部分课程已自带官方中文字幕，点击播放器右下角语言图标即可切换。',
            en: 'On Coursera (e.g. AI Essentials), many modules already include official Chinese subtitles via the player caption menu.',
          },
        ],
        accent: 'blue',
      },
      {
        id: 'web-translate',
        tag: { zh: '交互网页 & 游戏', en: 'Interactive Labs & Games' },
        title: { zh: '网页实时「中英双语对照」模式', en: 'Side-by-Side Bilingual Page Translation' },
        summary: {
          zh: '适用于 AI Quests 剧情闯关、Teachable Machine 实验界面、AI 素养中心指南等网页内容。',
          en: 'Ideal for AI Quests gameplay text, Teachable Machine controls, and Google AI Literacy Hub guides.',
        },
        steps: [
          {
            zh: '极简法：在 Chrome 或 Edge 浏览器空白处点击鼠标右键 →「翻译成中文」，界面按钮会即时切换为中文。',
            en: 'Quick method: Right-click anywhere in Chrome or Edge → "Translate to Chinese" for instant interface translation.',
          },
          {
            zh: '学英语推荐：使用「沉浸式翻译」的双语对照模式，保留英文原文并在下方附中文译文，孩子边做实验边学科技词汇。',
            en: 'For bilingual learning: Use Immersive Translate bilingual mode so English stays visible right above the Chinese translation.',
          },
          {
            zh: '搭配本站每门课详情弹窗里的「高频中英 AI 词汇卡」，提前熟悉 4 个核心术语，体验更顺畅。',
            en: 'Pair with each course’s Key Bilingual AI Glossary inside our detail modal before starting.',
          },
        ],
        accent: 'green',
      },
      {
        id: 'open-license',
        tag: { zh: '老师 & 教研专属', en: 'For Teachers & Schools' },
        title: { zh: '开源教案合规汉化（CC BY-SA）', en: 'Legally Localizing Open Lesson Plans (CC BY-SA)' },
        summary: {
          zh: '如果你是中小学老师或科普机构，希望把课堂 PPT、任务单做成双语版发给学生，可以合法改编开源授权教材。',
          en: 'Teachers and education teams can legally create bilingual slides and worksheets from open-licensed curricula.',
        },
        steps: [
          {
            zh: 'Experience AI（DeepMind × 树莓派基金会）的核心教案与课件采用知识共享 CC BY-SA 协议发布，允许合法翻译和制作中英双语版。',
            en: 'Experience AI curriculum materials are released under Creative Commons CC BY-SA, permitting bilingual translation and adaptation.',
          },
          {
            zh: '合规要求：保留原作者署名（Raspberry Pi Foundation & Google DeepMind）、附原始链接，并以相同 CC BY-SA 协议分享改编版本。',
            en: 'Requirements: Give clear attribution, link to the original source, note your translation, and share under the same CC BY-SA license.',
          },
          {
            zh: '注意：各平台独立视频与商标请以官网具体版权声明为准，建议采用“外链官方视频 + 自制中英伴学讲义”的组合模式。',
            en: 'Note: Check individual video and trademark notices on official sites; combine official video links with your own bilingual companion handouts.',
          },
        ],
        accent: 'amber',
      },
    ],
  },
  roadmap: {
    title: { zh: '从启蒙到高中的分学段路线', en: 'A learning path from early years to high school' },
    desc: {
      zh: '学龄前亲子一起编故事，小学从小游戏入门，初中用视频和任务理解原理，高中再做模型和编程项目。',
      en: 'Make up stories together before school, start with games in primary school, try videos and missions in middle school, then build models and write code in high school.',
    },
  },
  tips: {
    title: { zh: '中国家长与师生实用贴士', en: 'Practical Tips for Chinese Families & Schools' },
    desc: {
      zh: '针对语言习惯、账号门槛与本土生态迁移的常见疑问解答',
      en: 'Helpful guidance on language, no-login tools, network readiness, and transferable AI skills.',
    },
  },
  footer: {
    brand: {
      zh: '墨子AI造物 · 全球儿童与青少年 AI 课程导航',
      en: 'Mozi AI Maker · Global Kids & Teens AI Hub',
    },
    note: {
      zh: '本站为非官方信息汇总与学习导航站，旨在帮助中国家长、学生与老师系统发现全球免费的儿童与青少年 AI 教育资源。所有课程内容、视频、平台服务及商标均归 Google、哈佛大学、Common Sense Media、MIT RAISE、斯坦福大学、赫尔辛基大学、Code.org、AI4K12 等原版权方所有。',
      en: 'An unofficial curated directory helping families, students, and educators discover free AI programs for kids and teens from around the world. All courses, videos, services, and trademarks belong to their respective owners (Google, Harvard, Common Sense Media, MIT RAISE, Stanford, University of Helsinki, Code.org, AI4K12, etc.).',
    },
    countLabel: { zh: '收录全球官方资源', en: 'Global Resources Indexed' },
    backToTop: { zh: '回到顶部', en: 'Back to top' },
  },
};
