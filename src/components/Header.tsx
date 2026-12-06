import { Bookmark } from 'lucide-react';
import { SITE_STRINGS, type LangMode } from '../data/i18n';
import { pickText } from './BilingualText';
import { MoziLogo } from './MoziLogo';

interface HeaderProps {
  lang: LangMode;
  savedCount: number;
  hasVideos?: boolean;
  activeSection?: string;
  onChangeLang: (lang: LangMode) => void;
  onOpenPlan: () => void;
}

export function Header({
  lang,
  savedCount,
  hasVideos = false,
  activeSection = '',
  onChangeLang,
  onOpenPlan,
}: HeaderProps) {
  return (
    <header className="mozi-nav">
      <div className="mozi-nav-pill">
        <a href="#top" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <MoziLogo size={34} idPrefix="nav" />
          </span>
          <div className="brand-text">
            <span className="brand-title">
              {pickText(SITE_STRINGS.brandTitle, lang)}
            </span>
            <span className="brand-sub">
              {lang === 'en'
                ? 'Raising inventors for the AI era · Free Curated Courses'
                : '公益精选 · 让每个孩子零门槛学好 AI'}
            </span>
          </div>
        </a>

        <nav className="header-nav" aria-label="页面导航 / Navigation">
          <a href="#matcher" className={activeSection === 'matcher' ? 'is-current' : ''}>
            {lang === 'en' ? 'Quick Pick' : '快速选课'}
          </a>
          <a href="#catalog" className={activeSection === 'catalog' ? 'is-current' : ''}>
            {lang === 'en' ? 'Courses' : '全部课程'}
          </a>
          {hasVideos && (
            <a href="#videos" className={activeSection === 'videos' ? 'is-current' : ''}>
              {lang === 'en' ? 'Videos' : '双语视频'}
            </a>
          )}
          <a href="#roadmap" className={activeSection === 'roadmap' ? 'is-current' : ''}>
            {lang === 'en' ? 'Roadmap' : '学习路线'}
          </a>
          <a href="#playbook" className={activeSection === 'playbook' ? 'is-current' : ''}>
            {lang === 'en' ? 'Playbook' : '上手锦囊'}
          </a>
          <a href="#mozi" className={activeSection === 'mozi' ? 'is-current' : ''}>
            {lang === 'en' ? 'Mozi AI Maker' : '墨子AI造物'}
          </a>
        </nav>

        <div className="header-right">
          <button
            type="button"
            className="mozi-lang-btn"
            onClick={() => onChangeLang(lang === 'zh' ? 'en' : 'zh')}
            aria-label="切换中英文 / Toggle Language"
            title={lang === 'zh' ? 'Switch to English' : '切换为中文'}
          >
            {lang === 'zh' ? 'EN' : '中文'}
          </button>

          <button
            type="button"
            className="mozi-cta-pill"
            onClick={onOpenPlan}
          >
            <Bookmark size={14} fill={savedCount > 0 ? 'currentColor' : 'none'} />
            <span>{lang === 'en' ? 'My Plan' : '学习清单'}</span>
            {savedCount > 0 && (
              <span key={savedCount} className="mozi-cta-count">
                {savedCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
