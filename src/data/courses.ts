import type { BiText } from './i18n';
import { EXTRA_COURSES } from './courses-extra';

export type RoleKey = 'all' | 'parent' | 'student' | 'teacher';

export type AgeGroup = 'early' | 'primary' | 'middle' | 'high' | 'educator';

export type ResourceFormat = 'game' | 'hands-on' | 'course' | 'guide' | 'open-source';

export type CodingLevel = 'all' | 'no-code' | 'coding';

export type ProviderGroup = 'all' | 'google' | 'university' | 'global-edu' | 'web-tools' | 'open-source';

export interface GlossaryTerm {
  en: string;
  zh: string;
  explain: BiText;
}

export interface CourseResource {
  id: string;
  /** Optional custom cover path (auto-resolves to Gemini .jpg if generated, else local .svg) */
  cover?: string;
  /** Institution category for filtering (defaults to 'google' if omitted) */
  providerGroup?: Exclude<ProviderGroup, 'all'>;
  title: BiText;
  provider: BiText;
  url: string;
  summary: BiText;
  ageGroups: AgeGroup[];
  ageLabel: BiText;
  roles: Array<Exclude<RoleKey, 'all'>>;
  format: ResourceFormat;
  formatLabel: BiText;
  costLabel: BiText;
  duration: BiText;
  noLoginRequired: boolean;
  noCodeRequired: boolean;
  hasLessonPlans: boolean;
  /** Whether the official website/curriculum natively provides a Simplified Chinese UI or subtitles */
  hasChineseSupport?: boolean;
  languageNote: BiText;
  subtitleHowTo: BiText;
  accent: 'blue' | 'green' | 'amber' | 'coral';
  highlights: BiText[];
  glossary: GlossaryTerm[];
  roleTips: {
    parent: BiText;
    student: BiText;
    teacher: BiText;
  };
  requirements: BiText;
  tags: string[];
}

export interface RoleConfig {
  key: RoleKey;
  label: BiText;
  shortLabel: BiText;
  tagline: BiText;
  description: BiText;
  quickSteps: BiText[];
  featuredIds: string[];
  accent: 'blue' | 'green' | 'amber' | 'coral';
}

export const GEMINI_COVER_IDS = new Set<string>([
  'harvard-common-sense',
  'code-org-ai',
  'ai-quests',
  'mit-day-of-ai',
  'experience-ai',
  'teachable-machine',
  'stanford-craft',
  'ml-for-kids',
  'elements-of-ai',
  'quick-draw',
  'be-internet-awesome',
  'ai-literacy-hub',
  'ai-for-educators',
]);

export function getCourseCover(course: Pick<CourseResource, 'id' | 'cover'>): string {
  if (course.cover) return course.cover;
  const base = import.meta.env.BASE_URL;
  return GEMINI_COVER_IDS.has(course.id)
    ? `${base}covers/${course.id}.jpg`
    : `${base}covers/${course.id}.svg`;
}

export const ROLE_CONFIGS: Record<RoleKey, RoleConfig> = {
  all: {
    key: 'all',
    label: { zh: '全部视角', en: 'All Roles' },
    shortLabel: { zh: '全部视角', en: 'All Roles' },
    tagline: {
      zh: '从启蒙到高中，一站总览免费的 AI 学习资源',
      en: 'Free AI Learning from Early Years to High School, from Around the World',
    },
    description: {
      zh: '汇聚 Google、哈佛大学（× Common Sense）、MIT、斯坦福、赫尔辛基大学、Code.org 等机构的免费儿童与青少年 AI 课程、零代码实验与课堂教案，以及 3D 互动学习网站和清华、港大等团队的开源教育项目。切换身份视角即可获取定制建议。',
      en: 'Curated free AI courses for kids and teens, code-free labs, and lesson plans from Google, Harvard (× Common Sense), MIT, Stanford, University of Helsinki, and Code.org, plus interactive 3D learning sites and open-source education projects from Tsinghua, HKU and others.',
    },
    quickSteps: [
      {
        zh: '先选择上方身份（家长 / 学生 / 老师），获得专属推荐路径',
        en: 'Pick your role above (Parent / Student / Teacher) for tailored recommendations',
      },
      {
        zh: '按出品机构（谷歌 / 哈佛·MIT·斯坦福 / Code.org 等）、学段与编程门槛快速筛选',
        en: 'Filter by institution, age group, format, and coding level',
      },
      {
        zh: '点击任意封面或「双语详情 & 字幕」查看中英词表、字幕攻略与官方入口',
        en: 'Click any cover or details button for bilingual glossaries, subtitle tips, and official links',
      },
    ],
    featuredIds: ['harvard-common-sense', 'ai-quests'],
    accent: 'blue',
  },
  parent: {
    key: 'parent',
    label: { zh: '我是家长', en: 'For Parents' },
    shortLabel: { zh: '家长视角', en: 'Parent View' },
    tagline: {
      zh: '用名校和科技机构的免费资源，带孩子入门 AI',
      en: 'Guide Your Child’s AI Literacy with Free Programs from Leading Institutions',
    },
    description: {
      zh: '从 Code.org（官方中文）与谷歌零代码游戏启蒙，到哈佛 × Common Sense 的数字健康家庭课，再到赫尔辛基大学免费证书课，帮家长按年龄科学规划。',
      en: 'From Code.org (with official Chinese UI) and Google code-free games to Harvard × Common Sense family lessons and university certificates.',
    },
    quickSteps: [
      {
        zh: '3–6 岁启蒙：亲子一起用 StoryCraft 做双语绘本，或做 MIT Day of AI 的低龄“不插电”活动',
        en: 'Ages 3–6: make a bilingual picture book together with StoryCraft, or try MIT Day of AI unplugged activities for young children',
      },
      {
        zh: '小学高年级首选：原生支持中文的「Code.org 海洋 AI」或「Machine Learning for Kids」',
        en: 'Best for ages 8–11: Code.org AI for Oceans or Machine Learning for Kids (both offer Chinese UI)',
      },
      {
        zh: '初中安全与素养：一起学「哈佛 × Common Sense AI 素养课」与「谷歌 AI Quests」',
        en: 'Middle school literacy: explore Harvard × Common Sense AI lessons and Google AI Quests together',
      },
      {
        zh: '高中进阶规划：文理通用选「Elements of AI」或「Gemini 学生认证」，偏理工选「哈佛 CS50AI / 谷歌 ML 速成课」',
        en: 'High school track: Elements of AI & Gemini Cert for all; Harvard CS50AI or Google MLCC for STEM teens',
      },
    ],
    featuredIds: ['harvard-common-sense', 'code-org-ai'],
    accent: 'amber',
  },
  student: {
    key: 'student',
    label: { zh: '我是学生', en: 'For Students' },
    shortLabel: { zh: '学生视角', en: 'Student View' },
    tagline: {
      zh: '边玩边理解 AI 原理，从零代码积木一路进阶到哈佛与谷歌实战',
      en: 'Start with Code-Free Labs & Level Up to Harvard, MIT & Google Projects',
    },
    description: {
      zh: '不管你是想用 Scratch 做 AI 小游戏的小学生，还是想冲刺哈佛 CS50AI、赫尔辛基大学或谷歌官方证书的高中生，都能在这里找到免费直达入口。',
      en: 'Whether building your first Scratch AI game or tackling Harvard CS50AI, MIT Day of AI, and Google Cloud badges, start free right in your browser.',
    },
    quickSteps: [
      {
        zh: '零代码秒上手：玩「Code.org 海洋 AI」「Quick, Draw!」或用「Teachable Machine」亲手训练模型',
        en: 'Instant zero-code fun: try Code.org AI for Oceans, Quick, Draw!, or Teachable Machine',
      },
      {
        zh: '做自己的 AI 作品：在「Machine Learning for Kids」训练模型并接入 Scratch 做出智能游戏',
        en: 'Build real projects: connect trained models to Scratch in Machine Learning for Kids',
      },
      {
        zh: '高中拿硬核证书：免费学「Elements of AI」「谷歌 ML 速成课」「Kaggle」或挑战「哈佛 CS50AI」',
        en: 'Earn credentials in high school with Elements of AI, Google MLCC, Kaggle Learn, or Harvard CS50AI',
      },
    ],
    featuredIds: ['code-org-ai', 'teachable-machine'],
    accent: 'green',
  },
  teacher: {
    key: 'teacher',
    label: { zh: '我是老师', en: 'For Teachers' },
    shortLabel: { zh: '教师视角', en: 'Teacher View' },
    tagline: {
      zh: '汇集哈佛、MIT、斯坦福与 DeepMind 的免费开源课堂教案与课标',
      en: 'Open Classroom Lesson Plans & Standards from Harvard, MIT, Stanford & DeepMind',
    },
    description: {
      zh: '从 20 分钟一节的哈佛 × Common Sense 短课，到全龄 MIT Day of AI、跨学科斯坦福 CRAFT、CC BY-SA 开源的 Experience AI 以及 AI4K12 五大课标，一站备齐。',
      en: 'From 20-minute Harvard × Common Sense lessons to MIT Day of AI, interdisciplinary Stanford CRAFT, CC BY-SA Experience AI, and AI4K12 standards.',
    },
    quickSteps: [
      {
        zh: '快速排一节班会/素养课：直接用「哈佛 × Common Sense」20 分钟教案或「斯坦福 CRAFT」跨学科教案',
        en: 'Quick 20–45 min lesson: pick Harvard × Common Sense or interdisciplinary Stanford CRAFT',
      },
      {
        zh: '整学期/整校开课：采用「MIT Day of AI」或「DeepMind Experience AI」（均支持开放许可合规汉化）',
        en: 'Full semester curriculum: adopt MIT Day of AI or DeepMind Experience AI (open-licensed)',
      },
      {
        zh: '校本课纲与教师进修：用「AI4K12」对标年级目标，花 2 小时学完谷歌 × MIT「教师生成式 AI 课」',
        en: 'Align goals with AI4K12 guidelines and complete Google × MIT Generative AI for Educators',
      },
    ],
    featuredIds: ['harvard-common-sense', 'mit-day-of-ai'],
    accent: 'coral',
  },
};

export const AGE_GROUP_OPTIONS: Array<{ key: AgeGroup | 'all'; label: BiText }> = [
  { key: 'all', label: { zh: '全部学段', en: 'All Ages' } },
  { key: 'early', label: { zh: '启蒙 (3–6岁)', en: 'Early Years (3–6)' } },
  { key: 'primary', label: { zh: '小学 (6–11岁)', en: 'Primary (6–11)' } },
  { key: 'middle', label: { zh: '初中 (11–14岁)', en: 'Middle School (11–14)' } },
  { key: 'high', label: { zh: '高中 (15–18岁)', en: 'High School (15–18)' } },
  { key: 'educator', label: { zh: '家长与教师进修', en: 'Parents & Educators' } },
];

export const FORMAT_OPTIONS: Array<{ key: ResourceFormat | 'all'; label: BiText }> = [
  { key: 'all', label: { zh: '全部形式', en: 'All Formats' } },
  { key: 'game', label: { zh: '游戏化探索', en: 'Gamified' } },
  { key: 'hands-on', label: { zh: '动手实验', en: 'Hands-On Lab' } },
  { key: 'course', label: { zh: '系统课程', en: 'Structured Course' } },
  { key: 'guide', label: { zh: '教案与指南', en: 'Guides & Plans' } },
  { key: 'open-source', label: { zh: '开源项目', en: 'Open Source' } },
];

export const CODING_LEVEL_OPTIONS: Array<{ key: CodingLevel; label: BiText }> = [
  { key: 'all', label: { zh: '全部门槛', en: 'All Levels' } },
  { key: 'no-code', label: { zh: '零代码入门', en: 'Code-Free' } },
  { key: 'coding', label: { zh: '含 Python 编程进阶', en: 'Python Coding' } },
];

export const PROVIDER_GROUP_OPTIONS: Array<{ key: ProviderGroup; label: BiText }> = [
  { key: 'all', label: { zh: '全部机构', en: 'All Institutions' } },
  { key: 'university', label: { zh: '哈佛 · MIT · 斯坦福 · 赫尔辛基', en: 'Harvard · MIT · Stanford · Helsinki' } },
  { key: 'google', label: { zh: 'Google / DeepMind', en: 'Google / DeepMind' } },
  { key: 'global-edu', label: { zh: 'Code.org · ML for Kids · AI4K12', en: 'Code.org · ML for Kids · AI4K12' } },
  { key: 'web-tools', label: { zh: '互动学习网站', en: 'Interactive Learning Sites' } },
  { key: 'open-source', label: { zh: '清华 · 港大等开源项目', en: 'Open-Source Projects (Tsinghua, HKU…)' } },
];

const BASE_COURSES: CourseResource[] = [
  {
    id: 'ai-quests',
    title: {
      zh: 'AI Quests（AI 探索任务）',
      en: 'AI Quests',
    },
    provider: {
      zh: 'Google Research × 斯坦福大学学习加速器',
      en: 'Google Research × Stanford Accelerator for Learning',
    },
    url: 'https://research.google/ai-quests/',
    summary: {
      zh: '专为初中生打造的浏览器端游戏化 AI 体验。学生化身谷歌研究员，在真实科研场景中亲历数据收集、偏见排查、模型训练与测试全过程。',
      en: 'A free, code-free browser game for middle schoolers. Students step into the shoes of Google researchers—collecting data, spotting bias, and training models for real-world challenges.',
    },
    ageGroups: ['middle', 'primary'],
    ageLabel: { zh: '11–14 岁（小学高年级可共学）', en: 'Ages 11–14 (co-play for 9–11)' },
    roles: ['student', 'parent', 'teacher'],
    format: 'game',
    formatLabel: { zh: '游戏化探索', en: 'Gamified' },
    costLabel: { zh: '完全免费', en: '100% Free' },
    duration: { zh: '单关约 20–40 分钟', en: '20–40 min per quest' },
    noLoginRequired: true,
    noCodeRequired: true,
    hasLessonPlans: true,
    languageNote: {
      zh: '英文游戏界面，支持浏览器双语对照翻译 + 结尾视频开 CC 中文字幕',
      en: 'English UI; works smoothly with browser bilingual translation & CC subtitles on researcher videos',
    },
    subtitleHowTo: {
      zh: '游玩界面可用 Chrome/Edge 右键翻译或「沉浸式翻译」开启中英对照；每关通关后解锁的谷歌科学家访谈视频，点击播放器 CC 字幕即可开启自动中文或双语字幕。',
      en: 'Use Chrome/Edge page translation or Immersive Translate for dual-language UI text; enable CC auto-translate or a dual-subtitle extension on the end-of-quest researcher videos.',
    },
    accent: 'blue',
    highlights: [
      {
        zh: '完全免注册、不收集学生个人隐私数据，打开浏览器即可直接游玩',
        en: 'Zero sign-up and zero student data collection—playable straight in the browser',
      },
      {
        zh: '三大真实科研关卡：洪水预测（Market Marshes）、早期健康筛查、脑图谱绘制（Polar Peaks）',
        en: 'Real Google science scenarios: Flood Forecasting, Early Health Screening, and Brain Mapping',
      },
      {
        zh: '通关后解锁谷歌真实科学家访谈视频，将游戏与现实科学问题紧密连接',
        en: 'Unlocks behind-the-scenes videos with real Google researchers after each quest',
      },
      {
        zh: '强调「数据决定模型表现」与人类监督意识，避免把 AI 当作黑箱',
        en: 'Teaches data quality, bias detection, and human-in-the-loop responsibility',
      },
    ],
    glossary: [
      { en: 'Training Data', zh: '训练数据', explain: { zh: '用来教 AI 寻找规律的样本资料', en: 'Examples used to teach an AI model patterns' } },
      { en: 'Data Gap / Bias', zh: '数据缺口与偏差', explain: { zh: '样本遗漏某类群体会导致预测失准', en: 'Missing or skewed samples that cause unfair predictions' } },
      { en: 'Prediction', zh: '模型预测', explain: { zh: 'AI 根据已学规律对新情况作出的判断', en: 'An AI model’s forecast on new, unseen inputs' } },
      { en: 'Human Oversight', zh: '人类监督', explain: { zh: '关键决策必须由人类复核而非全交给 AI', en: 'Keeping humans responsible for reviewing AI outputs' } },
    ],
    roleTips: {
      parent: {
        zh: '非常推荐作为周末亲子 AI 第一课，和孩子一起讨论「如果漏掉某类数据，洪水预警会怎样出错」。',
        en: 'A top weekend family activity—discuss together how missing rainfall data affects flood warnings.',
      },
      student: {
        zh: '不需要任何编程基础！就像玩剧情解谜游戏一样，亲手帮虚拟小镇做 AI 决策。',
        en: 'Zero coding needed—play like a story adventure while solving real scientific challenges.',
      },
      teacher: {
        zh: '非常适合信息科技课或科学探究课（1 课时一关），无需学生登录账号，课堂组织成本极低。',
        en: 'Ideal for a single 45-min STEM or CS class with zero student login overhead.',
      },
    },
    requirements: {
      zh: '电脑或平板浏览器即可，无需账号、无需代码基础。',
      en: 'Any desktop or tablet browser; no account or coding experience required.',
    },
    tags: ['洪水预测', '脑科学', '数据偏见', '免登录', '游戏化', 'Flood', 'Bias', 'Stanford'],
  },
  {
    id: 'experience-ai',
    title: {
      zh: 'Experience AI（体验人工智能系统课）',
      en: 'Experience AI',
    },
    provider: {
      zh: 'Google DeepMind × 树莓派基金会（Raspberry Pi Foundation）',
      en: 'Google DeepMind × Raspberry Pi Foundation',
    },
    url: 'https://www.experience-ai.org/',
    summary: {
      zh: '在多个国家课堂使用的青少年 AI 素养课程。提供成套结构化课堂资料，从「机器如何从数据中学习」讲到算法伦理、AI 安全与深度伪造识别。',
      en: 'A flagship global AI literacy curriculum with complete lesson plans, slides, worksheets, and videos covering machine learning, ethics, and AI safety.',
    },
    ageGroups: ['middle', 'high'],
    ageLabel: { zh: '11–14 岁为主（初高中通用）', en: 'Ages 11–14 (adaptable to 15–18)' },
    roles: ['teacher', 'parent', 'student'],
    format: 'course',
    formatLabel: { zh: '系统课程', en: 'Structured Course' },
    costLabel: { zh: '完全免费', en: '100% Free' },
    duration: { zh: '多单元系列课（每节 45–60 分钟）', en: 'Multi-lesson units (45–60 min each)' },
    noLoginRequired: false,
    noCodeRequired: true,
    hasLessonPlans: true,
    languageNote: {
      zh: '英文为主（官网含多语言包），教案采用 CC BY-SA 协议支持合规双语汉化',
      en: 'English + growing localized packs; CC BY-SA license allows legal bilingual translation of lesson materials',
    },
    subtitleHowTo: {
      zh: '配套教学视频托管在 YouTube，可开启 CC 自动中文字幕或用「沉浸式翻译」看双语字幕；教案/PPT 采用 CC BY-SA 协议，老师可合法翻译成中英双语讲义在课堂使用（需署名并保持同协议）。',
      en: 'Course videos support YouTube CC auto-translation & dual-subtitle extensions. Lesson slides and worksheets are CC BY-SA licensed, allowing lawful bilingual classroom adaptation with attribution.',
    },
    accent: 'coral',
    highlights: [
      {
        zh: '包含完整教学包：详细教案、课堂 PPT、学生任务单与讲解视频',
        en: 'Complete teaching kit: lesson plans, slide decks, worksheets, and explainer videos',
      },
      {
        zh: '专门设立「AI 安全」模块，教青少年识别 AI 虚假信息、深度伪造（Deepfake）与隐私风险',
        en: 'Dedicated AI Safety modules covering misinformation, deepfakes, and safe usage',
      },
      {
        zh: '深入浅出拆解「偏见进，偏见出（Bias in, Bias out）」等核心概念',
        en: 'Clearly explains machine learning workflows and "bias in, bias out"',
      },
      {
        zh: '自带免费教师培训路径，非计算机学科老师也能轻松上手授课',
        en: 'Includes free educator PD so non-CS teachers can teach confidently',
      },
    ],
    glossary: [
      { en: 'Machine Learning', zh: '机器学习', explain: { zh: '让计算机从大量案例中自动总结规则', en: 'Systems that learn patterns from data instead of fixed rules' } },
      { en: 'Algorithmic Bias', zh: '算法偏见', explain: { zh: '训练数据不均衡引发的不公平结果', en: 'Systematic unfairness inherited from skewed training data' } },
      { en: 'Deepfake', zh: '深度伪造', explain: { zh: '用 AI 合成以假乱真的声音或视频', en: 'AI-synthesized realistic audio, images, or video' } },
      { en: 'AI Safety', zh: 'AI 安全素养', explain: { zh: '识别虚假信息、保护隐私并负责任地用 AI', en: 'Spotting misinformation, protecting privacy, and using AI safely' } },
    ],
    roleTips: {
      parent: {
        zh: '如果想给初中孩子做系统的 AI 通识启蒙，可以下载里面的学生任务单和视频，每周共学一个主题。',
        en: 'Download the student worksheets and watch one short explainer video per week together.',
      },
      student: {
        zh: '能帮你真正搞懂机器学习和普通程序的区别，而不只是停留在「会用聊天机器人」。',
        en: 'Helps you understand how ML actually differs from rule-based code—beyond just chatting with bots.',
      },
      teacher: {
        zh: '中小学信息科技课与社团课的「宝藏教案库」，注册免费账号即可打包下载全套 PPT 并按 CC BY-SA 制作双语课件。',
        en: 'A goldmine for school CS/STEM clubs—register free to download slides and adapt bilingual handouts under CC BY-SA.',
      },
    },
    requirements: {
      zh: '下载完整教案需在 Experience AI 官网免费注册账号。',
      en: 'Free account on experience-ai.org required to download full lesson bundles.',
    },
    tags: ['DeepMind', '完整教案', 'AI安全', '算法伦理', '机器学习', 'CC BY-SA', 'Raspberry Pi'],
  },
  {
    id: 'teachable-machine',
    title: {
      zh: 'Teachable Machine（可教机器）',
      en: 'Teachable Machine',
    },
    provider: {
      zh: 'Google Creative Lab',
      en: 'Google Creative Lab',
    },
    url: 'https://teachablemachine.withgoogle.com/',
    summary: {
      zh: '谷歌的经典零代码机器学习实验工具。只需用电脑摄像头、麦克风或上传图片，几分钟就能亲手训练出识别手势、表情、物体或声音的 AI 模型。',
      en: 'Google’s iconic code-free ML studio. Use your webcam, mic, or uploaded files to train custom image, sound, or pose recognition models in minutes.',
    },
    ageGroups: ['primary', 'middle', 'high'],
    ageLabel: { zh: '8–18 岁全年龄段', en: 'All Ages (8–18)' },
    roles: ['student', 'teacher', 'parent'],
    format: 'hands-on',
    formatLabel: { zh: '零代码实验', en: 'Code-Free Lab' },
    costLabel: { zh: '完全免费', en: '100% Free' },
    duration: { zh: '10–30 分钟即可做出作品', en: '10–30 min to build a project' },
    noLoginRequired: true,
    noCodeRequired: true,
    hasLessonPlans: false,
    languageNote: {
      zh: '英文界面极简直观（只有“采集 → 训练 → 预览”三栏），配合浏览器翻译零障碍',
      en: 'Clean visual 3-step UI (Gather → Train → Preview); effortless with browser translation',
    },
    subtitleHowTo: {
      zh: '操作界面文字极少，打开 Chrome/Edge 右键翻译或双语对照插件即可秒懂；官网自带简短演示教程视频，可在 YouTube 上开启中英双语字幕。',
      en: 'Minimal interface text—use Chrome/Edge page translation; official tutorial clips on YouTube support CC bilingual subtitles.',
    },
    accent: 'green',
    highlights: [
      {
        zh: '支持图像（Image）、声音（Audio）、人体姿态（Pose）三类模型训练',
        en: 'Supports Image, Audio, and Body Pose classification projects',
      },
      {
        zh: '模型直接在本地浏览器训练运行，数据无需上传服务器，兼顾安全与流畅度',
        en: 'Trains locally inside the browser so webcam/mic data stays on-device',
      },
      {
        zh: '训练好的模型可导出为 TensorFlow.js 等格式，方便高中生接入网页或科创作品',
        en: 'Exports trained models (TensorFlow.js, etc.) for web apps or science fair prototypes',
      },
      {
        zh: '能直观验证「样本太少、角度单一为何会导致识别错误」，是理解训练数据的绝佳工具',
        en: 'Demonstrates vividly why diverse, balanced training samples matter',
      },
    ],
    glossary: [
      { en: 'Class / Label', zh: '分类标签', explain: { zh: '你希望模型区分的不同类别（如猫/狗）', en: 'Named categories you want the model to distinguish' } },
      { en: 'Sample', zh: '样本数据', explain: { zh: '为每个类别拍摄或上传的多张素材', en: 'Individual photos, clips, or poses added to a class' } },
      { en: 'Confidence Score', zh: '置信度', explain: { zh: 'AI 对判断结果有多大把握的百分比', en: 'Percentage showing how sure the model is about a guess' } },
      { en: 'Export Model', zh: '导出模型', explain: { zh: '把训练好的 AI 打包接到网页或程序里', en: 'Download or host your trained model for real apps' } },
    ],
    roleTips: {
      parent: {
        zh: '可以和孩子一起做「垃圾分类识别器」或「坐姿提醒小助手」，15 分钟就能收获满满成就感。',
        en: 'Build a recycling sorter or posture checker together in 15 minutes for instant excitement.',
      },
      student: {
        zh: '做科创比赛原型或校园展示项目的神器！零代码训练完还能直接导出代码用到自己的网页里。',
        en: 'Great for science fair prototypes—train without code and export directly to your own web project.',
      },
      teacher: {
        zh: '强烈推荐用于课堂现场演示：让学生故意只拍正面照片训练，再侧脸测试，一秒讲透「数据集偏差」。',
        en: 'Live demo idea: train only front-facing photos, then turn sideways to illustrate dataset bias instantly.',
      },
    },
    requirements: {
      zh: '带摄像头/麦克风的电脑浏览器（也可仅上传本地图片），免注册。',
      en: 'Desktop browser with webcam/mic (or image uploads); no account needed.',
    },
    tags: ['零代码', '图像识别', '声音识别', '科创项目', '免登录', 'TensorFlow', 'Webcam'],
  },
  {
    id: 'quick-draw',
    title: {
      zh: 'Quick, Draw!（快速涂鸦 / 猜画小歌原版）',
      en: 'Quick, Draw!',
    },
    provider: {
      zh: 'Google Creative Lab',
      en: 'Google Creative Lab',
    },
    url: 'https://quickdraw.withgoogle.com/',
    summary: {
      zh: '全球很多人玩过的 20 秒 AI 涂鸦小游戏。学生在 20 秒内画出指定物体，神经网络实时猜测你画的是什么，游戏结束后还能查看全球数千万份涂鸦数据集。',
      en: 'A viral 20-second sketching game powered by a neural network. Draw prompts while AI guesses live, then inspect how your sketch compares to millions of global drawings.',
    },
    ageGroups: ['early', 'primary', 'middle'],
    ageLabel: { zh: '5–14 岁（低龄可由家长陪着玩）', en: 'Ages 5–14 (Younger kids with a parent)' },
    roles: ['student', 'parent', 'teacher'],
    format: 'game',
    formatLabel: { zh: '游戏化探索', en: 'Gamified' },
    costLabel: { zh: '完全免费', en: '100% Free' },
    duration: { zh: '5–15 分钟随时玩', en: '5–15 min quick session' },
    noLoginRequired: true,
    noCodeRequired: true,
    hasLessonPlans: false,
    languageNote: {
      zh: '仅涉及简单英文日常名词（如 cat、bicycle），搭配浏览器翻译即可双语学单词',
      en: 'Simple everyday English nouns (cat, bicycle, etc.)—doubles as fun vocabulary practice',
    },
    subtitleHowTo: {
      zh: '每题只有一个英文单词，建议直接用「沉浸式翻译」或让孩子自己查词；也可先开启 Chrome 整页翻译，系统会自动把题目词译成中文。',
      en: 'Each round shows a single noun—use Chrome page translate for Chinese prompts, or keep English on to build vocabulary.',
    },
    accent: 'amber',
    highlights: [
      {
        zh: '每局 6 幅画、每幅仅 20 秒，节奏轻快，瞬间抓住孩子注意力',
        en: 'Fast-paced 6-round game (20 seconds per doodle) that hooks kids immediately',
      },
      {
        zh: '游戏后可点击每幅画查看「AI 为什么猜对/猜错」，以及它把你的画对比了哪些训练样本',
        en: 'Post-game review shows what the AI saw and which dataset sketches matched yours',
      },
      {
        zh: '背后的 5000 万份开源涂鸦数据集，可直观说明「大数据如何训练神经网络」',
        en: 'Backed by 50M+ open sketches illustrating how large datasets train neural nets',
      },
    ],
    glossary: [
      { en: 'Neural Network', zh: '神经网络', explain: { zh: '模仿人脑连接方式识别笔画特征的 AI', en: 'An AI architecture that recognizes patterns in your strokes' } },
      { en: 'Dataset', zh: '数据集', explain: { zh: '全球玩家贡献的 5000 万张涂鸦总集合', en: 'The massive collection of 50M+ drawings used for training' } },
      { en: 'Pattern Recognition', zh: '模式识别', explain: { zh: '从线条形状中找出“像猫耳朵”的特征', en: 'Spotting recurring shapes or stroke sequences across examples' } },
      { en: 'Edge Case', zh: '边缘案例', explain: { zh: '与常见画法完全不同的少见画法', en: 'Unusual drawings that confuse the trained model' } },
    ],
    roleTips: {
      parent: {
        zh: '轻松的 AI 破冰方式，小学低中高年级都能玩，玩完后可以引导孩子点开结果页看 AI 的思考过程。',
        en: 'The easiest family icebreaker—be sure to click each finished doodle to see why the AI guessed right or wrong.',
      },
      student: {
        zh: '试着故意用「反常画法」去考考 AI，看看神经网络在什么情况下会被难倒！',
        en: 'Try drawing an object from an unusual angle to see where the neural network gets stumped!',
      },
      teacher: {
        zh: '非常适合作为 AI 启蒙课前 5 分钟热身互动，顺势引出「模式识别」和「训练数据集」的概念。',
        en: 'Perfect 5-minute classroom warm-up to introduce pattern recognition and training datasets.',
      },
    },
    requirements: {
      zh: '电脑、平板或手机浏览器即可，无需注册登录。',
      en: 'Works on desktop, tablet, or mobile browser; no sign-up needed.',
    },
    tags: ['神经网络', '趣味启蒙', '涂鸦游戏', '免登录', '小学适用', 'Neural Network', 'Doodle'],
  },
  {
    id: 'be-internet-awesome',
    title: {
      zh: 'Be Internet Awesome（网络安全小达人）',
      en: 'Be Internet Awesome',
    },
    provider: {
      zh: 'Google × 网络安全教育专家',
      en: 'Google × Online Safety Experts',
    },
    url: 'https://beinternetawesome.withgoogle.com/',
    summary: {
      zh: '谷歌面向青少年的数字公民与网络安全项目，现已融入基础 AI 安全素养内容。通过 3D 冒险游戏 Interland 与家庭/课堂指南，帮孩子安全探索 AI 时代的网络世界。',
      en: 'Google’s flagship digital citizenship program—now including foundational AI safety literacy—featuring the Interland game plus family and classroom guides.',
    },
    ageGroups: ['primary', 'middle'],
    ageLabel: { zh: '7–13 岁（小学及初一）', en: 'Ages 7–13 (Primary & Grade 7)' },
    roles: ['parent', 'teacher', 'student'],
    format: 'guide',
    formatLabel: { zh: '教案与指南', en: 'Guides & Plans' },
    costLabel: { zh: '完全免费', en: '100% Free' },
    duration: { zh: '游戏约 30 分钟 + 配套主题讨论', en: '~30 min game + guided discussions' },
    noLoginRequired: true,
    noCodeRequired: true,
    hasLessonPlans: true,
    hasChineseSupport: true,
    languageNote: {
      zh: '官方支持多语言切换（含中文页面与可翻译 PDF 家庭指南）',
      en: 'Multilingual site support with downloadable family & educator guides',
    },
    subtitleHowTo: {
      zh: '在官网顶部或页脚语言菜单可直接切换多语言版本；若访问英文版 Interland 冒险岛或新版 AI 安全指南 PDF，使用浏览器翻译或沉浸式翻译即可中英对照阅读。',
      en: 'Switch site language from the page footer/menu; for English-only new AI safety PDFs, use browser or Immersive Translate PDF bilingual view.',
    },
    accent: 'blue',
    highlights: [
      {
        zh: '包含 Interland 互动冒险小游戏，用闯关替代说教，孩子更易接受',
        en: 'Includes Interland, an adventure game teaching safety through play instead of lectures',
      },
      {
        zh: '聚焦五大核心素养：谨慎分享、明辨真假、守护隐私、友善沟通、遇险求助，并结合 AI 时代虚假信息辨别',
        en: 'Builds 5 core habits: Smart, Alert, Strong, Kind, and Brave—updated for AI misinformation',
      },
      {
        zh: '提供专门的「家庭公约与对话指南」以及教师课堂活动包',
        en: 'Provides printable Family Pledge conversation guides and classroom activities',
      },
    ],
    glossary: [
      { en: 'Digital Citizenship', zh: '数字公民素养', explain: { zh: '在网络与 AI 世界中安全、负责任地行动', en: 'Acting safely, respectfully, and responsibly online' } },
      { en: 'Phishing / Scam', zh: '网络钓鱼与诈骗', explain: { zh: '伪装成可信来源骗取账号或隐私信息', en: 'Fake messages designed to trick you into sharing private info' } },
      { en: 'Misinformation', zh: '虚假信息', explain: { zh: '包括 AI 生成的假新闻、假图片或谣言', en: 'False or misleading content, including AI-generated fakes' } },
      { en: 'Digital Footprint', zh: '数字足迹', explain: { zh: '上网和向 AI 输入信息后留下的永久记录', en: 'The trail of data you leave behind online' } },
    ],
    roleTips: {
      parent: {
        zh: '在给孩子独立使用手机、平板或 AI 工具之前，强烈建议先一起完成这一套安全必修课。',
        en: 'Complete this safety baseline together before giving kids independent access to phones or AI tools.',
      },
      student: {
        zh: '进入 Interland 冒险岛打败网络黑客和谣言怪兽，测试你的防骗与隐私保护等级。',
        en: 'Explore Interland’s four islands to defeat hackers and phishers while testing your safety score.',
      },
      teacher: {
        zh: '可直接用于班会课、信息安全周主题教学，附带清晰的讨论问题与课堂练习。',
        en: 'Ready-made material for homeroom safety weeks with structured classroom discussion prompts.',
      },
    },
    requirements: {
      zh: '浏览器直接打开 Interland 即可体验，免注册。',
      en: 'Open Interland directly in the browser; no account needed.',
    },
    tags: ['AI安全', '网络安全', '数字公民', '家庭指南', '小学适用', 'Interland', 'Safety'],
  },
  {
    id: 'ai-literacy-hub',
    title: {
      zh: 'Google AI Literacy Hub（谷歌 AI 素养中心）',
      en: 'Google AI Literacy Hub',
    },
    provider: {
      zh: 'Google AI / 教育公益合作生态',
      en: 'Google AI Education Ecosystem',
    },
    url: 'https://ai.google/literacy',
    summary: {
      zh: '谷歌官方的 AI 素养总门户，集中收录了面向学生、家长与教育工作者的指南、系列短课、播客（如《在 AI 时代养育孩子》）以及负责任使用 AI 的框架。',
      en: 'Google’s central portal for AI literacy—curating family guides, podcasts (Raising Kids in the Age of AI), educator micro-modules with ISTE/ASCD, and responsible AI frameworks.',
    },
    ageGroups: ['educator', 'middle', 'high'],
    ageLabel: { zh: '家长、教师及初高中生', en: 'Parents, Educators & Teens' },
    roles: ['parent', 'teacher'],
    format: 'guide',
    formatLabel: { zh: '教案与指南', en: 'Guides & Plans' },
    costLabel: { zh: '完全免费', en: '100% Free' },
    duration: { zh: '按主题随时查阅', en: 'Self-paced reference hub' },
    noLoginRequired: true,
    noCodeRequired: true,
    hasLessonPlans: true,
    languageNote: {
      zh: '英文门户，非常适合配合「沉浸式翻译」双语对照精读指南与播客简介',
      en: 'English portal; pairs seamlessly with bilingual browser translation for reading guides',
    },
    subtitleHowTo: {
      zh: '文章和政策指南建议用「沉浸式翻译」双语对照模式阅读；页面内嵌的家庭播客与 YouTube 系列讲座均支持开启 CC 中文字幕或双语字幕插件。',
      en: 'Use Immersive Translate for dual-language articles; embedded YouTube talks and educator videos support CC auto-translated or dual subtitles.',
    },
    accent: 'blue',
    highlights: [
      {
        zh: '官方一站式汇总，持续更新谷歌最新发布的教育 AI 合作项目与政策指南',
        en: 'Continuously updated official directory of Google’s K-12 AI literacy initiatives',
      },
      {
        zh: '包含面向家长的《Raising kids in the age of AI》等家庭养育讨论资源',
        en: 'Features parent-focused series like "Raising kids in the age of AI"',
      },
      {
        zh: '整合与 ISTE、ASCD 等国际教育权威机构联合推出的教师 AI 素养微模块',
        en: 'Includes flexible educator training developed with ISTE and ASCD',
      },
    ],
    glossary: [
      { en: 'AI Literacy', zh: 'AI 素养', explain: { zh: '理解、评估并负责任地使用 AI 的综合能力', en: 'Understanding, evaluating, and using AI responsibly' } },
      { en: 'Responsible AI', zh: '负责任的 AI', explain: { zh: '确保 AI 安全、公平、透明且保护隐私', en: 'Principles ensuring AI is safe, fair, and transparent' } },
      { en: 'Critical Thinking', zh: '批判性思维', explain: { zh: '不盲信 AI 答案，懂得核查信息来源', en: 'Questioning and fact-checking AI outputs rather than trusting blindly' } },
      { en: 'Academic Integrity', zh: '学术诚信', explain: { zh: '用 AI 辅助思考而非直接抄袭代写作业', en: 'Using AI to support learning rather than replace your own work' } },
    ],
    roleTips: {
      parent: {
        zh: '适合想系统了解「AI 时代该如何设定家庭规则、如何帮孩子善用而不依赖 AI」的家长阅读。',
        en: 'Best resource for setting healthy household AI norms so kids use AI to learn—not shortcut.',
      },
      student: {
        zh: '可以从这里快速发现谷歌最新推出的学生竞赛、学习活动与官方指南。',
        en: 'Check here to discover new Google student AI challenges and study resources.',
      },
      teacher: {
        zh: '学校教研组制定校本 AI 教学规范、开展教师培训时的权威参考资料库。',
        en: 'An authoritative reference for school departments drafting AI classroom policies and PD.',
      },
    },
    requirements: {
      zh: '公开网页，免注册浏览。',
      en: 'Public web portal; no login required.',
    },
    tags: ['官方总入口', '家庭教育', 'AI伦理', 'ISTE', '教育指南', 'Literacy'],
  },
  {
    id: 'ai-for-educators',
    title: {
      zh: 'Generative AI for Educators（教师生成式 AI 实用课）',
      en: 'Generative AI for Educators with Gemini',
    },
    provider: {
      zh: 'Grow with Google × MIT RAISE（麻省理工学院）',
      en: 'Grow with Google × MIT RAISE',
    },
    url: 'https://grow.google/ai-for-educators',
    summary: {
      zh: '谷歌与麻省理工学院 MIT RAISE 联合为中小学教师打造的 2 小时免费自定进度课程。聚焦真实教学场景，手把手教老师用生成式 AI 减负提效与因材施教。',
      en: 'A free 2-hour self-paced course built with MIT RAISE helping K-12 teachers save time on lesson planning, differentiate instruction, and design creative activities.',
    },
    ageGroups: ['educator'],
    ageLabel: { zh: '中小学各学科教师（零基础可学）', en: 'K-12 Teachers (All Subjects)' },
    roles: ['teacher'],
    format: 'course',
    formatLabel: { zh: '系统课程', en: 'Structured Course' },
    costLabel: { zh: '完全免费（完成可领证书）', en: 'Free + Certificate' },
    duration: { zh: '约 2 小时自定进度', en: '~2 hours self-paced' },
    noLoginRequired: false,
    noCodeRequired: true,
    hasLessonPlans: true,
    languageNote: {
      zh: '英文视频与图文课程，支持双语字幕插件 + 网页对照翻译',
      en: 'English video & reading modules; works smoothly with dual-subtitle extensions',
    },
    subtitleHowTo: {
      zh: '课程内的讲解视频均有清晰英文字幕，推荐在 Chrome/Edge 搭配「沉浸式翻译」同时翻译网页文字与视频双语字幕，2 小时即可轻松学完拿证。',
      en: 'All course videos carry accurate English captions—enable Immersive Translate in Chrome/Edge to get both bilingual page text and dual video subtitles.',
    },
    accent: 'coral',
    highlights: [
      {
        zh: '针对真实教务痛点：撰写教案、生成分层阅读材料、设计课堂测验、优化家校沟通文案',
        en: 'Practical workflows: drafting lessons, differentiating reading levels, creating quizzes, and parent emails',
      },
      {
        zh: '所有提示词（Prompt）方法论通用，学完不仅可用于 Gemini，同样适用于国内各类大模型工具',
        en: 'Prompt frameworks transfer seamlessly to Gemini as well as any domestic Chinese AI assistant',
      },
      {
        zh: '强调教学中的隐私保护与学术诚信评估，完成课程可获得官方结业证书',
        en: 'Covers student privacy & assessment integrity, awarding a shareable certificate upon completion',
      },
    ],
    glossary: [
      { en: 'Generative AI', zh: '生成式人工智能', explain: { zh: '能创作教案、文本、题目与图片的新一代 AI', en: 'AI capable of creating text, quizzes, lessons, and media' } },
      { en: 'Differentiation', zh: '分层教学 / 因材施教', explain: { zh: '针对不同水平学生生成不同难度的学习材料', en: 'Tailoring reading levels or tasks to diverse learners' } },
      { en: 'Prompt Iteration', zh: '提示词迭代', explain: { zh: '通过追问和补充上下文逐步打磨出好教案', en: 'Refining prompts step by step to improve AI output quality' } },
      { en: 'Hallucination', zh: 'AI 幻觉', explain: { zh: 'AI 自信地编造错误事实，教师必须审校', en: 'Plausible-sounding but factually inaccurate AI responses' } },
    ],
    roleTips: {
      parent: {
        zh: '在家辅导孩子学习、需要自己出分层练习题或整理学习提纲的家长，也可以参考里面的提问框架。',
        en: 'Parents who create home study plans or practice quizzes can also reuse its prompt techniques.',
      },
      student: {
        zh: '此课程主要面向教师，学生建议优先查看 Grow with Google 学生指南。',
        en: 'Designed for teachers—students should start with Grow with Google AI for Students instead.',
      },
      teacher: {
        zh: '性价比极高的 2 小时进修课！由 MIT 教育专家联合打磨，能立刻把备课与出题效率提升一个台阶。',
        en: 'High-impact 2-hour PD co-designed with MIT—immediately upgrades lesson prep and differentiation.',
      },
    },
    requirements: {
      zh: '需要谷歌账号免费登录学习，无需任何技术背景。',
      en: 'Free Google account to enroll; zero prior AI experience required.',
    },
    tags: ['MIT合作', '教师备课', '分层教学', '免费证书', '提示词', 'Educators', 'Gemini'],
  },
  {
    id: 'grow-with-google-ai',
    title: {
      zh: 'Grow with Google AI 专区（学生学习指南 & AI 基础课）',
      en: 'Grow with Google AI (Students & Essentials)',
    },
    provider: {
      zh: 'Grow with Google',
      en: 'Grow with Google',
    },
    url: 'https://grow.google/ai/',
    summary: {
      zh: '涵盖面向高中生与大学生的 AI 学习指南（如何用 Gemini 和 NotebookLM 读长文、理清论文思路、准备考试），以及广受欢迎的 Google AI Essentials 系统课入口。',
      en: 'Includes AI for Students study guides (using Gemini & NotebookLM for research and exam prep) plus the popular Google AI Essentials course on Coursera.',
    },
    ageGroups: ['high', 'educator'],
    ageLabel: { zh: '15–18 岁高中生及大学生', en: 'High School (15–18) & College' },
    roles: ['student', 'parent', 'teacher'],
    format: 'course',
    formatLabel: { zh: '系统课程', en: 'Structured Course' },
    costLabel: { zh: '指南免费 / 认证课可申助学金', en: 'Free Guides / Cert Aid Available' },
    duration: { zh: '指南 30 分钟 / Essentials 约 10 小时', en: '30 min guides / ~10 hr course' },
    noLoginRequired: false,
    noCodeRequired: true,
    hasLessonPlans: false,
    hasChineseSupport: true,
    languageNote: {
      zh: 'Coursera 端 Google AI Essentials 自带官方简体中文字幕，学习指南支持网页双语翻译',
      en: 'Google AI Essentials on Coursera offers Chinese subtitles; web guides work with bilingual translation',
    },
    subtitleHowTo: {
      zh: '在 Coursera 学习 Google AI Essentials 时，直接点击视频右下角字幕按钮即可切换「中文（简体）」，也可装双语字幕插件同时练英语；学生指南网页开启双语翻译即可。',
      en: 'Select Simplified Chinese directly in the Coursera video caption menu (or enable a dual-subtitle plugin to view English + Chinese together).',
    },
    accent: 'green',
    highlights: [
      {
        zh: '教学生把 AI 当作「苏格拉底式私教」而非代写工具，覆盖阅读总结、研究构思与写作润色',
        en: 'Shows how to use AI as a Socratic study buddy for summarizing, brainstorming, and revision',
      },
      {
        zh: 'Google AI Essentials 系统教授提示词工程、日常效率提升与 AI 局限性识别',
        en: 'Google AI Essentials teaches structured prompting, productivity workflows, and spotting AI limits',
      },
      {
        zh: '适合想提前掌握数字化学习工具的高中生',
        en: 'Great for college-bound teens preparing for academic research and digital workflows',
      },
    ],
    glossary: [
      { en: 'Prompt Engineering', zh: '提示词工程', explain: { zh: '用清晰角色、背景与约束向 AI 精准提问', en: 'Structuring role, context, and constraints for better AI outputs' } },
      { en: 'Study Buddy', zh: 'AI 伴学私教', explain: { zh: '让 AI 出题考你、拆解错题而非替你写作业', en: 'Using AI to quiz you and clarify concepts instead of doing homework' } },
      { en: 'NotebookLM', zh: 'AI 笔记研究助手', explain: { zh: '基于你上传的课本与资料精准问答和梳理重点', en: 'Google’s source-grounded AI research & study notebook' } },
      { en: 'Fact-Checking', zh: '事实核查', explain: { zh: '交叉验证 AI 给出的引用、年份与数据', en: 'Verifying citations, dates, and claims produced by AI' } },
    ],
    roleTips: {
      parent: {
        zh: '与其严防死守不让高中孩子碰 AI，不如引导他们学习官方「负责任用 AI 学习」的方法，把工具变成提分助力。',
        en: 'Instead of banning AI outright, guide teens toward Google’s responsible study methods.',
      },
      student: {
        zh: '重点看里面的提问技巧和 NotebookLM 学习法，用来整理历史/生物笔记或精读英文文献非常高效。',
        en: 'Focus on the Socratic prompting templates and NotebookLM workflows for heavy reading subjects.',
      },
      teacher: {
        zh: '可借鉴其中的学生使用规范，帮助班级建立「哪些环节允许 AI 辅助、哪些必须独立完成」的清晰边界。',
        en: 'Use its student guidelines to define clear classroom rules on ethical AI assistance.',
      },
    },
    requirements: {
      zh: '查阅学习指南免门槛；报读 Coursera 认证课需注册账号。',
      en: 'Student guides are open access; Coursera certificate track requires a Coursera account.',
    },
    tags: ['高中生', 'NotebookLM', '提示词技巧', '学习效率', 'Gemini', 'Coursera', '中文字幕'],
  },
  {
    id: 'google-skills-genai',
    title: {
      zh: 'Google Cloud 生成式 AI 入门路径',
      en: 'Intro to Generative AI Learning Path',
    },
    provider: {
      zh: 'Google Cloud（Google Skills）',
      en: 'Google Cloud (Google Skills)',
    },
    url: 'https://www.skills.google/',
    summary: {
      zh: '谷歌云官方推出的零基础生成式 AI 微课程路径，包含《生成式 AI 导论》《大语言模型导论》《负责任的 AI》等短课，学完测验可获得谷歌官方数字技能徽章。',
      en: 'Free micro-learning modules covering Introduction to Generative AI, Large Language Models, and Responsible AI—with official Google Cloud digital skill badges.',
    },
    ageGroups: ['high', 'educator'],
    ageLabel: { zh: '15–18 岁高中生（偏理工/计算机兴趣）', en: 'High School (15–18, CS / STEM)' },
    roles: ['student', 'teacher'],
    format: 'course',
    formatLabel: { zh: '系统课程', en: 'Structured Course' },
    costLabel: { zh: '入门微课程免费', en: 'Free Micro-Courses' },
    duration: { zh: '每节微课约 45 分钟', en: '~45 min per module' },
    noLoginRequired: false,
    noCodeRequired: true,
    hasLessonPlans: false,
    languageNote: {
      zh: '英文原声讲解，平台与 Coursera 同步提供字幕及多语言学习支持',
      en: 'English narration with captions; also available via Coursera with Chinese subtitle support',
    },
    subtitleHowTo: {
      zh: '在 Google Skills 平台观看视频时可打开英文字幕并搭配「沉浸式翻译」双语字幕；如果想直接看官方简体中文字幕，也可在 Coursera 搜索同名课程《Introduction to Generative AI》免费旁听。',
      en: 'Use dual-subtitle extensions on Google Skills, or search the same "Introduction to Generative AI" course on Coursera for built-in Chinese subtitles.',
    },
    accent: 'green',
    highlights: [
      {
        zh: '短平快的微课结构，每节课约 45 分钟，包含概念讲解、延伸阅读和随堂测验',
        en: 'Bite-sized 45-minute modules combining crisp explainer videos, readings, and quizzes',
      },
      {
        zh: '清晰梳理生成式 AI 与传统机器学习的区别、大语言模型（LLM）原理及企业级应用',
        en: 'Demystifies GenAI vs. traditional ML, Large Language Models, and responsible deployment',
      },
      {
        zh: '完成后可获得公开可验证的 Google Cloud 数字徽章，适合丰富高中生个人履历或科创档案',
        en: 'Awards publicly verifiable Google Cloud badges great for student STEM portfolios',
      },
    ],
    glossary: [
      { en: 'Large Language Model (LLM)', zh: '大语言模型', explain: { zh: '经海量文本训练、能理解与生成语言的模型', en: 'Deep learning models trained on vast text to understand and generate language' } },
      { en: 'Foundation Model', zh: '基础大模型', explain: { zh: '可微调适配多种下游任务的通用大模型', en: 'Large general-purpose models adaptable to many tasks' } },
      { en: 'Supervised Learning', zh: '监督学习', explain: { zh: '用带标准答案的数据训练传统预测模型', en: 'Training models using labeled input-output examples' } },
      { en: 'Skill Badge', zh: '官方技能徽章', explain: { zh: '通过考核后由谷歌云颁发的可验证数字凭证', en: 'A verifiable digital credential issued after passing course quizzes' } },
    ],
    roleTips: {
      parent: {
        zh: '如果高中孩子计划报考计算机、人工智能或数据科学专业，这是零成本试水的优质官方入门课。',
        en: 'An ideal zero-cost preview if your teen is considering CS, AI, or data science majors.',
      },
      student: {
        zh: '在 Google Skills 搜索 “Introduction to Generative AI” 即可免费开课，一个周末就能拿下第一枚谷歌徽章。',
        en: 'Search "Introduction to Generative AI" on Google Skills—you can earn your first badge in one weekend.',
      },
      teacher: {
        zh: '适合作为高中信息技术选修课或科技特长生社团的延伸拓展课程。',
        en: 'Works well as an enrichment track for high school CS electives and tech clubs.',
      },
    },
    requirements: {
      zh: '需使用谷歌账号登录 Google Skills 平台，具备高中基础英语阅读能力更佳。',
      en: 'Google account required on Google Skills; comfortable with high school English or bilingual captions.',
    },
    tags: ['生成式AI', '大语言模型', '官方徽章', '高中进阶', 'Google Cloud', 'LLM', 'Badge'],
  },
  {
    id: 'gemini-cert-students',
    title: {
      zh: 'Gemini Certification for Students（K-12 学生 Gemini 认证课）',
      en: 'Gemini Certification for Students (K-12)',
    },
    provider: {
      zh: 'Google for Education',
      en: 'Google for Education',
    },
    url: 'https://educertifications.google/',
    summary: {
      zh: '谷歌教育专门面向 K-12 学生推出的官方 AI 学习与认证项目，系统讲解 AI 工作原理、如何安全负责任地使用 Gemini 辅助学习与高质量提问。',
      en: 'Google for Education’s official K-12 student learning and certification track covering AI fundamentals, practical Gemini workflows, prompting, and digital responsibility.',
    },
    ageGroups: ['middle', 'high'],
    ageLabel: { zh: '13–18 岁初高中生', en: 'Ages 13–18 (Middle & High School)' },
    roles: ['student', 'teacher', 'parent'],
    format: 'course',
    formatLabel: { zh: '系统课程', en: 'Structured Course' },
    costLabel: { zh: '学习免费（含官方认证考核）', en: 'Free Prep + Official Cert' },
    duration: { zh: '约 2–4 小时自定进度', en: '2–4 hours self-paced' },
    noLoginRequired: false,
    noCodeRequired: true,
    hasLessonPlans: true,
    languageNote: {
      zh: '英文课程页面，搭配浏览器双语翻译可顺畅学习与备考',
      en: 'English curriculum portal; works cleanly with browser translation',
    },
    subtitleHowTo: {
      zh: '课程包含图文与互动测验，用 Chrome/Edge 翻译或沉浸式翻译即可对照学习；内置短片支持 CC 字幕与双语字幕扩展。',
      en: 'Interactive reading & quiz modules work with Chrome/Edge page translation; embedded clips support CC and dual-subtitle extensions.',
    },
    accent: 'blue',
    highlights: [
      {
        zh: '专为中学生设计，而非照搬成人职场课，贴合校园阅读、写作与科学探究场景',
        en: 'Built specifically for K-12 learners rather than adapted from corporate courses',
      },
      {
        zh: '重点训练区分“合理 AI 辅助”与“抄袭代写”，帮助青少年建立规范的学术习惯',
        en: 'Emphasizes ethical classroom usage, fact verification, and academic integrity',
      },
      {
        zh: '通过在线考核后可获得 Google for Education 官方学生认证证书',
        en: 'Students can earn an official Google for Education Gemini Student credential',
      },
    ],
    glossary: [
      { en: 'Guided Learning', zh: '引导式学习', explain: { zh: '让 AI 一步步启发思路，而不是直接吐出答案', en: 'Using AI as a step-by-step coach instead of an answer generator' } },
      { en: 'Verification', zh: '交叉核验', explain: { zh: '用权威教材或搜索结果验证 AI 的说法', en: 'Double-checking AI claims against trusted sources' } },
      { en: 'Prompt Clarity', zh: '清晰提示词', explain: { zh: '写明年级、目标与输出格式让回答更贴合需求', en: 'Specifying grade level, goal, and format for better responses' } },
      { en: 'Digital Responsibility', zh: '数字责任感', explain: { zh: '尊重版权、保护个人与同学隐私信息', en: 'Respecting privacy, attribution, and safe online conduct' } },
    ],
    roleTips: {
      parent: {
        zh: '非常适合给初高中孩子做“AI 驾照”考试——考过后再放手让孩子把 AI 用在日常功课里。',
        en: 'Think of it as a "driver’s license for AI" before teens use generative AI independently for schoolwork.',
      },
      student: {
        zh: '既能系统学会高效用 AI 备考，还能顺手拿一张谷歌教育官方学生认证放进综合素质档案。',
        en: 'Learn ethical study workflows while earning an official Google student credential for your portfolio.',
      },
      teacher: {
        zh: '可以在学期初组织全班一起完成该认证学习，统一班级使用 AI 的规则与底线。',
        en: 'Run this at the start of the semester to align the entire class on responsible AI norms.',
      },
    },
    requirements: {
      zh: '需要谷歌账号登录学习与参加在线测评，零编程基础。',
      en: 'Google account required to enroll and take the assessment; no coding needed.',
    },
    tags: ['K-12认证', 'Gemini', '谷歌教育', '初高中', '学术规范', 'Certification'],
  },
  {
    id: 'applied-digital-skills',
    title: {
      zh: 'Google Applied Digital Skills（谷歌应用数字技能课）',
      en: 'Google Applied Digital Skills',
    },
    provider: {
      zh: 'Google for Education（Skillshop）',
      en: 'Google for Education (Skillshop)',
    },
    url: 'https://skillshop.exceedlms.com/catalog/category/11330-applied-digital-skills',
    summary: {
      zh: '面向初高中生的免费视频项目制课程库（现已整合至谷歌教育 Skillshop），提供超 100 小时实战课程，涵盖「探索人工智能」、数据分析、信息甄别与项目协作。',
      en: 'Over 100 hours of free, video-based project lessons for grades 7–12 (hosted on Google Skillshop), including Explore AI, data literacy, research, and digital collaboration.',
    },
    ageGroups: ['middle', 'high'],
    ageLabel: { zh: '12–18 岁（7–12 年级）', en: 'Ages 12–18 (Grades 7–12)' },
    roles: ['teacher', 'student', 'parent'],
    format: 'course',
    formatLabel: { zh: '系统课程', en: 'Structured Course' },
    costLabel: { zh: '完全免费', en: '100% Free' },
    duration: { zh: '单主题 45–90 分钟（可按需选学）', en: '45–90 min per project lesson' },
    noLoginRequired: false,
    noCodeRequired: true,
    hasLessonPlans: true,
    languageNote: {
      zh: '英文视频演示为主，所有视频支持 CC 字幕与双语字幕插件',
      en: 'Video-guided project lessons in English; supports CC and dual-subtitle extensions',
    },
    subtitleHowTo: {
      zh: '每节课拆分成 2–4 分钟的短视频步骤，非常适合开启双语字幕插件边看边跟着实操，不用担心长视频听不懂。',
      en: 'Each lesson is broken into short 2–4 minute video clips—enable dual subtitles to follow along step by step.',
    },
    accent: 'blue',
    highlights: [
      {
        zh: '纯项目制（Project-Based）学习，每节课学生都能产出真实的文档、图表或演示作品',
        en: 'Hands-on project-based lessons where students finish with a tangible digital artifact',
      },
      {
        zh: '内含“Explore AI / 识别网络真假信息 / 用电子表格做数据分析”等贴近学科的专题课',
        en: 'Covers practical AI exploration, media credibility checks, and spreadsheet data analysis',
      },
      {
        zh: '附带清晰的教学大纲与评价标准（Rubrics），老师可直接嵌入信息科技课',
        en: 'Includes structured teacher lesson plans and grading rubrics ready for class',
      },
    ],
    glossary: [
      { en: 'Project-Based Learning', zh: '项目制学习', explain: { zh: '围绕真实任务边做边学，最后交付完整作品', en: 'Learning by completing a real-world project from start to finish' } },
      { en: 'Data Literacy', zh: '数据素养', explain: { zh: '会收集、清洗、可视化并解读表格数据', en: 'Ability to collect, visualize, and interpret structured data' } },
      { en: 'Source Credibility', zh: '信源可信度', explain: { zh: '判断网页和 AI 引用资料是否真实可靠', en: 'Evaluating whether online or AI-cited sources are trustworthy' } },
      { en: 'Rubric', zh: '评分量规', explain: { zh: '老师用来透明评估学生作品质量的指标表', en: 'Clear criteria used by teachers to grade student projects' } },
    ],
    roleTips: {
      parent: {
        zh: '适合寒暑假让初高中孩子挑 2–3 个感兴趣的项目完成，锻炼信息检索、做表与汇报的硬核通用技能。',
        en: 'Pick 2–3 mini projects over school breaks to build lasting research, spreadsheet, and AI literacy skills.',
      },
      student: {
        zh: '每步视频都只有两三分钟，跟着动手做完就能掌握一整套实用的数字化学习工具。',
        en: 'Short step-by-step clips make it easy to finish a full project in a single afternoon.',
      },
      teacher: {
        zh: '已按课时拆好教学步骤和评价量表，几乎零备课即可在初高中信息科技或综合实践课上使用。',
        en: 'Pre-packaged pacing guides and rubrics make classroom adoption nearly plug-and-play.',
      },
    },
    requirements: {
      zh: '电脑浏览器 + 免费谷歌账号登录 Skillshop 即可选课，零代码。',
      en: 'Desktop browser and free Google account on Skillshop; zero coding needed.',
    },
    tags: ['项目制学习', '数字素养', '数据分析', '课堂教案', 'Skillshop', 'Applied Digital Skills'],
  },
  {
    id: 'arts-culture-ai-experiments',
    title: {
      zh: 'Google Arts & Culture AI 实验（含 Say What You See）',
      en: 'Google Arts & Culture AI Experiments (Say What You See)',
    },
    provider: {
      zh: 'Google Arts & Culture / Experiments with Google',
      en: 'Google Arts & Culture Lab',
    },
    url: 'https://artsandculture.google.com/',
    summary: {
      zh: '谷歌艺术与文化实验室打造的趣味 AI 互动实验集合。其中爆火的「Say What You See」让学生看 AI 生成的画作反向写提示词，在闯关中练就精准描述与提示词思维。',
      en: 'Playful creative AI experiments from Google Arts & Culture—including "Say What You See," where players study an AI image and write prompts to recreate it.',
    },
    ageGroups: ['primary', 'middle', 'high'],
    ageLabel: { zh: '8–16 岁（全年龄段趣味体验）', en: 'Ages 8–16 (All Ages)' },
    roles: ['student', 'parent', 'teacher'],
    format: 'game',
    formatLabel: { zh: '游戏化探索', en: 'Gamified' },
    costLabel: { zh: '完全免费', en: '100% Free' },
    duration: { zh: '10–20 分钟趣味闯关', en: '10–20 min per session' },
    noLoginRequired: true,
    noCodeRequired: true,
    hasLessonPlans: false,
    languageNote: {
      zh: '英文艺术与画面描述词汇，既练 AI 提示词又练英文看图写作',
      en: 'English descriptive prompts—great for combining visual prompting with English writing',
    },
    subtitleHowTo: {
      zh: '在官网搜索 “Say What You See” 或 “Play” 频道即可直接进入；界面配合浏览器翻译即可看懂提示，建议保留英文输入框顺便锻炼英文形容词表达。',
      en: 'Open the Play / Experiments tab on artsandculture.google.com and launch "Say What You See"; use browser translation for menus while practicing English descriptions.',
    },
    accent: 'amber',
    highlights: [
      {
        zh: '完全免注册、零代码，把枯燥的「提示词工程」变成好玩的闯关看图游戏',
        en: 'Turns prompt engineering into an engaging visual guessing challenge—no login required',
      },
      {
        zh: '系统会给你的提示词打相似度分数，并拆解“主体、画风、构图、色彩”四个描述维度',
        en: 'Scores visual similarity and teaches subject, medium, style, and composition details',
      },
      {
        zh: '同站还有 Blob Opera（机器学习声乐合成）等跨学科艺术 AI 互动小实验',
        en: 'Also hosts cross-disciplinary AI experiments like Blob Opera (ML music synthesis)',
      },
    ],
    glossary: [
      { en: 'Image Prompt', zh: '文生图提示词', explain: { zh: '用文字精确描述画面主体、光线和艺术风格', en: 'Text describing subject, lighting, and art style for image AI' } },
      { en: 'Art Medium', zh: '艺术媒介/画风', explain: { zh: '如水彩、油画、折纸、像素风等视觉风格词', en: 'Visual style such as watercolor, oil painting, or origami' } },
      { en: 'Similarity Score', zh: '相似度评分', explain: { zh: 'AI 评估你生成的图与目标原图有多接近', en: 'How closely your AI-generated image matches the target' } },
      { en: 'Creative AI', zh: '创意人工智能', explain: { zh: '将 AI 用于绘画、音乐与跨学科艺术创作', en: 'Applying AI to visual art, music, and creative expression' } },
    ],
    roleTips: {
      parent: {
        zh: '美术、英语和 AI 启蒙三合一！非常适合和孩子比赛看谁写的提示词还原度更高。',
        en: 'Combines art, English vocabulary, and prompting—compete with your child to beat the match score!',
      },
      student: {
        zh: '玩几关 Say What You See，你马上就能摸清“为什么别人用 AI 画图比我好看”的秘诀。',
        en: 'A few rounds immediately teach you why specific, structured prompts produce far better AI images.',
      },
      teacher: {
        zh: '可用于语文描写课、英语看图说话或美术跨学科融合课，课堂气氛极佳。',
        en: 'A hit for cross-curricular English descriptive writing, art, or media literacy lessons.',
      },
    },
    requirements: {
      zh: '电脑或平板浏览器直开，无需登录注册。',
      en: 'Any desktop or tablet browser; no account needed.',
    },
    tags: ['文生图', '提示词游戏', '艺术启蒙', '免登录', 'Say What You See', 'Arts & Culture'],
  },
  {
    id: 'ml-crash-course',
    title: {
      zh: 'Machine Learning Crash Course（谷歌机器学习速成课）',
      en: 'Machine Learning Crash Course (MLCC)',
    },
    provider: {
      zh: 'Google Developers（谷歌开发者官方）',
      en: 'Google Developers',
    },
    url: 'https://developers.google.com/machine-learning/crash-course',
    summary: {
      zh: '谷歌的免费机器学习实战课（已全面更新加入大语言模型模块）。结合动态交互可视化图表、测验与 Google Colab Python 编程练习，适合偏理工的高中进阶生。',
      en: 'Google’s acclaimed 100% free technical introduction to ML and LLMs, featuring animated explanations, interactive visualizations, quizzes, and Python exercises in Google Colab.',
    },
    ageGroups: ['high', 'educator'],
    ageLabel: { zh: '16–18 岁高中进阶 / 竞赛生', en: 'Ages 16–18 (Advanced High School / STEM)' },
    roles: ['student', 'teacher'],
    format: 'hands-on',
    formatLabel: { zh: '动手实验', en: 'Hands-On Lab' },
    costLabel: { zh: '完全免费（含徽章）', en: '100% Free + Badges' },
    duration: { zh: '约 15 小时自定进度', en: '~15 hours self-paced' },
    noLoginRequired: true,
    noCodeRequired: false,
    hasLessonPlans: false,
    hasChineseSupport: true,
    languageNote: {
      zh: '官网本身自带官方简体中文切换（右上角语言选择）！部分视频配双语字幕更佳',
      en: 'Official site supports built-in Simplified Chinese toggle! Pair videos with bilingual captions',
    },
    subtitleHowTo: {
      zh: '惊喜亮点：Google Developers 页面右上角可直接切换「简体中文」阅读全部官方中文教材；内嵌的 YouTube 概念讲解视频开启 CC 中文字幕或双语字幕插件即可。',
      en: 'Built-in bonus: switch the Google Developers page selector to Simplified Chinese for official translated readings, and turn on CC/dual subtitles for explainer videos.',
    },
    accent: 'green',
    highlights: [
      {
        zh: '支持官网原版「简体中文」教材界面，极少见的中文官方高质量硬核 AI 课',
        en: 'Offers official Simplified Chinese text alongside interactive visual playgrounds',
      },
      {
        zh: '从线性回归、分类、神经网络、嵌入（Embeddings）一路讲到大语言模型（LLM）原理',
        en: 'Covers regression, classification, neural nets, embeddings, and modern LLMs',
      },
      {
        zh: '直接在免费 Google Colab 运行 Python（NumPy / Pandas / Keras）代码，无需本地配环境',
        en: 'Hands-on Python labs run right in Google Colab with zero local setup',
      },
    ],
    glossary: [
      { en: 'Gradient Descent', zh: '梯度下降', explain: { zh: '模型不断调整参数以降低预测误差的核心算法', en: 'Optimization method that tweaks parameters to minimize loss' } },
      { en: 'Overfitting', zh: '过拟合', explain: { zh: '模型死记硬背训练题，遇到新考题反而考砸', en: 'Memorizing training examples instead of generalizing to new data' } },
      { en: 'Embedding', zh: '向量嵌入', explain: { zh: '把文字或图片转化为计算机可计算的数字坐标', en: 'Dense numeric vectors capturing semantic meaning' } },
      { en: 'Google Colab', zh: '云端 Python 笔记本', explain: { zh: '打开网页就能免费写并运行机器学习代码的工具', en: 'Browser-based hosted Jupyter notebook for Python ML labs' } },
    ],
    roleTips: {
      parent: {
        zh: '如果高中孩子数学和 Python 基础不错、未来想读 AI/计算机专业，这门免费官方课含金量远超多数高价培训班。',
        en: 'For teens strong in math and Python considering CS/AI majors, this free course rivals paid bootcamps.',
      },
      student: {
        zh: '先在右上角切到简体中文看交互动画建立直觉，再跑 Colab 代码，通过 80% 测验还能解锁谷歌开发者徽章！',
        en: 'Play with the interactive loss-curve animations first, then run the Colab Python labs to earn developer badges.',
      },
      teacher: {
        zh: '里面的梯度下降、分类阈值交互小组件非常适合直接投屏给高中选修课学生做可视化演示。',
        en: 'The interactive playgrounds for gradient descent and classification thresholds make superb high school demos.',
      },
    },
    requirements: {
      zh: '建议具备高中代数基础与 Python 入门能力；浏览教材免注册，运行 Colab 需谷歌账号。',
      en: 'Basic algebra and beginner Python recommended; readings need no login, Colab needs a Google account.',
    },
    tags: ['Python', '机器学习', '官方中文', 'Colab', '高中竞赛', 'MLCC', '神经网络'],
  },
  {
    id: 'kaggle-learn-ai',
    title: {
      zh: 'Kaggle Learn & 5 天生成式 AI / 智能体实战营',
      en: 'Kaggle Learn & 5-Day Gen AI / AI Agents Intensives',
    },
    provider: {
      zh: 'Kaggle（Google 旗下数据科学平台）',
      en: 'Kaggle (a Google company)',
    },
    url: 'https://www.kaggle.com/learn',
    summary: {
      zh: '谷歌旗下 AI 实战社区 Kaggle 提供的全免费微课程，包含《AI 伦理》《机器学习入门》《计算机视觉》以及与谷歌工程师联合推出的《5 天生成式 AI / AI Agents 实战指南》。',
      en: 'Free interactive coding micro-courses from Google’s Kaggle—covering Intro to ML, AI Ethics, Computer Vision, and the Google-authored 5-Day Gen AI & AI Agents Intensives.',
    },
    ageGroups: ['high', 'educator'],
    ageLabel: { zh: '15–18 岁高中生（适合编程/科创进阶）', en: 'Ages 15–18 (Coding & STEM Projects)' },
    roles: ['student', 'teacher'],
    format: 'hands-on',
    formatLabel: { zh: '动手实验', en: 'Hands-On Lab' },
    costLabel: { zh: '免费（含免费 GPU 与证书）', en: '100% Free + Free GPU & Certs' },
    duration: { zh: '单门微课 3–5 小时', en: '3–5 hours per micro-course' },
    noLoginRequired: false,
    noCodeRequired: false,
    hasLessonPlans: false,
    languageNote: {
      zh: '英文代码笔记本教程，配合网页翻译即可对照阅读，完成即领免费结业证书',
      en: 'English interactive Notebooks; works smoothly with page translation and awards free certificates',
    },
    subtitleHowTo: {
      zh: '文字教程与代码注释均可用浏览器双语翻译对照学习；5 天生成式 AI / AI Agents 实战营的 YouTube 直播回放可开启 CC 中文字幕或双语字幕插件。',
      en: 'Use bilingual browser translation on Notebook lessons; 5-Day Gen AI / Agents YouTube sessions support CC and dual-subtitle extensions.',
    },
    accent: 'green',
    highlights: [
      {
        zh: '完全在浏览器运行云端代码笔记本，还提供免费 GPU 算力，不用买昂贵显卡',
        en: 'Runs in cloud Notebooks with free GPU quota—no expensive local hardware required',
      },
      {
        zh: '每门微课（如 Python、Intro to ML、Intro to AI Ethics）学完并跑通练习即可免费下载证书',
        en: 'Earn free shareable completion certificates for every finished micro-course',
      },
      {
        zh: '紧跟 2025–2026 前沿：提供谷歌官方 5 天生成式 AI 与 AI Agents / MCP 智能体实战手册',
        en: 'Up-to-date Google-authored 5-Day Gen AI & AI Agents / MCP hands-on codelabs',
      },
    ],
    glossary: [
      { en: 'AI Agent', zh: '人工智能体', explain: { zh: '能自主调用工具、分步规划并完成任务的 AI 系统', en: 'An AI system that plans steps and calls tools autonomously' } },
      { en: 'Jupyter Notebook', zh: '交互式代码笔记本', explain: { zh: '把图文笔记与可运行 Python 代码合二为一的环境', en: 'Interactive document combining prose explanations with live code' } },
      { en: 'Computer Vision', zh: '计算机视觉', explain: { zh: '让程序看懂图像、检测物体与识别特征的技术', en: 'Teaching machines to interpret and classify visual images' } },
      { en: 'MCP (Model Context Protocol)', zh: '模型上下文协议', explain: { zh: '让大模型安全连接外部工具与数据的开放标准', en: 'Open protocol connecting AI models to external tools and data' } },
    ],
    roleTips: {
      parent: {
        zh: '适合对编程已有浓厚兴趣、想做 AI 项目、参加科创比赛的高中生实战练手。',
        en: 'Excellent hands-on training ground for coding-oriented teens entering STEM competitions.',
      },
      student: {
        zh: '推荐路线：先花 5 小时刷完 Python + Intro to ML 拿两张免费证书，再去挑战 5-Day AI Agents 做一个自己的小智能体！',
        en: 'Suggested track: finish Python + Intro to ML for two free certs, then build your own agent with the 5-Day AI Agents guide.',
      },
      teacher: {
        zh: '高中信息社团可直接复用 Kaggle 的自动判题笔记本作为编程实训作业，老师批改零负担。',
        en: 'High school CS clubs can assign Kaggle’s auto-graded Notebooks directly as hands-on labs.',
      },
    },
    requirements: {
      zh: '需注册免费 Kaggle 账号；具备基础英文阅读与初级 Python 兴趣即可起步。',
      en: 'Free Kaggle account required; ideal for beginners starting Python or intermediate teen coders.',
    },
    tags: ['Python', 'AI Agents', 'Kaggle', '免费证书', '科创竞赛', 'MCP', '免费GPU'],
  },
  {
    id: 'prompting-essentials',
    title: {
      zh: 'Google Prompting Essentials（谷歌提示词基础专项课）',
      en: 'Google Prompting Essentials',
    },
    provider: {
      zh: 'Grow with Google（Coursera）',
      en: 'Grow with Google (Coursera)',
    },
    url: 'https://www.coursera.org/learn/prompting-essentials-google',
    summary: {
      zh: '谷歌专家打造的独立提示词工程专项课，用清晰易记的「5 步提示词框架」教大家把 AI 从“回答泛泛”变成真正高效的学习、写作与数据分析搭档。',
      en: 'A focused Google course teaching a repeatable 5-step prompting framework (Task, Context, References, Evaluate, Iterate) for sharper study, writing, and analysis outputs.',
    },
    ageGroups: ['high', 'educator'],
    ageLabel: { zh: '15–18 岁高中生、家长与教师', en: 'High School (15–18), Parents & Educators' },
    roles: ['student', 'parent', 'teacher'],
    format: 'course',
    formatLabel: { zh: '系统课程', en: 'Structured Course' },
    costLabel: { zh: 'Coursera 课程（可申助学金）', en: 'Coursera (Financial Aid Available)' },
    duration: { zh: '约 6–9 小时（4 大模块）', en: '6–9 hours (4 modules)' },
    noLoginRequired: false,
    noCodeRequired: true,
    hasLessonPlans: false,
    hasChineseSupport: true,
    languageNote: {
      zh: 'Coursera 平台支持中文字幕与双语字幕插件，零编程门槛',
      en: 'Hosted on Coursera with multilingual captions and dual-subtitle plugin support',
    },
    subtitleHowTo: {
      zh: '在 Coursera 播放页右下角即可开启中文字幕，同时配合「沉浸式翻译」可看中英双行字幕并把随堂阅读材料一并双语对照。',
      en: 'Enable Chinese captions directly in Coursera’s player menu, or pair with Immersive Translate for dual subtitles and translated readings.',
    },
    accent: 'amber',
    highlights: [
      {
        zh: '独创 5 步万能框架（任务 Task + 背景 Context + 参考 References + 评估 Evaluate + 迭代 Iterate）',
        en: 'Teaches Google’s 5-step framework: Task, Context, References, Evaluate, Iterate',
      },
      {
        zh: '深入讲解「链式提示词（Prompt Chaining）」与多模态提问，学完适用于国内外所有主流大模型',
        en: 'Covers prompt chaining, multimodal inputs, and reusable prompt libraries across any AI tool',
      },
      {
        zh: '专门讲解如何识别和规避 AI 幻觉与偏见，完成后可获谷歌官方认证证书',
        en: 'Includes practical hallucination checks and awards a Google-branded certificate',
      },
    ],
    glossary: [
      { en: '5-Step Framework', zh: '五步提示词法', explain: { zh: '任务、背景、参考范例、评估结果、追问迭代', en: 'Task, Context, References, Evaluate, and Iterate' } },
      { en: 'Prompt Chaining', zh: '链式提示词', explain: { zh: '把复杂大任务拆成环环相扣的多步提问', en: 'Breaking a complex goal into linked sequential prompts' } },
      { en: 'Few-Shot Examples', zh: '少样本参考', explain: { zh: '给 AI 一两个范例，输出风格立刻更精准', en: 'Giving 1–2 examples so AI mirrors your desired style' } },
      { en: 'Multimodal Prompting', zh: '多模态提问', explain: { zh: '同时结合文字、图片、表格或音频向 AI 提问', en: 'Combining text with images, tables, or audio in one prompt' } },
    ],
    roleTips: {
      parent: {
        zh: '家长自己学完这 5 步框架，平时辅导作业、规划研学或处理工作文档效率都会倍增，也能顺便教孩子。',
        en: 'Parents can master this 5-step method in a weekend to boost both home study coaching and daily work.',
      },
      student: {
        zh: '高中生写研究性学习报告、练英语口语/作文批改时，用里面的链式提示词技巧效果立竿见影。',
        en: 'Game-changer for high school research outlines, essay feedback, and exam review.',
      },
      teacher: {
        zh: '和 MIT 教师课完美互补：能把老师日常用的教案、评语和试卷提示词沉淀成一套标准模板库。',
        en: 'Pairs well with Generative AI for Educators to build a reusable department prompt library.',
      },
    },
    requirements: {
      zh: '需注册 Coursera 账号（学生和教师可在线申请官方助学金减免费用），零代码。',
      en: 'Coursera account required (financial aid available for students/teachers); zero coding needed.',
    },
    tags: ['提示词工程', 'Prompting', 'Coursera', '5步框架', '中文字幕', 'Grow with Google'],
  },
  {
    id: 'harvard-common-sense',
    providerGroup: 'university',
    title: {
      zh: '哈佛 × Common Sense AI 素养课（6–12 年级）',
      en: 'Harvard × Common Sense AI Literacy Lessons (Grades 6–12)',
    },
    provider: {
      zh: '哈佛大学教育研究院数字成长中心 × Common Sense Media',
      en: 'Center for Digital Thriving (Harvard GSE) × Common Sense Education',
    },
    url: 'https://www.commonsense.org/education',
    summary: {
      zh: '哈佛大学教育研究院（Center for Digital Thriving）与 Common Sense Media 联合研发的全球明星青少年 AI 素养课。每节仅 20 分钟，重点培养中学生面对 AI 偏见、隐私、AI 陪伴与信息真伪的批判性思维。',
      en: 'Co-developed by Harvard Graduate School of Education’s Center for Digital Thriving and Common Sense Education—bite-sized 20-minute lessons helping grades 6–12 navigate AI bias, privacy, AI companions, and digital well-being.',
    },
    ageGroups: ['middle', 'high'],
    ageLabel: { zh: '11–18 岁（6–12 年级）', en: 'Ages 11–18 (Grades 6–12)' },
    roles: ['teacher', 'parent', 'student'],
    format: 'guide',
    formatLabel: { zh: '教案与指南', en: 'Guides & Plans' },
    costLabel: { zh: '完全免费', en: '100% Free' },
    duration: { zh: '单节 20 分钟短课（成套系列）', en: '20 min per bite-sized lesson' },
    noLoginRequired: false,
    noCodeRequired: true,
    hasLessonPlans: true,
    languageNote: {
      zh: '英文教案、PPT 与家庭对话指南，支持网页双语翻译阅读',
      en: 'English lesson plans, slides & family tips; works cleanly with browser translation',
    },
    subtitleHowTo: {
      zh: '进入 commonsense.org/education 搜索 “AI Literacy Lessons” 即可免费获取全套 PPT 和任务单；课程短片可用浏览器双语字幕插件观看，配套文字指南用网页翻译即可无障碍使用。',
      en: 'Open AI Literacy Lessons on commonsense.org/education (or digitalthriving.gse.harvard.edu); use browser translation for guides and dual-subtitle extensions on lesson clips.',
    },
    accent: 'coral',
    highlights: [
      {
        zh: '哈佛教育心理与青少年数字成长研究团队深度参与，直击“AI 社交陪伴机器人”“隐私泄露”等前沿痛点',
        en: 'Research-backed by Harvard GSE, addressing real teen issues like AI companions, privacy, and mental well-being',
      },
      {
        zh: '极简 20 分钟一课设计，包含可直接投屏的 Slides、讨论问题单和家庭延伸对话卡',
        en: '20-minute modular lessons with ready-to-present slides, handouts, and family discussion guides',
      },
      {
        zh: '完全不考编程，重在培养青少年在 AI 时代的自主判断力（Agency）与数字健康习惯',
        en: 'Focuses on youth agency, critical thinking, and healthy habits—no coding required',
      },
    ],
    glossary: [
      { en: 'Digital Thriving', zh: '数字健康成长', explain: { zh: '在科技与 AI 环境中保持心理健康与自主掌控感', en: 'Growing up healthy, balanced, and empowered in a tech-rich world' } },
      { en: 'Youth Agency', zh: '青少年自主权', explain: { zh: '让孩子主动决定如何使用 AI，而非被算法牵着走', en: 'Empowering teens to make intentional choices rather than passively following AI' } },
      { en: 'AI Companion', zh: 'AI 陪伴聊天机器人', explain: { zh: '模拟人类情感对话的 AI，需理性区分它与真实友谊', en: 'Chatbots designed for emotional conversation—important to distinguish from real friends' } },
      { en: 'Algorithmic Transparency', zh: '算法透明度', explain: { zh: '理解推荐系统和 AI 为什么向你展示特定内容', en: 'Understanding why AI systems recommend or generate specific outputs' } },
    ],
    roleTips: {
      parent: {
        zh: '非常推荐下载里面的家长问答手册，用来和青春期孩子平等讨论“AI 聊天机器人能不能当真朋友”“作业该怎么合理用 AI”。',
        en: 'Use its parent conversation starters to talk openly with teens about AI chatbots, privacy, and homework.',
      },
      student: {
        zh: '帮你一眼看穿 AI 的“套路”和算法推荐机制，做清醒驾驭科技的人，而不是被算法喂养的观众。',
        en: 'Sharpens your radar for AI persuasion, bias, and privacy traps so you stay in control.',
      },
      teacher: {
        zh: '每节只需 20 分钟！非常适合塞进班会课、英语阅读课或信息科技课，无需任何技术背景就能带出高水平讨论。',
        en: 'At just 20 minutes per lesson, these drop effortlessly into homeroom, advisory, or STEM classes.',
      },
    },
    requirements: {
      zh: '免费注册 Common Sense Education 账号即可下载完整 PPT 与 PDF 教案。',
      en: 'Free Common Sense Education educator/family account to download full slides and PDFs.',
    },
    tags: ['哈佛大学', 'Harvard', 'Common Sense Media', 'AI素养', '20分钟短课', '数字健康', '班会教案'],
  },
  {
    id: 'mit-day-of-ai',
    providerGroup: 'university',
    title: {
      zh: 'MIT Day of AI（麻省理工学院「AI 之日」全龄课）',
      en: 'MIT RAISE — Day of AI Curriculum',
    },
    provider: {
      zh: '麻省理工学院 MIT RAISE 实验室',
      en: 'MIT RAISE (Responsible AI for Social Empowerment and Education)',
    },
    url: 'https://dayofai.org/',
    summary: {
      zh: '麻省理工学院面向全球中小学生打造的免费全学段 AI 课程体系，按 5–8 岁、8–11 岁、11–14 岁、14–18 岁精细分层，涵盖零代码互动实验、生成式 AI 与社会影响专题。',
      en: 'MIT’s flagship free K–12 AI curriculum carefully tiered for ages 5–8, 8–11, 11–14, and 14–18—featuring hands-on activities, slides, videos, and ethics discussions.',
    },
    ageGroups: ['early', 'primary', 'middle', 'high'],
    ageLabel: { zh: '5–18 岁（小学到高中全覆盖）', en: 'Ages 5–18 (Full K–12)' },
    roles: ['teacher', 'parent', 'student'],
    format: 'course',
    formatLabel: { zh: '系统课程', en: 'Structured Course' },
    costLabel: { zh: '完全免费（开放许可）', en: '100% Free (Open License)' },
    duration: { zh: '单节 30–60 分钟 / 可组合成整天活动', en: '30–60 min lessons / full-day tracks' },
    noLoginRequired: false,
    noCodeRequired: true,
    hasLessonPlans: true,
    languageNote: {
      zh: '英文课程包为主，开放许可支持学校合规翻译本地化教学',
      en: 'English curriculum packs with open educational licensing for classroom adaptation',
    },
    subtitleHowTo: {
      zh: '官网免费注册即可打包下载 Google Slides 教案与视频链接；视频托管于 YouTube，开启 CC 自动中文字幕或双语字幕插件即可无障碍观看。',
      en: 'Register free on dayofai.org to access slides and YouTube clips (which support CC Chinese & dual-subtitle plugins).',
    },
    accent: 'coral',
    highlights: [
      {
        zh: '全球极少数真正做到从小学低年级（5 岁）一直贯通到高中（18 岁）的名校免费完整课系',
        en: 'Rare university-built curriculum spanning every grade band from age 5 through 18',
      },
      {
        zh: '大量“不插电”游戏与零代码实验，用故事、卡片和生活案例把 AI 原理讲得浅显有趣',
        en: 'Rich mix of unplugged games and code-free web activities using relatable everyday examples',
      },
      {
        zh: '附带完整的教师讲义、逐字教学脚本与全球校园“AI 主题日”活动策划包',
        en: 'Includes step-by-step teacher scripts and turnkey school-wide "Day of AI" event guides',
      },
    ],
    glossary: [
      { en: 'Unplugged Activity', zh: '不插电活动', explain: { zh: '不用电脑，通过卡片游戏和角色扮演理解 AI 算法', en: 'Hands-on games teaching AI concepts without even needing a computer' } },
      { en: 'Decision Tree', zh: '决策树', explain: { zh: '通过一连串“是/否”问题做分类判断的基础算法', en: 'A flowchart-like model making predictions via yes/no questions' } },
      { en: 'Recommender System', zh: '推荐算法', explain: { zh: '短视频和电商猜你喜欢背后的机器学习机制', en: 'AI predicting what videos or products you might click next' } },
      { en: 'Responsible Innovation', zh: '负责任的创新', explain: { zh: '设计 AI 产品时提前思考对社会和弱势群体的影响', en: 'Considering societal fairness and safety when designing AI tools' } },
    ],
    roleTips: {
      parent: {
        zh: '家里有两个不同年龄段孩子？按 8–11 岁或 11–14 岁对应下载一套 MIT 活动包，周末全家一起做“不插电”AI 桌游超好玩。',
        en: 'Pick the exact age band for your child—its unplugged games make fantastic screen-light weekend family learning.',
      },
      student: {
        zh: '你可以跟着 MIT 的模块搞懂抖音/YouTube 推荐算法是怎么留住你的注意力的！',
        en: 'Uncover how real-world recommender algorithms on video apps actually work under the hood.',
      },
      teacher: {
        zh: '如果学校要办“校园科技节”或“AI 体验日”，直接套用 MIT Day of AI 的全套分层教案，省心又系统。',
        en: 'The gold standard for hosting a school-wide AI Day or running an entire semester AI club.',
      },
    },
    requirements: {
      zh: '在 dayofai.org 免费注册账号即可访问全部教案，零编程门槛。',
      en: 'Free registration on dayofai.org to download slides and guides; zero coding needed.',
    },
    tags: ['MIT', '麻省理工', '全学段', '不插电活动', '校园科技节', 'Day of AI', '教案'],
  },
  {
    id: 'stanford-craft',
    providerGroup: 'university',
    title: {
      zh: 'Stanford CRAFT（斯坦福大学高中 AI 素养课）',
      en: 'Stanford CRAFT AI Literacy Curriculum',
    },
    provider: {
      zh: '斯坦福大学教育研究院 × 斯坦福 HAI 研究院',
      en: 'Stanford Graduate School of Education × Stanford HAI',
    },
    url: 'https://craft.stanford.edu/',
    summary: {
      zh: '斯坦福大学与一线高中教师共创的免费 AI 素养资源库（Classroom-Ready Resources About AI For Teaching）。最大亮点是跨学科设计——语文、历史、生物、数学与艺术课都能直接教 AI。',
      en: 'Co-designed by Stanford HAI and high school teachers, CRAFT provides free, classroom-ready AI lessons built to integrate seamlessly across humanities, science, math, and arts.',
    },
    ageGroups: ['high', 'educator'],
    ageLabel: { zh: '14–18 岁高中生及各学科教师', en: 'Ages 14–18 (High School & Teachers)' },
    roles: ['teacher', 'student', 'parent'],
    format: 'guide',
    formatLabel: { zh: '教案与指南', en: 'Guides & Plans' },
    costLabel: { zh: '完全免费', en: '100% Free' },
    duration: { zh: '单课 45–60 分钟（灵活选配）', en: '45–60 min modular lessons' },
    noLoginRequired: true,
    noCodeRequired: true,
    hasLessonPlans: true,
    languageNote: {
      zh: '英文公开网页资源，免登录即可浏览下载，配合浏览器翻译轻松读',
      en: 'Open English web resources with no login wall; easy to pair with browser translation',
    },
    subtitleHowTo: {
      zh: '免注册直接在线查阅全部课件和文本；搭配 Chrome/Edge 网页翻译或沉浸式翻译即可中英对照备课与阅读。',
      en: 'Browse all lesson packets with no login required; use browser bilingual translation for rapid prep.',
    },
    accent: 'coral',
    highlights: [
      {
        zh: '打破“只有信息课才教 AI”的局限，提供历史史料辨真、英语写作评估、生物数据伦理等跨学科精品课',
        en: 'Goes beyond CS class with dedicated AI lessons for history, literature, biology, math, and art',
      },
      {
        zh: '所有资源完全开放免注册查看，下载 Google Docs/Slides 即可按班级情况二次调整',
        en: 'Open-access lesson plans, editable Docs/Slides, and student prompts with zero login barrier',
      },
      {
        zh: '斯坦福以人为本 AI 研究院（HAI）学术背书，兼具思想深度与高中生可理解性',
        en: 'Backed by Stanford HAI research—intellectually rigorous yet accessible for teenagers',
      },
    ],
    glossary: [
      { en: 'Human-Centered AI', zh: '以人为本的 AI', explain: { zh: 'AI 的目标是增强人类智慧与福祉，而非取代人', en: 'Designing AI to augment human judgment and well-being' } },
      { en: 'Interdisciplinary AI', zh: '跨学科 AI 教育', explain: { zh: '把 AI 思考融入文科、理科与艺术等所有学科', en: 'Weaving AI literacy into humanities, sciences, and arts alike' } },
      { en: 'Authorship', zh: '原创署名权', explain: { zh: '在 AI 参与创作时代厘清“谁是作品的真正作者”', en: 'Examining human creativity and credit when AI assists writing or art' } },
      { en: 'Sociotechnical System', zh: '社会技术系统', explain: { zh: 'AI 不只是代码，还和法律、文化及人类选择密不可分', en: 'Viewing AI as a mix of technology, policy, culture, and human decisions' } },
    ],
    roleTips: {
      parent: {
        zh: '如果高中孩子偏文科或对理工编程不感兴趣，斯坦福 CRAFT 能让他们发现 AI 与写作、历史、社会学的迷人交集。',
        en: 'Ideal for humanities-oriented teens to see how AI connects with history, ethics, writing, and society.',
      },
      student: {
        zh: '里面关于“AI 生成艺术算不算原创”“大模型如何影响历史叙事”的议题，用来写高中议论文或研究性学习选题绝佳！',
        en: 'Packed with thought-provoking debate topics for high school essays and research projects.',
      },
      teacher: {
        zh: '语文、历史、政治、英语、生物等非计算机学科老师必藏！免注册直接拿现成教案上跨学科公开课。',
        en: 'A dream resource for non-CS high school teachers looking for turnkey interdisciplinary AI lessons.',
      },
    },
    requirements: {
      zh: '公开网页免登录即可浏览与下载，零代码基础。',
      en: 'Open web access with no account or coding needed.',
    },
    tags: ['斯坦福', 'Stanford HAI', '跨学科', '高中AI素养', '免登录', '公开课教案'],
  },
  {
    id: 'code-org-ai',
    providerGroup: 'global-edu',
    title: {
      zh: 'Code.org AI 课程与「海洋 AI（AI for Oceans）」',
      en: 'Code.org AI Curriculum & AI for Oceans',
    },
    provider: {
      zh: 'Code.org（K-12 编程教育公益组织）',
      en: 'Code.org',
    },
    url: 'https://code.org/ai',
    summary: {
      zh: '很受中小学生欢迎的免费 AI 启蒙平台。明星互动关卡「海洋 AI（AI for Oceans）」让孩子通过给海洋生物与垃圾分类亲手训练机器学习机器人，且官方原生自带简体中文！',
      en: 'A popular free K–12 AI learning platform—featuring "AI for Oceans" (with official Simplified Chinese UI), the "How AI Works" video series, and middle/high school AI units.',
    },
    ageGroups: ['primary', 'middle', 'high'],
    ageLabel: { zh: '8–18 岁（小学到高中分层）', en: 'Ages 8–18 (K–12 Tiered)' },
    roles: ['student', 'parent', 'teacher'],
    format: 'game',
    formatLabel: { zh: '游戏化探索', en: 'Gamified' },
    costLabel: { zh: '完全免费', en: '100% Free' },
    duration: { zh: '海洋 AI 约 20–45 分钟 / 另有完整学期课', en: '20–45 min activities + full units' },
    noLoginRequired: true,
    noCodeRequired: true,
    hasLessonPlans: true,
    hasChineseSupport: true,
    languageNote: {
      zh: '核心体验「AI for Oceans」及大量页面原生自带官方简体中文！',
      en: 'Flagship "AI for Oceans" and many modules natively support official Simplified Chinese!',
    },
    subtitleHowTo: {
      zh: '在页面左下角语言下拉菜单直接选择「简体中文」，界面与关卡提示就会秒变官方中文！内置的《How AI Works》系列短视频也自带官方多语言（含中文）CC 字幕。',
      en: 'Select Simplified Chinese right in the bottom-left language menu! Built-in "How AI Works" videos also include official Chinese CC subtitles.',
    },
    accent: 'blue',
    highlights: [
      {
        zh: '官方原生支持简体中文，对中国小学生与零英语基础家庭极其友好，打开网页直接玩',
        en: 'Official Simplified Chinese UI makes it effortless for young Chinese learners and families',
      },
      {
        zh: '「海洋 AI」免注册即可闯关：先教 AI 区分鱼和垃圾，再进阶体验“主观词标签如何引入偏见”',
        en: '"AI for Oceans" needs no login—teaching training data, classification, and subjective bias step by step',
      },
      {
        zh: '配套《How AI Works》精美动画短片系列（讲机器学习、神经网络、计算机视觉与生成式 AI）和中学单元教案',
        en: 'Includes the acclaimed "How AI Works" short video series plus full middle & high school AI curricula',
      },
    ],
    glossary: [
      { en: 'Classification', zh: '图像分类', explain: { zh: '教 AI 把物品准确归入“海洋生物”或“垃圾”类别', en: 'Sorting inputs into defined categories like Fish vs. Trash' } },
      { en: 'Training Set', zh: '训练集', explain: { zh: '你亲手点选标注的几十个样本组成了 AI 的课本', en: 'The labeled examples you manually select to teach the robot' } },
      { en: 'Feature', zh: '特征提取', explain: { zh: 'AI 从鱼的颜色、鳍形状、眼睛等提取的判断线索', en: 'Visual clues like fins, colors, or shapes used by the model' } },
      { en: 'Human Bias', zh: '人类主观偏见', explain: { zh: '如果用“看起来快乐的鱼”做标签，不同人标准不同就会产生偏差', en: 'Subjective human judgments baked into training labels' } },
    ],
    roleTips: {
      parent: {
        zh: '如果担心孩子英文看不懂，选 Code.org「海洋 AI」准没错！全中文界面、免注册，30 分钟让小学生彻底明白什么是机器学习。',
        en: 'The single best zero-language-barrier starting point for elementary kids—native Chinese UI and instant fun.',
      },
      student: {
        zh: '在海洋 AI 后半关，试着教机器人识别“绿色/凶猛/好玩”的鱼，你会惊讶地发现 AI 是怎么学坏的！',
        en: 'In the later levels of AI for Oceans, watch how training on subjective traits exposes AI bias immediately.',
      },
      teacher: {
        zh: '小学三至六年级和初中信息科技课的首选入门课，机房免注册打开就能全班齐做，官方教案齐全。',
        en: 'Classroom favorite for grades 3–8: zero student logins, built-in Chinese support, and full lesson guides.',
      },
    },
    requirements: {
      zh: '电脑或平板浏览器直开，体验核心关卡免注册、零代码。',
      en: 'Any desktop or tablet browser; core activities require no login or coding.',
    },
    tags: ['Code.org', '海洋AI', '官方中文', '免登录', '小学首选', 'How AI Works'],
  },
  {
    id: 'ml-for-kids',
    providerGroup: 'global-edu',
    title: {
      zh: 'Machine Learning for Kids（儿童机器学习 × Scratch）',
      en: 'Machine Learning for Kids (Scratch + ML)',
    },
    provider: {
      zh: 'Machine Learning for Kids（英国 Dale Lane 公益教育项目）',
      en: 'Machine Learning for Kids',
    },
    url: 'https://machinelearningforkids.co.uk/',
    summary: {
      zh: '让孩子亲手训练文字、图像、数字或声音机器学习模型，并一键接入 Scratch 积木编程做出“情绪识别宠物”“智能垃圾分类游戏”“AI 聊天助手”的经典开源教育平台，支持简体中文！',
      en: 'A beloved free web lab where kids train text, image, number, or sound ML models and plug them straight into Scratch, App Inventor, or Python to build interactive AI games.',
    },
    ageGroups: ['primary', 'middle'],
    ageLabel: { zh: '9–14 岁（小学高年级与初中）', en: 'Ages 9–14 (Upper Primary & Middle)' },
    roles: ['student', 'teacher', 'parent'],
    format: 'hands-on',
    formatLabel: { zh: '动手实验', en: 'Hands-On Lab' },
    costLabel: { zh: '完全免费', en: '100% Free' },
    duration: { zh: '单个小作品 30–60 分钟', en: '30–60 min per Scratch AI project' },
    noLoginRequired: true,
    noCodeRequired: true,
    hasLessonPlans: true,
    hasChineseSupport: true,
    languageNote: {
      zh: '网站与 Scratch 积木界面均支持切换「简体中文」，含 40+ 份项目工作纸',
      en: 'Supports Simplified Chinese UI across both model training and Scratch blocks, with 40+ worksheets',
    },
    subtitleHowTo: {
      zh: '点击官网右上角语言选项可切换中文界面，点“Try it now（立即体验）”无需注册就能直接建项目并打开内置 Scratch 积木编辑器！',
      en: 'Switch the site header to Chinese and click "Try it now" to start training models and coding in Scratch with no sign-up.',
    },
    accent: 'amber',
    highlights: [
      {
        zh: '支持文本（情感分析/智能问答）、图像、声音与数值 4 大类模型，比纯图像工具玩法丰富得多',
        en: 'Trains Text, Image, Sound, and Number models—opening up chatbots, smart games, and classifiers',
      },
      {
        zh: '无缝衔接国内中小学生最熟悉的 Scratch 图形化积木，也能进阶导出到 Python',
        en: 'Plugs trained models directly into Scratch blocks (and scales up to Python)',
      },
      {
        zh: '自带 40+ 份可直接打印的专题项目手册（如“赞美/吐槽识别机器人”“石头剪刀布预测AI”）',
        en: 'Includes 40+ downloadable project worksheets ready for home or classroom labs',
      },
    ],
    glossary: [
      { en: 'Text Classification', zh: '文本分类', explain: { zh: '让 AI 判断一句话是夸奖、生气还是求助指令', en: 'Teaching AI to sort sentences by intent or emotion' } },
      { en: 'Scratch Blocks', zh: '图形化编程积木', explain: { zh: '不用背英文语法，像拼乐高一样调用自己训练的 AI', en: 'Visual drag-and-drop blocks that call your trained ML model' } },
      { en: 'Sentiment Analysis', zh: '情感分析', explain: { zh: '识别文字背后的积极或消极情绪倾向', en: 'Detecting whether text expresses positive or negative feelings' } },
      { en: 'Interactive Agent', zh: '交互小助手', explain: { zh: '能听懂指令并控制 Scratch 角色做出反应的程序', en: 'A Scratch character reacting dynamically to user input via AI' } },
    ],
    roleTips: {
      parent: {
        zh: '如果孩子学过一点 Scratch，这个网站会让他们彻底沸腾——30 分钟就能做出一个“夸它就开心、骂它就难过”的 AI 宠物！',
        en: 'If your child knows basic Scratch, they will love making an AI pet that reacts to kind vs. grumpy messages.',
      },
      student: {
        zh: '强烈推荐“文本识别 + Scratch”组合，你可以用中文写训练例句，做一个能听懂中文指令的智能管家游戏！',
        en: 'Try Text Recognition + Scratch—you can even enter Chinese training phrases to build a Chinese voice/text game!',
      },
      teacher: {
        zh: '完美衔接国内中小学信息科技课标里的 Scratch 单元，点击“Try it now”免注册模式即可全班零门槛实操。',
        en: 'Bridges seamlessly with existing Scratch units—use "Try it now" guest mode for frictionless class sessions.',
      },
    },
    requirements: {
      zh: '电脑浏览器打开“Try it now”即可免登录使用，会基础 Scratch 积木体验更佳。',
      en: 'Desktop browser with guest "Try it now" mode; basic Scratch familiarity is helpful.',
    },
    tags: ['Scratch', '官方中文', '文本识别', '免登录', '积木编程', '项目教案', 'ML for Kids'],
  },
  {
    id: 'harvard-cs50-ai',
    providerGroup: 'university',
    title: {
      zh: '哈佛大学 CS50AI（CS50 人工智能 Python 导论）',
      en: "Harvard CS50's Introduction to AI with Python",
    },
    provider: {
      zh: '哈佛大学（Harvard University / edX）',
      en: 'Harvard University (CS50 / edX)',
    },
    url: 'https://cs50.edx.org/ai',
    summary: {
      zh: '口碑很好的免费大学级人工智能入门课。由哈佛名师 Brian Yu 与 David J. Malan 讲授，通过 7 周精彩视频与真实 Python 编程项目，带你亲手实现游戏对战 AI、知识推理、神经网络与自然语言处理。',
      en: 'A well-reviewed free AI course from Harvard—7 weeks of captivating lectures and hands-on Python projects covering search, minimax game AI, logic, probability, neural networks, and NLP.',
    },
    ageGroups: ['high', 'educator'],
    ageLabel: { zh: '16–18 岁高中进阶 / 信息竞赛生', en: 'Ages 16–18 (Advanced High School / STEM)' },
    roles: ['student', 'teacher'],
    format: 'course',
    formatLabel: { zh: '系统课程', en: 'Structured Course' },
    costLabel: { zh: '免费旁听并可领哈佛免费证书', en: 'Free Audit + Free CS50 Cert' },
    duration: { zh: '7 周课程（每周 10–15 小时）', en: '7 weeks (self-paced)' },
    noLoginRequired: false,
    noCodeRequired: false,
    hasLessonPlans: false,
    languageNote: {
      zh: '哈佛原声英文授课，B站/YouTube 均有大量中文字幕资源且支持双语字幕插件',
      en: 'Harvard English lectures with accurate transcripts and wide Chinese subtitle support',
    },
    subtitleHowTo: {
      zh: '所有讲座视频均托管在 YouTube 且字幕极其精准，用「沉浸式翻译」可完美双语观看；课程讲义与编程项目说明用浏览器双语翻译即可顺畅完成。',
      en: 'All lectures have clean human-edited captions on YouTube/edX—pair with a dual-subtitle extension for effortless bilingual study.',
    },
    accent: 'coral',
    highlights: [
      {
        zh: '全球公认的计算机科学殿堂级教学水准，动效与板书极清晰，把抽象算法讲得像看纪录片一样过瘾',
        en: 'Legendary Harvard CS50 production quality making complex algorithms crystal clear',
      },
      {
        zh: '12 个超酷实战 Python 项目：六度人脉搜索、井字棋必胜 AI（Minimax）、扫雷推理 AI、交通标志神经网络识别等',
        en: '12 iconic Python projects: Tic-Tac-Toe Minimax AI, Minesweeper logic solver, PageRank, and traffic-sign CNNs',
      },
      {
        zh: '完成全部自动评测作业即可免费获得哈佛 CS50 官方电子结业证书（无需购买 edX 付费认证也可获颁）',
        en: 'Pass all auto-graded projects to earn a free official CS50 certificate from Harvard',
      },
    ],
    glossary: [
      { en: 'Search Algorithm (BFS / A*)', zh: '搜索算法（广度优先/A*）', explain: { zh: '让 AI 在迷宫或地图中找到最短路径的经典方法', en: 'Algorithms finding shortest paths through mazes and maps' } },
      { en: 'Minimax', zh: '极小化极大算法', explain: { zh: '让 AI 在棋类对战中推演对手最优策略并立于不败之地', en: 'Adversarial game-playing algorithm for Tic-Tac-Toe and chess' } },
      { en: 'Bayesian Network', zh: '贝叶斯网络', explain: { zh: '在信息不确定时利用概率进行科学推理的图模型', en: 'Probabilistic graphical models for reasoning under uncertainty' } },
      { en: 'Reinforcement Learning', zh: '强化学习', explain: { zh: '让 AI 通过“奖励与惩罚”反复试错自己学会下棋或玩游戏', en: 'Learning optimal actions through trial, error, and rewards' } },
    ],
    roleTips: {
      parent: {
        zh: '适合已掌握 Python 基础的高中孩子：交齐全部项目、每个项目得分不低于 70%，可以免费领 CS50 自己发的证书（和 edX 的付费证书不是一回事），还能留下十几个自己写的 AI 项目。',
        en: 'A solid next step for Python-proficient teens: a free CS50 certificate (separate from the paid edX one) once every project is submitted with a score of at least 70%, plus a dozen AI projects they wrote themselves.',
      },
      student: {
        zh: '别被“哈佛”吓到！只要会基础 Python（函数、类、字典），跟着第一周的迷宫搜索和井字棋 AI 写完，你会彻底爱上硬核 AI！',
        en: 'If you know basic Python, diving into Week 0’s Tic-Tac-Toe Minimax AI will hook you immediately.',
      },
      teacher: {
        zh: '高中信息奥赛或人工智能拔尖社团的绝佳参考教材，可直接借鉴其扫雷推理与交通标志识别案例。',
        en: 'Superb enrichment reference for advanced high school CS electives and AI competition teams.',
      },
    },
    requirements: {
      zh: '需具备 Python 编程基础（建议先学完基础语法）；免费注册 edX 与 GitHub 即可提交自动评测。',
      en: 'Prior Python fundamentals recommended; free edX and GitHub accounts for auto-graded labs.',
    },
    tags: ['哈佛大学', 'CS50AI', 'Python', '强化学习', '免费证书', '高中竞赛', 'Harvard'],
  },
  {
    id: 'elements-of-ai',
    providerGroup: 'university',
    title: {
      zh: 'Elements of AI（赫尔辛基大学《人工智能要素》）',
      en: 'Elements of AI (University of Helsinki)',
    },
    provider: {
      zh: '芬兰赫尔辛基大学 × MinnaLearn',
      en: 'University of Helsinki × MinnaLearn',
    },
    url: 'https://www.elementsofai.com/',
    summary: {
      zh: '欧洲知名的全民零基础 AI 通识免费课，全球超百万人学习。不用写一行代码，通过精美北欧插画与互动思考题，把什么是 AI、贝叶斯概率、机器学习与神经网络讲得通俗透彻。',
      en: 'Europe’s celebrated free non-coding AI course taken by 1M+ learners globally—explaining AI problem solving, probability, machine learning, and neural nets through visual storytelling and quizzes.',
    },
    ageGroups: ['high', 'educator'],
    ageLabel: { zh: '14–18 岁高中生、家长与教师', en: 'Ages 14–18, Parents & Educators' },
    roles: ['student', 'parent', 'teacher'],
    format: 'course',
    formatLabel: { zh: '系统课程', en: 'Structured Course' },
    costLabel: { zh: '免费（含大学官方证书）', en: '100% Free + University Cert' },
    duration: { zh: '6 大章节（约 15–30 小时自定进度）', en: '6 chapters (~15–30 hours self-paced)' },
    noLoginRequired: false,
    noCodeRequired: true,
    hasLessonPlans: false,
    languageNote: {
      zh: '支持 20+ 种语言（含英文图文，极易配合浏览器翻译精读）',
      en: 'Available in 20+ languages; clean text & diagrams pair effortlessly with browser translation',
    },
    subtitleHowTo: {
      zh: '纯图文交互课程（无听不懂长视频的压力！），用 Chrome/Edge 或沉浸式翻译打开中英对照阅读，每章做完互动习题就能实时计分。',
      en: 'Pure interactive text & visual diagrams (no long videos to transcribe)—use bilingual page translation and complete the embedded quizzes.',
    },
    accent: 'blue',
    highlights: [
      {
        zh: '完全不写代码、无需高数基础，用“过河谜题”“垃圾邮件概率”等生活案例把 AI 底层思维讲透',
        en: 'Zero coding required—demystifies search, Bayes rule, and neural networks via everyday puzzles',
      },
      {
        zh: '纯图文互动卡片设计，节奏由自己掌控，地铁上或睡前花 15 分钟就能读完一小节',
        en: 'Self-paced interactive reading format—easy to complete in 15-minute daily chunks',
      },
      {
        zh: '完成全部 6 章练习且正确率达标，即可免费领取芬兰赫尔辛基大学官方颁发的电子证书',
        en: 'Earn a free official certificate from the University of Helsinki upon completion',
      },
    ],
    glossary: [
      { en: 'AI Philosophy & Autonomy', zh: 'AI 自主性与适应性', explain: { zh: '分辨真正具备自适应能力的 AI 与普通自动化程序', en: 'Distinguishing adaptive AI from simple fixed automation' } },
      { en: 'Bayes Rule', zh: '贝叶斯定理', explain: { zh: '根据新证据不断更新事件发生概率的数学直觉', en: 'Updating odds rationally whenever new evidence arrives' } },
      { en: 'Nearest Neighbor', zh: '最近邻算法', explain: { zh: '通过找最相似的已知案例来做分类预测的直观方法', en: 'Classifying new items by finding their closest known neighbors' } },
      { en: 'Turing Test', zh: '图灵测试', explain: { zh: '检验机器能否展现与人类难以区分的智能行为的经典思想实验', en: 'Classic thought experiment probing machine intelligence' } },
    ],
    roleTips: {
      parent: {
        zh: '适合家长自己读、或和高中孩子一起读的 AI 科普课。纯图文不费眼，读完对新闻里的 AI 概念再也不会一头雾水。',
        en: 'The best read-together AI primer for parents and teens—clear visual explanations without coding jargon.',
      },
      student: {
        zh: '文科生也能拿下的世界名校免费 AI 证书！既锻炼逻辑概率思维，又能写进个人综合素质评价。',
        en: 'A respected university AI certificate accessible even to non-coders and humanities students.',
      },
      teacher: {
        zh: '里面的“过河状态搜索”和“贝叶斯垃圾邮件过滤”习题非常适合直接改编成高中数学或信息课拓展题。',
        en: 'Great source of conceptual puzzles for high school math, logic, and digital literacy classes.',
      },
    },
    requirements: {
      zh: '免费注册账号即可记录进度与领取证书，零编程基础。',
      en: 'Free account to save progress and claim your certificate; no coding needed.',
    },
    tags: ['赫尔辛基大学', '零代码', '免费证书', '北欧名校', '图文通识', 'Elements of AI'],
  },
  {
    id: 'ai4k12',
    providerGroup: 'global-edu',
    title: {
      zh: 'AI4K12（全美 K-12 AI 教育五大核心理念与课标）',
      en: 'AI4K12 — Five Big Ideas in AI Guidelines',
    },
    provider: {
      zh: 'AAAI（国际人工智能促进协会）× CSTA（美国计算机教师协会）',
      en: 'AAAI × CSTA',
    },
    url: 'https://ai4k12.org/',
    summary: {
      zh: '被广泛参考的中小学 AI 教育课程标准框架。提炼出「感知、表示与推理、学习、自然交互、社会影响」五大核心理念，并按 K-2 / 3-5 / 6-8 / 9-12 年级给出清晰的学习进阶图谱。',
      en: 'The authoritative U.S. national K–12 AI education framework by AAAI & CSTA—organizing what every student should learn across K-2, 3-5, 6-8, and 9-12 around Five Big Ideas in AI.',
    },
    ageGroups: ['early', 'educator', 'primary', 'middle', 'high'],
    ageLabel: { zh: '教师、教研员与规划型家长（覆盖 K–12）', en: 'Educators & Parents (All K–12 Bands)' },
    roles: ['teacher', 'parent'],
    format: 'guide',
    formatLabel: { zh: '教案与指南', en: 'Guides & Plans' },
    costLabel: { zh: '完全免费', en: '100% Free' },
    duration: { zh: '标准图谱随时查阅', en: 'Reference charts & directory' },
    noLoginRequired: true,
    noCodeRequired: true,
    hasLessonPlans: true,
    languageNote: {
      zh: '英文权威框架（五大核心理念海报提供多语言版，含中文译本资源）',
      en: 'Authoritative English standards with multilingual "Five Big Ideas" posters (including Chinese)',
    },
    subtitleHowTo: {
      zh: '网站公开免注册访问！在官网 Poster 页面可找到多语言版「AI 五大核心理念海报」，详细年级进阶表用浏览器翻译即可对照参考。',
      en: 'Open access with no login—look for multilingual "Five Big Ideas" posters on the site and use browser translation for progression charts.',
    },
    accent: 'green',
    highlights: [
      {
        zh: '明确定义中小学 AI 教育的「五大核心理念」：感知、表示与推理、机器学习、自然交互、社会影响',
        en: 'Defines the Five Big Ideas: Perception, Representation & Reasoning, Learning, Natural Interaction, and Societal Impact',
      },
      {
        zh: '提供精细的 4 个学段（小学低段/高段/初中/高中）能力进阶对照表，帮老师和家长避免拔苗助长',
        en: 'Detailed grade-band progression charts (K–2, 3–5, 6–8, 9–12) preventing age-inappropriate pacing',
      },
      {
        zh: '附带精选外部活动与图书目录，是国内许多中小学制定校本人工智能课纲的重要参考依据',
        en: 'Includes a curated directory of K–12 AI books, videos, and classroom demos',
      },
    ],
    glossary: [
      { en: 'Perception', zh: '智能感知（理念一）', explain: { zh: '计算机通过摄像头、麦克风等传感器获取世界信息', en: 'Computers perceiving the world through cameras, mics, and sensors' } },
      { en: 'Representation & Reasoning', zh: '表示与推理（理念二）', explain: { zh: 'AI 在内部构建知识地图与模型并进行逻辑推演', en: 'Building internal models of the world to reason and plan' } },
      { en: 'Natural Interaction', zh: '自然交互（理念四）', explain: { zh: '让机器听懂人类语言、手势与情绪的交互挑战', en: 'Helping AI understand human speech, gesture, and social nuance' } },
      { en: 'Societal Impact', zh: '社会影响（理念五）', explain: { zh: '辩证看待 AI 带来的效率红利与就业、隐私、公平挑战', en: 'Weighing both positive benefits and ethical risks of AI in society' } },
    ],
    roleTips: {
      parent: {
        zh: '想知道“小学五年级和初二孩子学 AI 到底该学到什么程度”？看一眼 AI4K12 的年级进阶图就能心里有底，不再焦虑。',
        en: 'Check its grade-band charts to see exactly what concepts fit your child’s age without rushing.',
      },
      student: {
        zh: '可以下载精美的「五大理念海报」贴在书桌前，当作自己探索 AI 世界的一张总地图。',
        en: 'Download the Five Big Ideas poster as a personal map of the entire AI field.',
      },
      teacher: {
        zh: '设计校本 AI 课程大纲、申报教研课题或挑选各年级配套活动时的国际权威对标依据！',
        en: 'Essential reference when drafting school AI syllabi, scope-and-sequence plans, or curriculum grants.',
      },
    },
    requirements: {
      zh: '公开网页免注册访问，支持免费下载 PDF 进阶图与海报。',
      en: 'Public website with free PDF progression charts and classroom posters; no login needed.',
    },
    tags: ['AI4K12', '五大理念', '课标框架', 'AAAI', 'CSTA', '免登录', '校本课程'],
  },
];

// 互动学习网站和开源项目单独放在 courses-extra.ts
export const COURSES: CourseResource[] = [...BASE_COURSES, ...EXTRA_COURSES];

export interface RoadmapStage {
  stage: BiText;
  age: BiText;
  title: BiText;
  goal: BiText;
  accent: 'coral' | 'amber' | 'blue' | 'green';
  courseIds: string[];
  advice: BiText;
}

export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    stage: { zh: '启蒙 · 亲子一起玩', en: 'Early Years · Play Together' },
    age: { zh: '3–6 岁（学龄前）', en: 'Ages 3–6 (Preschool)' },
    title: { zh: '和孩子一起编故事、做绘本', en: 'Make up stories and picture books together' },
    goal: {
      zh: '家长陪着，让孩子出主意、AI 来画，做一本属于自己的双语绘本；再玩几个不用电脑的“小机器人听指令”游戏。',
      en: 'With a parent, the child invents the story and AI draws it; then play a few screen-free “robot follows instructions” games.',
    },
    accent: 'coral',
    courseIds: ['storycraft', 'mit-day-of-ai', 'quick-draw'],
    advice: {
      zh: '这个年龄的重点是好奇和表达，不追求学会原理；屏幕时间短一点，家长全程陪着。StoryCraft 适合 3–5 岁，要家长先在电脑上装好；MIT 活动包和猜画游戏 5 岁起更合适。',
      en: 'At this age the goal is curiosity and expression, not theory. Keep screen time short and stay alongside. StoryCraft suits ages 3–5 but a parent must install it first; the MIT activities and the drawing game fit better from age 5.',
    },
  },
  {
    stage: { zh: '小学 · 兴趣入门', en: 'Primary · Spark Curiosity' },
    age: { zh: '6–11 岁（小学）', en: 'Ages 6–11 (Primary)' },
    title: { zh: '先玩猜画，再训练一个小模型', en: 'Play a drawing game, then train a model' },
    goal: {
      zh: '用 Quick, Draw! 感受图像识别，再跟着 Teachable Machine 做一次零代码训练。',
      en: 'Explore image recognition in Quick, Draw!, then train a model without code in Teachable Machine.',
    },
    accent: 'amber',
    courseIds: ['quick-draw', 'teachable-machine', 'be-internet-awesome', 'ml-for-kids'],
    advice: {
      zh: '玩完 Interland，可以一起聊聊哪些个人信息不该随意分享。想做 Scratch 项目，可以接着试 ML for Kids。',
      en: 'After Interland, talk about what information to keep private. Try ML for Kids for a Scratch project.',
    },
  },
  {
    stage: { zh: '初中 · 原理与素养', en: 'Middle School · Core Literacy' },
    age: { zh: '11–14 岁（初中阶段）', en: 'Ages 11–14 (Middle School)' },
    title: { zh: '用视频和游戏理解 AI 原理', en: 'Learn how AI works through videos and games' },
    goal: {
      zh: '先看 Experience AI 第 1 课，再到 AI Quests 里收集数据、训练和测试模型。',
      en: 'Watch the first Experience AI lesson, then collect data, train and test models in AI Quests.',
    },
    accent: 'blue',
    courseIds: ['ai-quests', 'experience-ai', 'teachable-machine', 'harvard-common-sense'],
    advice: {
      zh: '完成一个任务后，试着向同伴解释数据的选择和质量为什么会影响预测。',
      en: 'After a quest, explain to a classmate how the data you chose affected the prediction.',
    },
  },
  {
    stage: { zh: '高中 · 进阶与实战', en: 'High School · Apply & Code' },
    age: { zh: '15–18 岁（高中阶段）', en: 'Ages 15–18 (High School)' },
    title: { zh: '从零代码作品走到 Python 实战', en: 'Go from no-code projects to Python' },
    goal: {
      zh: '先用 Teachable Machine 做一个分类模型。有 Python 基础，再用 Google ML Crash Course 学训练和评估。',
      en: 'Build a classifier with Teachable Machine. If you know Python, continue with Google’s Machine Learning Crash Course.',
    },
    accent: 'green',
    courseIds: ['teachable-machine', 'ml-crash-course', 'stanford-craft', 'harvard-cs50-ai'],
    advice: {
      zh: '用新样本测试模型，记录它在哪里会认错，再回头调整训练数据。',
      en: 'Test your model on new examples, record its mistakes, then adjust your training data.',
    },
  },
];

export const CHINA_TIPS: Array<{ title: BiText; body: BiText }> = [
  {
    title: { zh: '多款明星课程已原生支持简体中文', en: 'Several Flagship Courses Include Native Chinese UI' },
    body: {
      zh: 'Code.org「海洋 AI」、Machine Learning for Kids（含 Scratch 积木）以及 Google「机器学习速成课」均提供官方简体中文界面，零英语压力就能直接上手！',
      en: 'Code.org AI for Oceans, Machine Learning for Kids, and Google ML Crash Course natively support Simplified Chinese!',
    },
  },
  {
    title: { zh: '把英文名校课变成「双语红利」', en: 'Turn Global Courses into Bilingual Practice' },
    body: {
      zh: '哈佛、MIT、斯坦福等英文资源配合浏览器双语翻译、YouTube 双语字幕插件及本站每门课的「高频中英 AI 词汇卡」，孩子既学懂前沿 AI，又顺带积累科技英语。',
      en: 'Combine bilingual page translation, dual subtitles, and our per-course glossaries to build STEM English alongside AI literacy.',
    },
  },
  {
    title: { zh: '优先体验「免注册」与「开放许可」资源', en: 'Start with Zero-Login & Open-Licensed Curricula' },
    body: {
      zh: 'Code.org、AI Quests、Teachable Machine、斯坦福 CRAFT、ML for Kids 等均支持免注册体验；Experience AI 与 MIT Day of AI 采用开放许可，方便学校老师合规制作中文双语教案。',
      en: 'Code.org, AI Quests, Teachable Machine, and Stanford CRAFT require no login; Experience AI & MIT Day of AI offer open licensing for school adaptation.',
    },
  },
  {
    title: { zh: '网络准备与本土生态迁移', en: 'Network Access & Transferable Skills' },
    body: {
      zh: '本站所有链接均直指各资源的官网或官方开源仓库，中国大陆用户访问部分海外站点请确保合法合规的网络环境。课程传授的底层思维（数据质量、算法偏见、五步提示词）完全适用于国内大模型生态。',
      en: 'All links point directly to each resource’s official site or repository. Core principles—data quality, fairness, and structured prompting—transfer seamlessly to domestic Chinese AI tools.',
    },
  },
];
