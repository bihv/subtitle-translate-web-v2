import type { Metadata } from "next";
import SubtitleTranslator from "@/components/SubtitleTranslator";

export const metadata: Metadata = {
  title: {
    absolute: "SubtitleAI - Dịch Phụ Đề SRT, VTT, ASS Bằng AI Miễn Phí Online",
  },
  description:
    "Dịch file SRT, VTT và ASS sang tiếng Việt và hơn 47 ngôn ngữ miễn phí online 100% trên trình duyệt với Google Gemini hoặc OpenRouter, hỗ trợ xem trước video và xuất phụ đề song ngữ.",
  alternates: {
    canonical: "/vi",
    languages: {
      en: "/",
      vi: "/vi",
      "x-default": "/",
    },
  },
  openGraph: {
    title: "SubtitleAI - Dịch Phụ Đề SRT, VTT, ASS Bằng AI Miễn Phí Online",
    description:
      "Dịch file SRT, VTT và ASS sang tiếng Việt và hơn 47 ngôn ngữ miễn phí online 100% trên trình duyệt với Google Gemini hoặc OpenRouter, hỗ trợ xem trước video và xuất phụ đề song ngữ.",
    url: "/vi",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SubtitleAI - Dịch Phụ Đề SRT, VTT, ASS Bằng AI Miễn Phí Online",
      },
    ],
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SubtitleAI - Dịch Phụ Đề SRT, VTT, ASS Bằng AI Miễn Phí Online",
    description:
      "Dịch phụ đề SRT, VTT và ASS miễn phí online 100% trên trình duyệt với Google Gemini hoặc OpenRouter, xem trước video trực tiếp và xuất song ngữ.",
    images: ["/og-image.jpg"],
  },
};

const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "SubtitleAI",
  url: "https://translate.io.vn/vi",
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Web",
  browserRequirements: "Requires JavaScript. Modern web browser.",
  inLanguage: "vi",
  description:
    "Trình dịch phụ đề AI miễn phí 100% trên trình duyệt cho tệp SRT, VTT và ASS với Google Gemini và OpenRouter, hỗ trợ xem trước video trực tiếp và xuất phụ đề song ngữ.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "Dịch tệp phụ đề SRT, VTT và ASS",
    "Hỗ trợ các mô hình AI từ Google Gemini và OpenRouter",
    "Hơn 47 ngôn ngữ đích cài sẵn và tùy chỉnh prompt",
    "Xuất phụ đề song ngữ và chuyển đổi qua lại giữa các định dạng",
    "Xem trước video trên máy hoặc URL trực tiếp đồng bộ theo dòng",
    "Xử lý 100% trên trình duyệt, không tải tệp lên máy chủ",
  ],
};

export default function VietnameseStudioPage() {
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
