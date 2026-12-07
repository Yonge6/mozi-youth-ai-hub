// 全站导航：和主站 mozi.wonderelian.com 的 src/partials/nav.html 是同一套栏目、同一个顺序。
// 改栏目时两边一起改；scripts/check.mjs 会核对这里列的入口都出现在页面里。
export const MAIN_SITE = 'https://mozi.wonderelian.com/';

export const SITE_NAV = [
  { key: 'day', path: 'day.html', zh: '一日体验', en: 'Maker Day' },
  { key: 'courses', path: 'courses.html', zh: '课程体系', en: 'Programmes' },
  { key: 'contests', path: 'contests.html', zh: '比赛日历', en: 'Contest calendar' },
  { key: 'free', path: null, zh: '免费 AI 课', en: 'Free AI courses' }, // 就是本站
  { key: 'parents', path: 'parents.html', zh: '家长须知', en: 'For parents' },
  { key: 'about', path: 'about.html', zh: '关于我们', en: 'About' },
  { key: 'partner', path: 'partner.html', zh: '合作伙伴', en: 'Partners' }, // 带锁的那个
] as const;

/** 去主站的链接带上当前语言，那边打开就是同一种语言 */
export function mainSiteUrl(path: string, lang: 'zh' | 'en'): string {
  const [file, hash] = path.split('#');
  return MAIN_SITE + file + '?lang=' + lang + (hash ? '#' + hash : '');
}

/** 本页内的版块，显示在首屏下面的一排小按钮里 */
export const PAGE_SECTIONS = [
  { id: 'matcher', zh: '快速选课', en: 'Quick pick' },
  { id: 'google-videos', zh: '视频', en: 'Videos' },
  { id: 'google-games', zh: '游戏', en: 'Games' },
  { id: 'catalog', zh: '课程库', en: 'Courses' },
  { id: 'roadmap', zh: '学习路线', en: 'Roadmap' },
  { id: 'playbook', zh: '上手锦囊', en: 'Playbook' },
] as const;
