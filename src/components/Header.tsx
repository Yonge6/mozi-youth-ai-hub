import { useEffect, useRef, useState } from 'react';
import { Bookmark, Lock, Menu, X } from 'lucide-react';
import type { LangMode } from '../data/i18n';
import { MoziLogo } from './MoziLogo';
import { LampCord } from './LampCord';
import { MAIN_SITE, SITE_NAV, mainSiteUrl } from '../data/site-nav';

interface HeaderProps {
  lang: LangMode;
  savedCount: number;
  onChangeLang: (lang: LangMode) => void;
  onOpenPlan: () => void;
}

export function Header({
  lang,
  savedCount,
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
        <a href={MAIN_SITE + '?lang=' + lang} className="brand" aria-label={lang === 'en' ? 'Mozi AI Maker home' : '墨子AI造物首页'}>
          <span className="brand-mark" aria-hidden="true">
            <MoziLogo size={34} idPrefix="nav" />
          </span>
          <div className="brand-text">
            <span className="brand-title">{lang === 'en' ? 'Mozi AI Maker' : '墨子AI造物'}</span>
            <span className="brand-sub">
              {lang === 'en' ? 'Raising inventors for the AI era' : '培养AI时代的发明家'}
            </span>
          </div>
        </a>

        <nav
          ref={navRef}
          id="site-navigation"
          className={menuOpen ? 'header-nav is-open' : 'header-nav'}
          aria-label={lang === 'en' ? 'Main navigation' : '主导航'}
        >
          {SITE_NAV.map((link) =>
            link.path === null ? (
              <a key={link.key} href="#top" className="is-current" aria-current="page" onClick={() => setMenuOpen(false)}>
                {link[lang]}
              </a>
            ) : (
              <a key={link.key} href={mainSiteUrl(link.path, lang)} className={link.key === 'partner' ? 'lock' : undefined}>
                {link.key === 'partner' && <Lock size={13} aria-hidden="true" />}
                {link[lang]}
              </a>
            )
          )}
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
            className="mozi-plan-btn"
            title={planLabel}
            aria-label={savedCount ? planLabel + ' (' + savedCount + ')' : planLabel}
            onClick={() => {
              setMenuOpen(false);
              onOpenPlan();
            }}
          >
            <Bookmark size={17} fill={savedCount > 0 ? 'currentColor' : 'none'} aria-hidden="true" />
            {savedCount > 0 && (
              <span key={savedCount} className="mozi-cta-count" aria-hidden="true">
                {savedCount}
              </span>
            )}
          </button>

          <a className="mozi-cta-pill" href={mainSiteUrl('#book', lang)}>
            {lang === 'en' ? 'Book a visit' : '预约体验'}
          </a>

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
        <LampCord lang={lang} />
      </div>
    </header>
  );
}
