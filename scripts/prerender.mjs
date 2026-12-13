import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { GUIDE_PATH, SITE_URL, renderGuide, renderHome, resourceCounts } from '../.prerender/prerender.js';

const output = new URL('../dist/', import.meta.url);
const homepage = new URL('index.html', output);
const template = await readFile(homepage, 'utf8');
const root = '<div id="root"></div>';
const stylesheet = template.match(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)"/)?.[1];

if (!template.includes(root) || !stylesheet) {
  throw new Error('The Vite build must provide the app root and a relative stylesheet.');
}

const { content, schema } = renderHome();
const guide = new URL(GUIDE_PATH, output);
const guideUrl = SITE_URL + GUIDE_PATH;
await mkdir(guide, { recursive: true });

await Promise.all([
  writeFile(new URL('resource-counts.json', output), JSON.stringify(resourceCounts) + '\n'),
  writeFile(homepage, template.replace(root, () => `<div id="root">${content}</div>`).replace('</head>', () => `  ${schema}\n  </head>`)),
  writeFile(new URL('index.html', guide), renderGuide('../' + stylesheet)),
  writeFile(new URL('robots.txt', output), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`),
  writeFile(new URL('sitemap.xml', output), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_URL}</loc></url>
  <url><loc>${guideUrl}</loc></url>
</urlset>
`),
  writeFile(new URL('llms.txt', output), `# 墨子AI造物

> 面向学龄前启蒙到小学、初中和高中的孩子，以及家长和教师的人工智能学习资源导航。由墨子AI造物选编，第三方课程、视频和游戏由各来源机构发布。

## 站内入口

- [儿童和青少年免费 AI 课程](${SITE_URL})：从启蒙到高中，按学段、代码门槛、中文支持和教案筛选资源。
- [Google AI 青少年入门指南](${guideUrl})：分学段的入门活动、官方视频、游戏和常见问题。
- [Google AI 视频原始来源](${guideUrl}#videos)：包含 Experience AI、Teachable Machine 和 Google Research 等资源。
- [Google 互动游戏官方入口](${guideUrl}#games)：包含 Quick, Draw!、AI Quests 和 Google Arts & Culture 等资源。

## 官方来源

- [Google Research AI Quests](https://research.google/ai-quests/)：面向 11–14 岁学生的零代码 AI 科研探索。
- [Experience AI](https://experience-ai.org/en/units/foundations-of-ai-11-14)：Google DeepMind 和树莓派基金会合作的 AI 基础课。
- [Teachable Machine](https://teachablemachine.withgoogle.com/)：用浏览器训练图像、声音或姿态模型。
- [MIT Day of AI](https://dayofai.org/)：中小学 AI 素养课程和教师资源。
`),
]);
