export interface BilingualCue {
  id: string;
  start: number;
  end: number;
  en: string;
  zh: string;
}

function parseTimestamp(raw: string): number {
  const cleaned = raw.trim().replace(',', '.');
  const parts = cleaned.split(':').map(Number);
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return parts[0] || 0;
}

export function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function containsChinese(text: string): boolean {
  return /[\u4e00-\u9fff]/.test(text);
}

/**
 * Parses standard WebVTT or SRT bilingual subtitle text into structured cues.
 * Supports two lines per cue (Chinese + English in either order) or single-language cues.
 */
export function parseBilingualVtt(vttContent: string): BilingualCue[] {
  const normalized = vttContent.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const blocks = normalized.split(/\n{2,}/);
  const cues: BilingualCue[] = [];

  for (const block of blocks) {
    const lines = block
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) continue;
    if (lines[0].startsWith('WEBVTT') || lines[0].startsWith('NOTE')) continue;

    const arrowIdx = lines.findIndex((l) => l.includes('-->'));
    if (arrowIdx === -1) continue;

    const timeLine = lines[arrowIdx];
    const [startRaw, endRawWithSettings] = timeLine.split('-->');
    if (!startRaw || !endRawWithSettings) continue;

    const endRaw = endRawWithSettings.trim().split(/\s+/)[0];
    const start = parseTimestamp(startRaw);
    const end = parseTimestamp(endRaw);

    const textLines = lines
      .slice(arrowIdx + 1)
      .map((l) => l.replace(/<[^>]+>/g, '').trim())
      .filter(Boolean);

    if (textLines.length === 0) continue;

    let zh = '';
    let en = '';

    if (textLines.length === 1) {
      if (containsChinese(textLines[0])) {
        zh = textLines[0];
      } else {
        en = textLines[0];
      }
    } else {
      const zhLines = textLines.filter((l) => containsChinese(l));
      const enLines = textLines.filter((l) => !containsChinese(l));

      if (zhLines.length > 0 && enLines.length > 0) {
        zh = zhLines.join(' ');
        en = enLines.join(' ');
      } else {
        // Fallback: first line Chinese, second line English
        zh = textLines[0];
        en = textLines.slice(1).join(' ');
      }
    }

    cues.push({
      id: `cue-${cues.length + 1}`,
      start,
      end: Math.max(end, start + 0.5),
      zh,
      en,
    });
  }

  return cues;
}

export function serializeBilingualVtt(cues: BilingualCue[]): string {
  const toVttTime = (sec: number) => {
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = Math.floor(sec % 60);
    const ms = Math.round((sec - Math.floor(sec)) * 1000);
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
  };

  const body = cues
    .map((cue, idx) => {
      const lines = [cue.zh, cue.en].filter(Boolean).join('\n');
      return `${idx + 1}\n${toVttTime(cue.start)} --> ${toVttTime(cue.end)}\n${lines}`;
    })
    .join('\n\n');

  return `WEBVTT\n\n${body}\n`;
}
