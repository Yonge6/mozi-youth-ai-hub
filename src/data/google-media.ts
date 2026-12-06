type MediaText = { zh: string; en: string };

type GoogleVideo = {
  id: string;
  courseId: string;
  url: string;
  title: MediaText;
  detail: MediaText;
  mp4Url?: string;
  poster?: string;
};

const GOOGLE_BLOG_MEDIA = 'https://storage.googleapis.com/gweb-uniblog-publish-prod/';

export const GOOGLE_VIDEOS: readonly GoogleVideo[] = [
  {
    id: 'ai-quests-preview',
    courseId: 'ai-quests',
    url: 'https://blog.google/products-and-platforms/products/education/ai-quests/',
    mp4Url: GOOGLE_BLOG_MEDIA + 'original_videos/ai-quests-hero-title-blog-post-long-optmised.mp4',
    poster: GOOGLE_BLOG_MEDIA + 'images/video_3277_wagtailvideo-2z5egywt.width-1400.format-webp.webp',
    title: { zh: 'AI Quests · 游戏预览', en: 'AI Quests · Gameplay preview' },
    detail: {
      zh: '看看玩家怎样探索场景、收集数据，完成 AI 科研任务。',
      en: 'See how players explore scenes, collect data, and take on AI research missions.',
    },
  },
  {
    id: 'polar-peaks-preview',
    courseId: 'ai-quests',
    url: 'https://blog.google/products-and-platforms/products/education/ai-quests-polar-peaks/',
    mp4Url: GOOGLE_BLOG_MEDIA + 'original_videos/Gameplay.mp4',
    title: { zh: 'Polar Peaks · 用 AI 研究大脑', en: 'Polar Peaks · Study the brain with AI' },
    detail: {
      zh: '跟着游戏演示找错标、训练模型，再给脑部扫描图加上标记。',
      en: 'Watch players spot incorrect labels, train a model, and label brain scans.',
    },
  },
  {
    id: 'splash-canvas-preview',
    courseId: 'arts-culture-ai-experiments',
    url: 'https://blog.google/company-news/outreach-and-initiatives/arts-culture/splash-canvas/',
    mp4Url: GOOGLE_BLOG_MEDIA + 'original_videos/SplashCanvas_Keyword_01.mp4',
    poster: GOOGLE_BLOG_MEDIA + 'images/video_5058_wagtailvideo-3mcvncr5.width-1400.format-webp.webp',
    title: { zh: 'Splash Canvas · 跟 AI 海洋生物一起作画', en: 'Splash Canvas · Paint with AI sea creatures' },
    detail: {
      zh: '看章鱼、乌贼和海龟怎样在画布上混合颜色，画出抽象作品。',
      en: 'Watch octopuses, squid, and turtles mix colors to make an abstract painting.',
    },
  },
  {
    id: 'dusky-dunes-preview',
    courseId: 'ai-quests',
    url: 'https://blog.google/products-and-platforms/products/education/next-gen-computer-science-innovators/',
    mp4Url: GOOGLE_BLOG_MEDIA + 'original_videos/ai-quests-dusky-dunes-google-keynote-HERO-04.mp4',
    poster: GOOGLE_BLOG_MEDIA + 'images/video_3786_wagtailvideo-c44eyb_p.width-1400.format-webp.webp',
    title: { zh: 'Dusky Dunes · AI 任务预览', en: 'Dusky Dunes · AI Quest preview' },
    detail: {
      zh: '看 Google 的 AI Quests 如何把眼病筛查做成科研游戏。',
      en: 'See how Google’s AI Quests turns eye disease screening into a research game.',
    },
  },
  {
    id: 'doodle-guide-preview',
    courseId: 'arts-culture-ai-experiments',
    url: 'https://blog.google/company-news/outreach-and-initiatives/arts-culture/4-experimentations-with-voice-ai-models-to-help-you-explore-culture/',
    mp4Url: GOOGLE_BLOG_MEDIA + 'original_videos/DoodleGuide_Mobile_Keyword_Final.mp4',
    title: { zh: 'Doodle Guide · AI 怎样给画画提建议？', en: 'Doodle Guide · Drawing feedback with AI' },
    detail: {
      zh: '看一幅山景草图怎么得到 AI 的实时绘画建议。',
      en: 'Watch a mountain sketch get real-time drawing suggestions from AI.',
    },
  },
  {
    id: 'mice-in-the-museum-preview',
    courseId: 'arts-culture-ai-experiments',
    url: 'https://blog.google/company-news/outreach-and-initiatives/arts-culture/4-experimentations-with-voice-ai-models-to-help-you-explore-culture/',
    mp4Url: GOOGLE_BLOG_MEDIA + 'original_videos/MiceInTheMuseum_Mobile_Keyword_Final.mp4',
    title: { zh: 'Mice in the Museum · AI 小鼠讲艺术', en: 'Mice in the Museum · AI mice talk about art' },
    detail: {
      zh: '跟着两只小鼠逛博物馆，看看 AI 语音怎样介绍馆藏。',
      en: 'Follow two mice through a museum and see how AI voices introduce the artwork.',
    },
  },
  {
    id: '-7cce7LrQy4',
    courseId: 'experience-ai',
    url: 'https://www.youtube.com/watch?v=-7cce7LrQy4',
    title: { zh: 'Experience AI · 什么是 AI？', en: 'Experience AI · What is AI?' },
    detail: {
      zh: 'Google DeepMind 与树莓派基金会 · 从日常例子认识 AI。',
      en: 'Google DeepMind and the Raspberry Pi Foundation · Meet AI through everyday examples.',
    },
  },
  {
    id: 'lNGMGvk0vu8',
    courseId: 'ai-quests',
    url: 'https://www.youtube.com/watch?v=lNGMGvk0vu8',
    title: { zh: 'AI Quests · 官方导览', en: 'AI Quests · Official introduction' },
    detail: {
      zh: 'Google Research · 了解游戏任务和背后的教学设计。',
      en: 'Google Research · See how the quests teach AI through play.',
    },
  },
  {
    id: 'T2qQGqZxkD0',
    courseId: 'teachable-machine',
    url: 'https://www.youtube.com/watch?v=T2qQGqZxkD0',
    title: { zh: 'Teachable Machine · 零代码示范', en: 'Teachable Machine · No-code demo' },
    detail: {
      zh: 'Google Creative Lab · 看看怎样用照片或声音训练模型。',
      en: 'Google Creative Lab · See how images and sounds can train a model.',
    },
  },
  {
    id: 'OknB7RH0Bbk',
    courseId: 'experience-ai',
    url: 'https://www.youtube.com/watch?v=OknB7RH0Bbk',
    title: { zh: 'Experience AI · 机器如何学习？', en: 'Experience AI · How do machines learn?' },
    detail: {
      zh: '看看机器怎样从例子中找规律，再用这些规律做预测。',
      en: 'See how machines find patterns in examples and use them to make predictions.',
    },
  },
  {
    id: 'MANoa78BQAQ',
    courseId: 'experience-ai',
    url: 'https://www.youtube.com/watch?v=MANoa78BQAQ',
    title: { zh: 'Experience AI · AI 的偏见从哪来？', en: 'Experience AI · Bias in, bias out' },
    detail: {
      zh: '用实例理解训练数据怎样影响模型的判断。',
      en: 'See how training data can influence a model’s decisions.',
    },
  },
  {
    id: 'Nw6pbtDbf8E',
    courseId: 'ai-quests',
    url: 'https://www.youtube.com/watch?v=Nw6pbtDbf8E',
    title: { zh: 'AI 怎样预测洪水？', en: 'How AI is helping forecast floods' },
    detail: {
      zh: 'Google Research · 了解 AI 怎样帮助提前发出洪水警报。',
      en: 'Google Research · Learn how AI can help warn people about floods.',
    },
  },
  {
    id: 'KJj2U7XuHdo',
    courseId: 'be-internet-awesome',
    url: 'https://www.youtube.com/watch?v=KJj2U7XuHdo',
    title: { zh: 'Interland · 网络安全闯关预告', en: 'Interland · Official gameplay trailer' },
    detail: {
      zh: '先看看游戏里的关卡，再用游戏练习安全上网。',
      en: 'Preview the challenges and see how the game teaches online safety.',
    },
  },
  {
    id: 'nAgdT-YO_nc',
    courseId: 'arts-culture-ai-experiments',
    url: 'https://www.youtube.com/watch?v=nAgdT-YO_nc',
    title: { zh: 'Blob Opera · 用 AI 创作一首歌', en: 'Blob Opera · Create a song with AI' },
    detail: {
      zh: 'Google Arts & Culture · 跟着视频拖动角色，组合不同的音高和声部。',
      en: 'Google Arts & Culture · Follow along and drag the blobs to mix pitches and voices.',
    },
  },
  {
    id: 'ZfLYuXi6sDI',
    courseId: 'arts-culture-ai-experiments',
    url: 'https://www.youtube.com/watch?v=ZfLYuXi6sDI',
    title: { zh: 'Blob Opera · AI 歌剧是怎么做出来的？', en: 'Blob Opera · Behind the scenes with David Li' },
    detail: {
      zh: '听创作者 David Li 讲讲机器学习怎样把歌手录音变成互动乐器。',
      en: 'Creator David Li explains how machine learning turns vocal recordings into an interactive instrument.',
    },
  },
];

export const GOOGLE_GAMES = [
  {
    id: 'quick-draw',
    url: 'https://quickdraw.withgoogle.com/',
    title: { zh: 'Quick, Draw! · AI 猜画', en: 'Quick, Draw! · AI guessing game' },
    detail: {
      zh: '小学入门 · 20 秒画出题目，看 AI 能不能猜中。',
      en: 'Primary starter · Sketch in 20 seconds and see what AI guesses.',
    },
  },
  {
    id: 'polar-peaks',
    url: 'https://research.google/ai-quests/intl/en_us/quest/polar-peaks',
    title: { zh: 'AI Quests · 科研探索任务', en: 'AI Quests · Research missions' },
    detail: {
      zh: '11–14 岁 · 进入 Polar Peaks 任务，探索 AI 如何帮助研究大脑。',
      en: 'Ages 11–14 · Open Polar Peaks and explore how AI helps study the brain.',
    },
  },
  {
    id: 'interland',
    url: 'https://beinternetawesome.withgoogle.com/en_us/interland',
    title: { zh: 'Interland · 网络安全冒险', en: 'Interland · Online safety adventure' },
    detail: {
      zh: '小学入门 · 闯关练习辨别假消息和保护个人信息。',
      en: 'Primary starter · Spot misleading information and protect personal details.',
    },
  },
  {
    id: 'odd-one-out',
    url: 'https://artsandculture.google.com/experiment/odd-one-out/wAHNn4JsVTFOiw',
    title: { zh: 'Odd One Out · 找出 AI 画作', en: 'Odd One Out · Spot the AI artwork' },
    detail: {
      zh: '观察一组艺术作品，找出混在其中的 AI 生成图。',
      en: 'Look closely at the artworks and spot the AI-generated image.',
    },
  },
  {
    id: 'blob-opera',
    url: 'https://artsandculture.google.com/experiment/blob-opera/AAHWrq360NcGbw',
    title: { zh: 'Blob Opera · AI 歌剧团', en: 'Blob Opera · AI opera' },
    detail: {
      zh: '拖动四位歌手，改变音高和元音，编出自己的歌剧片段。',
      en: 'Drag four singers to change their pitch and vowels and compose an opera.',
    },
  },
  {
    id: 'say-what-you-see',
    url: 'https://artsandculture.google.com/experiment/say-what-you-see/jwG3m7wQShZngw',
    title: { zh: 'Say What You See · 看图写提示词', en: 'Say What You See · Describe the image' },
    detail: {
      zh: '用文字描述画面，看看 AI 生成的图与原图有多像。',
      en: 'Describe an image and see how closely AI can recreate it.',
    },
  },
  {
    id: 'guess-the-line',
    url: 'https://artsandculture.google.com/experiment/guess-the-line/ogH0ouxdq_sR6w',
    title: { zh: 'Guess the Line · AI 画画搭档', en: 'Guess the Line · Draw with an AI partner' },
    detail: {
      zh: '按卡片上的题目画画，看机器学习机器人能认出多少。',
      en: 'Draw the prompts on the cards and see how many a machine-learning robot recognizes.',
    },
  },
  {
    id: 'viola-the-bird',
    url: 'https://artsandculture.google.com/experiment/viola-the-bird/nAEJVwNkp-FnrQ',
    title: { zh: 'Viola the Bird · 跟小鸟拉琴', en: 'Viola the Bird · Play a string instrument' },
    detail: {
      zh: '跟着小鸟滑动琴弓，体验机器学习生成的弦乐声。',
      en: 'Move the bow with Viola and hear string sounds synthesized with machine learning.',
    },
  },
  {
    id: 'bach-doodle',
    url: 'https://doodles.google/doodle/celebrating-johann-sebastian-bach/',
    title: { zh: 'Bach Doodle · 请 AI 给旋律配和声', en: 'Bach Doodle · Harmonize a melody with AI' },
    detail: {
      zh: '在谱面上写下几个音符，让 AI 按巴赫风格补上和声。',
      en: 'Write a few notes on the staff and harmonize them in the style of Bach.',
    },
  },
] as const;
