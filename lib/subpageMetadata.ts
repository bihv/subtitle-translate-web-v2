import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

export type SubpageId = "contact" | "donate" | "privacy";

interface LocalizedSubpageMetadata {
  title: string;
  description: string;
  ogAlt: string;
  twitterDescription: string;
}

interface SubpageMetadataDefinition {
  enPath: string;
  viPath: string;
  en: LocalizedSubpageMetadata;
  vi: LocalizedSubpageMetadata;
}

const SUBPAGE_METADATA: Record<SubpageId, SubpageMetadataDefinition> = {
  contact: {
    enPath: "/contact",
    viPath: "/vi/contact",
    en: {
      title: "Contact",
      description:
        "Get in touch with the SubtitleAI team via GitHub, email, or Facebook to report bugs, request features, or share feedback.",
      ogAlt: "Contact SubtitleAI",
      twitterDescription:
        "Get in touch with the SubtitleAI team via GitHub, email, or Facebook to report bugs, request features, or share feedback.",
    },
    vi: {
      title: "Liên Hệ",
      description:
        "Liên hệ với đội ngũ SubtitleAI qua GitHub, email hoặc Facebook để báo lỗi, đề xuất tính năng hoặc gửi phản hồi.",
      ogAlt: "Liên hệ SubtitleAI",
      twitterDescription:
        "Liên hệ đội ngũ SubtitleAI qua GitHub, email hoặc Facebook để báo lỗi, đề xuất tính năng hoặc gửi phản hồi.",
    },
  },
  donate: {
    enPath: "/donate",
    viPath: "/vi/donate",
    en: {
      title: "Support & Donate",
      description:
        "Support SubtitleAI to help keep free AI subtitle translation running and fund new features, model integrations, and improvements.",
      ogAlt: "Support SubtitleAI",
      twitterDescription:
        "Support SubtitleAI to help keep free AI subtitle translation running and fund new features, model integrations, and improvements.",
    },
    vi: {
      title: "Ủng Hộ & Tài Trợ",
      description:
        "Ủng hộ SubtitleAI để duy trì công cụ dịch phụ đề AI miễn phí 100% trên trình duyệt và hỗ trợ phát triển tính năng, tích hợp mô hình mới.",
      ogAlt: "Ủng hộ SubtitleAI",
      twitterDescription:
        "Ủng hộ SubtitleAI duy trì dịch phụ đề AI miễn phí qua VietQR / TPBank hoặc tặng sao GitHub & chia sẻ cộng đồng.",
    },
  },
  privacy: {
    enPath: "/privacy",
    viPath: "/vi/privacy",
    en: {
      title: "Privacy Policy",
      description:
        "Learn how SubtitleAI handles API keys, subtitle files, browser localStorage, and opt-in Google Analytics with 100% client-side processing.",
      ogAlt: "SubtitleAI Privacy Policy",
      twitterDescription:
        "Learn how SubtitleAI handles API keys, subtitle files, browser localStorage, and opt-in Google Analytics with 100% client-side processing.",
    },
    vi: {
      title: "Chính Sách Bảo Mật",
      description:
        "Tìm hiểu cách SubtitleAI xử lý khóa API, tệp phụ đề, localStorage trình duyệt và Google Analytics tùy chọn với kiến trúc 100% phía trình duyệt theo Luật 91/2025/QH15.",
      ogAlt: "Chính sách bảo mật SubtitleAI",
      twitterDescription:
        "Minh bạch cách SubtitleAI xử lý khóa API, tệp phụ đề và Google Analytics tùy chọn 100% trên trình duyệt của bạn.",
    },
  },
};

/**
 * Builds localized Next.js Metadata with bidirectional hreflang alternates for shared EN/VI subpages.
 */
export function getSubpageMetadata(id: SubpageId, locale: Locale): Metadata {
  const entry = SUBPAGE_METADATA[id];
  const localized = entry[locale];
  const selfPath = locale === "vi" ? entry.viPath : entry.enPath;

  return {
    title: localized.title,
    description: localized.description,
    alternates: {
      canonical: selfPath,
      languages: {
        en: entry.enPath,
        vi: entry.viPath,
        "x-default": entry.enPath,
      },
    },
    openGraph: {
      title: `${localized.title} | SubtitleAI`,
      description: localized.description,
      url: selfPath,
      siteName: "SubtitleAI",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: localized.ogAlt,
        },
      ],
      locale: locale === "vi" ? "vi_VN" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${localized.title} | SubtitleAI`,
      description: localized.twitterDescription,
      images: ["/og-image.jpg"],
    },
  };
}
