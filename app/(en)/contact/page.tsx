import type { Metadata } from "next";
import ContactPageClient from "@/components/pages/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the SubtitleAI team via GitHub, email, or Facebook to report bugs, request features, or share feedback.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | SubtitleAI",
    description:
      "Get in touch with the SubtitleAI team via GitHub, email, or Facebook to report bugs, request features, or share feedback.",
    url: "/contact",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Contact SubtitleAI",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | SubtitleAI",
    description:
      "Get in touch with the SubtitleAI team via GitHub, email, or Facebook to report bugs, request features, or share feedback.",
    images: ["/og-image.jpg"],
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
