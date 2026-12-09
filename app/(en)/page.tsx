import type { Metadata } from "next";
import SubtitleTranslator from "@/components/SubtitleTranslator";

export const metadata: Metadata = {
  title: {
    absolute: "SubtitleAI - Free AI Subtitle & SRT Translator Online",
  },
  description:
    "Free online AI subtitle & SRT translator for SRT, VTT, and ASS files. Translate into 47+ languages 100% in your browser with Google Gemini or OpenRouter, live video preview, and bilingual export.",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      vi: "/vi",
      "x-default": "/",
    },
  },
  openGraph: {
    title: "SubtitleAI - Free AI Subtitle & SRT Translator Online",
    description:
      "Free online AI subtitle & SRT translator for SRT, VTT, and ASS files. Translate into 47+ languages 100% in your browser with Google Gemini or OpenRouter, live video preview, and bilingual export.",
    url: "/",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SubtitleAI - Free AI Subtitle & SRT Translator Online",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SubtitleAI - Free AI Subtitle & SRT Translator Online",
    description:
      "Free online AI subtitle & SRT translator for SRT, VTT, and ASS files into 47+ languages 100% client-side with Google Gemini or OpenRouter, live video preview, and bilingual export.",
    images: ["/og-image.jpg"],
  },
};

const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "SubtitleAI",
  url: "https://translate.io.vn",
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Web",
  browserRequirements: "Requires JavaScript. Modern web browser.",
  description:
    "Free, 100% client-side AI subtitle translator for SRT, VTT, and ASS files powered by Google Gemini and OpenRouter with live video preview and bilingual export.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "Translate SRT, VTT, and ASS subtitle files",
    "Supports Google Gemini and OpenRouter AI models",
    "47+ preset target languages and custom prompts",
    "Bilingual subtitle export and cross-format conversion",
    "Synchronized local and remote video preview",
    "100% browser-based processing with no server upload",
  ],
};

export default function Home() {
  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareApplicationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <section id="translator" className="scroll-mt-20">
        <SubtitleTranslator />
      </section>
    </div>
  );
}
