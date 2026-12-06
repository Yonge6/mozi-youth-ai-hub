import { useRef, type MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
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
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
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
              {lang === 'en' ? 'Free AI learning · Ages 5–18' : '小学至高中 · 官方免费课程'}
            </div>

            <h1 className="mozi-h1">
              {lang === 'en' ? (
                <>
                  <span>Free AI courses for young learners</span>
                  <span className="grad-text">Watch, play and build</span>
                </>
              ) : (
                <>
                  <span>青少年免费 AI 课程</span>
                  <span className="grad-text">看视频、玩游戏、动手学</span>
                </>
              )}
            </h1>

            <p className="mozi-lead-color">
              {lang === 'en'
                ? 'Start with videos and games from Google and Google DeepMind. Explore more courses from Harvard, MIT, Stanford and Code.org.'
                : '从 Google 和 Google DeepMind 的人工智能视频、互动游戏入门，再按学段选学 MIT、哈佛、斯坦福和 Code.org 等机构的免费资源。'}
            </p>

            <div className="hero-cta-row">
              <a href="#google-videos" className="mozi-btn mozi-btn--dark">
                <span>{lang === 'en' ? 'Watch Google videos' : '看 Google 视频'}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#matcher" className="mozi-btn mozi-btn--white">
                {lang === 'en' ? 'Find a course' : '按学段选课'}
              </a>
              <a href="#roadmap" className="mozi-btn mozi-btn--white hero-cta-desktop">
                {lang === 'en' ? 'Learning roadmap' : '分学段学习路线'}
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
                ? 'Free courses'
                : '免费课程'}
            </div>
          </div>
          <div className="pastel-stat pastel-stat--par">
            <div className="pastel-stat-num">{noCodeCount}</div>
            <div className="pastel-stat-label">
              {lang === 'en'
                ? 'No code'
                : '零代码入门'}
            </div>
          </div>
          <div className="pastel-stat pastel-stat--but">
            <div className="pastel-stat-num">{chineseCount}</div>
            <div className="pastel-stat-label">
              {lang === 'en'
                ? 'Chinese support'
                : '支持中文'}
            </div>
          </div>
          <div className="pastel-stat pastel-stat--cor">
            <div className="pastel-stat-num">{lessonPlanCount}</div>
            <div className="pastel-stat-label">
              {lang === 'en'
                ? 'With lesson plans'
                : '附带教案'}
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
