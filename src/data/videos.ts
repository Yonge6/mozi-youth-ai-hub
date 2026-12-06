import type { BiText } from './i18n';

export interface VideoLesson {
  id: string;
  courseId: string;
  title: BiText;
  subtitle: BiText;
  durationSec: number;
  durationLabel: string;
  vttUrl: string;
  /** 国内对象存储（腾讯云 COS / 阿里云 OSS / CDN）MP4 地址，微信内免翻墙秒开 */
  mp4Url?: string;
  /** 若 MP4 已用脚本压制中英双语硬字幕，设为 true 可避免网页重复叠字（右侧逐字稿仍正常同步） */
  hasBurnedInSubtitles?: boolean;
  /** 可选：合规上传至 B 站后的 BV 号 */
  bilibiliBvid?: string;
  /** 可选：官方 YouTube 视频 ID（海外网络用户可用） */
  youtubeId?: string;
  licenseBadge: BiText;
  licenseNote: BiText;
  accent: 'coral' | 'blue' | 'green';
  stageHint: BiText;
}

export const VIDEO_LESSONS: VideoLesson[] = [
  {
    id: 'video-experience-ai',
    courseId: 'experience-ai',
    title: {
      zh: 'Experience AI 示范课：什么是机器学习与算法偏见？',
      en: 'Experience AI Demo: How Machine Learning & Bias Work',
    },
    subtitle: {
      zh: 'Google DeepMind × 树莓派基金会核心概念双语精讲',
      en: 'Core concepts from Google DeepMind × Raspberry Pi Foundation',
    },
    durationSec: 46,
    durationLabel: '00:46',
    vttUrl: `${import.meta.env.BASE_URL}subtitles/experience-ai-intro.vtt`,
    hasBurnedInSubtitles: false,
    licenseBadge: {
      zh: 'CC BY-SA 开源课程（支持微信双语硬字幕托管）',
      en: 'CC BY-SA Open Curriculum (WeChat Burn-In Ready)',
    },
    licenseNote: {
      zh: '使用项目 scripts/make_bilingual_video.py 一键压制中英双语硬字幕 MP4 并上传国内 COS/OSS，把地址填入 src/data/videos.ts 的 mp4Url，微信内打开即可全屏秒播。',
      en: 'Run scripts/make_bilingual_video.py to burn bilingual subtitles into a WeChat-ready MP4, upload to COS/OSS, and set mp4Url in src/data/videos.ts.',
    },
    accent: 'coral',
    stageHint: {
      zh: '点击播放体验双语字幕同步，支持点击右上角「全屏」在微信或电脑端全屏观看',
      en: 'Press Play for synced bilingual captions, and tap Fullscreen for desktop or WeChat viewing',
    },
  },
  {
    id: 'video-ai-quests',
    courseId: 'ai-quests',
    title: {
      zh: 'AI Quests 导览：AI 如何利用降雨数据预测洪水？',
      en: 'AI Quests Walkthrough: Predicting Floods with AI',
    },
    subtitle: {
      zh: 'Google Research × 斯坦福大学青少年科研任务双语导读',
      en: 'Bilingual walkthrough of the Google Research × Stanford mission',
    },
    durationSec: 39,
    durationLabel: '00:39',
    vttUrl: `${import.meta.env.BASE_URL}subtitles/ai-quests-flood.vtt`,
    hasBurnedInSubtitles: false,
    licenseBadge: {
      zh: '官方导览 + 自制双语解说友好',
      en: 'Official Preview + Bilingual Companion Ready',
    },
    licenseNote: {
      zh: '建议录制 2 分钟双语操作录屏并通过本项目的自动字幕脚本压制硬字幕上传国内 COS/OSS，让微信家长群点开即看。',
      en: 'Record a 2-minute walkthrough, run the bilingual subtitle script, and host on domestic COS/OSS for instant WeChat playback.',
    },
    accent: 'blue',
    stageHint: {
      zh: '已加载标准中英双语 VTT 字幕，点击右侧任意一句台词即可秒跳到对应时间点',
      en: 'Standard bilingual VTT captions loaded—click any line on the right to jump instantly',
    },
  },
  {
    id: 'video-teachable-machine',
    courseId: 'teachable-machine',
    title: {
      zh: 'Teachable Machine 实操：3 分钟零代码训练图像 AI',
      en: 'Teachable Machine Lab: Train an Image AI in 3 Minutes',
    },
    subtitle: {
      zh: '从采集样本、本地训练到观察置信度的完整步骤',
      en: 'Step-by-step from gathering webcam samples to testing confidence',
    },
    durationSec: 40,
    durationLabel: '00:40',
    vttUrl: `${import.meta.env.BASE_URL}subtitles/teachable-machine-guide.vtt`,
    hasBurnedInSubtitles: false,
    licenseBadge: {
      zh: '微信课堂实操录屏模板',
      en: 'WeChat-Friendly Classroom Demo Template',
    },
    licenseNote: {
      zh: '点开下方「站长配置」可直接导入本地 MP4 与 .vtt 文件，在上传服务器前现场验收双语字幕与全屏效果。',
      en: 'Open "Admin / Local Preview" below to test local MP4 and .vtt files right in the browser before uploading.',
    },
    accent: 'green',
    stageHint: {
      zh: '支持切换「双语 / 中文 / 英文」字幕，全屏模式下字幕同样清晰可见',
      en: 'Toggle Bilingual / Chinese / English captions—stays crisp even in fullscreen',
    },
  },
];
