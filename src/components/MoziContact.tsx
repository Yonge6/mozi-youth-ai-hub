import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import type { LangMode } from '../data/i18n';

const WECHAT_ID = 'yonge6';
const QR_IMAGE = import.meta.env.BASE_URL + 'contact/elian-wechat.jpg';

const WORK = [
  {
    url: 'https://style-atlas.wonderelian.com/',
    zh: '艺术风格图鉴',
    en: 'Style Atlas',
    description: {
      zh: '用可探索、可比较的图鉴认识艺术与设计风格。',
      en: 'An interactive guide to exploring and comparing art and design styles.',
    },
  },
  {
    url: 'https://star.wonderelian.com/',
    zh: '星涡信使',
    en: 'Swirlstar Courier',
    description: {
      zh: '骑车走进梵高的画，收集星光，点亮小屋。',
      en: 'Cycle into Van Gogh’s paintings, collect starlight and light up cottages.',
    },
  },
];

export function MoziContact({ lang }: { lang: LangMode }) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const isEnglish = lang === 'en';

  const copyWeChat = async () => {
    try {
      await navigator.clipboard.writeText(WECHAT_ID);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('manual');
    }
  };

  return (
    <section id="contact" className="mozi-contact" aria-labelledby="mozi-contact-title">
      <div className="mozi-contact-card">
        <h2 id="mozi-contact-title">{isEnglish ? 'Contact Mozi AI Maker' : '联系墨子AI造物'}</h2>
        <p className="mozi-contact-intro">
          {isEnglish
            ? 'Ask Elian Yong about in-person classes, student projects or upcoming sessions.'
            : '想了解线下课程、孩子的作品辅导或开课安排，可以加微信联系 Elian 永歌。'}
        </p>

        <div className="mozi-wechat">
          <img
            className="mozi-wechat-qr"
            src={QR_IMAGE}
            width="888"
            height="1131"
            loading="lazy"
            decoding="async"
            alt={isEnglish ? 'Elian Yong’s WeChat QR code' : 'Elian 永歌的微信二维码'}
          />
          <div className="mozi-wechat-info">
            <span className="mozi-wechat-label">{isEnglish ? 'WeChat ID' : '微信号'}</span>
            <div className="mozi-wechat-id-row">
              <strong className="mozi-wechat-id">{WECHAT_ID}</strong>
              <button type="button" className="mozi-contact-action" onClick={copyWeChat}>
                {copyStatus === 'copied' ? <Check size={15} /> : <Copy size={15} />}
                {copyStatus === 'copied'
                  ? isEnglish ? 'Copied' : '已复制'
                  : isEnglish ? 'Copy' : '复制'}
              </button>
            </div>
            <p>
              {isEnglish
                ? 'Scan in WeChat, press and hold the image, or save it to scan later.'
                : '可在微信里长按识别，或保存图片后用微信扫一扫。'}
            </p>
            <a className="mozi-contact-action" href={QR_IMAGE} download="Elian-WeChat.jpg">
              <Download size={16} />
              {isEnglish ? 'Save QR code' : '保存二维码'}
            </a>
            <span className={copyStatus === 'manual' ? 'mozi-contact-feedback' : 'visually-hidden'} role="status">
              {copyStatus === 'manual'
                ? isEnglish ? 'Press and hold the ID to copy it.' : '请长按微信号手动复制。'
                : copyStatus === 'copied'
                  ? isEnglish ? 'WeChat ID copied.' : '已复制微信号。'
                  : ''}
            </span>
          </div>
        </div>

        <p className="mozi-contact-location">
          {isEnglish
            ? 'Maker Day tours major cities across China, starting in Shenzhen. Register on WeChat, and once enough families in your city sign up, we schedule a session there.'
            : '一日体验在全国重点城市巡回，首站深圳。其他城市可先在微信上登记，同城家庭够一场就排期。'}
        </p>
      </div>

      <aside className="mozi-contact-about" aria-labelledby="mozi-contact-about-title">
        <h3 id="mozi-contact-about-title">{isEnglish ? 'About Elian Yong' : '关于 Elian 永歌'}</h3>
        <p>
          {isEnglish
            ? 'Elian is a designer and independent developer who uses design, product thinking and AI to turn ideas into things people can use.'
            : '永歌是设计师和独立开发者，用设计、产品思维和 AI 把想法做成可以上手的作品。'}
        </p>
        <ul className="mozi-contact-work">
          {WORK.map((project) => (
            <li key={project.url}>
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                {project[lang]}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <p>{project.description[lang]}</p>
            </li>
          ))}
        </ul>
        <a className="mozi-contact-profile" href="https://wonderelian.com/" target="_blank" rel="noopener noreferrer">
          WonderElian.com
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </aside>
    </section>
  );
}
