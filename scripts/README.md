# 一键制作「微信秒开中英双语硬字幕 MP4 + 网站 VTT 字幕」

面向中国家长群、微信内置浏览器与全屏观看场景，本脚本将一条英文教学视频自动完成：
**语音识别（Whisper） → AI 中英双语翻译 → 压制微信秒开硬字幕 MP4（H.264 + `faststart`）+ 输出网站 `.vtt` 逐字稿**。

## 1. 环境准备（一次性安装）

```bash
# macOS 安装 ffmpeg
brew install ffmpeg

# 安装本地离线语音识别（推荐 faster-whisper，速度快、免费）
pip install faster-whisper
```

## 2. 配置任意一个翻译 API Key

支持 **DeepSeek / 通义千问 / OpenAI（国内直连推荐）** 或 **Gemini API**：

```bash
# 方式 A：国内直连（以 DeepSeek 为例，翻译 1 条 5 分钟视频成本不到 1 分钱）
export OPENAI_API_KEY="你的Key"
export OPENAI_BASE_URL="https://api.deepseek.com/v1"
export OPENAI_MODEL="deepseek-chat"

# 方式 B：使用 Google Gemini API
export GEMINI_API_KEY="你的Key"
```

## 3. 一条命令生成成片

```bash
python3 scripts/make_bilingual_video.py --input ~/Downloads/experience-ai-ep1.mp4
```

如果已有现成英文 `.srt` / `.vtt` 字幕（想跳过语音识别，5 秒出片）：

```bash
python3 scripts/make_bilingual_video.py --input ~/Downloads/lesson.mp4 --srt ~/Downloads/lesson.en.srt
```

> Windows 电脑请加上中文字体参数：`--font "Microsoft YaHei"`

## 4. 接入网站（2 步完成微信上线）

运行完成后会在 `./output/` 生成两个核心文件：
1. 将 `*-bilingual.vtt` 复制到项目 `public/subtitles/` 目录；
2. 将 `*-wechat-bilingual.mp4` 上传至国内对象存储（腾讯云 COS / 阿里云 OSS），打开 `src/data/videos.ts`，填入：

```ts
mp4Url: 'https://你的国内域名/experience-ai-ep1-wechat-bilingual.mp4',
hasBurnedInSubtitles: true, // 已压制硬字幕，微信全屏 100% 显示且不重复叠字
vttUrl: '/subtitles/experience-ai-ep1-bilingual.vtt',
```

## 版权提示

* **Experience AI（Google DeepMind × 树莓派基金会）** 课程教材基于 **CC BY-SA** 开源许可，压制与发布双语版本时请保留原作者署名、原始链接并以相同协议共享。
* 非开源课程建议使用本脚本为**自己录制的 2–3 分钟双语导览/实操解说视频**自动加双语字幕，下方附官网链接，100% 合规且最适合微信传播。
