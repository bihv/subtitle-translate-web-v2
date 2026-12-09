<div align="center">
  <img src="public/favicon/favicon.svg" alt="SubtitleAI logo" width="72" height="72" />
  <h1>SubtitleAI</h1>
  <p><strong>100% client-side AI subtitle translator for SRT, VTT, and ASS files — powered by Google Gemini and OpenRouter.</strong></p>
  <p>
    <a href="https://translate.io.vn/">Live App</a> ·
    <a href="https://translate.io.vn/guide">User Guide</a> ·
    <a href="https://translate.io.vn/privacy">Privacy Policy</a>
  </p>
</div>

![SubtitleAI Preview](public/og-image.jpg)

SubtitleAI runs entirely in your browser using a **Bring Your Own Key (BYOK)** architecture. Upload `.srt`, `.vtt`, or `.ass` subtitles, pick a free or paid model from **Google Gemini** or **OpenRouter**, preview translations synced with a local or CORS-enabled video, and export clean monolingual or bilingual tracks with zero backend file storage.

> [!NOTE]
> Your API keys stay in **browser session memory by default** and are only persisted to `localStorage` if you explicitly opt in. Translation requests go directly from your browser to Google Gemini or OpenRouter.

---

## Why SubtitleAI?

| Capability | SubtitleAI (BYOK) | Typical SaaS Subtitle Tools | Raw AI Chat (Copy-Paste) |
| :--- | :--- | :--- | :--- |
| **Pricing & Markup** | Free app; pay provider directly (or use free-tier models) | Monthly subscriptions or per-minute credit markups | Free/flat subscription, but slow manual workflow |
| **Privacy & Data** | 100% client-side; subtitle files never touch an app backend | Files uploaded & processed on third-party servers | Entire script pasted manually into chat logs |
| **Timestamps & Formatting** | Preserves cue timings across `.srt`, `.vtt`, `.ass` | Preserved, often locked behind paid export tiers | Prone to timestamp drift, skipped cues, or broken syntax |
| **Context & Long Files** | Dynamic batching (15–45 cues) + 3-line rolling context | Variable quality; limited prompt customization | Context limits force manual chunking |
| **Review & Video Sync** | Split-view video preview, inline edit, 3-style AI suggestions | Usually basic table editors or paid tiers only | No timeline sync or cue-level retry |
| **Bilingual Output** | Built-in `_bilingual_<lang>` export & clipboard copy | Often unavailable or pro-only | Requires manual re-formatting |

---

## Key Features

### Dual AI Providers (BYOK)
- **Google Gemini (`@google/genai`)**: Ships with **Gemma 4 31B IT** (`gemma-4-31b-it`, default), **Gemma 4 26B A4B IT**, **Gemini 3.8 Flash**, **Gemini 3.1 Flash-Lite**, **Gemini 4 Hydrogen**, **Gemini 4 Neon**, and **Gemini 4 Carbon**, plus automatic migration of legacy Gemini 1.5/2.0/2.5 IDs.
- **OpenRouter**: Fetches the live OpenRouter text-model catalog (with curated fallback models including free `:free` tiers) and supports entering any **custom model ID**.
- **Token & Cost Estimator**: Calculates estimated input/output tokens and USD cost before you start, aligned with the runtime batching strategy.

### Formats & Export
- **Import**: `.srt`, `.vtt`, and `.ass` files. Automatically strips UTF-8 BOM, strips `{...}` ASS override tags on import, and normalizes ASS `\N`/`\n` line breaks.
- **Cross-Format Export**: Export as `.srt`, `.vtt`, `.ass`, or your original format.
- **Bilingual Export & Clipboard**: Export stacked original + translated cues (`<name>_bilingual_<lang>.<ext>`) or copy formatted output directly to your clipboard.

### Translation Engine & Workflow
- **Dynamic Batching**: Automatically sizes batches between **15 and 45 cues** based on subtitle count and average line length, running **2 concurrent batches** with a **3-line rolling context** window.
- **Streaming & Rate-Limit Resilience**: Streams JSONL results per cue as they arrive and handles **HTTP 429** responses with serialized rate limiting and exponential backoff.
- **Full Playback Controls**: **Pause**, **Resume**, and **Stop** mid-run, plus **granular retry** for individual cues or failed batches without losing completed lines.
- **47+ Target Languages & Custom Prompts**: Searchable selector covering 47+ languages and editable prompt templates with `{language}` placeholder support.
- **3-Style AI Suggestions**: Generate alternative phrasing for any cue in three tones — *Natural / Everyday*, *Formal / Academic*, and *Creative / Expressive*.
- **Live Video Preview & Split View**: Load a local video file or a CORS-enabled direct HTTP/HTTPS video URL (YouTube URLs are not supported) to inspect translated, original, or bilingual subtitles in real time.
- **Instant Onboarding & Bilingual UI**: 1-click **Try Sample SRT** (`sample_movie_dialogue.srt`), full **English / Vietnamese** interface, and Light / Dark / System themes.

---

## Quick Start

### Use Online (Recommended)

1. Open **[translate.io.vn](https://translate.io.vn/)**.
2. Choose **Google Gemini** or **OpenRouter** and paste your API key (or explore the interface first with **Try Sample SRT**).
3. Drop an `.srt`, `.vtt`, or `.ass` file, select a target language (47+ supported), and optionally customize the `{language}` prompt.
4. Click **Start Translation**, review or refine cues with **Split View** and **AI Suggestions**, and export your file.

For full walkthroughs, keyboard shortcuts, and prompt examples, see the [User Guide](https://translate.io.vn/guide).

### Self-Host Locally

**Prerequisites:** Node.js 20+ and npm.

```bash
git clone https://github.com/bihv/subtitle-translate-web-v2.git
cd subtitle-translate-web-v2
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

> [!TIP]
> No environment variables are required to run SubtitleAI locally. If you want to enable Google Analytics in your own deployment, optionally set `NEXT_PUBLIC_GA_ID` (and `NEXT_PUBLIC_GA_DEBUG=true` for local testing) in `.env.local`.

---

## Architecture & Tech Stack

- **Framework**: Next.js 16 (`16.0.10` with Turbopack dev) & React 19
- **Styling & UI**: Tailwind CSS v4, Radix UI primitives, Lucide icons, `next-sitemap`
- **Language**: TypeScript 5
- **AI SDKs**: `@google/genai` (Google Gemini / Gemma) & direct OpenRouter REST/SSE integration
- **Privacy Design**: Zero server-side translation endpoints, zero file uploads to app servers, session-only API keys by default, and opt-in browser `localStorage` preferences. Read the [Privacy Policy](https://translate.io.vn/privacy) for full storage and Consent Mode v2 details.
