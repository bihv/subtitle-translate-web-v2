import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";

export const metadata: Metadata = {
  title: "Translate WebVTT (.vtt) Subtitles with AI",
  description:
    "Translate WebVTT (.vtt) subtitles into 47+ languages free in your browser using Google Gemini or OpenRouter. Skips NOTE/STYLE/REGION blocks, supports MM:SS.mmm & HH:MM:SS.mmm, and exports VTT, SRT, ASS, or bilingual.",
  alternates: {
    canonical: "/translate-vtt",
  },
  openGraph: {
    title: "Translate WebVTT (.vtt) Subtitles with AI | SubtitleAI",
    description:
      "Translate WebVTT (.vtt) subtitles into 47+ languages free in your browser using Google Gemini or OpenRouter. Skips NOTE/STYLE/REGION blocks and exports VTT, SRT, ASS, or bilingual.",
    url: "/translate-vtt",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Translate WebVTT Subtitles with SubtitleAI",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Translate WebVTT (.vtt) Subtitles with AI | SubtitleAI",
    description:
      "Free client-side WebVTT (.vtt) AI translator powered by Gemini & OpenRouter. Skips NOTE/STYLE/REGION blocks, supports 47+ languages, and exports bilingual VTT or SRT/ASS.",
    images: ["/og-image.jpg"],
  },
};

export default function TranslateVttPage() {
  return (
    <FormatLandingPage
      badge="WebVTT (.vtt) AI Translator"
      title="Translate WebVTT (.vtt) Subtitles Online with AI"
      subtitle="Translate HTML5 video captions, online course transcripts, and WebVTT (.vtt) files into 47+ languages 100% inside your browser using your own Gemini or OpenRouter API key."
      primaryCtaLabel="Translate VTT Now"
      highlights={[
        {
          title: "Smart WebVTT Block Parsing",
          description:
            "Handles WEBVTT headers (including Kind: and Language: metadata) and automatically skips NOTE, STYLE, and REGION blocks so comments and CSS are never sent as dialogue.",
        },
        {
          title: "Flexible VTT Timestamp Support",
          description:
            "Supports both HH:MM:SS.mmm and MM:SS.mmm cue timestamps, strips UTF-8 BOM headers, and generates clean WEBVTT output.",
        },
        {
          title: "Context-Aware & Rate-Limit Safe",
          description:
            "Uses dynamic 15–45 cue batching with 3-line rolling context across 2 concurrent workers and automatic HTTP 429 exponential backoff.",
        },
        {
          title: "Live HTML5 Video Track Preview",
          description:
            "Watch your translated or bilingual WebVTT overlay directly on a local MP4/WebM file or CORS-enabled video URL, and click any row to seek.",
        },
      ]}
      formatDetailsTitle="WebVTT (.vtt) Format Support Details"
      formatDetails={[
        {
          label: "Header & Metadata",
          detail:
            "Recognizes WEBVTT headers with optional Kind: or Language: metadata and writes a valid WEBVTT header on export.",
        },
        {
          label: "NOTE / STYLE / REGION",
          detail:
            "Automatically skips non-dialogue NOTE comments, STYLE CSS blocks, and REGION definitions during parsing.",
        },
        {
          label: "Timestamp Formats",
          detail:
            "Accepts both MM:SS.mmm and HH:MM:SS.mmm timestamps (with optional cue settings) and formats valid WebVTT cue timings.",
        },
        {
          label: "Cross-Format & Bilingual",
          detail:
            "Export translated output back to .vtt, convert to .srt or .ass, or download dual-language _bilingual_<lang>.vtt.",
        },
      ]}
      workflowSteps={[
        {
          title: "Configure Gemini or OpenRouter",
          description:
            "Add your own Google Gemini or OpenRouter API key in the Provider Setup Bar. Free community and Gemini models are supported.",
        },
        {
          title: "Upload Your .vtt File",
          description:
            "Drag and drop a .vtt file onto the workspace. SubtitleAI strips BOM markers and isolates dialogue cues locally.",
        },
        {
          title: "Translate with Rolling Context",
          description:
            "Select your target language from 47+ options, customize your prompt if needed, and monitor live token and progress stats.",
        },
        {
          title: "Review & Export WebVTT",
          description:
            "Test cues with live Video Preview, refine lines with AI Suggestions, and download .vtt, .srt, .ass, or bilingual .vtt.",
        },
      ]}
      limitations={[
        "SubtitleAI processes one .vtt file at a time; inline cue positioning settings on timestamp lines are not preserved in exported cues.",
        "NOTE, STYLE, and REGION blocks are skipped on import and are not re-emitted in exported .vtt files.",
        "Requires an internet connection and your own Gemini or OpenRouter API key; video preview requires a local file or direct CORS-enabled URL (no YouTube links).",
      ]}
      faqs={[
        {
          question: "Does SubtitleAI skip NOTE and STYLE blocks in WebVTT files?",
          answer:
            "Yes. The WebVTT parser skips WEBVTT header metadata, NOTE comments, STYLE blocks, and REGION blocks so only spoken subtitle cues are translated.",
        },
        {
          question: "Are MM:SS.mmm timestamps supported in .vtt files?",
          answer:
            "Yes. Both short MM:SS.mmm and full HH:MM:SS.mmm WebVTT timestamps are parsed accurately.",
        },
        {
          question: "Can I convert a WebVTT file into SRT after translating?",
          answer:
            "Yes. You can import a .vtt file and choose SRT, VTT, or ASS in the export selector—both for monolingual and bilingual downloads.",
        },
      ]}
      relatedLinks={[
        {
          href: "/translate-srt",
          label: "Translate SRT (.srt)",
          description: "SubRip subtitle translation & conversion",
        },
        {
          href: "/translate-ass",
          label: "Translate ASS (.ass)",
          description: "SubStation Alpha dialogue translation",
        },
        {
          href: "/bilingual-subtitles",
          label: "Bilingual Subtitles",
          description: "Dual-language WebVTT, SRT & ASS export",
        },
      ]}
      jsonLd={{
        path: "/translate-vtt",
        softwareName: "SubtitleAI WebVTT Translator",
        softwareDescription:
          "Free 100% client-side AI WebVTT (.vtt) subtitle translator using Google Gemini and OpenRouter with NOTE/STYLE skipping, 47+ languages, and bilingual export.",
        breadcrumbName: "Translate VTT",
        featureList: [
          "Parse WebVTT (.vtt) headers and skip NOTE, STYLE, and REGION blocks",
          "Support both HH:MM:SS.mmm and MM:SS.mmm VTT timestamps",
          "3-line rolling context with Google Gemini and OpenRouter",
          "Live HTML5 video preview and bilingual VTT export",
          "Cross-export between VTT, SRT, and ASS",
        ],
      }}
    />
  );
}
