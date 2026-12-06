import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { GOOGLE_GAMES, GOOGLE_VIDEOS } from '../data/google-media';
import { MoziLogo } from './MoziLogo';

type GuideResource = {
  id: string;
  url: string;
  title: { zh: string };
  detail: { zh: string };
};

function ResourceList({ items }: { items: readonly GuideResource[] }) {
  return (
    <ol className="resource-guide-list">
      {items.map(({ id, url, title, detail }) => (
        <li key={id} id={id}>
          <h3><a href={url}>{title.zh}<ArrowUpRight size={16} aria-hidden="true" /></a></h3>
          <p>{detail.zh}</p>
        </li>
      ))}
    </ol>
  );
}

export function GoogleResourceGuide() {
  return (
    <>
      <header className="resource-guide-header">
        <div className="container">
          <a href="../"><MoziLogo size={29} idPrefix="guide-logo" />墨子 AI 造物</a>
          <a href="../#catalog">青少年 AI 课程库</a>
        </div>
      </header>
      <main className="container resource-guide">
        <div className="resource-guide-intro">
          <h1>Google AI 青少年入门指南</h1>
          <p>
            第一次学人工智能，可以先玩一局 Quick, Draw!，观察 AI 认对和猜错的画。初中生可以接着做 AI Quests 的科研任务，再用 Teachable Machine 试着训练一个图像分类模型。
          </p>
          <nav aria-label="指南目录">
            <a href="#first-lesson">怎么开始</a>
            <a href="#videos">官方视频</a>
            <a href="#games">互动游戏</a>
            <a href="#faq">常见问题</a>
          </nav>
        </div>

        <section id="first-lesson" aria-labelledby="first-lesson-title">
          <h2 id="first-lesson-title">按学段安排第一节 AI 课</h2>
          <div className="resource-guide-stages">
            <article>
              <h3>小学 · 玩一局 AI 猜画</h3>
              <p>请孩子把同一个词画两次，第一次只画轮廓，第二次加一个特征。比较 AI 两次的猜测，讨论哪些细节会影响判断。</p>
              <a href="https://quickdraw.withgoogle.com/">玩 Google Quick, Draw!</a>
            </article>
            <article>
              <h3>初中 · 做一次 AI 科研任务</h3>
              <p>AI Quests 主要面向 11–14 岁。Polar Peaks 关卡从脑部图像入手。先找出错误标记，再想一想，标错的例子会怎样影响模型学习。</p>
              <a href="https://research.google/ai-quests/intl/en_us/quest/polar-peaks">进入 Polar Peaks</a>
            </article>
            <article>
              <h3>高中 · 训练并检查一个模型</h3>
              <p>用 Teachable Machine 给两类物品各拍一组照片，留几张新照片做测试。对比正常光线和背光下的表现，记录模型在哪种情况下容易猜错。</p>
              <a href="https://teachablemachine.withgoogle.com/">打开 Teachable Machine</a>
            </article>
          </div>
        </section>

        <section id="videos" aria-labelledby="guide-videos-title">
          <div className="section-head">
            <div>
              <h2 id="guide-videos-title">Google AI 视频与课程演示</h2>
              <p>从机器怎样学习、数据偏差，到洪水预测、AI 音乐和游戏演示。</p>
            </div>
            <a className="mozi-btn mozi-btn--white mozi-btn--sm" href="../#google-videos">去首页播放视频</a>
          </div>
          <ResourceList items={GOOGLE_VIDEOS} />
        </section>

        <section id="games" aria-labelledby="guide-games-title">
          <div className="section-head">
            <div>
              <h2 id="guide-games-title">Google 互动游戏与实验</h2>
              <p>点开游戏名称进入官方页面，可先从猜画、识别 AI 画作或互动音乐开始。</p>
            </div>
            <a className="mozi-btn mozi-btn--white mozi-btn--sm" href="../#google-games">看游戏封面</a>
          </div>
          <ResourceList items={GOOGLE_GAMES} />
        </section>

        <section id="faq" aria-labelledby="guide-faq-title">
          <h2 id="guide-faq-title">青少年学 AI 的常见问题</h2>
          <dl className="resource-guide-faq">
            <div>
              <dt>孩子零基础学 AI，需要先学 Python 吗？</dt>
              <dd>可以从零代码活动开始。Quick, Draw! 能观察识别结果，AI Quests 能练习数据判断，Teachable Machine 能用自己的样本做一次小实验。需要处理自定义数据或了解模型代码时，再学 Python。</dd>
            </div>
            <div>
              <dt>Google AI 启蒙内容有中文版吗？</dt>
              <dd>各平台的语言支持不同。可在课程库用「支持中文」筛选。遇到只有英文的资源，可尝试浏览器网页翻译，或在提供字幕的视频里选择中文字幕。<a href="../#catalog">查看课程库</a></dd>
            </div>
            <div>
              <dt>为什么 YouTube 视频会提示登录？</dt>
              <dd>嵌入播放器有时会要求验证。可以用视频卡片下方的「在 YouTube 播放」打开原片。首页也有使用 Google 官方公开视频文件的演示短片，点卡片即可尝试站内播放。<a href="../#google-videos">查看首页视频</a></dd>
            </div>
            <div>
              <dt>老师可以在哪里找免费的 AI 教案？</dt>
              <dd>可以先查 Experience AI 和 MIT Day of AI。Experience AI 的 AI 基础单元提供教学计划、幻灯片和课堂活动，下载部分材料需要免费账号。课堂使用或改编前可查看各资源的使用条款。<a href="https://experience-ai.org/en/units/foundations-of-ai-11-14">Experience AI 基础单元</a> · <a href="https://dayofai.org/">MIT Day of AI</a></dd>
            </div>
          </dl>
        </section>

        <footer className="resource-guide-footer">
          <p>墨子 AI 造物选编。课程、视频和游戏由各来源机构发布，平台的账号、语言和使用条件以官方页面为准。</p>
          <a href="../"><ArrowLeft size={16} aria-hidden="true" />回到墨子 AI 造物首页</a>
        </footer>
      </main>
    </>
  );
}
