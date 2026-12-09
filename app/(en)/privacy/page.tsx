import type { Metadata } from "next";
import PrivacyPageClient from "@/components/pages/PrivacyPageClient";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how SubtitleAI handles API keys, subtitle files, browser localStorage, and opt-in Google Analytics with 100% client-side processing.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy | SubtitleAI",
    description:
      "Learn how SubtitleAI handles API keys, subtitle files, browser localStorage, and opt-in Google Analytics with 100% client-side processing.",
    url: "/privacy",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SubtitleAI Privacy Policy",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | SubtitleAI",
    description:
      "Learn how SubtitleAI handles API keys, subtitle files, browser localStorage, and opt-in Google Analytics with 100% client-side processing.",
    images: ["/og-image.jpg"],
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPageClient />;
}
