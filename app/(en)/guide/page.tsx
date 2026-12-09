import type { Metadata } from "next";
import GuidePageClient from "@/components/pages/GuidePageClient";
import en from "@/lib/i18n/en";

export const metadata: Metadata = {
  title: "User Guide",
  description:
    "Step-by-step guide to translating SRT, VTT, and ASS subtitles with SubtitleAI using Google Gemini and OpenRouter, custom prompts, video preview, and bilingual export.",
  keywords: [
    "translate srt file with gemini",
    "gemini subtitle translator guide",
    "how to translate srt subtitles",
    "ai subtitle translator guide",
    "subtitleai guide",
    "bilingual subtitle export",
  ],
  alternates: {
    canonical: "/guide",
    languages: {
      en: "/guide",
      vi: "/vi/guide",
      "x-default": "/guide",
    },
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
  twitter: {
    card: "summary_large_image",
    title: "User Guide | SubtitleAI",
    description:
      "Step-by-step guide to translating SRT, VTT, and ASS subtitles with SubtitleAI using Google Gemini and OpenRouter, custom prompts, video preview, and bilingual export.",
    images: ["/og-image.jpg"],
  },
};

const GUIDE_FAQS = [
  {
    question: en.guide.faq1Question,
    answer: en.guide.faq1Answer,
  },
  {
    question: en.guide.faq2Question,
    answer: en.guide.faq2Answer,
  },
  {
    question: en.guide.faq3Question,
    answer: `Google Gemini: ${en.guide.faq3AnswerGemini} OpenRouter: ${en.guide.faq3AnswerOpenRouter}`,
  },
  {
    question: en.guide.faq4Question,
    answer: en.guide.faq4Answer,
  },
  {
    question: en.guide.faq5Question,
    answer: en.guide.faq5Answer,
  },
  {
    question: en.guide.faq6Question,
    answer: en.guide.faq6Answer,
  },
  {
    question: en.guide.faq7Question,
    answer: en.guide.faq7Answer,
  },
];

const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "en",
  mainEntity: GUIDE_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  inLanguage: "en",
  name: "How to Translate SRT, VTT, and ASS Subtitles with SubtitleAI",
  description:
    "Step-by-step workflow to translate subtitles 100% client-side in your browser using your own Google Gemini or OpenRouter API key.",
  totalTime: "PT3M",
  tool: [
    {
      "@type": "HowToTool",
      name: "Google Gemini or OpenRouter API Key",
    },
    {
      "@type": "HowToTool",
      name: "Modern Web Browser",
    },
  ],
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: en.guide.quickStartStep1Title,
      text: "Connect Google Gemini (Google AI Studio key) or OpenRouter in the Provider Setup Bar and pick your preferred model.",
      url: "https://translate.io.vn/guide#getting-started",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: en.guide.quickStartStep2Title,
      text: "Upload or drag and drop a .srt, .vtt, or .ass subtitle file (one file at a time; UTF-8 BOM and ASS {...} override tags are cleaned automatically).",
      url: "https://translate.io.vn/guide#uploading-subtitles",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: en.guide.quickStartStep3Title,
      text: "Select from 47+ target languages, customize your {language} prompt if needed, and start automatic dynamic batch translation with 3-line rolling context.",
      url: "https://translate.io.vn/guide#translation-settings",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: en.guide.quickStartStep4Title,
      text: "Verify timing with Video Preview (local file or direct CORS-enabled URL), refine lines inline or with AI Suggestions, and export as SRT, VTT, ASS, or bilingual subtitles.",
      url: "https://translate.io.vn/guide#exporting-subtitles",
    },
  ],
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://translate.io.vn/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "User Guide",
      item: "https://translate.io.vn/guide",
    },
  ],
};

function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function GuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(howToJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <GuidePageClient />
    </>
  );
}
