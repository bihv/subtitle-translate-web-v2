import type { Metadata } from "next";
import GuidePageClient from "@/components/pages/GuidePageClient";

export const metadata: Metadata = {
  title: "User Guide",
  description:
    "Step-by-step guide to translating SRT, VTT, and ASS subtitles with SubtitleAI using Google Gemini and OpenRouter, custom prompts, video preview, and bilingual export.",
  alternates: {
    canonical: "/guide",
  },
  openGraph: {
    title: "User Guide | SubtitleAI",
    description:
      "Step-by-step guide to translating SRT, VTT, and ASS subtitles with SubtitleAI using Google Gemini and OpenRouter, custom prompts, video preview, and bilingual export.",
    url: "/guide",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SubtitleAI User Guide",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function GuidePage() {
  return <GuidePageClient />;
}
