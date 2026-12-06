#!/usr/bin/env python3
"""
One-command bilingual subtitle generator & WeChat-ready MP4 burn-in tool.

Pipeline:
  1. Transcribe English video with faster-whisper or openai-whisper
     (or reuse an existing English .srt/.vtt via --srt).
  2. Translate cues into natural, youth-friendly Simplified Chinese using
     Gemini API (GEMINI_API_KEY) or any OpenAI-compatible API
     (OPENAI_API_KEY + optional OPENAI_BASE_URL, e.g. DeepSeek / Qwen / OpenAI).
  3. Export:
     - <name>-bilingual.vtt  (drop into public/subtitles/ for the website)
     - <name>-bilingual.ass  (styled Chinese-top / English-bottom captions)
     - <name>-wechat-bilingual.mp4 (H.264 yuv420p + faststart burned-in MP4
       guaranteed to show bilingual captions in WeChat iOS/Android fullscreen)

Usage examples:
  export GEMINI_API_KEY="your-key"
  python3 scripts/make_bilingual_video.py --input experience-ai-lesson1.mp4

  # Or using DeepSeek / Qwen / OpenAI compatible API:
  export OPENAI_API_KEY="your-key"
  export OPENAI_BASE_URL="https://api.deepseek.com/v1"
  export OPENAI_MODEL="deepseek-chat"
  python3 scripts/make_bilingual_video.py --input lesson.mp4 --out-dir ./output
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.error
import urllib.request
from dataclasses import dataclass
from pathlib import Path
from typing import List


@dataclass
class Cue:
    start: float
    end: float
    en: str
    zh: str = ""


def parse_timestamp(raw: str) -> float:
    cleaned = raw.strip().replace(",", ".")
    parts = [float(p) for p in cleaned.split(":")]
    if len(parts) == 3:
        return parts[0] * 3600 + parts[1] * 60 + parts[2]
    if len(parts) == 2:
        return parts[0] * 60 + parts[1]
    return parts[0]


def load_existing_subtitles(path: Path) -> List[Cue]:
    text = path.read_text(encoding="utf-8-sig")
    blocks = re.split(r"\r?\n\r?\n+", text.strip())
    cues: List[Cue] = []
    for block in blocks:
        lines = [ln.strip() for ln in block.splitlines() if ln.strip()]
        if not lines or lines[0].startswith(("WEBVTT", "NOTE")):
            continue
        arrow_idx = next((i for i, ln in enumerate(lines) if "-->" in ln), -1)
        if arrow_idx == -1:
            continue
        start_raw, end_raw = lines[arrow_idx].split("-->", 1)
        end_clean = end_raw.strip().split()[0]
        body = " ".join(re.sub(r"<[^>]+>", "", ln) for ln in lines[arrow_idx + 1 :]).strip()
        if body:
            cues.append(Cue(start=parse_timestamp(start_raw), end=parse_timestamp(end_clean), en=body))
    return cues


def transcribe_video(video_path: Path, model_size: str) -> List[Cue]:
    """Try faster-whisper first, then openai-whisper."""
    try:
        from faster_whisper import WhisperModel  # type: ignore

        print(f"[1/4] Transcribing with faster-whisper ({model_size})...")
        model = WhisperModel(model_size, device="auto", compute_type="int8")
        segments, _ = model.transcribe(str(video_path), language="en", vad_filter=True)
        cues = [
            Cue(start=float(seg.start), end=float(seg.end), en=seg.text.strip())
            for seg in segments
            if seg.text.strip()
        ]
        if cues:
            return cues
    except ImportError:
        pass

    try:
        import whisper  # type: ignore

        print(f"[1/4] Transcribing with openai-whisper ({model_size})...")
        model = whisper.load_model(model_size)
        result = model.transcribe(str(video_path), language="en")
        cues = [
            Cue(start=float(seg["start"]), end=float(seg["end"]), en=str(seg["text"]).strip())
            for seg in result.get("segments", [])
            if str(seg.get("text", "")).strip()
        ]
        if cues:
            return cues
    except ImportError:
        pass

    raise RuntimeError(
        "未检测到 Whisper。请先安装 faster-whisper（推荐）或 openai-whisper：\n"
        "  pip install faster-whisper\n"
        "或者直接传入已有英文字幕：--srt your_english.srt"
    )


def http_post_json(url: str, payload: dict, headers: dict) -> dict:
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers=headers, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=90) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as err:
        detail = err.read().decode("utf-8", errors="ignore")
        raise RuntimeError(f"翻译接口请求失败 ({err.code}): {detail}") from err


def translate_batch_with_gemini(lines: List[str], api_key: str, model: str) -> List[str]:
    prompt = (
        "你是一位专业的中小学 AI 科普双语字幕译者。请将下面 JSON 数组中的每条英文字幕"
        "逐条翻译成自然、准确、通俗易懂的简体中文字幕，保留常见 AI 术语准确性（如机器学习、算法偏见、训练数据）。\n"
        "严格要求：仅返回一个等长的 JSON 字符串数组，不要包含任何 Markdown 代码块或多余说明。\n"
        f"输入数组：{json.dumps(lines, ensure_ascii=False)}"
    )
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
    resp = http_post_json(
        url,
        payload={
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseMimeType": "application/json"},
        },
        headers={"Content-Type": "application/json"},
    )
    raw_text = resp["candidates"][0]["content"]["parts"][0]["text"]
    translated = json.loads(raw_text)
    if not isinstance(translated, list) or len(translated) != len(lines):
        raise RuntimeError("Gemini 返回的翻译条数与原字幕不一致，请重试。")
    return [str(item).strip() for item in translated]


def translate_batch_with_openai_compat(
    lines: List[str], api_key: str, base_url: str, model: str
) -> List[str]:
    prompt = (
        "请将以下 JSON 数组中的英文字幕逐条翻译为适合中国中小学生和家长阅读的简体中文字幕。"
        "严格仅返回等长 JSON 字符串数组，不要输出解释或代码块。\n"
        f"{json.dumps(lines, ensure_ascii=False)}"
    )
    url = f"{base_url.rstrip('/')}/chat/completions"
    resp = http_post_json(
        url,
        payload={
            "model": model,
            "temperature": 0.2,
            "messages": [
                {"role": "system", "content": "You output only a valid JSON array of Simplified Chinese strings."},
                {"role": "user", "content": prompt},
            ],
        },
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
        },
    )
    raw = resp["choices"][0]["message"]["content"].strip()
    raw = re.sub(r"^```(?:json)?\s*|\s*```$", "", raw)
    translated = json.loads(raw)
    if not isinstance(translated, list) or len(translated) != len(lines):
        raise RuntimeError("OpenAI 兼容接口返回的翻译条数与原字幕不一致。")
    return [str(item).strip() for item in translated]


def translate_cues(cues: List[Cue], batch_size: int = 25) -> None:
    gemini_key = os.getenv("GEMINI_API_KEY", "").strip()
    openai_key = os.getenv("OPENAI_API_KEY", "").strip()
    openai_base = os.getenv("OPENAI_BASE_URL", "https://api.openai.com/v1").strip()
    openai_model = os.getenv("OPENAI_MODEL", "gpt-4o-mini").strip()
    gemini_model = os.getenv("GEMINI_MODEL", "gemini-2.5-flash").strip()

    if not gemini_key and not openai_key:
        raise RuntimeError(
            "未检测到翻译 API Key。请设置以下任一环境变量后再运行：\n"
            "  export GEMINI_API_KEY='你的Key'\n"
            "  # 或国内直连（如 DeepSeek / 通义千问）：\n"
            "  export OPENAI_API_KEY='你的Key'\n"
            "  export OPENAI_BASE_URL='https://api.deepseek.com/v1'\n"
            "  export OPENAI_MODEL='deepseek-chat'"
        )

    provider = f"Gemini ({gemini_model})" if gemini_key else f"OpenAI-Compatible ({openai_model})"
    print(f"[2/4] Translating {len(cues)} lines to Simplified Chinese via {provider}...")

    for start_idx in range(0, len(cues), batch_size):
        batch = cues[start_idx : start_idx + batch_size]
        en_lines = [c.en for c in batch]
        if gemini_key:
            zh_lines = translate_batch_with_gemini(en_lines, gemini_key, gemini_model)
        else:
            zh_lines = translate_batch_with_openai_compat(en_lines, openai_key, openai_base, openai_model)
        for cue, zh in zip(batch, zh_lines):
            cue.zh = zh


def fmt_vtt_time(seconds: float) -> str:
    hrs = int(seconds // 3600)
    mins = int((seconds % 3600) // 60)
    secs = int(seconds % 60)
    ms = int(round((seconds - int(seconds)) * 1000))
    return f"{hrs:02d}:{mins:02d}:{secs:02d}.{ms:03d}"


def fmt_ass_time(seconds: float) -> str:
    hrs = int(seconds // 3600)
    mins = int((seconds % 3600) // 60)
    secs = int(seconds % 60)
    cs = int(round((seconds - int(seconds)) * 100))
    if cs >= 100:
        secs += 1
        cs = 0
    return f"{hrs:d}:{mins:02d}:{secs:02d}.{cs:02d}"


def write_bilingual_vtt(cues: List[Cue], out_path: Path) -> None:
    parts = ["WEBVTT", ""]
    for idx, c in enumerate(cues, start=1):
        parts.append(str(idx))
        parts.append(f"{fmt_vtt_time(c.start)} --> {fmt_vtt_time(c.end)}")
        if c.zh:
            parts.append(c.zh)
        if c.en:
            parts.append(c.en)
        parts.append("")
    out_path.write_text("\n".join(parts), encoding="utf-8")


def escape_ass(text: str) -> str:
    return text.replace("\\", r"\\").replace("{", r"\{").replace("}", r"\}")


def write_bilingual_ass(cues: List[Cue], out_path: Path, font_name: str) -> None:
    """Styled ASS subtitle: bold white Chinese on top, clean light English below."""
    header = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1280
PlayResY: 720
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: ZH,{font_name},34,&H00FFFFFF,&H000000FF,&H00181818,&H80000000,-1,0,0,0,100,100,0,0,1,2.2,1.0,2,42,42,46,1
Style: EN,{font_name},23,&H00E2E8F0,&H000000FF,&H00181818,&H80000000,0,0,0,0,100,100,0,0,1,1.8,0.8,2,42,42,16,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    events = []
    for c in cues:
        start_s = fmt_ass_time(c.start)
        end_s = fmt_ass_time(c.end)
        if c.zh:
            events.append(f"Dialogue: 1,{start_s},{end_s},ZH,,0,0,0,,{escape_ass(c.zh)}")
        if c.en:
            events.append(f"Dialogue: 0,{start_s},{end_s},EN,,0,0,0,,{escape_ass(c.en)}")

    out_path.write_text(header + "\n".join(events) + "\n", encoding="utf-8")


def burn_wechat_mp4(video_path: Path, ass_path: Path, out_mp4: Path) -> None:
    if not shutil.which("ffmpeg"):
        raise RuntimeError(
            "未检测到 ffmpeg。请先安装后再压制硬字幕：\n"
            "  macOS: brew install ffmpeg\n"
            "  Windows: winget install Gyan.FFmpeg"
        )

    print(f"[4/4] Burning bilingual subtitles into WeChat-ready MP4 -> {out_mp4.name} ...")
    # Escape special path characters for FFmpeg filtergraph
    ass_escaped = str(ass_path.resolve()).replace("\\", "/").replace(":", r"\:").replace("'", r"\'")
    cmd = [
        "ffmpeg",
        "-y",
        "-i",
        str(video_path),
        "-vf",
        f"ass='{ass_escaped}'",
        "-c:v",
        "libx264",
        "-preset",
        "medium",
        "-crf",
        "23",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
        "-c:a",
        "aac",
        "-b:a",
        "128k",
        str(out_mp4),
    ]
    subprocess.run(cmd, check=True)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="一键将英文课程视频转成「微信秒开中英双语硬字幕 MP4 + 网站 VTT 字幕」"
    )
    parser.add_argument("--input", required=True, help="源英文视频路径（.mp4 / .mov / .mkv）")
    parser.add_argument("--srt", help="可选：已有英文 .srt 或 .vtt 字幕路径（提供则跳过语音识别）")
    parser.add_argument("--out-dir", default="output", help="输出目录，默认 ./output")
    parser.add_argument("--whisper-model", default="base", help="Whisper 模型大小：tiny/base/small/medium")
    parser.add_argument("--font", default="PingFang SC", help="硬字幕中文字体（macOS 默认 PingFang SC，Windows 可用 Microsoft YaHei）")
    parser.add_argument("--vtt-only", action="store_true", help="仅生成 .vtt 与 .ass 字幕，不压制视频")
    args = parser.parse_args()

    video_path = Path(args.input).expanduser().resolve()
    if not video_path.exists():
        print(f"错误：找不到输入视频文件：{video_path}", file=sys.stderr)
        return 1

    out_dir = Path(args.out_dir).expanduser().resolve()
    out_dir.mkdir(parents=True, exist_ok=True)
    stem = video_path.stem

    if args.srt:
        srt_path = Path(args.srt).expanduser().resolve()
        print(f"[1/4] Loading existing English captions from {srt_path.name}...")
        cues = load_existing_subtitles(srt_path)
    else:
        cues = transcribe_video(video_path, args.whisper_model)

    if not cues:
        print("错误：未识别到有效台词。", file=sys.stderr)
        return 1

    translate_cues(cues)

    vtt_path = out_dir / f"{stem}-bilingual.vtt"
    ass_path = out_dir / f"{stem}-bilingual.ass"
    mp4_path = out_dir / f"{stem}-wechat-bilingual.mp4"

    print(f"[3/4] Writing bilingual subtitles -> {vtt_path.name} & {ass_path.name}")
    write_bilingual_vtt(cues, vtt_path)
    write_bilingual_ass(cues, ass_path, font_name=args.font)

    if not args.vtt_only:
        burn_wechat_mp4(video_path, ass_path, mp4_path)

    print("\n✅ 全部完成！下一步上线只需 2 步：")
    print(f"  1. 把 {vtt_path} 复制到 public/subtitles/ 供右侧双语逐字稿同步；")
    if not args.vtt_only:
        print(f"  2. 把 {mp4_path} 上传到腾讯云 COS / 阿里云 OSS，并将链接填入 src/data/videos.ts 的 mp4Url（同时设 hasBurnedInSubtitles: true）。")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
