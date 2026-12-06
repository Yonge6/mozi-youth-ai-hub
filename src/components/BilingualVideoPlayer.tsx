import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  FileVideo,
  Globe,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Radio,
  Search,
  Settings2,
  Subtitles,
  Upload,
  Video,
} from 'lucide-react';
import { VIDEO_LESSONS, type VideoLesson } from '../data/videos';
import type { LangMode } from '../data/i18n';
import {
  formatTime,
  parseBilingualVtt,
  serializeBilingualVtt,
  type BilingualCue,
} from '../utils/vtt';

type CaptionMode = 'bi' | 'zh' | 'en' | 'off';
type SourceMode = 'domestic' | 'bilibili' | 'youtube';

interface BilingualVideoPlayerProps {
  lang: LangMode;
  selectedVideoId: string;
  onSelectVideo: (id: string) => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement,
        options: {
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: () => void;
            onStateChange?: (e: { data: number }) => void;
          };
        }
      ) => {
        getCurrentTime: () => number;
        getDuration: () => number;
        seekTo: (seconds: number, allowSeekAhead: boolean) => void;
        playVideo: () => void;
        pauseVideo: () => void;
        destroy: () => void;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function BilingualVideoPlayer({
  lang,
  selectedVideoId,
  onSelectVideo,
}: BilingualVideoPlayerProps) {
  const lesson: VideoLesson =
    VIDEO_LESSONS.find((v) => v.id === selectedVideoId) ?? VIDEO_LESSONS[0];

  const [sourceMode, setSourceMode] = useState<SourceMode>('domestic');
  // Videos default to bilingual subtitles even when website UI is Chinese-only or English-only
  const [captionMode, setCaptionMode] = useState<CaptionMode>('bi');
  const [cues, setCues] = useState<BilingualCue[]>([]);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(lesson.durationSec);
  const [isPlaying, setIsPlaying] = useState(false);
  const [transcriptQuery, setTranscriptQuery] = useState('');
  const [isWebFullscreen, setIsWebFullscreen] = useState(false);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);
  const [showAdminTools, setShowAdminTools] = useState(false);

  // Local test preview files for site owners & teachers
  const [localVideoUrl, setLocalVideoUrl] = useState<string | null>(null);
  const [localVideoName, setLocalVideoName] = useState<string | null>(null);
  const [localVttName, setLocalVttName] = useState<string | null>(null);
  const [customYtId, setCustomYtId] = useState('');
  const [customBvid, setCustomBvid] = useState('');

  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<{
    getCurrentTime: () => number;
    getDuration: () => number;
    seekTo: (seconds: number, allowSeekAhead: boolean) => void;
    playVideo: () => void;
    pauseVideo: () => void;
    destroy: () => void;
  } | null>(null);
  const transcriptListRef = useRef<HTMLDivElement | null>(null);

  // Listen to native fullscreen state changes
  useEffect(() => {
    const onFsChange = () => {
      setIsNativeFullscreen(Boolean(document.fullscreenElement));
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isWebFullscreen) {
        setIsWebFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isWebFullscreen]);

  // Lock background scroll in WeChat web-fullscreen fallback
  useEffect(() => {
    if (!isWebFullscreen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isWebFullscreen]);

  // Load VTT captions when selected lesson changes
  useEffect(() => {
    let cancelled = false;
    setCurrentTime(0);
    setIsPlaying(false);
    setDuration(lesson.durationSec);
    setLocalVttName(null);
    setTranscriptQuery('');

    fetch(lesson.vttUrl)
      .then((res) => (res.ok ? res.text() : ''))
      .then((text) => {
        if (cancelled) return;
        const parsed = parseBilingualVtt(text);
        setCues(parsed);
        if (parsed.length > 0 && !localVideoUrl) {
          setDuration(Math.max(lesson.durationSec, parsed[parsed.length - 1].end));
        }
      })
      .catch(() => {
        if (!cancelled) setCues([]);
      });

    return () => {
      cancelled = true;
    };
  }, [lesson.id, lesson.vttUrl, lesson.durationSec, localVideoUrl]);

  // Generate dynamic WebVTT Blob URL for native <track> (helps iOS WeChat native fullscreen)
  const nativeTrackUrl = useMemo(() => {
    if (cues.length === 0 || captionMode === 'off') return null;
    const filtered = cues.map((c) => ({
      ...c,
      zh: captionMode === 'en' ? '' : c.zh,
      en: captionMode === 'zh' ? '' : c.en,
    }));
    const blob = new Blob([serializeBilingualVtt(filtered)], {
      type: 'text/vtt;charset=utf-8',
    });
    return URL.createObjectURL(blob);
  }, [cues, captionMode]);

  useEffect(() => {
    return () => {
      if (nativeTrackUrl) URL.revokeObjectURL(nativeTrackUrl);
    };
  }, [nativeTrackUrl]);

  useEffect(() => {
    return () => {
      if (localVideoUrl) URL.revokeObjectURL(localVideoUrl);
    };
  }, [localVideoUrl]);

  const activeMp4Url = localVideoUrl || lesson.mp4Url || null;
  const activeYtId = customYtId.trim() || lesson.youtubeId || '';
  const activeBvid = customBvid.trim() || lesson.bilibiliBvid || '';
  const isFullscreen = isNativeFullscreen || isWebFullscreen;

  // Demo timer when in domestic mode without an actual MP4 file loaded
  useEffect(() => {
    if (sourceMode !== 'domestic' || activeMp4Url || !isPlaying) return;

    const timer = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.2;
        if (next >= duration) {
          setIsPlaying(false);
          return duration;
        }
        return next;
      });
    }, 200);

    return () => window.clearInterval(timer);
  }, [sourceMode, activeMp4Url, isPlaying, duration]);

  // Optional YouTube IFrame Player sync
  useEffect(() => {
    if (sourceMode !== 'youtube' || !activeYtId || !ytContainerRef.current) {
      return;
    }

    let pollId: number | null = null;
    let destroyed = false;

    const mountPlayer = () => {
      if (destroyed || !window.YT?.Player || !ytContainerRef.current) return;
      ytContainerRef.current.innerHTML = '';
      const mountNode = document.createElement('div');
      ytContainerRef.current.appendChild(mountNode);

      ytPlayerRef.current = new window.YT.Player(mountNode, {
        videoId: activeYtId,
        playerVars: { rel: 0, modestbranding: 1, cc_load_policy: 0 },
        events: {
          onReady: () => {
            const d = ytPlayerRef.current?.getDuration?.();
            if (d && d > 0) setDuration(d);
          },
          onStateChange: (e) => {
            setIsPlaying(e.data === 1);
          },
        },
      });

      pollId = window.setInterval(() => {
        const t = ytPlayerRef.current?.getCurrentTime?.();
        if (typeof t === 'number' && !Number.isNaN(t)) {
          setCurrentTime(t);
        }
      }, 250);
    };

    if (window.YT?.Player) {
      mountPlayer();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.body.appendChild(tag);
      }
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        mountPlayer();
      };
    }

    return () => {
      destroyed = true;
      if (pollId !== null) window.clearInterval(pollId);
      ytPlayerRef.current?.destroy?.();
      ytPlayerRef.current = null;
    };
  }, [sourceMode, activeYtId]);

  const activeCue = useMemo(() => {
    return (
      cues.find((c) => currentTime >= c.start && currentTime < c.end) ??
      (currentTime === 0 ? cues[0] : null)
    );
  }, [cues, currentTime]);

  useEffect(() => {
    if (!activeCue || !transcriptListRef.current) return;
    const container = transcriptListRef.current;
    const target = container.querySelector<HTMLElement>(
      `[data-cue-id="${activeCue.id}"]`
    );
    if (!target) return;
    const top = target.offsetTop - container.offsetTop - 48;
    container.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }, [activeCue?.id]);

  const filteredCues = useMemo(() => {
    const q = transcriptQuery.trim().toLowerCase();
    if (!q) return cues;
    return cues.filter(
      (c) =>
        c.zh.toLowerCase().includes(q) || c.en.toLowerCase().includes(q)
    );
  }, [cues, transcriptQuery]);

  const handleToggleFullscreen = async () => {
    // Exit whichever fullscreen mode is currently active
    if (isNativeFullscreen && document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        setIsNativeFullscreen(false);
      }
      return;
    }
    if (isWebFullscreen) {
      setIsWebFullscreen(false);
      return;
    }

    // Inside WeChat, go straight to web-fullscreen so bilingual overlay captions stay guaranteed visible
    const isWeChat = /MicroMessenger/i.test(navigator.userAgent);
    const el = stageRef.current;

    if (
      !isWeChat &&
      el &&
      typeof el.requestFullscreen === 'function' &&
      document.fullscreenEnabled
    ) {
      try {
        await Promise.race([
          el.requestFullscreen(),
          new Promise<void>((resolve) => window.setTimeout(resolve, 180)),
        ]);
        if (document.fullscreenElement === el) {
          return;
        }
      } catch {
        // Fallback to web-fullscreen overlay below
      }
    }
    setIsWebFullscreen(true);
  };

  const handleSeek = (seconds: number) => {
    const clamped = Math.max(0, Math.min(seconds, duration));
    setCurrentTime(clamped);

    if (sourceMode === 'domestic' && videoRef.current && activeMp4Url) {
      videoRef.current.currentTime = clamped;
      void videoRef.current.play();
      setIsPlaying(true);
      return;
    }

    if (sourceMode === 'youtube' && ytPlayerRef.current) {
      ytPlayerRef.current.seekTo(clamped, true);
      ytPlayerRef.current.playVideo();
      setIsPlaying(true);
      return;
    }

    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    if (sourceMode === 'domestic' && videoRef.current && activeMp4Url) {
      if (videoRef.current.paused) {
        void videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    if (currentTime >= duration) {
      setCurrentTime(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleLocalVideoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localVideoUrl) URL.revokeObjectURL(localVideoUrl);
    const url = URL.createObjectURL(file);
    setLocalVideoUrl(url);
    setLocalVideoName(file.name);
    setSourceMode('domestic');
    setCurrentTime(0);
    setIsPlaying(false);
    e.target.value = '';
  };

  const handleLocalVttUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const parsed = parseBilingualVtt(text);
    if (parsed.length > 0) {
      setCues(parsed);
      setLocalVttName(file.name);
      if (!activeMp4Url) {
        setDuration(parsed[parsed.length - 1].end);
      }
      setCurrentTime(0);
    }
    e.target.value = '';
  };

  const handleDownloadVtt = () => {
    const content = serializeBilingualVtt(cues);
    const blob = new Blob([content], { type: 'text/vtt;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lesson.id}-bilingual.vtt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const shouldShowOverlayCaptions =
    captionMode !== 'off' &&
    Boolean(activeCue) &&
    sourceMode !== 'bilibili' &&
    !(activeMp4Url && lesson.hasBurnedInSubtitles && !localVideoUrl);

  return (
    <section id="videos" className="section video-section">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-kicker section-kicker--green">
              <Video size={15} />
              <span>
                {lang === 'en'
                  ? 'Bilingual Video Lessons'
                  : '精选双语视频微课'}
              </span>
            </div>
            <h2 className="section-title">
              {lang === 'en'
                ? 'Watch & Learn with Bilingual Subtitles'
                : '双语视频微课'}
            </h2>
            <p className="section-desc">
              {lang === 'en'
                ? 'Tap any sentence on the right to jump straight to that moment, or switch fullscreen anytime.'
                : '支持一键全屏与中英双语字幕切换，点击右侧任意一句台词即可跳转到对应时间点。'}
            </p>
          </div>
        </div>

        {/* Lesson Selector Tabs */}
        <div className="video-selector-row" role="tablist" aria-label="选择示范视频">
          {VIDEO_LESSONS.map((item) => {
            const isSelected = item.id === lesson.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`video-pill video-pill--${item.accent} ${isSelected ? 'is-active' : ''}`}
                onClick={() => onSelectVideo(item.id)}
              >
                <span className="video-pill-title">
                  {lang === 'en' ? item.title.en : item.title.zh}
                </span>
                <span className="video-pill-meta">
                  {item.durationLabel} ·{' '}
                  {lang === 'en' ? 'Bilingual Subtitles' : '中英双语字幕'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Player Workspace */}
        <div className="player-shell">
          {/* Left: Video Stage & Clean Controls */}
          <div className="player-left">
            <div className="player-topbar">
              <div className="caption-mode-tabs" role="group" aria-label="字幕语言模式">
                <Subtitles size={14} className="caption-mode-icon" />
                {(
                  [
                    { key: 'bi', zh: '中英双语字幕', en: 'Bilingual' },
                    { key: 'zh', zh: '仅中文', en: 'ZH' },
                    { key: 'en', zh: '仅英文', en: 'EN' },
                    { key: 'off', zh: '关', en: 'Off' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    className={`caption-btn ${captionMode === opt.key ? 'is-active' : ''}`}
                    onClick={() => setCaptionMode(opt.key)}
                  >
                    {lang === 'en' ? opt.en : opt.zh}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="btn-fullscreen"
                onClick={() => void handleToggleFullscreen()}
              >
                {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                <span>
                  {isFullscreen
                    ? lang === 'en'
                      ? 'Exit Fullscreen'
                      : '退出全屏'
                    : lang === 'en'
                      ? 'Fullscreen'
                      : '全屏观看'}
                </span>
              </button>
            </div>

            {/* Video Stage (supports both native fullscreen and WeChat web-fullscreen) */}
            <div
              ref={stageRef}
              className={`video-stage ${isWebFullscreen ? 'is-web-fullscreen' : ''}`}
            >
              {isFullscreen && (
                <button
                  type="button"
                  className="stage-exit-fs"
                  onClick={() => void handleToggleFullscreen()}
                >
                  <Minimize2 size={15} />
                  <span>{lang === 'en' ? 'Exit Fullscreen' : '退出全屏'}</span>
                </button>
              )}

              {sourceMode === 'domestic' && activeMp4Url && (
                <video
                  ref={videoRef}
                  src={activeMp4Url}
                  className="native-video"
                  controls
                  playsInline
                  webkit-playsinline="true"
                  x5-playsinline="true"
                  x5-video-player-type="h5"
                  x5-video-player-fullscreen="true"
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  onLoadedMetadata={(e) => {
                    if (e.currentTarget.duration > 0) {
                      setDuration(e.currentTarget.duration);
                    }
                  }}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                >
                  {nativeTrackUrl && !lesson.hasBurnedInSubtitles && (
                    <track
                      kind="subtitles"
                      src={nativeTrackUrl}
                      srcLang="zh"
                      label="中英双语"
                      default
                    />
                  )}
                </video>
              )}

              {sourceMode === 'domestic' && !activeMp4Url && (
                <div className={`demo-canvas demo-canvas--${lesson.accent}`}>
                  <div className="demo-canvas-head">
                    <span className="demo-live-badge">
                      <CheckCircle2 size={13} />
                      {lang === 'en'
                        ? 'WeChat-Friendly Bilingual Demo'
                        : '双语字幕同步演示（免外网）'}
                    </span>
                    <span className="demo-time-readout">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  <div className="demo-center">
                    <button
                      type="button"
                      className="demo-play-btn"
                      onClick={handleTogglePlay}
                      aria-label={isPlaying ? '暂停播放' : '开始播放'}
                    >
                      {isPlaying ? <Pause size={26} /> : <Play size={26} />}
                    </button>
                    <h3 className="demo-video-title">
                      {lang === 'en' ? lesson.title.en : lesson.title.zh}
                    </h3>
                    <p className="demo-video-hint">
                      {lang === 'en' ? lesson.stageHint.en : lesson.stageHint.zh}
                    </p>
                  </div>

                  <div className="demo-scrubber-wrap">
                    <input
                      type="range"
                      min={0}
                      max={duration || 1}
                      step={0.1}
                      value={currentTime}
                      onChange={(e) => setCurrentTime(Number(e.target.value))}
                      className="demo-scrubber"
                      aria-label="播放进度条"
                      style={{
                        background: `linear-gradient(to right, #60a5fa ${progressPct}%, rgba(255,255,255,0.22) ${progressPct}%)`,
                      }}
                    />
                  </div>
                </div>
              )}

              {sourceMode === 'bilibili' && (
                <div className="embed-stage">
                  {activeBvid ? (
                    <iframe
                      title={lesson.title.zh}
                      src={`https://player.bilibili.com/player.html?bvid=${encodeURIComponent(activeBvid)}&high_quality=1&danmaku=0`}
                      allowFullScreen
                      className="embed-iframe"
                    />
                  ) : (
                    <div className="embed-placeholder">
                      <h4>
                        {lang === 'en'
                          ? 'Connect a Domestic Bilibili Video'
                          : '接入国内 B 站视频（免翻墙直连）'}
                      </h4>
                      <p>
                        {lang === 'en'
                          ? 'Paste a Bilibili BV ID below to test, or configure bilibiliBvid in src/data/videos.ts.'
                          : '填入 B 站 BV 号即可免翻墙预览嵌入播放，并对照右侧中英双语逐字稿学习。'}
                      </p>
                      <input
                        type="text"
                        value={customBvid}
                        onChange={(e) => setCustomBvid(e.target.value)}
                        placeholder="输入 B 站 BV 号，如：BV1xx411c7mD"
                        className="embed-input"
                      />
                    </div>
                  )}
                </div>
              )}

              {sourceMode === 'youtube' && (
                <div className="embed-stage">
                  {activeYtId ? (
                    <div ref={ytContainerRef} className="embed-iframe" />
                  ) : (
                    <div className="embed-placeholder">
                      <h4>
                        {lang === 'en'
                          ? 'Connect an Official YouTube Video ID'
                          : '接入官方 YouTube 视频 ID（自动同步双语字幕）'}
                      </h4>
                      <p>
                        {lang === 'en'
                          ? 'Enter an 11-character YouTube video ID to sync playback with our bilingual .vtt track.'
                          : '适用于海外或可访问 YouTube 的用户：填入 11 位视频 ID 即可实时同步双语字幕。'}
                      </p>
                      <input
                        type="text"
                        value={customYtId}
                        onChange={(e) => setCustomYtId(e.target.value)}
                        placeholder="输入 11 位 YouTube ID"
                        className="embed-input"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Live Overlay Bilingual Subtitle Bar */}
              {shouldShowOverlayCaptions && activeCue && (
                <div
                  className={`caption-overlay ${sourceMode === 'domestic' && activeMp4Url ? 'caption-overlay--above-controls' : ''}`}
                  aria-live="polite"
                >
                  {(captionMode === 'bi' || captionMode === 'zh') && activeCue.zh && (
                    <div className="caption-zh">{activeCue.zh}</div>
                  )}
                  {(captionMode === 'bi' || captionMode === 'en') && activeCue.en && (
                    <div className="caption-en">{activeCue.en}</div>
                  )}
                </div>
              )}
            </div>

            {/* Clean Collapsible Admin / Preview Drawer (hidden by default for WeChat parents & students) */}
            <div className="admin-drawer">
              <button
                type="button"
                className="admin-toggle"
                onClick={() => setShowAdminTools((v) => !v)}
                aria-expanded={showAdminTools}
              >
                <span className="admin-toggle-left">
                  <Settings2 size={14} />
                  <span>
                    {lang === 'en'
                      ? 'Site Admin: Switch Source / Test Local MP4 & VTT'
                      : '站长配置 / 本地 MP4 与字幕试播（家长学生无需操作）'}
                  </span>
                </span>
                {showAdminTools ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>

              {showAdminTools && (
                <div className="admin-drawer-body">
                  <div className="source-tabs" role="group" aria-label="视频播放线路">
                    <button
                      type="button"
                      className={`source-btn ${sourceMode === 'domestic' ? 'is-active' : ''}`}
                      onClick={() => setSourceMode('domestic')}
                    >
                      <Radio size={14} />
                      <span>
                        {lang === 'en' ? 'Domestic MP4 / Demo' : '国内直连 MP4 / 演示'}
                      </span>
                    </button>
                    <button
                      type="button"
                      className={`source-btn ${sourceMode === 'bilibili' ? 'is-active' : ''}`}
                      onClick={() => setSourceMode('bilibili')}
                    >
                      <FileVideo size={14} />
                      <span>{lang === 'en' ? 'Bilibili' : '国内 B 站'}</span>
                    </button>
                    <button
                      type="button"
                      className={`source-btn ${sourceMode === 'youtube' ? 'is-active' : ''}`}
                      onClick={() => setSourceMode('youtube')}
                    >
                      <Globe size={14} />
                      <span>{lang === 'en' ? 'YouTube Sync' : 'YouTube 同步'}</span>
                    </button>
                  </div>

                  <div className="toolbar-actions">
                    <label className="tool-upload-btn">
                      <Upload size={14} />
                      <span>
                        {localVideoName
                          ? `${lang === 'en' ? 'MP4:' : '已加载:'} ${localVideoName.slice(0, 14)}`
                          : lang === 'en'
                            ? 'Load Local MP4'
                            : '导入本地 MP4 试播'}
                      </span>
                      <input
                        type="file"
                        accept="video/mp4,video/webm,video/*"
                        onChange={handleLocalVideoUpload}
                        hidden
                      />
                    </label>

                    <label className="tool-upload-btn">
                      <Subtitles size={14} />
                      <span>
                        {localVttName
                          ? `${lang === 'en' ? 'VTT:' : '字幕:'} ${localVttName.slice(0, 14)}`
                          : lang === 'en'
                            ? 'Load .vtt / .srt'
                            : '导入 .vtt / .srt'}
                      </span>
                      <input
                        type="file"
                        accept=".vtt,.srt,text/vtt,text/plain"
                        onChange={handleLocalVttUpload}
                        hidden
                      />
                    </label>

                    <button
                      type="button"
                      className="tool-upload-btn"
                      onClick={handleDownloadVtt}
                    >
                      <Download size={14} />
                      <span>{lang === 'en' ? 'Download .vtt' : '下载双语 .vtt'}</span>
                    </button>
                  </div>

                  <div className="license-strip">
                    <span className={`pill pill--${lesson.accent}`}>
                      {lang === 'en' ? lesson.licenseBadge.en : lesson.licenseBadge.zh}
                    </span>
                    <p>
                      {lang === 'en' ? lesson.licenseNote.en : lesson.licenseNote.zh}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Synced Interactive Bilingual Transcript */}
          <aside className="transcript-panel" aria-label="同步双语逐字稿">
            <div className="transcript-head">
              <div>
                <h3>
                  {lang === 'en'
                    ? 'Synced Bilingual Transcript'
                    : '同步中英双语逐字稿'}
                </h3>
                <span className="transcript-sub">
                  {lang === 'en'
                    ? `${cues.length} lines · Tap any sentence to jump`
                    : `共 ${cues.length} 句 · 点击任意台词跳转对应秒数`}
                </span>
              </div>
            </div>

            <div className="transcript-search">
              <Search size={14} />
              <input
                type="search"
                value={transcriptQuery}
                onChange={(e) => setTranscriptQuery(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Search transcript (e.g. bias, data)...'
                    : '搜台词关键词，如：偏见、Bias、数据...'
                }
              />
            </div>

            <div ref={transcriptListRef} className="transcript-list">
              {filteredCues.map((cue) => {
                const isActive = activeCue?.id === cue.id;
                return (
                  <button
                    key={cue.id}
                    type="button"
                    data-cue-id={cue.id}
                    className={`cue-row ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleSeek(cue.start + 0.05)}
                  >
                    <span className="cue-time">{formatTime(cue.start)}</span>
                    <span className="cue-text">
                      {cue.zh && <span className="cue-zh">{cue.zh}</span>}
                      {cue.en && <span className="cue-en">{cue.en}</span>}
                    </span>
                  </button>
                );
              })}

              {filteredCues.length === 0 && (
                <div className="transcript-empty">
                  {lang === 'en' ? 'No matching subtitle lines.' : '未找到匹配的台词'}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
