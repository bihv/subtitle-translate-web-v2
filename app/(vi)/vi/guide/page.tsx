import type { Metadata } from "next";
import GuidePageClient from "@/components/pages/GuidePageClient";
import vi from "@/lib/i18n/vi";

export const metadata: Metadata = {
  title: "Hướng Dẫn Sử Dụng",
  description:
    "Hướng dẫn từng bước cách dịch phụ đề SRT, VTT và ASS với SubtitleAI bằng khóa API Google Gemini hoặc OpenRouter, tùy chỉnh prompt, xem trước video và xuất phụ đề song ngữ.",
  keywords: [
    "hướng dẫn dịch phụ đề ai",
    "cách dịch file srt bằng gemini",
    "hướng dẫn lấy api key gemini",
    "xuất phụ đề song ngữ",
    "hướng dẫn subtitleai",
  ],
  alternates: {
    canonical: "/vi/guide",
    languages: {
      en: "/guide",
      vi: "/vi/guide",
      "x-default": "/guide",
    },
  },
  openGraph: {
    title: "Hướng Dẫn Sử Dụng | SubtitleAI",
    description:
      "Hướng dẫn từng bước cách dịch phụ đề SRT, VTT và ASS với SubtitleAI bằng khóa API Google Gemini hoặc OpenRouter, tùy chỉnh prompt, xem trước video và xuất phụ đề song ngữ.",
    url: "/vi/guide",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hướng dẫn sử dụng SubtitleAI",
      },
    ],
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hướng Dẫn Sử Dụng | SubtitleAI",
    description:
      "Hướng dẫn chi tiết cách dịch phụ đề SRT, VTT, ASS 100% trên trình duyệt với Gemini & OpenRouter, xem trước video và xuất song ngữ.",
    images: ["/og-image.jpg"],
  },
};

const GUIDE_FAQS = [
  {
    question: vi.guide.faq1Question,
    answer: vi.guide.faq1Answer,
  },
  {
    question: vi.guide.faq2Question,
    answer: vi.guide.faq2Answer,
  },
  {
    question: vi.guide.faq3Question,
    answer: `Google Gemini: ${vi.guide.faq3AnswerGemini} OpenRouter: ${vi.guide.faq3AnswerOpenRouter}`,
  },
  {
    question: vi.guide.faq4Question,
    answer: vi.guide.faq4Answer,
  },
  {
    question: vi.guide.faq5Question,
    answer: vi.guide.faq5Answer,
  },
  {
    question: vi.guide.faq6Question,
    answer: vi.guide.faq6Answer,
  },
  {
    question: vi.guide.faq7Question,
    answer: vi.guide.faq7Answer,
  },
];

const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "vi",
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
  inLanguage: "vi",
  name: "Cách dịch phụ đề SRT, VTT và ASS bằng SubtitleAI",
  description:
    "Quy trình từng bước để dịch phụ đề 100% trên trình duyệt bằng khóa API Google Gemini hoặc OpenRouter của chính bạn.",
  totalTime: "PT3M",
  tool: [
    {
      "@type": "HowToTool",
      name: "Khóa API Google Gemini hoặc OpenRouter",
    },
    {
      "@type": "HowToTool",
      name: "Trình duyệt web hiện đại",
    },
  ],
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: vi.guide.quickStartStep1Title,
      text: "Kết nối Google Gemini (khóa Google AI Studio) hoặc OpenRouter trong Thanh cấu hình nhà cung cấp và chọn mô hình phù hợp.",
      url: "https://translate.io.vn/vi/guide#getting-started",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: vi.guide.quickStartStep2Title,
      text: "Tải lên hoặc kéo thả tệp phụ đề .srt, .vtt hoặc .ass (xử lý từng tệp một; UTF-8 BOM và thẻ ghi đè {...} của ASS tự động được làm sạch).",
      url: "https://translate.io.vn/vi/guide#uploading-subtitles",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: vi.guide.quickStartStep3Title,
      text: "Chọn từ 47+ ngôn ngữ đích, tùy chỉnh mẫu prompt {language} nếu cần và bắt đầu dịch theo lô tự động với ngữ cảnh nối tiếp 3 dòng.",
      url: "https://translate.io.vn/vi/guide#translation-settings",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: vi.guide.quickStartStep4Title,
      text: "Kiểm tra khớp thoại bằng Xem trước video (tệp trên máy hoặc URL có CORS), tinh chỉnh trực tiếp hoặc dùng Gợi ý từ AI rồi xuất SRT, VTT, ASS hoặc phụ đề song ngữ.",
      url: "https://translate.io.vn/vi/guide#exporting-subtitles",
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
      name: "Trang chủ",
      item: "https://translate.io.vn/vi",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Hướng dẫn sử dụng",
      item: "https://translate.io.vn/vi/guide",
    },
  ],
};

function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function ViGuidePage() {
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
