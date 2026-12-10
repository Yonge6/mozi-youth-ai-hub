import { useMemo } from 'react';
import {
  ArrowRight,
  Bookmark,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import {
  COURSES,
  getCourseCover,
  type AgeGroup,
  type CourseResource,
  type RoleKey,
} from '../data/courses';
import type { LangMode } from '../data/i18n';

type MatcherRole = Exclude<RoleKey, 'all'>;
type MatcherAge = 'all' | 'early' | 'primary' | 'middle' | 'high';

interface CourseMatcherProps {
  role: MatcherRole;
  age: MatcherAge;
  lang: LangMode;
  savedIds: string[];
  onChangeRole: (role: MatcherRole) => void;
  onChangeAge: (age: MatcherAge) => void;
  onInspectCourse: (course: CourseResource) => void;
  onToggleSave: (courseId: string) => void;
  onApplyToCatalog?: (age: MatcherAge) => void;
}

const CURATED_PICKS: Record<string, string[]> = {
  'parent:early': ['storycraft', 'mit-day-of-ai', 'quick-draw'],
  'parent:primary': ['quick-draw', 'teachable-machine', 'be-internet-awesome'],
  'parent:middle': ['ai-quests', 'experience-ai', 'harvard-common-sense'],
  'parent:high': ['teachable-machine', 'ai-literacy-hub', 'elements-of-ai'],
  'parent:all': ['quick-draw', 'teachable-machine', 'ai-quests'],

  'student:early': ['quick-draw', 'mit-day-of-ai'],
  'student:primary': ['quick-draw', 'teachable-machine', 'code-org-ai'],
  'student:middle': ['ai-quests', 'teachable-machine', 'experience-ai'],
  'student:high': ['teachable-machine', 'ml-crash-course', 'kaggle-learn-ai'],
  'student:all': ['quick-draw', 'ai-quests', 'teachable-machine'],

  'teacher:early': ['mit-day-of-ai', 'storycraft', 'ai4k12'],
  'teacher:primary': ['teachable-machine', 'be-internet-awesome', 'mit-day-of-ai'],
  'teacher:middle': ['experience-ai', 'ai-quests', 'harvard-common-sense'],
  'teacher:high': ['teachable-machine', 'ai-literacy-hub', 'stanford-craft'],
  'teacher:all': ['experience-ai', 'ai-quests', 'ai-for-educators'],
};

const ROLE_OPTIONS: Array<{
  key: MatcherRole;
  zh: string;
  en: string;
  icon: typeof HeartHandshake;
  accent: string;
}> = [
  { key: 'parent', zh: '我是家长', en: 'Parent', icon: HeartHandshake, accent: 'amber' },
  { key: 'student', zh: '我是学生', en: 'Student', icon: Sparkles, accent: 'green' },
  { key: 'teacher', zh: '我是老师', en: 'Teacher', icon: GraduationCap, accent: 'coral' },
];

const AGE_OPTIONS: Array<{ key: MatcherAge; zh: string; en: string; short: Record<LangMode, string> }> = [
  { key: 'all', zh: '不限学段', en: 'All Ages', short: { zh: '不限', en: 'All' } },
  { key: 'early', zh: '启蒙 (3–6岁)', en: 'Early (3–6)', short: { zh: '启蒙', en: 'Early' } },
  { key: 'primary', zh: '小学 (6–11岁)', en: 'Primary (6–11)', short: { zh: '小学', en: 'Primary' } },
  { key: 'middle', zh: '初中 (11–14岁)', en: 'Middle (11–14)', short: { zh: '初中', en: 'Middle' } },
  { key: 'high', zh: '高中 (15–18岁)', en: 'High (15–18)', short: { zh: '高中', en: 'High' } },
];

export function CourseMatcher({
  role,
  age,
  lang,
  savedIds,
  onChangeRole,
  onChangeAge,
  onInspectCourse,
  onToggleSave,
  onApplyToCatalog,
}: CourseMatcherProps) {
  const recommendedCourses = useMemo(() => {
    const ids = CURATED_PICKS[`${role}:${age}`] ?? CURATED_PICKS['parent:all'];
    const picked = ids
      .map((id) => COURSES.find((c) => c.id === id))
      .filter((c): c is CourseResource => Boolean(c));

    if (picked.length >= 3) return picked.slice(0, 3);

    // Fallback fill if needed
    const fallback = COURSES.filter(
      (c) =>
        !picked.some((p) => p.id === c.id) &&
        c.roles.includes(role) &&
        (age === 'all' || c.ageGroups.includes(age as AgeGroup))
    );
    return [...picked, ...fallback].slice(0, 3);
  }, [role, age]);

  const roleHeadline =
    role === 'parent'
      ? lang === 'en'
        ? 'Top 3 Free AI Picks to Start With Your Child'
        : '适合现在就带孩子开始的 3 门免费 AI 课'
      : role === 'student'
        ? lang === 'en'
          ? '3 AI activities to try'
          : '为你推荐的 3 项 AI 实践'
        : lang === 'en'
          ? '3 AI resources for your classroom'
          : '适合带进课堂的 3 项 AI 资源';

  return (
    <section id="matcher" className="section matcher-section">
      <div className="container">
        <div className="matcher-box">
          <div className="matcher-controls">
            <div className="matcher-step">
              <span className="matcher-step-label">
                {lang === 'en' ? 'I’m a…' : '我的身份'}
              </span>
              <div className="matcher-pills matcher-pills--role" role="group" aria-label={lang === 'en' ? 'Choose a role' : '选择身份'}>
                {ROLE_OPTIONS.map((item) => {
                  const Icon = item.icon;
                  const active = role === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      aria-pressed={active}
                      className={`matcher-role-btn matcher-role-btn--${item.accent} ${active ? 'is-active' : ''}`}
                      onClick={() => onChangeRole(item.key)}
                    >
                      <Icon size={16} />
                      <span>{lang === 'en' ? item.en : item.zh}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="matcher-divider" aria-hidden="true" />

            <div className="matcher-step">
              <span className="matcher-step-label">
                {lang === 'en' ? 'Age group' : '适用学段'}
              </span>
              <div className="matcher-pills matcher-pills--age" role="group" aria-label={lang === 'en' ? 'Choose an age group' : '选择学段'}>
                {AGE_OPTIONS.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`matcher-age-btn ${age === item.key ? 'is-active' : ''}`}
                    aria-pressed={age === item.key}
                    aria-label={item[lang]}
                    onClick={() => onChangeAge(item.key)}
                  >
                    <span className="matcher-age-full">{item[lang]}</span>
                    <span className="matcher-age-short">{item.short[lang]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="matcher-results-head">
            <h2>{roleHeadline}</h2>
            <button
              type="button"
              className="matcher-see-all"
              onClick={() => onApplyToCatalog?.(age)}
            >
              <span>
                {age === 'all'
                  ? lang === 'en'
                    ? `Browse all ${COURSES.length} courses`
                    : `查看全部 ${COURSES.length} 门课程`
                  : lang === 'en'
                    ? 'Filter catalog by this age'
                    : '查看该学段全部课程'}
              </span>
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="top3-grid">
            {recommendedCourses.map((course, idx) => {
              const isSaved = savedIds.includes(course.id);
              const titleText = lang === 'en' ? course.title.en : course.title.zh;
              return (
                <article
                  key={`${role}-${age}-${course.id}`}
                  className="top3-card card-pop"
                  style={{ animationDelay: `${idx * 65}ms` }}
                >
                  <div className="top3-cover-frame">
                    <div className="top3-cover-wrap">
                      <button
                        type="button"
                        className="top3-cover-btn"
                        onClick={() => onInspectCourse(course)}
                        aria-label={titleText}
                      >
                        <img
                          src={getCourseCover(course)}
                          alt={titleText}
                          className="top3-cover-img"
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
                    </div>
                    <button
                      type="button"
                      className={`save-fab ${isSaved ? 'is-saved' : ''}`}
                      onClick={() => onToggleSave(course.id)}
                      aria-pressed={isSaved}
                      aria-label={lang === 'en' ? 'Save to learning plan' : '加入学习清单'}
                    >
                      <Bookmark size={17} fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <div className="top3-body">
                    <div className="top3-meta-row">
                      <span className={`top3-rank-inline top3-rank--${idx + 1}`}>
                        {lang === 'en' ? `TOP ${idx + 1}` : `首选第 ${idx + 1} 门`}
                      </span>
                      <span className="top3-provider">
                        {lang === 'en' ? course.provider.en : course.provider.zh}
                      </span>
                    </div>
                    <h3 className="top3-title">
                      <button type="button" className="course-title-button" onClick={() => onInspectCourse(course)}>
                        {titleText}
                      </button>
                    </h3>
                    <p className="top3-reason">
                      {lang === 'en'
                        ? course.roleTips[role].en
                        : course.roleTips[role].zh}
                    </p>
                    <div className="top3-actions">
                      <button
                        type="button"
                        className="btn-soft"
                        onClick={() => onInspectCourse(course)}
                      >
                        {lang === 'en' ? 'Guide' : '看攻略'}
                      </button>
                      <a
                        href={course.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-go"
                      >
                        <span>{lang === 'en' ? 'Official Site' : '前往官网'}</span>
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
