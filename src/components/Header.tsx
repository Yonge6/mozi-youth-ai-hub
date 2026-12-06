import { useEffect, useRef, useState } from 'react';
import { Bookmark, Menu, X } from 'lucide-react';
import type { LangMode } from '../data/i18n';
import { MoziLogo } from './MoziLogo';

interface HeaderProps {
  lang: LangMode;
  savedCount: number;
  hasVideos?: boolean;
  activeSection?: string;
  onChangeLang: (lang: LangMode) => void;
  onOpenPlan: () => void;
}

const NAV_LINKS = [
  { id: 'google-videos', zh: 'Google 视频', en: 'Google videos' },
  { id: 'google-games', zh: 'Google 游戏', en: 'Google games' },
  { id: 'matcher', zh: '快速选课', en: 'Quick Pick' },
  { id: 'catalog', zh: '课程库', en: 'Courses' },
  { id: 'videos', zh: '双语视频', en: 'Videos' },
  { id: 'roadmap', zh: '学习路线', en: 'Roadmap' },
  { id: 'playbook', zh: '上手锦囊', en: 'Playbook' },
  { id: 'mozi', zh: '墨子 AI 造物', en: 'About Mozi' },
];

export function Header({
  lang,
  savedCount,
  hasVideos = false,
  activeSection = '',
  onChangeLang,
  onOpenPlan,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    navRef.current?.querySelector('a')?.focus({ preventScroll: true });

    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen]);

  const planLabel = lang === 'en' ? 'My Plan' : '学习清单';
  const menuLabel = lang === 'en' ? 'Navigation menu' : '页面菜单';

  return (
    <header className="mozi-nav" ref={headerRef}>
      <div className="mozi-nav-pill">
        <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <MoziLogo size={34} idPrefix="nav" />
          </span>
          <div className="brand-text">
            <span className="brand-title">{lang === 'en' ? 'Mozi AI Maker' : '墨子 AI 造物'}</span>
            <span className="brand-sub">
              {lang === 'en' ? 'Free AI courses for young makers' : '全球青少年 AI 课程导航'}
            </span>
          </div>
        </a>

        <nav
          ref={navRef}
          id="site-navigation"
          className={menuOpen ? 'header-nav is-open' : 'header-nav'}
          aria-label={lang === 'en' ? 'Page navigation' : '页面导航'}
        >
          {NAV_LINKS.filter(({ id }) => id !== 'videos' || hasVideos).map((link) => (
            <a
              key={link.id}
              href={'#' + link.id}
              className={activeSection === link.id ? 'is-current' : ''}
              aria-current={activeSection === link.id ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {link[lang]}
            </a>
          ))}
        </nav>

        <div className="header-right">
          <button
            type="button"
            className="mozi-lang-btn"
            onClick={() => onChangeLang(lang === 'zh' ? 'en' : 'zh')}
            aria-label={lang === 'zh' ? 'Switch to English' : '切换为中文'}
          >
            {lang === 'zh' ? 'EN' : '中文'}
          </button>

          <button
            type="button"
            className="mozi-cta-pill"
            aria-label={savedCount ? planLabel + ' (' + savedCount + ')' : planLabel}
            onClick={() => {
              setMenuOpen(false);
              onOpenPlan();
            }}
          >
            <Bookmark size={17} fill={savedCount > 0 ? 'currentColor' : 'none'} aria-hidden="true" />
            <span className="mozi-cta-label">{planLabel}</span>
            {savedCount > 0 && (
              <span key={savedCount} className="mozi-cta-count" aria-hidden="true">
                {savedCount}
              </span>
            )}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            className="mozi-menu-btn"
            aria-label={menuLabel}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
