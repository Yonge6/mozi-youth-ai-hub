import { ArrowUpRight, Sparkles } from 'lucide-react';
import type { LangMode } from '../data/i18n';

interface MoziBannerProps {
  lang: LangMode;
}

export function MoziBanner({ lang }: MoziBannerProps) {
  return (
    <section id="mozi" className="section mozi-cta-section reveal">
      <div className="container">
        <div className="mozi-promo-bento">
          <div className="mozi-promo-orbs" aria-hidden="true">
            <span className="promo-orb promo-orb-1" />
            <span className="promo-orb promo-orb-2" />
          </div>

          <div className="mozi-promo-left">
            <div className="mozi-chip mozi-chip--butter">
              <Sparkles size={13} />
              <span>
                {lang === 'en'
                  ? 'Hands-On Project Camp · Partner Program'
                  : '从线上启蒙走向线下实战 · 延伸推荐'}
              </span>
            </div>

            <h2 className="mozi-promo-title">
              {lang === 'en' ? (
                <>
                  Ready to Build Real AI Projects?
                  <br />
                  Explore <span className="grad-text">Mozi AI Studio</span>
                </>
              ) : (
                <>
                  想用 AI 做出真作品？
                  <br />
                  欢迎了解 <span className="grad-text">墨子AI造物</span>
                </>
              )}
            </h2>

            <p className="mozi-promo-desc">
              {lang === 'en'
                ? 'Learn by competing: kids act as real project owners while AI acts as their team. Small 1:4 mentorship cohorts where children build launchable works and parents level up alongside them.'
                : '「以赛代练，用 AI 做出真作品」—— 不止学“怎么用 AI”，更练“当项目负责人”。1:4 导师带队小班制，每个作品对准真实赛事截止日，孩子在教室做出能上线、能分享的真作品，家长同步升级。'}
            </p>

            <div className="mozi-promo-chips">
              <span className="ghost-chip">
                {lang === 'en' ? 'Ages 10–13 Focus' : '10–13 岁青少年实践'}
              </span>
              <span className="ghost-chip">
                {lang === 'en' ? '1:4 Small Cohort Mentorship' : '1:4 导师小班带队'}
              </span>
              <span className="ghost-chip">
                {lang === 'en' ? 'Competition-Driven Projects' : '以赛代练 · 真实作品上线'}
              </span>
              <span className="ghost-chip">
                {lang === 'en' ? 'Kids + Parents Dual Track' : '孩子线 + 家长线同步升级'}
              </span>
            </div>
          </div>

          <div className="mozi-promo-right">
            <div className="mozi-promo-card">
              <div className="mozi-promo-brand">
                <span className="brand-mark" aria-hidden="true">
                  <svg viewBox="0 0 36 36" width="34" height="34" fill="none">
                    <defs>
                      <linearGradient id="mp1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF7A59" />
                        <stop offset="55%" stopColor="#FFB83D" />
                        <stop offset="100%" stopColor="#3CCB9B" />
                      </linearGradient>
                      <linearGradient id="mp2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#4466FF" />
                        <stop offset="100%" stopColor="#9B7BFF" />
                      </linearGradient>
                    </defs>
                    <path d="M5 24 L19 6 L24 19 Z" fill="url(#mp1)" />
                    <path d="M13 28 L31 12 L25 27 Z" fill="url(#mp2)" opacity="0.92" />
                    <circle cx="24" cy="11" r="3" fill="#FFC53D" />
                  </svg>
                </span>
                <div>
                  <div className="mozi-promo-name">
                    {lang === 'en' ? 'Mozi AI Studio' : '墨子AI造物'}
                  </div>
                  <div className="mozi-promo-sub">
                    {lang === 'en'
                      ? 'Raising Builders of the AI Era'
                      : '培养 AI 时代的发明家'}
                  </div>
                </div>
              </div>

              <div className="mozi-promo-metrics">
                <div>
                  <strong>4</strong>
                  <span>{lang === 'en' ? 'Tiered Tracks' : '档进阶课程'}</span>
                </div>
                <div>
                  <strong>1:4</strong>
                  <span>{lang === 'en' ? 'Mentor Ratio' : '导师配比'}</span>
                </div>
                <div>
                  <strong>≤12</strong>
                  <span>{lang === 'en' ? 'Class Size' : '人小班'}</span>
                </div>
              </div>

              <a
                href="https://mozi.wonderelian.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mozi-btn mozi-btn--dark mozi-promo-btn"
              >
                <span>
                  {lang === 'en' ? 'Visit mozi.wonderelian.com' : '前往「墨子AI造物」官网'}
                </span>
                <ArrowUpRight size={17} />
              </a>

              <div className="mozi-promo-url">https://mozi.wonderelian.com/</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
