import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";

export const metadata: Metadata = {
  title: "Translate SRT Files Free with AI",
  description:
    "Translate SubRip (.srt) subtitle files into 47+ languages 100% client-side using your own Google Gemini or OpenRouter API key, with 3-line rolling context, video preview, and bilingual export.",
  alternates: {
    canonical: "/translate-srt",
  },
  openGraph: {
    title: "Translate SRT Files Free with AI | SubtitleAI",
    description:
      "Translate SubRip (.srt) subtitle files into 47+ languages 100% client-side using your own Google Gemini or OpenRouter API key, with 3-line rolling context, video preview, and bilingual export.",
    url: "/translate-srt",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Translate SRT Subtitles with SubtitleAI",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Translate SRT Files Free with AI | SubtitleAI",
    description:
      "Free browser-based SRT subtitle translator powered by BYOK Gemini & OpenRouter. Preserves SubRip timestamps, supports 47+ languages, bilingual export, and live video preview.",
    images: ["/og-image.jpg"],
  },
};

export default function TranslateSrtPage() {
  return (
    <FormatLandingPage
      badge="SubRip (.srt) AI Translator"
      title="Translate SRT Subtitle Files Online — Free & Client-Side"
      subtitle="Upload any .srt file and translate dialogue into 47+ languages directly in your browser using Google Gemini or OpenRouter. SubRip timestamps stay intact while 3-line rolling context keeps names and tone consistent."
      primaryCtaLabel="Translate SRT Now"
      highlights={[
        {
          title: "Exact SubRip Timing Preservation",
          description:
            "Parses cue IDs, HH:MM:SS,mmm timestamps (including dot-separated millisecond variants), and multi-line cues while stripping UTF-8 BOM headers automatically.",
        },
        {
          title: "3-Line Rolling Context & Dynamic Batches",
          description:
            "Automatically batches 15–45 cues across 2 concurrent workers and passes the previous 3 translated lines so character pronouns and terminology stay consistent.",
        },
        {
          title: "100% Client-Side BYOK Privacy",
          description:
            "Your .srt files and Gemini or OpenRouter API keys never touch a SubtitleAI server. Keys stay in session memory unless you opt in to browser storage.",
        },
        {
          title: "Cross-Format & Bilingual SRT Export",
          description:
            "Export translated lines as .srt, convert directly to .vtt or .ass, copy to clipboard, or download a dual-language _bilingual_<lang>.srt file.",
        },
      ]}
      formatDetailsTitle="SRT (.srt) Format Support Details"
      formatDetails={[
        {
          label: "Timestamp Handling",
          detail:
            "Normalizes HH:MM:SS,mmm and HH:MM:SS.mmm SubRip cue timings cleanly without altering start or end offsets.",
        },
        {
          label: "Multi-Line & BOM Safe",
          detail:
            "Preserves multi-line cues inside each block and strips UTF-8 BOM markers so media players render UTF-8 characters reliably.",
        },
        {
          label: "Cross-Format Export",
          detail:
            "Download as .srt, or convert translated or bilingual cues into WebVTT (.vtt) or SubStation Alpha (.ass) in one click.",
        },
        {
          label: "Inline Editing & AI Suggestions",
          detail:
            "Edit any SRT line directly (Enter to save, Shift+Enter for newline) or generate 3 AI phrasing alternatives (Natural, Formal, Creative).",
        },
      ]}
      workflowSteps={[
        {
          title: "Connect Gemini or OpenRouter",
          description:
            "Paste your Google AI Studio Gemini key or OpenRouter API key—both providers offer free-tier models such as Gemma 4 31B IT.",
        },
        {
          title: "Drop Your .srt File",
          description:
            "Upload or drag and drop your .srt subtitle file (or test with the 1-click sample SRT). SubtitleAI parses every cue locally.",
        },
        {
          title: "Pick Language & Start Batching",
          description:
            "Choose from 47 preset languages or enter a custom language, optionally customize the {language} prompt, and launch translation.",
        },
        {
          title: "Preview Video & Export",
          description:
            "Verify lines against a local MP4/WebM or direct CORS-enabled video URL, then export as SRT, VTT, ASS, or bilingual SRT.",
        },
      ]}
      limitations={[
        "SubtitleAI processes one .srt file at a time to keep rolling context and video preview accurate; drag and drop a new file anytime to replace it.",
        "An active internet connection and your own Google Gemini or OpenRouter API key are required.",
        "Live video preview supports local video files or direct CORS-enabled HTTP/HTTPS video URLs (YouTube page links are not supported).",
      ]}
      faqs={[
        {
          question: "Will translating my .srt file change the subtitle timestamps?",
          answer:
            "No. SubtitleAI translates only the dialogue text while keeping every cue's start and end timestamp aligned to the original .srt file.",
        },
        {
          question: "Can I convert my translated SRT into VTT or ASS?",
          answer:
            "Yes. Use the export format selector to download your translated or bilingual subtitles as .srt, .vtt, or .ass regardless of the uploaded format.",
        },
        {
          question: "Is there a free way to translate large SRT files?",
          answer:
            "SubtitleAI itself is free, and both Google Gemini (Gemma 4 31B IT, Gemma 4 26B A4B IT, free-tier Gemini Flash/Lite) and OpenRouter free models allow zero-cost translation within provider rate limits.",
        },
      ]}
      relatedLinks={[
        {
          href: "/translate-vtt",
          label: "Translate WebVTT (.vtt)",
          description: "For HTML5 video players and online courses",
        },
        {
          href: "/translate-ass",
          label: "Translate ASS (.ass)",
          description: "SubStation Alpha dialogue translation",
        },
        {
          href: "/bilingual-subtitles",
          label: "Bilingual Subtitles",
          description: "Dual-language export & video overlay mode",
        },
      ]}
      jsonLd={{
        path: "/translate-srt",
        softwareName: "SubtitleAI SRT Translator",
        softwareDescription:
          "Free 100% client-side AI SRT subtitle translator using Google Gemini and OpenRouter with 3-line rolling context, 47+ languages, video preview, and bilingual export.",
        breadcrumbName: "Translate SRT",
        featureList: [
          "Parse and translate SubRip (.srt) files in the browser",
          "Preserve exact SRT timestamps and multi-line cues",
          "3-line rolling context and dynamic 15-45 cue batching",
          "Export translated or bilingual SRT, VTT, and ASS files",
          "Supports Google Gemini and OpenRouter BYOK API keys",
        ],
      }}
    />
  );
}
