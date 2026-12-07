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

if (problems.length) {
  console.error(`检查没通过，共 ${problems.length} 处：\n` + problems.map((p) => '  ' + p).join('\n'));
  console.error('\n改 src/ 里对应的文字后重新运行 npm run build。');
  process.exit(1);
}
console.log(`检查通过：${files.length} 个文件，没有品牌写法、绝对化用语、升学承诺和电话号码问题。`);
