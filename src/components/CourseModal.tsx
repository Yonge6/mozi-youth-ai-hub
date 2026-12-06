import { useEffect, useRef, useState } from 'react';
import {
  BookA,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  GraduationCap,
  HeartHandshake,
  Info,
  Sparkles,
  Subtitles,
  Users,
  Video,
  X,
} from 'lucide-react';
import {
  getCourseCover,
  type CourseResource,
} from '../data/courses';
import { VIDEO_LESSONS } from '../data/videos';
import { SITE_STRINGS, type LangMode } from '../data/i18n';
import { BilingualText } from './BilingualText';

interface CourseModalProps {
  course: CourseResource | null;
  lang: LangMode;
  isSaved?: boolean;
  onClose: () => void;
  onToggleSave?: (courseId: string) => void;
  onJumpToVideo?: (videoId: string) => void;
}

export function CourseModal({
  course,
  lang,
  isSaved = false,
  onClose,
  onToggleSave,
  onJumpToVideo,
}: CourseModalProps) {
  const [copied, setCopied] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setCopied(false);
    if (!course) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus({ preventScroll: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [course, onClose]);

  if (!course) return null;

  const matchedVideo = VIDEO_LESSONS.find(
    (v) =>
      v.courseId === course.id &&
      Boolean(v.mp4Url || v.bilibiliBvid || v.youtubeId)
  );

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(course.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className={`modal-header modal-header--${course.accent}`}>
          <div>
            <div className="badge-row">
              <span className={`pill pill--${course.accent}`}>
                {lang === 'en' ? course.formatLabel.en : course.formatLabel.zh}
              </span>
              <span className="pill pill--neutral">
                {lang === 'en' ? course.costLabel.en : course.costLabel.zh}
              </span>
              {course.noLoginRequired && (
                <span className="pill pill--mint">
                  {lang === 'en' ? 'No Login' : '免注册直玩'}
                </span>
              )}
              {course.noCodeRequired ? (
                <span className="pill pill--neutral">
                  {lang === 'en' ? 'Code-Free' : '零代码入门'}
                </span>
              ) : (
                <span className="pill pill--green">
                  {lang === 'en' ? 'Python Coding' : '含 Python 编程进阶'}
                </span>
              )}
            </div>
            <h2 id="modal-title" className="modal-title">
              <BilingualText text={course.title} lang={lang} />
            </h2>
            <p className="modal-sub">
              <BilingualText text={course.provider} lang={lang} inline />
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-close"
            onClick={onClose}
            aria-label={
              lang === 'en'
                ? SITE_STRINGS.modal.closeAria.en
                : SITE_STRINGS.modal.closeAria.zh
            }
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-cover-wrap">
            <img
              src={getCourseCover(course)}
              alt={lang === 'en' ? course.title.en : course.title.zh}
              className="modal-cover-img"
            />
          </div>

          <p className="modal-summary">
            <BilingualText text={course.summary} lang={lang} />
          </p>

          <div className="subtitle-callout">
            <div className="subtitle-callout-head">
              <Subtitles size={17} />
              <BilingualText text={SITE_STRINGS.modal.subtitleTitle} lang={lang} inline />
            </div>
            <p>
              <BilingualText text={course.subtitleHowTo} lang={lang} />
            </p>
            {matchedVideo && onJumpToVideo && (
              <button
                type="button"
                className="btn-video-jump"
                onClick={() => onJumpToVideo(matchedVideo.id)}
              >
                <Video size={14} />
                <span>
                  {lang === 'en'
                    ? 'Open in Bilingual Video Classroom'
                    : '去站内「双语视频课堂」试看同步字幕'}
                </span>
              </button>
            )}
          </div>

          <div className="modal-meta-grid">
            <div className="meta-box">
              <Users size={16} />
              <div>
                <div className="meta-label">
                  {lang === 'en' ? SITE_STRINGS.modal.ageLabel.en : SITE_STRINGS.modal.ageLabel.zh}
                </div>
                <div className="meta-val">
                  <BilingualText text={course.ageLabel} lang={lang} />
                </div>
              </div>
            </div>
            <div className="meta-box">
              <Clock size={16} />
              <div>
                <div className="meta-label">
                  {lang === 'en'
                    ? SITE_STRINGS.modal.durationLabel.en
                    : SITE_STRINGS.modal.durationLabel.zh}
                </div>
                <div className="meta-val">
                  <BilingualText text={course.duration} lang={lang} />
                </div>
              </div>
            </div>
            <div className="meta-box">
              <Globe size={16} />
              <div>
                <div className="meta-label">
                  {lang === 'en'
                    ? SITE_STRINGS.modal.languageLabel.en
                    : SITE_STRINGS.modal.languageLabel.zh}
                </div>
                <div className="meta-val">
                  <BilingualText text={course.languageNote} lang={lang} />
                </div>
              </div>
            </div>
            <div className="meta-box">
              <Info size={16} />
              <div>
                <div className="meta-label">
                  {lang === 'en'
                    ? SITE_STRINGS.modal.requirementsLabel.en
                    : SITE_STRINGS.modal.requirementsLabel.zh}
                </div>
                <div className="meta-val">
                  <BilingualText text={course.requirements} lang={lang} />
                </div>
              </div>
            </div>
          </div>

          <div className="modal-section">
            <h3 className="modal-section-heading">
              <BookA size={16} />
              <BilingualText text={SITE_STRINGS.modal.glossaryTitle} lang={lang} inline />
            </h3>
            <div className="glossary-grid">
              {course.glossary.map((term) => (
                <div key={term.en} className="glossary-item">
                  <div className="glossary-term">
                    <span className="glossary-en">{term.en}</span>
                    <span className="glossary-zh">{term.zh}</span>
                  </div>
                  <div className="glossary-explain">
                    <BilingualText text={term.explain} lang={lang} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="modal-section">
            <h3>
              <BilingualText text={SITE_STRINGS.modal.highlightsTitle} lang={lang} inline />
            </h3>
            <ul className="highlight-list">
              {course.highlights.map((item) => (
                <li key={item.zh}>
                  <CheckCircle2 size={16} />
                  <BilingualText text={item} lang={lang} />
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h3>
              <BilingualText text={SITE_STRINGS.modal.threeRoleTitle} lang={lang} inline />
            </h3>
            <div className="three-role-grid">
              <div className="mini-role-card mini-role-card--amber">
                <div className="mini-role-head">
                  <HeartHandshake size={16} />
                  <BilingualText text={SITE_STRINGS.modal.parentCard} lang={lang} inline />
                </div>
                <p>
                  <BilingualText text={course.roleTips.parent} lang={lang} />
                </p>
              </div>
              <div className="mini-role-card mini-role-card--green">
                <div className="mini-role-head">
                  <Sparkles size={16} />
                  <BilingualText text={SITE_STRINGS.modal.studentCard} lang={lang} inline />
                </div>
                <p>
                  <BilingualText text={course.roleTips.student} lang={lang} />
                </p>
              </div>
              <div className="mini-role-card mini-role-card--coral">
                <div className="mini-role-head">
                  <GraduationCap size={16} />
                  <BilingualText text={SITE_STRINGS.modal.teacherCard} lang={lang} inline />
                </div>
                <p>
                  <BilingualText text={course.roleTips.teacher} lang={lang} />
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <div className="modal-url-box">
            <span className="modal-url-text">{course.url}</span>
            <button
              type="button"
              className="btn-inline"
              onClick={handleCopyUrl}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>
                {copied
                  ? lang === 'en'
                    ? SITE_STRINGS.modal.copiedUrl.en
                    : SITE_STRINGS.modal.copiedUrl.zh
                  : lang === 'en'
                    ? SITE_STRINGS.modal.copyUrl.en
                    : SITE_STRINGS.modal.copyUrl.zh}
              </span>
            </button>
          </div>
          <div className="modal-footer-actions">
            {onToggleSave && (
              <button
                type="button"
                className={`btn btn-secondary ${isSaved ? 'is-saved-btn' : ''}`}
                onClick={() => onToggleSave(course.id)}
              >
                <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
                <span>
                  {isSaved
                    ? lang === 'en'
                      ? 'Saved'
                      : '已加入清单'
                    : lang === 'en'
                      ? 'Save to Plan'
                      : '加入清单'}
                </span>
              </button>
            )}
            <a
              href={course.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              {lang === 'en'
                ? SITE_STRINGS.modal.goOfficial.en
                : SITE_STRINGS.modal.goOfficial.zh}
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
