import { ArrowUpRight, Gamepad2, Play } from 'lucide-react';
import type { LangMode } from '../data/i18n';

const GROUPS = [
  {
    key: 'videos',
    icon: Play,
    heading: { zh: '官方视频', en: 'Official videos' },
    entries: [
      {
        url: 'https://experience-ai.org/en-US/units/foundations-of-ai-11-14/lessons/1',
        title: { zh: 'Experience AI · 什么是 AI？', en: 'Experience AI · What is AI?' },
        detail: {
          zh: 'Google DeepMind 与树莓派基金会 · 从日常例子认识 AI。',
          en: 'Google DeepMind and the Raspberry Pi Foundation · Meet AI through everyday examples.',
        },
      },
      {
        url: 'https://www.youtube.com/watch?v=lNGMGvk0vu8',
        title: { zh: 'AI Quests · 官方导览', en: 'AI Quests · Official introduction' },
        detail: {
          zh: 'Google Research · 了解游戏任务和背后的教学设计。',
          en: 'Google Research · See how the quests teach AI through play.',
        },
      },
      {
        url: 'https://www.youtube.com/watch?v=T2qQGqZxkD0',
        title: { zh: 'Teachable Machine · 零代码示范', en: 'Teachable Machine · No-code demo' },
        detail: {
          zh: 'Google Creative Lab · 看看怎样用照片或声音训练模型。',
          en: 'Google Creative Lab · See how images and sounds can train a model.',
        },
      },
    ],
  },
  {
    key: 'games',
    icon: Gamepad2,
    heading: { zh: '互动游戏', en: 'Interactive games' },
    entries: [
      {
        url: 'https://quickdraw.withgoogle.com/',
        title: { zh: 'Quick, Draw! · AI 猜画', en: 'Quick, Draw! · AI guessing game' },
        detail: {
          zh: '小学入门 · 20 秒画出题目，看 AI 能不能猜中。',
          en: 'Primary starter · Sketch in 20 seconds and see what AI guesses.',
        },
      },
      {
        url: 'https://research.google/ai-quests/',
        title: { zh: 'AI Quests · 科研探索任务', en: 'AI Quests · Research missions' },
        detail: {
          zh: '11–14 岁 · 在科研任务里收集数据、训练和测试模型。',
          en: 'Ages 11–14 · Collect data, train and test models in research missions.',
        },
      },
      {
        url: 'https://beinternetawesome.withgoogle.com/en_us/interland',
        title: { zh: 'Interland · 网络安全冒险', en: 'Interland · Online safety adventure' },
        detail: {
          zh: '小学入门 · 在闯关中练习辨别假消息和保护个人信息。',
          en: 'Primary starter · Spot misleading information and learn to protect personal details.',
        },
      },
    ],
  },
] as const;

export function GoogleMedia({ lang }: { lang: LangMode }) {
  return (
    <section id="google" className="section google-media-section" aria-labelledby="google-media-title">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 id="google-media-title" className="section-title">
              {lang === 'en' ? 'Google videos & games' : 'Google 视频与游戏'}
            </h2>
            <p className="section-desc">
              {lang === 'en'
                ? 'Watch a demo, then try a game. Videos open on the course site or YouTube.'
                : '先看演示，再选一个游戏动手试。视频可在课程官网或 YouTube 观看。'}
            </p>
          </div>
        </div>

        <div className="google-media-grid">
          {GROUPS.map(({ key, icon: Icon, heading, entries }) => (
            <div className={'google-media-group google-media-group--' + key} key={key}>
              <h3><Icon size={20} aria-hidden="true" />{heading[lang]}</h3>
              <ul>
                {entries.map(({ url, title, detail }) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      <span>
                        <strong>{title[lang]}</strong>
                        <span className="google-media-detail">{detail[lang]}</span>
                      </span>
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
