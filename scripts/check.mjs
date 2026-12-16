// 发布前检查：扫描 dist/ 里所有给访客看的文字（页面、脚本、文本文件）。
// 不通过就让 npm run build 失败，并说明该怎么改。
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));

const RULES = [
  { name: '品牌写法', re: /墨子 AI 造物|墨子 AI(?!\s*[a-zA-Z])|Mozi AI Studio/g, fix: '品牌写法是“墨子AI造物”（不加空格），英文是“Mozi AI Maker”。' },
  { name: '绝对化用语', re: /world[’']s (?:best|most|highest|top|leading)|world-class|顶尖|最强|最权威|最具权威|全球最|口碑第一|第一名校|神课|享誉全球|风靡全球/gi, fix: '广告法绝对化用语。改成平实说法，需要时写“全球前沿”。' },
  { name: '升学或获奖承诺', re: /升学|录取|保送|包获奖|保证获奖|稳拿/g, fix: '不说对升学有帮助、不承诺获奖。' },
  { name: '电话号码', re: /["'`]tel:|(?<![\w-])(?:\+?86[ -]?)?1[3-9]\d(?:[ -]?\d{4}){2}(?![\w-])/g, fix: '不展示电话号码。联系方式只用微信号 yonge6 和二维码。' },
];

const TEXT = /\.(html|js|txt|xml|json|vtt|svg)$/;
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (TEXT.test(name)) files.push(p);
  }
})(DIST);

const problems = [];
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  for (const { name, re, fix } of RULES) {
    for (const m of text.matchAll(re)) {
      // 只报规则、文件和位置，不把原文写进构建日志（原文里可能有电话号码）
      const line = text.slice(0, m.index).split('\n').length;
      const col = m.index - text.lastIndexOf('\n', m.index - 1);
      const what = name === '电话号码' ? name : `${name}“${m[0]}”`;
      problems.push(`${relative(DIST, file)} 第 ${line} 行第 ${col} 个字符：${what}\n    → ${fix}`);
    }
  }
}

// 和主站是一个整体：首页的导航要有主站每个栏目的入口，页脚要有备案号
{
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  const nav = (home.match(/<nav[^>]*id="site-navigation"[\s\S]*?<\/nav>/) || [''])[0];
  // 栏目和右上按钮照主站 src/partials/nav.html：主站源码在本机就逐项、按顺序对照，不在就用最后一次对齐时的清单
  const mainNavFile = new URL('../../site/src/partials/nav.html', import.meta.url);
  const mainNav = existsSync(mainNavFile) ? readFileSync(mainNavFile, 'utf8') : '';
  // 线上构建（GitHub Pages）只有本仓库、读不到主站源码，用这份备用清单。审查拦截过：主站加了栏目、这里没跟上，线上构建失败。
  // 所以本机有主站源码时，备用清单也必须和主站一致，过期了先在本机拦住。
  const FALLBACK_LINKS = ['study.html', 'boost.html', 'online.html', 'wellbeing.html', 'parents.html', 'about.html'];
  const mainLinks = mainNav ? [...(mainNav.match(/<nav[\s\S]*?<\/nav>/) || [''])[0].matchAll(/href="([^"]+)"/g)].map((m) => m[1]) : FALLBACK_LINKS;
  if (mainNav && FALLBACK_LINKS.join(' ') !== mainLinks.join(' '))
    problems.push(`scripts/check.mjs 的备用导航清单过期了，线上构建读不到主站源码时会失败\n    主站：${mainLinks.join(' ')}\n    清单：${FALLBACK_LINKS.join(' ')}\n    → 把 FALLBACK_LINKS 改成和主站一样。`);
  // 按钮按 class 找、再单独读 href，不依赖属性先后
  const ctaTag = mainNav ? [...mainNav.replace(/<nav[\s\S]*?<\/nav>/, '').matchAll(/<a\b[^>]*>/g)].map((m) => m[0]).find((a) => /\bclass="[^"]*\bbtn\b[^"]*"/.test(a)) : '';
  const FALLBACK_CTA = 'online.html#book';
  const mainCta = mainNav ? ((ctaTag || '').match(/\bhref="([^"]+)"/) || ['', ''])[1] : FALLBACK_CTA;
  if (mainNav && !mainCta) problems.push('主站 site/src/partials/nav.html 里找不到右上角按钮（class 含 btn 的链接）\n    → 先看主站页头是不是改了写法，再改这里的读取方式。');
  else if (mainNav && mainCta !== FALLBACK_CTA) problems.push(`scripts/check.mjs 的备用按钮地址过期了（主站是 ${mainCta}，这里是 ${FALLBACK_CTA}），线上构建会失败\n    → 把 FALLBACK_CTA 改成和主站一样。`);
  const hubLinks = [...nav.matchAll(/href="https:\/\/mozi\.wonderelian\.com\/([^"?#]*)(?:\?lang=(?:zh|en))?(#[^"]*)?"/g)].map((m) => m[1] + (m[2] || ''));
  if (hubLinks.join(' ') !== mainLinks.join(' '))
    problems.push(`index.html 的导航栏目和主站不一致\n    主站：${mainLinks.join(' ')}\n    本站：${hubLinks.join(' ')}\n    → 改 src/data/site-nav.ts 的 SITE_NAV，顺序也要一样。`);
  const [ctaFile, ctaHash] = mainCta.split('#');
  if (!new RegExp(`class="mozi-cta-pill" href="https://mozi\\.wonderelian\\.com/${ctaFile.replace('.', '\\.')}\\?lang=(zh|en)${ctaHash ? '#' + ctaHash : ''}"`).test(home))
    problems.push(`右上角按钮没有指向主站的 ${mainCta}\n    → 改 src/data/site-nav.ts 的 SITE_CTA。`);
  // 主站已改成家庭学习、育儿群、一休专栏；旧的线下一日营、课程体系、预约体验不再出现
  // 只查页头、页底的墨子介绍和联系区、页脚：课程简介里本来就可能有“课程体系”这类词
  const ours = ['<header', '<section id="mozi"', '<footer'].map((start) => { const i = home.indexOf(start); const tag = start.slice(1).split(' ')[0]; return i < 0 ? '' : home.slice(i, home.indexOf('</' + tag + '>', i)); }).join(' ');
  const old = ours.replace(/<[^>]+>/g, ' ').match(/一日体验|课程体系|预约体验|首站深圳|闭门会|Maker Day|Book a visit/g);
  if (old) problems.push(`index.html 还写着旧方向：${[...new Set(old)].join('、')}\n    → 改成主站现在的家庭学习、育儿群、一休专栏（src/components/MoziBanner.tsx、MoziContact.tsx、src/data/site-nav.ts）。`);
  if (!/<a[^>]*href="https:\/\/beian\.miit\.gov\.cn\/?"[^>]*>\s*京ICP备19022034号-4\s*<\/a>/.test(home)) problems.push('index.html 页脚没有备案号\n    → 页脚要有“京ICP备19022034号-4”，链接到 beian.miit.gov.cn。');
  // 网站覆盖启蒙（3–6 岁）到高中，站名不能只写“青少年”
  const title = (home.match(/<title>([^<]*)<\/title>/) || ['', ''])[1];
  if (!title.includes('儿童')) problems.push(`index.html 的标题“${title}”只写了青少年\n    → 本站覆盖启蒙到高中，标题写“儿童和青少年”。`);
  if (/全球青少年 AI|Global Youth AI/.test(home)) problems.push('index.html 里还有“全球青少年 AI / Global Youth AI”的站名\n    → 改成“全球儿童与青少年 AI 课程导航 / Global Kids & Teens AI Hub”（在 src/data/i18n.ts）。');
  if (!/启蒙 \(3–6岁\)/.test(home)) problems.push('index.html 的学段选项里没有“启蒙 (3–6岁)”\n    → 学段在 src/data/courses.ts 的 AGE_GROUP_OPTIONS 和 CourseMatcher 的 AGE_OPTIONS。');
  for (const m of home.matchAll(/href="#([\w-]+)"/g)) {
    if (m[1] !== 'top' && !new RegExp(`\\sid="${m[1]}"`).test(home)) problems.push(`index.html 的页内链接 #${m[1]} 没有对应位置\n    → 改链接，或给版块加上这个 id。`);
  }
}

if (problems.length) {
  console.error(`检查没通过，共 ${problems.length} 处：\n` + problems.map((p) => '  ' + p).join('\n'));
  console.error('\n改 src/ 里对应的文字后重新运行 npm run build。');
  process.exit(1);
}
console.log(`检查通过：${files.length} 个文件，没有品牌写法、绝对化用语、升学承诺和电话号码问题。`);
