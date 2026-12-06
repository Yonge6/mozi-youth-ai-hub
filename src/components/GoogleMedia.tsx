import { useState } from 'react';
import { ArrowUpRight, Gamepad2, Play } from 'lucide-react';
import { COURSES, getCourseCover } from '../data/courses';
import type { LangMode } from '../data/i18n';

const VIDEOS = [
  {
    id: '-7cce7LrQy4',
    courseId: 'experience-ai',
    url: 'https://experience-ai.org/en-US/units/foundations-of-ai-11-14/lessons/1',
    title: { zh: 'Experience AI · 什么是 AI？', en: 'Experience AI · What is AI?' },
    detail: {
      zh: 'Google DeepMind 与树莓派基金会 · 从日常例子认识 AI。',
      en: 'Google DeepMind and the Raspberry Pi Foundation · Meet AI through everyday examples.',
    },
  },
  {
    id: 'lNGMGvk0vu8',
    courseId: 'ai-quests',
    url: 'https://www.youtube.com/watch?v=lNGMGvk0vu8',
    title: { zh: 'AI Quests · 官方导览', en: 'AI Quests · Official introduction' },
    detail: {
      zh: 'Google Research · 了解游戏任务和背后的教学设计。',
      en: 'Google Research · See how the quests teach AI through play.',
    },
  },
  {
    id: 'T2qQGqZxkD0',
    courseId: 'teachable-machine',
    url: 'https://www.youtube.com/watch?v=T2qQGqZxkD0',
    title: { zh: 'Teachable Machine · 零代码示范', en: 'Teachable Machine · No-code demo' },
    detail: {
      zh: 'Google Creative Lab · 看看怎样用照片或声音训练模型。',
      en: 'Google Creative Lab · See how images and sounds can train a model.',
    },
  },
] as const;

const GAMES = [
  {
    url: 'https://quickdraw.withgoogle.com/',
    title: { zh: 'Quick, Draw! · AI 猜画', en: 'Quick, Draw! · AI guessing game' },
    detail: {
      zh: '小学入门 · 20 秒画出题目，看 AI 能不能猜中。',
      en: 'Primary starter · Sketch in 20 seconds and see what AI guesses.',
    },
  },
  {
    url: 'https://research.google/ai-quests/intl/en_us/quest/polar-peaks',
    title: { zh: 'AI Quests · 科研探索任务', en: 'AI Quests · Research missions' },
    detail: {
      zh: '11–14 岁 · 进入 Polar Peaks 任务，探索 AI 如何帮助研究大脑。',
      en: 'Ages 11–14 · Open Polar Peaks and explore how AI helps study the brain.',
    },
  },
  {
    url: 'https://beinternetawesome.withgoogle.com/en_us/interland',
    title: { zh: 'Interland · 网络安全冒险', en: 'Interland · Online safety adventure' },
    detail: {
      zh: '小学入门 · 闯关练习辨别假消息和保护个人信息。',
      en: 'Primary starter · Spot misleading information and protect personal details.',
    },
  },
] as const;

export function GoogleMedia({ lang }: { lang: LangMode }) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const isEnglish = lang === 'en';
  const playVideo = isEnglish ? 'Play video' : '播放视频';
  const playGame = isEnglish ? 'Play on official site' : '在官网开玩';

  return (
    <section id="google" className="section google-media-section" aria-labelledby="google-media-title">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 id="google-media-title" className="section-title">
              {isEnglish ? 'Google videos & games' : 'Google 视频与游戏'}
            </h2>
            <p className="section-desc">
              {isEnglish ? 'Play a video here or jump into a Google game.' : '在这里播放视频，或直接进入 Google 游戏。'}
            </p>
          </div>
          <nav className="google-media-jumps" aria-label={isEnglish ? 'Explore Google resources' : '切换 Google 资源'}>
            <a href="#google-videos">{isEnglish ? 'Watch videos' : '看视频'}</a>
            <a href="#google-games" onClick={() => setActiveVideo(null)}>{isEnglish ? 'Play games' : '玩游戏'}</a>
          </nav>
        </div>

        <section id="google-videos" className="google-media-part" aria-labelledby="google-videos-title">
          <h3 id="google-videos-title" className="google-media-heading">
            <Play size={20} aria-hidden="true" />{isEnglish ? 'Official videos' : 'Google 官方视频'}
          </h3>
          <div className="google-media-grid">
            {VIDEOS.map((video) => {
              const playing = activeVideo === video.id;
              const course = COURSES.find(({ id }) => id === video.courseId);

              return (
                <article className="google-video-card" key={video.id}>
                  <div className="google-video-frame">
                    {playing ? (
                      <iframe
                        src={'https://www.youtube-nocookie.com/embed/' + video.id + '?autoplay=1&playsinline=1&rel=0'}
                        title={video.title[lang]}
                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    ) : (
                      <button
                        type="button"
                        className="google-video-trigger"
                        id={'google-play-' + video.id}
                        aria-label={playVideo + ' · ' + video.title[lang]}
                        onClick={() => setActiveVideo(video.id)}
                      >
                        {course && <img src={getCourseCover(course)} alt="" loading="lazy" decoding="async" />}
                        <span><Play size={17} fill="currentColor" aria-hidden="true" />{playVideo}</span>
                      </button>
                    )}
                  </div>
                  <div className="google-media-body">
                    <h4>{video.title[lang]}</h4>
                    <p>{video.detail[lang]}</p>
                    <div className="google-video-actions">
                      {playing && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveVideo(null);
                            window.requestAnimationFrame(() => {
                              document.getElementById('google-play-' + video.id)?.focus({ preventScroll: true });
                            });
                          }}
                        >
                          {isEnglish ? 'Close player' : '关闭播放器'}
                        </button>
                      )}
                      <a href={video.url} target="_blank" rel="noopener noreferrer">
                        {isEnglish ? 'Original source' : '官方来源'}<ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="google-games" className="google-media-part" aria-labelledby="google-games-title">
          <h3 id="google-games-title" className="google-media-heading">
            <Gamepad2 size={21} aria-hidden="true" />{isEnglish ? 'Interactive games' : 'Google 互动游戏'}
          </h3>
          <div className="google-media-grid">
            {GAMES.map(({ url, title, detail }) => (
              <a
                className="google-game-card"
                href={url}
                key={url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setActiveVideo(null)}
              >
                <h4>{title[lang]}</h4>
                <p>{detail[lang]}</p>
                <span>{playGame}<ArrowUpRight size={16} aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
