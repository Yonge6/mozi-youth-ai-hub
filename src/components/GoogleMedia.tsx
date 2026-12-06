import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Play } from 'lucide-react';
import { GOOGLE_GAMES, GOOGLE_VIDEOS } from '../data/google-media';
import type { LangMode } from '../data/i18n';

const INITIAL_COUNT = 2;
const PAGE_SIZE = 4;
const COVER_BASE = import.meta.env.BASE_URL + 'covers/google/';
const GUIDE_URL = import.meta.env.BASE_URL + 'google-ai/';

function focusAddedCard(id: string) {
  window.requestAnimationFrame(() => {
    const card = document.getElementById(id);
    card?.focus({ preventScroll: true });
    card?.scrollIntoView({ block: 'nearest' });
  });
}

function MediaPagination({
  hasMore, listId, label, status, onMore,
}: {
  hasMore: boolean;
  listId: string;
  label: string;
  status: string;
  onMore: () => void;
}) {
  return (
    <div className="google-media-pagination">
      {hasMore && (
        <button type="button" className="mozi-btn mozi-btn--white" aria-controls={listId} onClick={onMore}>
          {label}<ChevronDown size={17} aria-hidden="true" />
        </button>
      )}
      <span role="status">{status}</span>
    </div>
  );
}

export function GoogleMedia({ lang }: { lang: LangMode }) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [failedVideo, setFailedVideo] = useState<string | null>(null);
  const [videoCount, setVideoCount] = useState(INITIAL_COUNT);
  const [gameCount, setGameCount] = useState(INITIAL_COUNT);
  const isEnglish = lang === 'en';
  const playVideo = isEnglish ? 'Play video' : '播放视频';
  const playGame = isEnglish ? 'Play on official site' : '在官网开玩';
  const shownVideos = Math.min(videoCount, GOOGLE_VIDEOS.length);
  const shownGames = Math.min(gameCount, GOOGLE_GAMES.length);

  return (
    <div id="google" className="google-media-section">
      <section id="google-videos" className="section google-media-part" aria-labelledby="google-videos-title">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 id="google-videos-title" className="section-title">
                {isEnglish ? 'Official videos' : 'Google 官方视频'}
              </h2>
              <p className="section-desc">
                {isEnglish
                  ? 'Watch Google’s demos here. YouTube lessons also have a direct link to the original.'
                  : '点击观看 Google 官方演示。YouTube 课程也可直接打开原片。'}
              </p>
            </div>
            <a className="mozi-btn mozi-btn--white mozi-btn--sm" href={GUIDE_URL}>
              {isEnglish ? 'Google AI resource guide' : '完整视频与游戏指南'}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div id="google-video-list" className="google-media-grid">
            {GOOGLE_VIDEOS.slice(0, shownVideos).map((video) => {
              const playing = activeVideo === video.id;
              const hasError = playing && failedVideo === video.id;
              const poster = COVER_BASE + 'video-' + video.id + '.webp';

              return (
                <article className="google-video-card" key={video.id}>
                  <div className="google-video-frame">
                    {hasError ? (
                      <p className="google-video-error" role="status">
                        {isEnglish ? 'Video unavailable here. Open the official source below.' : '视频暂时无法加载，可打开下方的官方来源观看。'}
                      </p>
                    ) : playing ? (
                      video.mp4Url ? (
                        <video
                          src={video.mp4Url}
                          poster={poster}
                          aria-label={video.title[lang]}
                          controls
                          autoPlay
                          playsInline
                          onError={() => setFailedVideo(video.id)}
                        />
                      ) : (
                        <iframe
                          src={'https://www.youtube-nocookie.com/embed/' + video.id + '?autoplay=1&playsinline=1&rel=0'}
                          title={video.title[lang]}
                          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      )
                    ) : (
                      <button
                        type="button"
                        className="google-video-trigger"
                        id={'google-play-' + video.id}
                        aria-label={playVideo + ' · ' + video.title[lang]}
                        onClick={() => {
                          setFailedVideo(null);
                          setActiveVideo(video.id);
                        }}
                      >
                        <img src={poster} alt="" width={640} height={360} loading="lazy" decoding="async" />
                        <span><Play size={17} fill="currentColor" aria-hidden="true" />{playVideo}</span>
                      </button>
                    )}
                  </div>
                  <div className="google-media-body">
                    <h3>{video.title[lang]}</h3>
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
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setActiveVideo(null)}
                      >
                        {video.mp4Url
                          ? isEnglish ? 'Original source' : '官方来源'
                          : isEnglish ? 'Watch on YouTube' : '在 YouTube 播放'}
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <MediaPagination
            hasMore={shownVideos < GOOGLE_VIDEOS.length}
            listId="google-video-list"
            label={isEnglish ? 'Load more videos' : '加载更多视频'}
            status={isEnglish ? `${shownVideos} of ${GOOGLE_VIDEOS.length} videos` : `已显示 ${shownVideos} / ${GOOGLE_VIDEOS.length} 个视频`}
            onMore={() => {
              setVideoCount(shownVideos + PAGE_SIZE);
              focusAddedCard('google-play-' + GOOGLE_VIDEOS[shownVideos].id);
            }}
          />
        </div>
      </section>

      <section id="google-games" className="section google-media-part" aria-labelledby="google-games-title">
        <div className="container">
          <div className="section-head">
            <h2 id="google-games-title" className="section-title">
              {isEnglish ? 'Interactive games' : 'Google 互动游戏'}
            </h2>
          </div>
          <div id="google-game-list" className="google-media-grid">
            {GOOGLE_GAMES.slice(0, shownGames).map(({ id, url, title, detail }) => (
              <a
                className="google-game-card"
                id={'google-game-' + id}
                href={url}
                key={id}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setActiveVideo(null)}
              >
                <img
                  className="google-game-cover"
                  src={COVER_BASE + 'game-' + id + '.webp'}
                  alt=""
                  width={640}
                  height={360}
                  loading="lazy"
                  decoding="async"
                />
                <div className="google-game-body">
                  <h3>{title[lang]}</h3>
                  <p>{detail[lang]}</p>
                  <span>{playGame}<ArrowUpRight size={16} aria-hidden="true" /></span>
                </div>
              </a>
            ))}
          </div>
          <MediaPagination
            hasMore={shownGames < GOOGLE_GAMES.length}
            listId="google-game-list"
            label={isEnglish ? 'Load more games' : '加载更多游戏'}
            status={isEnglish ? `${shownGames} of ${GOOGLE_GAMES.length} games` : `已显示 ${shownGames} / ${GOOGLE_GAMES.length} 个游戏`}
            onMore={() => {
              setGameCount(shownGames + PAGE_SIZE);
              focusAddedCard('google-game-' + GOOGLE_GAMES[shownGames].id);
            }}
          />
        </div>
      </section>
    </div>
  );
}
