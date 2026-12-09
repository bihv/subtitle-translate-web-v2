import type { Metadata } from "next";
import DonatePageClient from "@/components/pages/DonatePageClient";

export const metadata: Metadata = {
  title: "Support & Donate",
  description:
    "Support SubtitleAI to help keep free AI subtitle translation running and fund new features, model integrations, and improvements.",
  alternates: {
    canonical: "/donate",
  },
  openGraph: {
    title: "Support & Donate | SubtitleAI",
    description:
      "Support SubtitleAI to help keep free AI subtitle translation running and fund new features, model integrations, and improvements.",
    url: "/donate",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Support SubtitleAI",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Support & Donate | SubtitleAI",
    description:
      "Support SubtitleAI to help keep free AI subtitle translation running and fund new features, model integrations, and improvements.",
    images: ["/og-image.jpg"],
  },
};

export default function DonatePage() {
  return <DonatePageClient />;
}
