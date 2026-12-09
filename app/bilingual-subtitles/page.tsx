import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";

export const metadata: Metadata = {
  title: "Bilingual Subtitle Generator (SRT, VTT, ASS)",
  description:
    "Create dual-language bilingual subtitles in SRT, VTT, and ASS formats 100% free in your browser using Google Gemini or OpenRouter AI, with live bilingual video preview and 47+ languages.",
  alternates: {
    canonical: "/bilingual-subtitles",
  },
  openGraph: {
    title: "Bilingual Subtitle Generator (SRT, VTT, ASS) | SubtitleAI",
    description:
      "Create dual-language bilingual subtitles in SRT, VTT, and ASS formats 100% free in your browser using Google Gemini or OpenRouter AI, with live bilingual video preview and 47+ languages.",
    url: "/bilingual-subtitles",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SubtitleAI Bilingual Subtitle Generator",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bilingual Subtitle Generator (SRT, VTT, ASS) | SubtitleAI",
    description:
      "Generate dual-language SRT, VTT, and ASS subtitles in 47+ languages 100% client-side with Gemini & OpenRouter, live bilingual video preview, and 3-style AI Suggestions.",
    images: ["/og-image.jpg"],
  },
};

export default function BilingualSubtitlesPage() {
  return (
    <FormatLandingPage
      badge="Dual-Language Subtitle Export & Preview"
      title="Create Bilingual Subtitles Free with AI (SRT, VTT, ASS)"
      subtitle="Translate any SRT, VTT, or ASS file into 47+ languages and export both original and translated text together—ideal for language learners, translators, and dual-language video review."
      primaryCtaLabel="Create Bilingual Subtitles"
      highlights={[
        {
          title: "One-Click Dual-Language Export",
          description:
            "Every translated cue pairs the original line above the translated line in <filename>_bilingual_<language>.<ext> across SRT, VTT, or ASS (using \\N breaks in ASS).",
        },
        {
          title: "Live Bilingual Video Preview",
          description:
            "Preview Bilingual, Translated-only, or Original-only subtitle tracks on top of a local video file or direct CORS-enabled URL—even in fullscreen or Split View.",
        },
        {
          title: "Inline Edit & 3-Style AI Suggestions",
          description:
            "Fine-tune awkward idioms with inline editing or generate Natural, Formal, and Creative alternatives in one click before exporting your bilingual track.",
        },
        {
          title: "100% Client-Side BYOK Privacy",
          description:
            "Runs entirely inside your browser using your own Google Gemini or OpenRouter API key. No file uploads, no account sign-up, and free-tier models supported.",
        },
      ]}
      formatDetailsTitle="Bilingual Output Across Supported Formats"
      formatDetails={[
        {
          label: "Bilingual SRT (.srt)",
          detail:
            "Outputs original text on the first line and translated text on the second line inside each timed SubRip cue.",
        },
        {
          label: "Bilingual WebVTT (.vtt)",
          detail:
            "Outputs dual-line WEBVTT cues ready for HTML5 video players, language-learning extensions, and web courses.",
        },
        {
          label: "Bilingual ASS (.ass)",
          detail:
            "Joins original and translated lines with \\N inside a clean v4.00+ ASS [Events] Dialogue block.",
        },
        {
          label: "Cross-Format Flexibility",
          detail:
            "Upload an .srt, .vtt, or .ass file and export your bilingual file in whichever of the three formats your player prefers.",
        },
      ]}
      workflowSteps={[
        {
          title: "Connect Gemini or OpenRouter",
          description:
            "Enter your Google Gemini or OpenRouter API key. Free models like Gemma 4 31B IT or OpenRouter Free Models work with zero cost.",
        },
        {
          title: "Upload Your Source Subtitle",
          description:
            "Drop a .srt, .vtt, or .ass file (one file at a time). UTF-8 BOM and ASS {...} override tags are cleaned automatically.",
        },
        {
          title: "Translate into Any of 47+ Languages",
          description:
            "Select your target language (or type a custom language) and run context-aware batch translation with 3-line rolling context.",
        },
        {
          title: "Preview Bilingual & Download",
          description:
            "Switch Video Preview to Bilingual mode to check line wrapping, then click Export Bilingual Subtitle in SRT, VTT, or ASS.",
        },
      ]}
      limitations={[
        "SubtitleAI processes one subtitle file at a time; bilingual export pairs original and translated lines sequentially in standard text (ASS {...} override tags from source files are stripped on import).",
        "Requires your own Google Gemini or OpenRouter API key and an active internet connection.",
        "Live video preview supports local video files or direct CORS-enabled HTTP/HTTPS video URLs (YouTube URLs are not supported).",
      ]}
      faqs={[
        {
          question: "How are original and translated lines formatted in bilingual exports?",
          answer:
            "Each cue keeps the original subtitle text followed by a newline (or \\N in ASS) and the translated text, saved as <filename>_bilingual_<language>.<ext>.",
        },
        {
          question: "Can I watch a video with bilingual subtitles before exporting?",
          answer:
            "Yes. Open Video Preview (or Split View on desktop), load a local MP4/WebM file or direct CORS-enabled video URL, and switch the subtitle mode to Bilingual.",
        },
        {
          question: "What happens if a line failed to translate when I export bilingual subtitles?",
          answer:
            "You can retry individual failed lines or batches before exporting; any cue without a valid translation falls back to its original text without breaking timestamps.",
        },
      ]}
      relatedLinks={[
        {
          href: "/translate-srt",
          label: "Translate SRT (.srt)",
          description: "SubRip translation & timing preservation",
        },
        {
          href: "/translate-vtt",
          label: "Translate WebVTT (.vtt)",
          description: "HTML5 & course caption translation",
        },
        {
          href: "/translate-ass",
          label: "Translate ASS (.ass)",
          description: "SubStation Alpha dialogue translation",
        },
      ]}
      jsonLd={{
        path: "/bilingual-subtitles",
        softwareName: "SubtitleAI Bilingual Subtitle Generator",
        softwareDescription:
          "Free 100% client-side AI bilingual subtitle generator for SRT, VTT, and ASS using Google Gemini and OpenRouter with live bilingual video preview and 47+ languages.",
        breadcrumbName: "Bilingual Subtitles",
        featureList: [
          "Export dual-language bilingual SRT, VTT, and ASS subtitles",
          "Live Bilingual, Translated, and Original video preview overlays",
          "47+ preset target languages and customizable {language} prompts",
          "3-line rolling context and 3-style AI Suggestions",
          "100% browser-based BYOK privacy with Gemini and OpenRouter",
        ],
      }}
    />
  );
}
