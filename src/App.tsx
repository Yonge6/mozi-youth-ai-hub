import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronUp,
  Globe,
  Lightbulb,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AGE_GROUP_OPTIONS,
  CODING_LEVEL_OPTIONS,
  COURSES,
  FORMAT_OPTIONS,
  ROADMAP_STAGES,
  type AgeGroup,
  type CodingLevel,
  type CourseResource,
  type ProviderGroup,
  type ResourceFormat,
  type RoleKey,
} from './data/courses';
import { SITE_STRINGS, type LangMode } from './data/i18n';
import { VIDEO_LESSONS } from './data/videos';
import { Header } from './components/Header';
import { HeroBento } from './components/HeroBento';
import { CourseMatcher } from './components/CourseMatcher';
import { CourseCard } from './components/CourseCard';
import { CourseModal } from './components/CourseModal';
import { BilingualVideoPlayer } from './components/BilingualVideoPlayer';
import { LearningPlanDrawer } from './components/LearningPlanDrawer';
import { MoziBanner } from './components/MoziBanner';
import { BilingualText } from './components/BilingualText';

/** Curated top-of-catalog order so visitors immediately see the global mix */
const FEATURED_ORDER = [
  'harvard-common-sense',
  'code-org-ai',
  'ai-quests',
  'mit-day-of-ai',
  'experience-ai',
  'teachable-machine',
  'stanford-craft',
  'ml-for-kids',
  'elements-of-ai',
];

function getInitialLang(): LangMode {
  try {
    const saved = window.localStorage.getItem('google-youth-ai-lang');
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {
    // ignore
  }
  return 'zh';
}

function getInitialSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem('global-youth-ai-saved');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string');
    }
  } catch {
    // ignore
  }
  return [];
}

export default function App() {
  const [lang, setLang] = useState<LangMode>(getInitialLang);
  const [matcherRole, setMatcherRole] = useState<Exclude<RoleKey, 'all'>>('parent');
  const [matcherAge, setMatcherAge] = useState<'all' | 'primary' | 'middle' | 'high'>('all');

  // Streamlined Catalog Filters
  const [selectedProvider, setSelectedProvider] = useState<ProviderGroup>('all');
  const [selectedAge, setSelectedAge] = useState<AgeGroup | 'all'>('all');
  const [selectedFormat, setSelectedFormat] = useState<ResourceFormat | 'all'>('all');
  const [selectedCoding, setSelectedCoding] = useState<CodingLevel>('all');
  const [onlyChinese, setOnlyChinese] = useState(false);
  const [onlyNoLogin, setOnlyNoLogin] = useState(false);
  const [onlyLessonPlans, setOnlyLessonPlans] = useState(false);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [query, setQuery] = useState('');

  // Saved Learning Plan, Modals & UX Feedback
  const [savedIds, setSavedIds] = useState<string[]>(getInitialSavedIds);
  const [planOpen, setPlanOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<CourseResource | null>(null);
  const [selectedVideoId, setSelectedVideoId] = useState<string>(VIDEO_LESSONS[0].id);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2200);
  };

  useEffect(() => {
    const sectionIds = ['matcher', 'catalog', 'videos', 'roadmap', 'playbook', 'mozi'];
    const onScroll = () => {
      const y = window.scrollY;
      setShowScrollTop(y > 520);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));

      // Determine active section for floating navbar highlight
      let current = '';
      if (y >= maxScroll - 24) {
        current = 'mozi';
      } else {
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Subtle IntersectionObserver scroll-reveal for sections and pastel bento tiles
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('.reveal');
    if (targets.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem('google-youth-ai-lang', lang);
    } catch {
      // ignore
    }
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem('global-youth-ai-saved', JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  const toggleSaveCourse = (courseId: string) => {
    const exists = savedIds.includes(courseId);
    setSavedIds((prev) =>
      exists ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
    showToast(
      exists
        ? lang === 'en'
          ? 'Removed from My Plan'
          : '已移出学习清单'
        : lang === 'en'
          ? 'Saved to My Plan'
          : '✓ 已加入学习清单'
    );
  };

  const handleApplyMatcherToCatalog = (age: 'all' | 'primary' | 'middle' | 'high') => {
    setSelectedAge(age);
    setShowAllCourses(true);
    if (age !== 'all') setShowMoreFilters(true);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const savedCourses = useMemo(
    () =>
      savedIds
        .map((id) => COURSES.find((c) => c.id === id))
        .filter((c): c is CourseResource => Boolean(c)),
    [savedIds]
  );

  const orderedCourses = useMemo(() => {
    const rank = new Map(FEATURED_ORDER.map((id, i) => [id, i]));
    return [...COURSES].sort((a, b) => {
      const ra = rank.has(a.id) ? rank.get(a.id)! : 999;
      const rb = rank.has(b.id) ? rank.get(b.id)! : 999;
      return ra - rb;
    });
  }, []);

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();

    return orderedCourses.filter((course) => {
      if (
        selectedProvider !== 'all' &&
        (course.providerGroup ?? 'google') !== selectedProvider
      ) {
        return false;
      }
      if (selectedAge !== 'all' && !course.ageGroups.includes(selectedAge)) {
        return false;
      }
      if (selectedFormat !== 'all' && course.format !== selectedFormat) {
        return false;
      }
      if (selectedCoding === 'no-code' && !course.noCodeRequired) {
        return false;
      }
      if (selectedCoding === 'coding' && course.noCodeRequired) {
        return false;
      }
      if (onlyChinese && !course.hasChineseSupport) {
        return false;
      }
      if (onlyNoLogin && !course.noLoginRequired) {
        return false;
      }
      if (onlyLessonPlans && !course.hasLessonPlans) {
        return false;
      }
      if (q) {
        const haystack = [
          course.title.zh,
          course.title.en,
          course.provider.zh,
          course.provider.en,
          course.summary.zh,
          course.summary.en,
          course.ageLabel.zh,
          course.ageLabel.en,
          ...course.tags,
          ...course.glossary.flatMap((g) => [g.en, g.zh]),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    orderedCourses,
    selectedProvider,
    selectedAge,
    selectedFormat,
    selectedCoding,
    onlyChinese,
    onlyNoLogin,
    onlyLessonPlans,
    query,
  ]);

  const hasActiveFilters =
    selectedProvider !== 'all' ||
    selectedAge !== 'all' ||
    selectedFormat !== 'all' ||
    selectedCoding !== 'all' ||
    onlyChinese ||
    onlyNoLogin ||
    onlyLessonPlans ||
    query.trim().length > 0;

  const advancedFilterCount =
    (selectedAge !== 'all' ? 1 : 0) +
    (selectedFormat !== 'all' ? 1 : 0) +
    (selectedCoding !== 'all' ? 1 : 0);

  const visibleCourses =
    hasActiveFilters || showAllCourses
      ? filteredCourses
      : filteredCourses.slice(0, 8);

  const resetFilters = () => {
    setSelectedProvider('all');
    setSelectedAge('all');
    setSelectedFormat('all');
    setSelectedCoding('all');
    setOnlyChinese(false);
    setOnlyNoLogin(false);
    setOnlyLessonPlans(false);
    setQuery('');
  };

  const handleJumpToVideo = (videoId: string) => {
    setSelectedVideoId(videoId);
    setSelectedCourse(null);
    window.setTimeout(() => {
      document.getElementById('videos')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const publishedVideos = useMemo(
    () =>
      VIDEO_LESSONS.filter((v) =>
        Boolean(v.mp4Url || v.bilibiliBvid || v.youtubeId)
      ),
    []
  );
  const hasPublishedVideos = publishedVideos.length > 0;

  const universityCount = COURSES.filter((c) => c.providerGroup === 'university').length;
  const googleCount = COURSES.filter((c) => (c.providerGroup ?? 'google') === 'google').length;
  const globalEduCount = COURSES.filter((c) => c.providerGroup === 'global-edu').length;
  const codingCount = COURSES.filter((c) => !c.noCodeRequired).length;

  return (
    <div className="app-shell">
      {/* Subtle Top Scroll Progress Gradient Bar */}
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <Header
        lang={lang}
        savedCount={savedIds.length}
        hasVideos={hasPublishedVideos}
        activeSection={activeSection}
        onChangeLang={setLang}
        onOpenPlan={() => setPlanOpen(true)}
      />

      <main>
        {/* Clean Mozi-Style Hero Banner + 4 Pastel Stats + Marquee */}
        <HeroBento lang={lang} />

        {/* Second Screen: Quick Course Matcher (Top 3 Picks) in Mozi Bento Style */}
        <CourseMatcher
          role={matcherRole}
          age={matcherAge}
          lang={lang}
          savedIds={savedIds}
          onChangeRole={setMatcherRole}
          onChangeAge={setMatcherAge}
          onInspectCourse={setSelectedCourse}
          onToggleSave={toggleSaveCourse}
          onApplyToCatalog={handleApplyMatcherToCatalog}
        />

        {/* Streamlined Full Course Catalog */}
        <section id="catalog" className="section catalog-section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="mozi-chip mozi-chip--kid">
                  {lang === 'en' ? 'Curated Directory' : '一眼看全 · 精选课程库'}
                </div>
                <h2 className="section-title">
                  {lang === 'en' ? 'Explore All 23 Free AI Courses' : '全球顶尖青少年 AI 课程库'}
                </h2>
                <p className="section-desc">
                  {lang === 'en'
                    ? 'Click any card for Chinese guides & AI glossaries, or bookmark to build a WeChat-ready plan.'
                    : '点击封面查看中文攻略与词汇卡，点右上角书签加入学习清单，一键复制发微信群'}
                </p>
              </div>
              <div className="result-count">
                {lang === 'en' ? (
                  <>
                    Showing <strong>{filteredCourses.length}</strong> / {COURSES.length}
                  </>
                ) : (
                  <>
                    当前显示 <strong>{filteredCourses.length}</strong> / {COURSES.length} 门
                  </>
                )}
              </div>
            </div>

            {/* Clean 2-Row Filter Bar */}
            <div className="filter-panel filter-panel--slim">
              <div className="filter-row filter-row--search">
                <div className="search-box">
                  <Search size={16} className="search-icon" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? SITE_STRINGS.catalog.searchPlaceholder.en
                        : SITE_STRINGS.catalog.searchPlaceholder.zh
                    }
                    aria-label="Search courses"
                  />
                </div>

                <div className="toggle-group">
                  <button
                    type="button"
                    className={`toggle-chip ${onlyChinese ? 'is-on' : ''}`}
                    onClick={() => setOnlyChinese((v) => !v)}
                    aria-pressed={onlyChinese}
                  >
                    {onlyChinese ? <Check size={14} /> : <Globe size={14} />}
                    <span>{lang === 'en' ? 'Chinese UI' : '支持中文'}</span>
                  </button>
                  <button
                    type="button"
                    className={`toggle-chip ${onlyNoLogin ? 'is-on' : ''}`}
                    onClick={() => setOnlyNoLogin((v) => !v)}
                    aria-pressed={onlyNoLogin}
                  >
                    {onlyNoLogin && <Check size={14} />}
                    <span>{lang === 'en' ? 'No Login' : '免注册'}</span>
                  </button>
                  <button
                    type="button"
                    className={`toggle-chip ${onlyLessonPlans ? 'is-on' : ''}`}
                    onClick={() => setOnlyLessonPlans((v) => !v)}
                    aria-pressed={onlyLessonPlans}
                  >
                    {onlyLessonPlans && <Check size={14} />}
                    <span>{lang === 'en' ? 'Lesson Plans' : '含教案'}</span>
                  </button>
                  <button
                    type="button"
                    className={`toggle-chip toggle-chip--more ${showMoreFilters || advancedFilterCount > 0 ? 'is-expanded' : ''}`}
                    onClick={() => setShowMoreFilters((v) => !v)}
                    aria-expanded={showMoreFilters}
                  >
                    <SlidersHorizontal size={14} />
                    <span>
                      {lang === 'en' ? 'More Filters' : '学段与门槛'}
                      {advancedFilterCount > 0 ? ` (${advancedFilterCount})` : ''}
                    </span>
                    {showMoreFilters ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                  {hasActiveFilters && (
                    <button type="button" className="btn-reset" onClick={resetFilters}>
                      <RotateCcw size={13} />
                      <span>{lang === 'en' ? 'Reset' : '重置'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Quick Institution & Track Tabs */}
              <div className="quick-tabs" role="tablist" aria-label="按来源与方向快速切换">
                <button
                  type="button"
                  className={`quick-tab ${selectedProvider === 'all' && selectedCoding === 'all' ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedProvider('all');
                    setSelectedCoding('all');
                  }}
                >
                  {lang === 'en' ? `All (${COURSES.length})` : `全部课程 (${COURSES.length})`}
                </button>
                <button
                  type="button"
                  className={`quick-tab ${selectedProvider === 'university' ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedProvider('university');
                    setSelectedCoding('all');
                  }}
                >
                  {lang === 'en'
                    ? `Harvard · MIT · Stanford (${universityCount})`
                    : `哈佛 · MIT · 斯坦福等名校 (${universityCount})`}
                </button>
                <button
                  type="button"
                  className={`quick-tab ${selectedProvider === 'google' ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedProvider('google');
                    setSelectedCoding('all');
                  }}
                >
                  {lang === 'en'
                    ? `Google / DeepMind (${googleCount})`
                    : `Google / DeepMind (${googleCount})`}
                </button>
                <button
                  type="button"
                  className={`quick-tab ${selectedProvider === 'global-edu' ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedProvider('global-edu');
                    setSelectedCoding('all');
                  }}
                >
                  {lang === 'en'
                    ? `Code.org · ML for Kids · AI4K12 (${globalEduCount})`
                    : `Code.org · ML for Kids · AI4K12 (${globalEduCount})`}
                </button>
                <button
                  type="button"
                  className={`quick-tab ${selectedProvider === 'all' && selectedCoding === 'coding' ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedProvider('all');
                    setSelectedCoding('coding');
                  }}
                >
                  {lang === 'en'
                    ? `Python Coding (${codingCount})`
                    : `Python 编程进阶 (${codingCount})`}
                </button>
              </div>

              {/* Collapsible Advanced Filters */}
              {showMoreFilters && (
                <div className="advanced-filters">
                  <div className="filter-row">
                    <span className="filter-label">
                      {lang === 'en' ? 'Age Group' : '适用学段'}
                    </span>
                    <div className="chip-list">
                      {AGE_GROUP_OPTIONS.map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          className={`filter-chip ${selectedAge === opt.key ? 'is-active' : ''}`}
                          onClick={() => setSelectedAge(opt.key)}
                        >
                          {lang === 'en' ? opt.label.en : opt.label.zh}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="filter-row">
                    <span className="filter-label">
                      {lang === 'en' ? 'Format' : '资源形式'}
                    </span>
                    <div className="chip-list">
                      {FORMAT_OPTIONS.map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          className={`filter-chip ${selectedFormat === opt.key ? 'is-active' : ''}`}
                          onClick={() => setSelectedFormat(opt.key)}
                        >
                          {lang === 'en' ? opt.label.en : opt.label.zh}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="filter-row">
                    <span className="filter-label">
                      {lang === 'en' ? 'Coding Level' : '编程门槛'}
                    </span>
                    <div className="chip-list">
                      {CODING_LEVEL_OPTIONS.map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          className={`filter-chip ${selectedCoding === opt.key ? 'is-active' : ''}`}
                          onClick={() => setSelectedCoding(opt.key)}
                        >
                          {lang === 'en' ? opt.label.en : opt.label.zh}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {visibleCourses.length > 0 ? (
              <>
                <div className="course-grid">
                  {visibleCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      lang={lang}
                      isSaved={savedIds.includes(course.id)}
                      onInspect={setSelectedCourse}
                      onToggleSave={toggleSaveCourse}
                    />
                  ))}
                </div>

                {!hasActiveFilters && filteredCourses.length > 8 && (
                  <div className="show-more-wrap">
                    <button
                      type="button"
                      className="mozi-btn mozi-btn--white"
                      onClick={() => setShowAllCourses((v) => !v)}
                    >
                      <span>
                        {showAllCourses
                          ? lang === 'en'
                            ? 'Show Featured 8 Only'
                            : '收起部分课程（仅看前 8 门精选）'
                          : lang === 'en'
                            ? `Show All ${filteredCourses.length} Courses`
                            : `展开查看全部 ${filteredCourses.length} 门课程`}
                      </span>
                      {showAllCourses ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="empty-state">
                <p className="empty-title">
                  <BilingualText text={SITE_STRINGS.catalog.emptyTitle} lang={lang} />
                </p>
                <p className="empty-sub">
                  <BilingualText text={SITE_STRINGS.catalog.emptySub} lang={lang} />
                </p>
                <button
                  type="button"
                  className="mozi-btn mozi-btn--dark mozi-btn--sm"
                  onClick={resetFilters}
                >
                  {lang === 'en'
                    ? `${SITE_STRINGS.catalog.showAll.en} (${COURSES.length})`
                    : `${SITE_STRINGS.catalog.showAll.zh} (${COURSES.length})`}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Bilingual Synced Video Classroom (auto-shown once real videos are published) */}
        {hasPublishedVideos && (
          <BilingualVideoPlayer
            lang={lang}
            selectedVideoId={selectedVideoId}
            onSelectVideo={setSelectedVideoId}
          />
        )}

        {/* Age-based Learning Roadmap (Mozi Pastel Tier Cards) */}
        <section id="roadmap" className="section roadmap-section reveal">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="mozi-chip mozi-chip--par">
                  {lang === 'en' ? 'Step-by-Step Progression' : '循序渐进 · 一关一关往上打'}
                </div>
                <h2 className="section-title">
                  <BilingualText text={SITE_STRINGS.roadmap.title} lang={lang} />
                </h2>
                <p className="section-desc">
                  <BilingualText text={SITE_STRINGS.roadmap.desc} lang={lang} />
                </p>
              </div>
            </div>

            <div className="roadmap-grid">
              {ROADMAP_STAGES.map((stage, idx) => (
                <div
                  key={stage.stage.zh}
                  className={`roadmap-card roadmap-card--${stage.accent}`}
                >
                  <div className="roadmap-top-row">
                    <span className="roadmap-lv">L{idx + 1}</span>
                    <span className="roadmap-age">
                      {lang === 'en' ? stage.age.en : stage.age.zh}
                    </span>
                  </div>
                  <div className="roadmap-stage">
                    <BilingualText text={stage.stage} lang={lang} />
                  </div>
                  <h3 className="roadmap-title">
                    <BilingualText text={stage.title} lang={lang} />
                  </h3>
                  <p className="roadmap-goal">
                    <BilingualText text={stage.goal} lang={lang} />
                  </p>

                  <div className="roadmap-links">
                    {stage.courseIds.map((id) => {
                      const course = COURSES.find((c) => c.id === id);
                      if (!course) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          className="roadmap-course-btn"
                          onClick={() => setSelectedCourse(course)}
                        >
                          <span>
                            {lang === 'en' ? course.title.en : course.title.zh}
                          </span>
                          <ArrowRight size={14} />
                        </button>
                      );
                    })}
                  </div>

                  <div className="roadmap-advice">
                    <Lightbulb size={15} />
                    <BilingualText text={stage.advice} lang={lang} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Consolidated 3-Card Playbook */}
        <section id="playbook" className="section playbook-section reveal">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="mozi-chip mozi-chip--butter">
                  {lang === 'en' ? 'Zero-Barrier Playbook' : '实操锦囊 · 破除英文门槛'}
                </div>
                <h2 className="section-title">
                  {lang === 'en'
                    ? 'Subtitles, Translation & Open Licensing in 3 Steps'
                    : '搞定中文字幕、网页翻译与合规教学的 3 招'}
                </h2>
                <p className="section-desc">
                  {lang === 'en'
                    ? 'Overcome the language barrier smoothly—and turn global English AI courses into bilingual practice.'
                    : '多款明星课已自带官方简体中文；英文名校课搭配这 3 招同样轻松上手。'}
                </p>
              </div>
            </div>

            <div className="subtitle-grid">
              {SITE_STRINGS.subtitleGuide.cards.map((card) => (
                <div
                  key={card.id}
                  className={`subtitle-card subtitle-card--${card.accent}`}
                >
                  <span className={`pill pill--${card.accent}`}>
                    {lang === 'en' ? card.tag.en : card.tag.zh}
                  </span>
                  <h3 className="subtitle-card-title">
                    <BilingualText text={card.title} lang={lang} />
                  </h3>
                  <p className="subtitle-card-summary">
                    <BilingualText text={card.summary} lang={lang} />
                  </p>
                  <ol className="subtitle-steps">
                    {card.steps.map((step, i) => (
                      <li key={step.zh}>
                        <span className="step-num">{i + 1}</span>
                        <BilingualText text={step} lang={lang} />
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Partner / Next-Step Module: 墨子AI造物 (https://mozi.wonderelian.com/) */}
        <MoziBanner lang={lang} />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <div className="footer-brand">
              <BilingualText text={SITE_STRINGS.footer.brand} lang={lang} />
            </div>
            <p className="footer-note">
              <BilingualText text={SITE_STRINGS.footer.note} lang={lang} />
            </p>
          </div>
          <div className="footer-meta">
            <span>
              {lang === 'en'
                ? `${SITE_STRINGS.footer.countLabel.en}: ${COURSES.length}`
                : `${SITE_STRINGS.footer.countLabel.zh}：${COURSES.length} 项`}
            </span>
            <span>·</span>
            <a href="#top">
              {lang === 'en'
                ? SITE_STRINGS.footer.backToTop.en
                : SITE_STRINGS.footer.backToTop.zh}
            </a>
          </div>
        </div>
      </footer>

      <CourseModal
        course={selectedCourse}
        lang={lang}
        isSaved={selectedCourse ? savedIds.includes(selectedCourse.id) : false}
        onClose={() => setSelectedCourse(null)}
        onToggleSave={toggleSaveCourse}
        onJumpToVideo={handleJumpToVideo}
      />

      <LearningPlanDrawer
        open={planOpen}
        lang={lang}
        courses={savedCourses}
        onClose={() => setPlanOpen(false)}
        onRemove={toggleSaveCourse}
        onClearAll={() => {
          setSavedIds([]);
          showToast(lang === 'en' ? 'Cleared My Plan' : '已清空学习清单');
        }}
        onInspect={setSelectedCourse}
      />

      {/* Micro-interaction Toast Pill */}
      {toastMsg && (
        <div className="toast-pill" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}

      {/* Mozi-Style Back-to-Top Floating Button */}
      {showScrollTop && (
        <button
          type="button"
          className="scroll-top-fab"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={lang === 'en' ? 'Back to top' : '回到顶部'}
          title={lang === 'en' ? 'Back to top' : '回到顶部'}
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
}
