import { ArrowUpRight, Sparkles } from 'lucide-react';
import type { LangMode } from '../data/i18n';
import { MoziContact } from './MoziContact';
import { MoziLogo } from './MoziLogo';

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
                  Explore <span className="grad-text">Mozi AI Maker</span>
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
                  <MoziLogo size={36} idPrefix="promo" />
                </span>
                <div>
                  <div className="mozi-promo-name">
                    {lang === 'en' ? 'Mozi AI Maker' : '墨子AI造物'}
                  </div>
                  <div className="mozi-promo-sub">
                    {lang === 'en'
                      ? 'Raising inventors for the AI era'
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

              <a className="mozi-promo-contact" href="#contact">
                {lang === 'en' ? 'Contact & bookings' : '咨询与预约'}
              </a>
            </div>
          </div>
        </div>
        <MoziContact lang={lang} />
        <aside id="wodemac" className="wodemac-ad" aria-labelledby="wodemac-ad-title">
          <div className="wodemac-ad-content">
            <div className="wodemac-ad-brand">
              <span className="wodemac-ad-label">{lang === 'en' ? 'Advertisement' : '广告'}</span>
              <span>WodeMac</span>
            </div>
            <h3 id="wodemac-ad-title">
              {lang === 'en' ? 'Leading AI tools on one Mac' : '一台 Mac，用上全球顶尖 AI'}
            </h3>
            <ul className="wodemac-ad-models" aria-label={lang === 'en' ? 'AI tools' : 'AI 工具'}>
              <li>Claude</li>
              <li>Gemini</li>
              <li>ChatGPT</li>
            </ul>
            <p>
              {lang === 'en'
                ? 'Connect remotely to your dedicated Mac mini in California, then sign in to your AI accounts in the browser.'
                : '美国加州独享 Mac mini。远程连接后，用自己的账号在浏览器里使用这些 AI 工具。'}
            </p>
            <a
              className="wodemac-ad-cta"
              href={lang === 'en' ? 'https://wodemac.com/en.html#pricing' : 'https://wodemac.com/#pricing'}
              target="_blank"
              rel="sponsored noopener"
            >
              {lang === 'en' ? 'View rental plans' : '查看租赁方案'}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="wodemac-ad-visual" aria-hidden="true">
            <img
              src={import.meta.env.BASE_URL + 'wodemac/mac-mini.webp'}
              alt=""
              width="1440"
              height="1090"
              loading="lazy"
              decoding="async"
            />
          </div>
        </aside>
      </div>
    </section>
  );
}
