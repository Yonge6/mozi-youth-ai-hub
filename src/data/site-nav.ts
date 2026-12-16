// 全站导航：和主站 mozi.wonderelian.com 的 src/partials/nav.html 是同一套栏目、同一个顺序。
// 改栏目时两边一起改；scripts/check.mjs 会核对这里列的入口都出现在页面里。
export const MAIN_SITE = 'https://mozi.wonderelian.com/';

// 英文照主站 src/assets/i18n-en.js 的译法
export const SITE_NAV = [
  { key: 'study', path: 'study.html', zh: '家庭学习', en: 'Learning' },
  { key: 'boost', path: 'boost.html', zh: '学科提效', en: 'Study boost' },
  { key: 'online', path: 'online.html', zh: '育儿群', en: 'Community' },
  { key: 'wellbeing', path: 'wellbeing.html', zh: '一休专栏', en: 'Wellbeing' },
  { key: 'parents', path: 'parents.html', zh: '家长须知', en: 'Parent guide' },
  { key: 'about', path: 'about.html', zh: '关于我们', en: 'About' },
  { key: 'hub', path: null, zh: 'AI 课导航', en: 'AI resources' }, // 就是本站，主站把它放在页脚
] as const;

/** 右上角按钮：和主站一样是“申请进群” */
export const SITE_CTA = { path: 'online.html#book', zh: '申请进群', en: 'Join group' } as const;

/** 页脚三栏：和主站 src/partials/footer.html 一样（path 为 null 是本站，https 开头是别的站） */
export const SITE_FOOTER = [
  { zh: '和我们一起', en: 'Get involved', links: [
    { path: 'study.html', zh: 'AI 家庭学习计划', en: 'Family learning plan' },
    { path: 'boost.html', zh: 'AI 学科提效', en: 'Study boost' },
    { path: 'online.html', zh: 'AI 育儿交流群', en: 'AI parent community' },
    { path: 'day.html', zh: '亲子活动', en: 'Family workshops' },
    { path: 'club.html', zh: '家庭创造者俱乐部', en: 'Family Creators Club' },
  ] },
  { zh: '家庭资源', en: 'Family resources', links: [
    { path: 'wellbeing.html', zh: '一休 · 情绪与成长', en: 'Yixiu · Growing together' },
    { path: 'parents.html#faq', zh: '常见问题', en: 'FAQ' },
    { path: 'contests.html', zh: '比赛日历', en: 'Contest calendar' },
    { path: null, zh: 'AI 课导航', en: 'AI resources' },
    { path: 'https://kit.wonderelian.com', zh: 'AI 游戏资料站', en: 'AI Game Kit' },
  ] },
  { zh: '了解我们', en: 'About', links: [
    { path: 'about.html#story', zh: '品牌故事', en: 'Our story' },
    { path: 'about.html#founder', zh: '创始人', en: 'Founder' },
    { path: 'partner.html', zh: '合作伙伴入口', en: 'Partners' },
    { path: 'https://wonderelian.com', zh: 'WonderElian.com', en: 'WonderElian.com' },
  ] },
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
