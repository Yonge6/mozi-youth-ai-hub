import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  ExternalLink,
  Trash2,
  X,
} from 'lucide-react';
import {
  getCourseCover,
  type CourseResource,
} from '../data/courses';
import type { LangMode } from '../data/i18n';

interface LearningPlanDrawerProps {
  open: boolean;
  lang: LangMode;
  courses: CourseResource[];
  onClose: () => void;
  onRemove: (courseId: string) => void;
  onClearAll: () => void;
  onInspect: (course: CourseResource) => void;
}

export function LearningPlanDrawer({
  open,
  lang,
  courses,
  onClose,
  onRemove,
  onClearAll,
  onInspect,
}: LearningPlanDrawerProps) {
  const [copied, setCopied] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    setCopied(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus({ preventScroll: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyShareText = async () => {
    if (courses.length === 0) return;

    const header =
      lang === 'en'
        ? `My Global Youth AI Learning Plan (${courses.length} free courses):`
        : `【青少年 AI 免费学习清单】共挑选 ${courses.length} 门全球顶尖课程：`;

    const lines = courses.map((c, idx) => {
      if (lang === 'en') {
        return `${idx + 1}. ${c.title.en} (${c.ageLabel.en})\n   ${c.url}`;
      }
      const tags = [
        c.hasChineseSupport ? '支持中文' : null,
        c.noLoginRequired ? '免注册' : null,
        c.noCodeRequired ? '零代码' : '含Python编程',
      ]
        .filter(Boolean)
        .join(' · ');
      return `${idx + 1}. ${c.title.zh}\n   适合：${c.ageLabel.zh}（${tags}）\n   官网：${c.url}`;
    });

    const footer =
      lang === 'en'
        ? '\nCurated via Mozi AI Maker · Global Youth AI Hub'
        : '\n整理自「墨子AI造物 · 全球顶尖青少年 AI 教育导航」';

    try {
      await navigator.clipboard.writeText(`${header}\n\n${lines.join('\n\n')}${footer}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'en' ? 'My Learning Plan' : '我的学习清单'}
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div className="drawer-title-wrap">
            <Bookmark size={18} className="drawer-icon" />
            <div>
              <h2>{lang === 'en' ? 'My Learning Plan' : '我的 AI 学习清单'}</h2>
              <p>
                {lang === 'en'
                  ? `${courses.length} saved · Copy cleanly to share with family or class`
                  : `已收藏 ${courses.length} 门 · 支持一键复制发微信群或备忘录`}
              </p>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-close"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close learning plan' : '关闭清单'}
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {courses.length === 0 ? (
            <div className="drawer-empty">
              <Bookmark size={32} />
              <h3>{lang === 'en' ? 'Your list is empty' : '还没有收藏课程'}</h3>
              <p>
                {lang === 'en'
                  ? 'Tap the bookmark icon on any course cover to build your personalized study plan.'
                  : '点击任意课程封面右上角的书签图标，即可把心仪的课程加入清单，随时一键发给孩子或家长群。'}
              </p>
            </div>
          ) : (
            <div className="drawer-list">
              {courses.map((course, idx) => (
                <div key={course.id} className="drawer-item">
                  <img
                    src={getCourseCover(course)}
                    alt={lang === 'en' ? course.title.en : course.title.zh}
                    className="drawer-thumb"
                    onClick={() => onInspect(course)}
                  />
                  <div className="drawer-item-info">
                    <button
                      type="button"
                      className="drawer-item-title"
                      onClick={() => onInspect(course)}
                    >
                      {idx + 1}. {lang === 'en' ? course.title.en : course.title.zh}
                    </button>
                    <div className="drawer-item-meta">
                      {lang === 'en' ? course.ageLabel.en : course.ageLabel.zh}
                    </div>
                    <div className="drawer-item-links">
                      <a
                        href={course.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="drawer-ext"
                      >
                        {lang === 'en' ? 'Open Site' : '访问官网'}
                        <ExternalLink size={12} />
                      </a>
                      <button
                        type="button"
                        className="drawer-remove"
                        onClick={() => onRemove(course.id)}
                      >
                        <Trash2 size={12} />
                        <span>{lang === 'en' ? 'Remove' : '移除'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {courses.length > 0 && (
          <div className="drawer-foot">
            <button
              type="button"
              className="btn btn-primary drawer-copy-btn"
              onClick={handleCopyShareText}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>
                {copied
                  ? lang === 'en'
                    ? 'Copied! Ready to paste in WeChat'
                    : '已复制！可直接粘贴发微信群'
                  : lang === 'en'
                    ? 'Copy Plan for WeChat / Notes'
                    : '一键复制清单发微信'}
              </span>
            </button>
            <button
              type="button"
              className="btn-clear-list"
              onClick={onClearAll}
            >
              {lang === 'en' ? 'Clear all' : '清空清单'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
