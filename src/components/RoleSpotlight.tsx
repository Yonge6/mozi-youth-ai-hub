import {
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import {
  COURSES,
  ROLE_CONFIGS,
  type CourseResource,
  type RoleKey,
} from '../data/courses';
import { SITE_STRINGS, type LangMode } from '../data/i18n';
import { BilingualText, pickText } from './BilingualText';

interface RoleSpotlightProps {
  activeRole: RoleKey;
  lang: LangMode;
  onSelectRole: (role: RoleKey) => void;
  onInspectCourse: (course: CourseResource) => void;
}

const ROLE_ICONS: Record<RoleKey, typeof Compass> = {
  all: Compass,
  parent: HeartHandshake,
  student: Sparkles,
  teacher: GraduationCap,
};

export function RoleSpotlight({
  activeRole,
  lang,
  onSelectRole,
  onInspectCourse,
}: RoleSpotlightProps) {
  const current = ROLE_CONFIGS[activeRole];
  const featuredCourses = current.featuredIds
    .map((id) => COURSES.find((c) => c.id === id))
    .filter((c): c is CourseResource => Boolean(c));

  return (
    <section id="roles" className="section role-section">
      <div className="container">
        <div className="role-tabs" role="tablist" aria-label="选择你的身份视角 / Select Role">
          {(Object.keys(ROLE_CONFIGS) as RoleKey[]).map((key) => {
            const cfg = ROLE_CONFIGS[key];
            const Icon = ROLE_ICONS[key];
            const isActive = activeRole === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`role-tab role-tab--${cfg.accent} ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectRole(key)}
              >
                <Icon size={18} />
                <span>{pickText(cfg.label, lang)}</span>
              </button>
            );
          })}
        </div>

        <div className={`role-banner role-banner--${current.accent}`}>
          <div className="role-banner-main">
            <div className="role-kicker">
              <BookOpen size={15} />
              <span>
                {lang === 'en'
                  ? `${current.label.en} · ${SITE_STRINGS.roleSection.guideSuffix.en}`
                  : `${current.label.zh}${SITE_STRINGS.roleSection.guideSuffix.zh}`}
              </span>
            </div>
            <h2 className="role-tagline">
              <BilingualText text={current.tagline} lang={lang} />
            </h2>
            <p className="role-desc">
              <BilingualText text={current.description} lang={lang} />
            </p>

            <ol className="role-steps">
              {current.quickSteps.map((step, index) => (
                <li key={step.zh}>
                  <span className="step-num">{index + 1}</span>
                  <BilingualText text={step} lang={lang} />
                </li>
              ))}
            </ol>
          </div>

          <div className="role-banner-picks">
            <div className="picks-label">
              <BilingualText text={SITE_STRINGS.roleSection.picksLabel} lang={lang} inline />
            </div>
            <div className="picks-list">
              {featuredCourses.map((course) => (
                <button
                  key={course.id}
                  type="button"
                  className="pick-card"
                  onClick={() => onInspectCourse(course)}
                >
                  <div className="pick-meta">
                    <span className={`pill pill--${course.accent}`}>
                      {lang === 'en' ? course.formatLabel.en : course.formatLabel.zh}
                    </span>
                    <span className="pick-age">
                      {lang === 'en' ? course.ageLabel.en : course.ageLabel.zh}
                    </span>
                  </div>
                  <div className="pick-title">
                    {lang === 'en' ? course.title.en : course.title.zh}
                  </div>
                  <div className="pick-foot">
                    <span>
                      {lang === 'en'
                        ? SITE_STRINGS.roleSection.pickCta.en
                        : SITE_STRINGS.roleSection.pickCta.zh}
                    </span>
                    <ArrowRight size={15} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
