import {
  Bookmark,
  Code2,
  ExternalLink,
  FileText,
  Users,
} from 'lucide-react';
import {
  getCourseCover,
  type CourseResource,
} from '../data/courses';
import { SITE_STRINGS, type LangMode } from '../data/i18n';

interface CourseCardProps {
  course: CourseResource;
  lang: LangMode;
  isSaved: boolean;
  onInspect: (course: CourseResource) => void;
  onToggleSave: (courseId: string) => void;
}

export function CourseCard({
  course,
  lang,
  isSaved,
  onInspect,
  onToggleSave,
}: CourseCardProps) {
  const coverSrc = getCourseCover(course);
  const titleText = lang === 'en' ? course.title.en : course.title.zh;

  return (
    <article className={`course-card course-card--${course.accent}`}>
      <div className="course-cover-frame">
        <div className="course-cover-stage">
          <button
            type="button"
            className="course-cover-btn"
            onClick={() => onInspect(course)}
            aria-label={titleText}
          >
            <img
              src={coverSrc}
              alt={titleText}
              className="course-cover-img"
              loading="lazy"
              decoding="async"
            />
          </button>

          <div className="cover-badges">
            {course.hasChineseSupport && (
              <span className="cover-chip cover-chip--zh">
                {lang === 'en' ? 'Chinese UI' : '支持中文'}
              </span>
            )}
            {course.noLoginRequired && (
              <span className="cover-chip cover-chip--mint">
                {lang === 'en' ? 'No Login' : '免注册'}
              </span>
            )}
          </div>

          <button
            type="button"
            className={`save-fab ${isSaved ? 'is-saved' : ''}`}
            onClick={() => onToggleSave(course.id)}
            aria-pressed={isSaved}
            aria-label={lang === 'en' ? 'Save to learning plan' : '加入学习清单'}
          >
            <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <div className="course-card-body">
        <div className="card-eyebrow-row">
          <span className="course-provider">
            {lang === 'en' ? course.provider.en : course.provider.zh}
          </span>
          <span className={`pill pill--${course.accent}`}>
            {lang === 'en' ? course.formatLabel.en : course.formatLabel.zh}
          </span>
        </div>

        <h3 className="course-title">
          <button type="button" className="course-title-button" onClick={() => onInspect(course)}>
            {titleText}
          </button>
        </h3>

        <p className="course-summary course-summary--clamp">
          {lang === 'en' ? course.summary.en : course.summary.zh}
        </p>

        <div className="course-facts">
          <span className="fact-pill">
            <Users size={13} />
            {lang === 'en' ? course.ageLabel.en : course.ageLabel.zh}
          </span>
          <span className={`fact-pill ${course.noCodeRequired ? '' : 'fact-pill--coding'}`}>
            <Code2 size={13} />
            {course.noCodeRequired
              ? lang === 'en'
                ? SITE_STRINGS.catalog.noCodeFact.en
                : SITE_STRINGS.catalog.noCodeFact.zh
              : lang === 'en'
                ? SITE_STRINGS.catalog.codingFact.en
                : SITE_STRINGS.catalog.codingFact.zh}
          </span>
          {course.hasLessonPlans && (
            <span className="fact-pill">
              <FileText size={13} />
              {lang === 'en' ? 'Lesson Plans' : '含免费教案'}
            </span>
          )}
        </div>

        <div className="course-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onInspect(course)}
          >
            {lang === 'en' ? 'Details & Glossary' : '查看详情 & 词汇'}
          </button>
          <a
            href={course.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            {lang === 'en' ? 'Official Site' : '前往官网'}
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}
