import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import { GoogleMedia } from './components/GoogleMedia';
import { CourseCard } from './components/CourseCard';
import { CourseModal } from './components/CourseModal';
import { BilingualVideoPlayer } from './components/BilingualVideoPlayer';
import { LearningPlanDrawer } from './components/LearningPlanDrawer';
import { MoziBanner } from './components/MoziBanner';
import { BilingualText } from './components/BilingualText';
import { MAIN_SITE, PAGE_SECTIONS, mainSiteUrl } from './data/site-nav';

/** Start the catalog with Google's games and hands-on courses. */
const FEATURED_ORDER = [
  'ai-quests',
  'quick-draw',
  'be-internet-awesome',
  'teachable-machine',
  'experience-ai',
  'ml-crash-course',
  'ai-literacy-hub',
  'ai-for-educators',
  'harvard-common-sense',
  'code-org-ai',
  'mit-day-of-ai',
  'stanford-craft',
  'ml-for-kids',
  'elements-of-ai',
];
const FEATURED_COURSE_COUNT = 9;

const QUICK_FILTERS = [
  { provider: 'all', coding: 'all', zh: '全部', en: 'All', count: COURSES.length },
  { provider: 'google', coding: 'all', zh: 'Google', en: 'Google', count: COURSES.filter((c) => (c.providerGroup ?? 'google') === 'google').length },
  { provider: 'university', coding: 'all', zh: '名校', en: 'Universities', count: COURSES.filter((c) => c.providerGroup === 'university').length },
  { provider: 'global-edu', coding: 'all', zh: '教育机构', en: 'Education', count: COURSES.filter((c) => c.providerGroup === 'global-edu').length },
  { provider: 'web-tools', coding: 'all', zh: '互动网站', en: 'Interactive Sites', count: COURSES.filter((c) => c.providerGroup === 'web-tools').length },
  { provider: 'open-source', coding: 'all', zh: '开源项目', en: 'Open Source', count: COURSES.filter((c) => c.providerGroup === 'open-source').length },
  { provider: 'all', coding: 'coding', zh: 'Python', en: 'Python', count: COURSES.filter((c) => !c.noCodeRequired).length },
] as const;

function getInitialLang(): LangMode {
  try {
    // 从主站点过来时带着 ?lang=，以它为准
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl === 'zh' || fromUrl === 'en') return fromUrl;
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
  const [lang, setLang] = useState<LangMode>('zh');
  const [preferencesReady, setPreferencesReady] = useState(false);
  const [matcherRole, setMatcherRole] = useState<Exclude<RoleKey, 'all'>>('parent');
  const [matcherAge, setMatcherAge] = useState<'all' | 'early' | 'primary' | 'middle' | 'high'>('all');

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
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [planOpen, setPlanOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<CourseResource | null>(null);
  const [selectedVideoId, setSelectedVideoId] = useState<string>(VIDEO_LESSONS[0].id);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const toastTimerRef = useRef<number | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const closeCourse = useCallback(() => setSelectedCourse(null), []);
  const closePlan = useCallback(() => setPlanOpen(false), []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2200);
  };

  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (!section) return;
    const frame = window.requestAnimationFrame(() => section.scrollIntoView({ behavior: 'instant' }));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const sectionIds = ['matcher', 'google-videos', 'google-games', 'catalog', 'videos', 'roadmap', 'playbook', 'mozi'];
    let frameId = 0;
    const updateScroll = () => {
      frameId = 0;
      const y = window.scrollY;
      setShowScrollTop(y > 520);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, y / maxScroll));

      // Determine active section for floating navbar highlight
      let current = '';
      if (y >= maxScroll - 24) {
        current = 'mozi';
      } else {
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= 104) current = id;
        }
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = 'scaleX(' + progress + ')';
      }
      setActiveSection(current);
    };
    const scheduleUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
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
    setLang(getInitialLang());
    // ?lang= 只用一次：读完就从地址里拿掉，之后以访客自己切换的为准
    try {
      const url = new URL(window.location.href);
      // 主站的课程卡带着 ?course=<课程 id> 过来：直接打开这门课的详情
      const fromCourse = COURSES.find((c) => c.id === url.searchParams.get('course'));
      if (fromCourse) setSelectedCourse(fromCourse);
      if (url.searchParams.has('lang') || url.searchParams.has('night') || url.searchParams.has('course')) {
        url.searchParams.delete('lang');
        url.searchParams.delete('night');
        url.searchParams.delete('course');
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      }
    } catch {
      // ignore
    }
    // 去主站的链接点下去之前带上“现在是不是夜间”，那边打开就是同一个模式
    const carryNight = (event: MouseEvent) => {
      const a = event.target instanceof Element ? event.target.closest('a') : null;
      if (!a || !a.href.startsWith(MAIN_SITE)) return;
      try {
        const u = new URL(a.href);
        u.searchParams.set('night', document.documentElement.classList.contains('night') ? '1' : '0');
        a.href = u.toString();
      } catch {
        // ignore
      }
    };
    document.addEventListener('click', carryNight, true);
    document.addEventListener('auxclick', carryNight, true);
    setSavedIds(getInitialSavedIds());
    setPreferencesReady(true);
  }, []);

  useEffect(() => {
    if (!preferencesReady) return;
    try {
      window.localStorage.setItem('google-youth-ai-lang', lang);
    } catch {
      // ignore
    }
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  }, [lang, preferencesReady]);

  useEffect(() => {
    if (!preferencesReady) return;
    try {
      window.localStorage.setItem('global-youth-ai-saved', JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds, preferencesReady]);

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

  const handleApplyMatcherToCatalog = (age: 'all' | 'early' | 'primary' | 'middle' | 'high') => {
    setSelectedAge(age);
    setSelectedProvider('all');
    setShowAllCourses(true);
    setShowMoreFilters(false);
    document.getElementById('catalog')?.scrollIntoView();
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
      const aIsGoogle = (a.providerGroup ?? 'google') === 'google';
      const bIsGoogle = (b.providerGroup ?? 'google') === 'google';
      const byProvider = Number(bIsGoogle) - Number(aIsGoogle);
      const aRank = rank.get(a.id) ?? FEATURED_ORDER.length;
      const bRank = rank.get(b.id) ?? FEATURED_ORDER.length;
      return byProvider || aRank - bRank;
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
      : filteredCourses.slice(0, FEATURED_COURSE_COUNT);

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
    setPlanOpen(false);
    window.setTimeout(() => {
      document.getElementById('videos')?.scrollIntoView();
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

  return (
    <div className="app-shell">
      {/* Subtle Top Scroll Progress Gradient Bar */}
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" ref={progressBarRef} />
      </div>

      <Header
        lang={lang}
        savedCount={savedIds.length}
        onChangeLang={setLang}
        onOpenPlan={() => setPlanOpen(true)}
      />

      <main>
        {/* Clean Mozi-Style Hero Banner + 4 Pastel Stats + Marquee */}
        <HeroBento lang={lang} />

        <nav className="page-sections" aria-label={lang === 'en' ? 'On this page' : '本页内容'}>
          <div className="container page-sections-row">
            {PAGE_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={'#' + sec.id}
                className={activeSection === sec.id ? 'is-current' : ''}
                aria-current={activeSection === sec.id ? 'location' : undefined}
              >
                {sec[lang]}
              </a>
            ))}
          </div>
        </nav>

        {/* Quick Course Matcher (Top 3 Picks) */}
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

        <GoogleMedia lang={lang} />

        {/* Streamlined Full Course Catalog */}
        <section id="catalog" className="section catalog-section">
          <div className="container">
            <div className="section-head">
              <div>
                <h2 className="section-title">
                  {lang === 'en' ? 'Free AI course library' : '免费 AI 课程库'}
                </h2>
                <p className="section-desc">
                  {lang === 'en'
                    ? 'Find an official course for your age and skill level. Open a course for guides and AI vocabulary.'
                    : '按学段和门槛找合适的官方课程。每门课都可查看导读和 AI 词汇。'}
                </p>
              </div>
              <div className="result-count" role="status" aria-live="polite">
                {lang === 'en' ? (
                  <>
                    Showing <strong>{visibleCourses.length}</strong> / {filteredCourses.length}
                  </>
                ) : (
                  <>
                    显示 <strong>{visibleCourses.length}</strong> / {filteredCourses.length} 门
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
                    aria-label={lang === 'en' ? 'Search courses' : '搜索课程'}
                  />
                </div>

                <button
                  type="button"
                  className={`toggle-chip toggle-chip--more ${showMoreFilters || advancedFilterCount > 0 ? 'is-expanded' : ''}`}
                  onClick={() => setShowMoreFilters((v) => !v)}
                  aria-expanded={showMoreFilters}
                  aria-controls="catalog-filters"
                >
                  <SlidersHorizontal size={16} aria-hidden="true" />
                  <span>
                    {lang === 'en' ? 'Filters' : '筛选'}
                    {advancedFilterCount > 0 ? ` (${advancedFilterCount})` : ''}
                  </span>
                </button>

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
                  {hasActiveFilters && (
                    <button type="button" className="btn-reset" onClick={resetFilters}>
                      <RotateCcw size={13} />
                      <span>{lang === 'en' ? 'Reset' : '重置'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Quick Institution & Track Tabs */}
              <div className="quick-tabs" role="group" aria-label={lang === 'en' ? 'Course sources and tracks' : '按来源与方向筛选'}>
                {QUICK_FILTERS.map((filter) => {
                  const active = selectedProvider === filter.provider
                    && (filter.provider !== 'all' || selectedCoding === filter.coding);
                  return (
                    <button
                      key={filter.zh}
                      type="button"
                      className={active ? 'quick-tab is-active' : 'quick-tab'}
                      aria-pressed={active}
                      onClick={() => {
                        setSelectedProvider(filter.provider);
                        setSelectedCoding(filter.coding);
                      }}
                    >
                      {filter[lang]} <span className="quick-tab-count">({filter.count})</span>
                    </button>
                  );
                })}
              </div>

              {/* Collapsible Advanced Filters */}
              <div className="advanced-filters" id="catalog-filters" hidden={!showMoreFilters}>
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
                        aria-pressed={selectedAge === opt.key}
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
                        aria-pressed={selectedFormat === opt.key}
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
                        aria-pressed={selectedCoding === opt.key}
                        onClick={() => setSelectedCoding(opt.key)}
                      >
                        {lang === 'en' ? opt.label.en : opt.label.zh}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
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

                {!hasActiveFilters && filteredCourses.length > FEATURED_COURSE_COUNT && (
                  <div className="show-more-wrap">
                    <button
                      type="button"
                      className="mozi-btn mozi-btn--white"
                      onClick={() => setShowAllCourses((v) => !v)}
                    >
                      <span>
                        {showAllCourses
                          ? lang === 'en'
                            ? `Show Only the First ${FEATURED_COURSE_COUNT} Courses`
                            : `收起部分课程（仅看前 ${FEATURED_COURSE_COUNT} 门精选）`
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
                <h2 className="section-title">
                  <BilingualText text={SITE_STRINGS.roadmap.title} lang={lang} />
                </h2>
                <p className="section-desc">
                  <BilingualText text={SITE_STRINGS.roadmap.desc} lang={lang} />
                </p>
              </div>
              <a href="#google-videos" className="matcher-see-all">
                {lang === 'en' ? 'See the videos and games' : '看视频与游戏'}
                <ArrowRight size={15} aria-hidden="true" />
              </a>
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
        <div className="container">
          <div className="footer-cols">
            <div>
              <div className="footer-brand">{lang === 'en' ? 'Mozi AI Maker' : '墨子AI造物'}</div>
              <p className="footer-note">
                <BilingualText text={SITE_STRINGS.footer.note} lang={lang} />
              </p>
            </div>
            <div>
              <h4>{lang === 'en' ? 'Programmes' : '课程'}</h4>
              <ul>
                <li><a href={mainSiteUrl('day.html', lang)}>{lang === 'en' ? 'Maker Day' : '一日体验'}</a></li>
                <li><a href={mainSiteUrl('courses.html', lang)}>{lang === 'en' ? 'Programmes' : '课程体系'}</a></li>
                <li><a href={mainSiteUrl('contests.html', lang)}>{lang === 'en' ? 'Contest calendar' : '比赛日历'}</a></li>
                <li><a href="#top">{lang === 'en' ? 'Free AI courses' : '免费 AI 课'}</a></li>
              </ul>
            </div>
            <div>
              <h4>{lang === 'en' ? 'About' : '了解我们'}</h4>
              <ul>
                <li><a href={mainSiteUrl('parents.html', lang)}>{lang === 'en' ? 'For parents' : '家长须知'}</a></li>
                <li><a href={mainSiteUrl('parents.html#faq', lang)}>{lang === 'en' ? 'FAQ' : '常见问题'}</a></li>
                <li><a href={mainSiteUrl('about.html', lang)}>{lang === 'en' ? 'Our story' : '品牌故事'}</a></li>
                <li><a href="#contact">{lang === 'en' ? 'Contact' : '微信联系'}</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-meta">
            <span>© 2026 WonderElian</span>
            <span>·</span>
            <span>
              {lang === 'en'
                ? `${SITE_STRINGS.footer.countLabel.en}: ${COURSES.length}`
                : `${SITE_STRINGS.footer.countLabel.zh}：${COURSES.length} 项`}
            </span>
            <span>·</span>
            <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">京ICP备19022034号-4</a>
            <span>·</span>
            <a href={MAIN_SITE + '?lang=' + lang}>{lang === 'en' ? 'Mozi AI Maker home' : '回墨子AI造物首页'}</a>
          </div>
        </div>
      </footer>

      <CourseModal
        course={selectedCourse}
        lang={lang}
        isSaved={selectedCourse ? savedIds.includes(selectedCourse.id) : false}
        onClose={closeCourse}
        onToggleSave={toggleSaveCourse}
        onJumpToVideo={handleJumpToVideo}
      />

      <LearningPlanDrawer
        open={planOpen && !selectedCourse}
        lang={lang}
        courses={savedCourses}
        onClose={closePlan}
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
          onClick={() => window.scrollTo({ top: 0 })}
          aria-label={lang === 'en' ? 'Back to top' : '回到顶部'}
          title={lang === 'en' ? 'Back to top' : '回到顶部'}
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
}
