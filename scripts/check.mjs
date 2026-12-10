// 发布前检查：扫描 dist/ 里所有给访客看的文字（页面、脚本、文本文件）。
// 不通过就让 npm run build 失败，并说明该怎么改。
import { readdirSync, readFileSync, statSync } from 'node:fs';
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
  for (const page of ['day.html', 'courses.html', 'contests.html', 'parents.html', 'about.html']) {
    if (!new RegExp(`href="https://mozi\\.wonderelian\\.com/${page.replace('.', '\\.')}(\\?lang=(zh|en))?"`).test(nav))
      problems.push(`index.html 的导航里没有主站 ${page} 的入口\n    → 栏目在 src/data/site-nav.ts，要和主站 src/partials/nav.html 一致。`);
  }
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
