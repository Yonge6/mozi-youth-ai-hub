import { ArrowUpRight, Sparkles } from 'lucide-react';
import type { LangMode } from '../data/i18n';
import { MoziContact } from './MoziContact';
import { MoziLogo } from './MoziLogo';
import { SITE_CTA, mainSiteUrl } from '../data/site-nav';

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
                  ? 'Bring AI home'
                  : '学完 AI 课，回到家里用起来'}
              </span>
            </div>

            <h2 className="mozi-promo-title">
              {lang === 'en' ? (
                <>
                  Homework and parenting, with a little help from AI
                  <br />
                  Meet <span className="grad-text">Mozi AI Maker</span>
                </>
              ) : (
                <>
                  陪作业、带孩子，让 AI 帮一把
                  <br />
                  欢迎了解 <span className="grad-text">墨子AI造物</span>
                </>
              )}
            </h2>

            <p className="mozi-promo-desc">
              {lang === 'en'
                ? 'Two ways in. The family learning plan helps with homework from Grade 3: explain less, and let your child think one step further. The AI parent community is for parents from pregnancy through age 18, sharing how to use AI in everyday family life.'
                : '两个入口：AI 家庭学习计划，陪三年级起的孩子写作业，少讲一遍，让孩子多想一步；AI 育儿交流群，孕期到孩子 18 岁的家长都能来，一起聊怎么用 AI 带孩子。'}
            </p>

            <div className="mozi-promo-chips">
              <span className="ghost-chip">
                {lang === 'en' ? 'Learning · Grade 3 and up' : '家庭学习 · 三年级起'}
              </span>
              <span className="ghost-chip">
                {lang === 'en' ? 'Community · pregnancy to 18' : '育儿群 · 孕期到 18 岁'}
              </span>
              <span className="ghost-chip">
                {lang === 'en' ? 'Yixiu · emotions and growth' : '一休 · 情绪与成长'}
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
                      ? 'Use AI to lighten the load and make time to create.'
                      : '让 AI 为家庭减负，把时间还给创造。'}
                  </div>
                </div>
              </div>

              <a
                href={mainSiteUrl('study.html', lang)}
                className="mozi-btn mozi-btn--dark mozi-promo-btn"
              >
                <span>
                  {lang === 'en' ? 'See the family learning plan' : '看看家庭学习计划'}
                </span>
                <ArrowUpRight size={17} />
              </a>

              <a
                href={mainSiteUrl(SITE_CTA.path, lang)}
                className="mozi-btn mozi-promo-btn"
              >
                <span>{lang === 'en' ? 'Join the parent group' : '申请进育儿群'}</span>
                <ArrowUpRight size={17} />
              </a>

              <a className="mozi-promo-contact" href="#contact">
                {lang === 'en' ? 'Add Elian on WeChat' : '加永歌微信聊聊'}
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
              {lang === 'en' ? 'Leading AI tools on one Mac' : '一台 Mac，用上全球前沿 AI'}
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
