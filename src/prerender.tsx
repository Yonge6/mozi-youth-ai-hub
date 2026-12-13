import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from './App';
import { GoogleResourceGuide } from './components/GoogleResourceGuide';
import { COURSES } from './data/courses';
import { GOOGLE_GAMES, GOOGLE_VIDEOS } from './data/google-media';

// WonderElian reads the full catalog totals, independent of pagination and filters.
export const resourceCounts = {
  version: 1,
  games: GOOGLE_GAMES.length,
  videos: GOOGLE_VIDEOS.length,
  courses: COURSES.length,
};

export const SITE_URL = 'https://moziai.wonderelian.com/';
export const GUIDE_PATH = 'google-ai/';
const GUIDE_URL = SITE_URL + GUIDE_PATH;
const SITE_NAME = '墨子AI造物';
const GUIDE_TITLE = 'Google AI 青少年入门指南｜官方视频、互动游戏与课程';
const GUIDE_DESCRIPTION = '从 Quick, Draw!、AI Quests 到 Teachable Machine，按学段开始学 AI。查看 Google 官方视频、游戏链接和家长教师常见问题。';
const SHARE_IMAGE = SITE_URL + 'covers/ai-literacy-hub.jpg';
const SITE_ID = SITE_URL + '#website';

const siteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  alternateName: ['墨子AI造物', 'Mozi AI Maker'],
  inLanguage: ['zh-CN', 'en'],
};

const guideSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: GUIDE_TITLE,
  description: GUIDE_DESCRIPTION,
  url: GUIDE_URL,
  inLanguage: 'zh-CN',
  isPartOf: { '@type': 'WebSite', '@id': SITE_ID, name: SITE_NAME, url: SITE_URL },
  mainEntity: [
    { name: 'Google AI 官方视频', items: GOOGLE_VIDEOS },
    { name: 'Google 互动游戏与实验', items: GOOGLE_GAMES },
  ].map(({ name, items }) => ({
    '@type': 'ItemList',
    name,
    itemListElement: items.map(({ url, title }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: title.zh,
      url,
    })),
  })),
};

function StructuredData({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export function renderHome() {
  return {
    content: renderToString(<App />),
    schema: renderToStaticMarkup(<StructuredData data={siteSchema} />),
  };
}

export function renderGuide(stylesheet: string) {
  return '<!doctype html>\n' + renderToStaticMarkup(
    <html lang="zh-CN">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="../favicon.svg" type="image/svg+xml" />
        <title>{GUIDE_TITLE}</title>
        <meta name="description" content={GUIDE_DESCRIPTION} />
        <link rel="canonical" href={GUIDE_URL} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:locale" content="zh_CN" />
        <meta property="og:title" content={GUIDE_TITLE} />
        <meta property="og:description" content={GUIDE_DESCRIPTION} />
        <meta property="og:url" content={GUIDE_URL} />
        <meta property="og:image" content={SHARE_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="stylesheet" href={stylesheet} />
        <StructuredData data={guideSchema} />
      </head>
      <body><GoogleResourceGuide /></body>
    </html>
  );
}
