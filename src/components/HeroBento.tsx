import { useRef, type MouseEvent } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { COURSES } from '../data/courses';
import type { LangMode } from '../data/i18n';

interface HeroBentoProps {
  lang: LangMode;
}

const MARQUEE_ITEMS = [
  'Harvard GSE × Common Sense',
  'MIT RAISE Day of AI',
  'Stanford HAI CRAFT',
  'Google DeepMind Experience AI',
  'Google Research AI Quests',
  'Code.org AI for Oceans',
  'Harvard CS50AI',
  'University of Helsinki Elements of AI',
  'Machine Learning for Kids',
  'Kaggle Learn',
  'AI4K12 Standards',
];

export function HeroBento({ lang }: HeroBentoProps) {
  const chineseCount = COURSES.filter((c) => c.hasChineseSupport).length;
  const noCodeCount = COURSES.filter((c) => c.noCodeRequired).length;
  const lessonPlanCount = COURSES.filter((c) => c.hasLessonPlans).length;
  const heroCardRef = useRef<HTMLDivElement | null>(null);

  const handleHeroMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = heroCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--px', `${(nx * 18).toFixed(1)}px`);
    el.style.setProperty('--py', `${(ny * 14).toFixed(1)}px`);
  };

  const handleHeroMouseLeave = () => {
    const el = heroCardRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0px');
    el.style.setProperty('--py', '0px');
  };

  return (
    <section id="top" className="mozi-hero-sec">
      <div className="container">
        {/* Clean Single-Banner Mozi Hero Tile with Subtle Mouse Parallax */}
        <div
          ref={heroCardRef}
          className="bento-tile bento-tile--hero bento-tile--hero-wide"
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={handleHeroMouseLeave}
        >
          <div className="hero-orbs" aria-hidden="true">
            <span className="orb orb-sun" />
            <span className="orb orb-blue" />
            <span className="orb orb-mint" />
            <span className="orb orb-lilac" />
          </div>

          <div className="hero-wide-content">
            <div className="mozi-chip mozi-chip--butter">
              {lang === 'en'
                ? 'Bridging the Global AI Education Gap'
                : '抹平信息差 · 全球顶尖免费青少年 AI 课'}
            </div>

            <h1 className="mozi-h1">
              {lang === 'en' ? (
                <>
                  World-Class AI Courses:
                  <br />
                  <span className="grad-text">Free for Every Teen</span>
                </>
              ) : (
                <>
                  全球顶尖 AI 课：
                  <br />
                  <span className="grad-text">免费向每个孩子敞开</span>
                </>
              )}
            </h1>

            <p className="mozi-lead-color">
              {lang === 'en' ? (
                <>
                  <span className="c-kid">Kids learn from Harvard, MIT &amp; Google</span>,{' '}
                  <span className="c-par">parents and teachers guide with clarity.</span>
                </>
              ) : (
                <>
                  <span className="c-kid">精选哈佛、MIT、斯坦福、Google 与 Code.org 官方免费课</span>，
                  <span className="c-par">配齐中文导读、中英 AI 词汇卡与课堂教案指引。</span>
                </>
              )}
            </p>

            <div className="hero-ghost-chips">
              <span className="ghost-chip">
                {lang === 'en' ? 'Ages 5–18 K–12' : '覆盖小学至高中'}
              </span>
              <span className="ghost-chip">
                {lang === 'en' ? `${chineseCount} Chinese UI Ready` : `${chineseCount} 门原生支持中文`}
              </span>
              <span className="ghost-chip">
                {lang === 'en' ? '100% Verified Official Links' : '官方免费直达'}
              </span>
            </div>

            <div className="hero-cta-row">
              <a href="#catalog" className="mozi-btn mozi-btn--dark">
                <span>{lang === 'en' ? 'Browse All 23 Courses' : '浏览全部 23 门课程'}</span>
                <ArrowRight size={16} />
              </a>
              <a href="#roadmap" className="mozi-btn mozi-btn--white">
                {lang === 'en' ? 'View Age Roadmap' : '查看分学段学习路线'}
              </a>
              <a href="#mozi" className="mozi-btn mozi-btn--blue">
                <Sparkles size={15} />
                <span>{lang === 'en' ? 'Explore Mozi AI Studio' : '了解墨子AI造物'}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4 Pastel Bento Stat Tiles */}
        <div className="pastel-stats">
          <div className="pastel-stat pastel-stat--kid">
            <div className="pastel-stat-num">{COURSES.length}</div>
            <div className="pastel-stat-label">
              {lang === 'en'
                ? 'Verified global free AI courses'
                : '门全球核验免费 AI 课程'}
            </div>
          </div>
          <div className="pastel-stat pastel-stat--par">
            <div className="pastel-stat-num">{noCodeCount}</div>
            <div className="pastel-stat-label">
              {lang === 'en'
                ? 'Code-free beginner friendly'
                : '门零代码门槛直接上手'}
            </div>
          </div>
          <div className="pastel-stat pastel-stat--but">
            <div className="pastel-stat-num">{chineseCount}</div>
            <div className="pastel-stat-label">
              {lang === 'en'
                ? 'Official Chinese UI or captions'
                : '门原生支持简体中文/字幕'}
            </div>
          </div>
          <div className="pastel-stat pastel-stat--cor">
            <div className="pastel-stat-num">{lessonPlanCount}</div>
            <div className="pastel-stat-label">
              {lang === 'en'
                ? 'With free lesson plans & guides'
                : '门附带免费课堂教案与指南'}
            </div>
          </div>
        </div>

        {/* Subtle Institution Marquee Strip */}
        <div className="mozi-marquee" aria-label="全球来源机构">
          <div className="mozi-marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="marquee-item">
                {item}
                <span className="marquee-dot" aria-hidden="true">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
