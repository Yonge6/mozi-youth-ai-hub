import { useEffect, useRef, useState } from 'react';
import type { LangMode } from '../data/i18n';

// 灯绳：和主站 mozi.wonderelian.com 的一模一样。往下拉一下（或点一下）开关灯。
// 是否夜间记在这台设备的浏览器里（aimc-night）；没记过就跟系统的深色设置走（见 index.html 里那行脚本）。
export function LampCord({ lang }: { lang: LangMode }) {
  const cordRef = useRef<HTMLButtonElement>(null);
  const [night, setNight] = useState(false);
  const [tip, setTip] = useState('');
  const [tucked, setTucked] = useState(false);
  const drag = useRef({ on: false, moved: false, startY: 0, pulled: 0 });
  const tipTimer = useRef(0);
  const rest = tucked ? 6 : 24;

  useEffect(() => {
    setNight(document.documentElement.classList.contains('night'));
    const onScroll = () => setTucked(window.scrollY > 120);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const setLen = (px: number) => cordRef.current?.style.setProperty('--len', px + 'px');
  useEffect(() => {
    if (!drag.current.on) setLen(rest);
  }, [rest]);

  function flip() {
    const root = document.documentElement;
    const to = !root.classList.contains('night');
    const apply = () => {
      root.classList.toggle('night', to);
      try {
        window.localStorage.setItem('aimc-night', to ? '1' : '0');
      } catch {
        // ignore
      }
      setNight(to);
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bead = cordRef.current?.querySelector('.bead')?.getBoundingClientRect();
    const start = (document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }).startViewTransition;
    if (!reduce && start && bead) {
      // 从灯绳的珠子开始，一圈一圈把整页变暗（或变亮）
      const x = bead.left + bead.width / 2;
      const y = bead.top + bead.height / 2;
      const tr = start.call(document, apply);
      tr.ready
        .then(() => {
          const far = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
          root.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
            { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' }
          );
        })
        .catch(() => {});
    } else if (!reduce) {
      root.classList.add('theme-fade');
      apply();
      window.setTimeout(() => root.classList.remove('theme-fade'), 650);
    } else apply();
    setTip(
      to
        ? lang === 'en'
          ? 'Lights off. The inventors are still at it ✦'
          : '关灯了。发明家的灯还亮着 ✦'
        : lang === 'en'
          ? 'Morning! Back to making.'
          : '天亮了，接着造！'
    );
    window.clearTimeout(tipTimer.current);
    tipTimer.current = window.setTimeout(() => setTip(''), 2200);
  }

  const bounce = () => {
    setLen(rest + 18);
    window.setTimeout(() => setLen(rest), 120);
  };

  const label = night
    ? lang === 'en'
      ? 'Pull the cord to turn the lights on'
      : '拉一下灯绳，开灯'
    : lang === 'en'
      ? 'Pull the cord to turn the lights off'
      : '拉一下灯绳，关灯';

  return (
    <>
      <button
        ref={cordRef}
        type="button"
        className={'cord' + (tucked ? ' tucked' : '')}
        aria-label={label}
        title={label}
        aria-pressed={night}
        onPointerDown={(e) => {
          drag.current = { on: true, moved: false, startY: e.clientY, pulled: 0 };
          e.currentTarget.classList.add('pulling');
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.on) return;
          d.pulled = Math.max(0, Math.min(40, e.clientY - d.startY));
          if (d.pulled > 3) d.moved = true;
          setLen(rest + d.pulled);
        }}
        onPointerUp={(e) => {
          const d = drag.current;
          if (!d.on) return;
          d.on = false;
          e.currentTarget.classList.remove('pulling');
          if (!d.moved) bounce();
          else setLen(rest);
          if (!d.moved || d.pulled > 16) flip();
        }}
        onPointerCancel={(e) => {
          drag.current.on = false;
          e.currentTarget.classList.remove('pulling');
          setLen(rest);
        }}
        onClick={(e) => {
          // 键盘回车或空格
          if (e.detail === 0) {
            bounce();
            flip();
          }
        }}
      >
        <span className="line" />
        <span className="bead" aria-hidden="true" />
      </button>
      <div className={'cord-tip' + (tip ? ' show' : '')} aria-live="polite">
        {tip}
      </div>
    </>
  );
}
