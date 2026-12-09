import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";

export const metadata: Metadata = {
  title: "Dịch Phụ Đề AI Miễn Phí (SRT, VTT, ASS)",
  description:
    "Dịch phụ đề SRT, VTT và ASS sang hơn 47 ngôn ngữ miễn phí 100% trên trình duyệt với Google Gemini hoặc OpenRouter (BYOK). Hỗ trợ ngữ cảnh 3 dòng, xuất phụ đề song ngữ và xem trước video trực tiếp.",
  alternates: {
    canonical: "/vi",
    languages: {
      en: "/",
      vi: "/vi",
      "x-default": "/",
    },
  },
  openGraph: {
    title: "Dịch Phụ Đề AI Miễn Phí (SRT, VTT, ASS) | SubtitleAI",
    description:
      "Dịch phụ đề SRT, VTT và ASS sang hơn 47 ngôn ngữ miễn phí 100% trên trình duyệt với Google Gemini hoặc OpenRouter (BYOK), hỗ trợ xuất song ngữ và xem trước video.",
    url: "/vi",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SubtitleAI - Công cụ dịch phụ đề AI miễn phí",
      },
    ],
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dịch Phụ Đề AI Miễn Phí (SRT, VTT, ASS) | SubtitleAI",
    description:
      "Công cụ dịch phụ đề SRT, VTT, ASS sang 47+ ngôn ngữ chạy 100% trên trình duyệt với Gemini & OpenRouter, xuất song ngữ và xem trước video trực tiếp.",
    images: ["/og-image.jpg"],
  },
};

export default function VietnameseLandingPage() {
  return (
    <FormatLandingPage
      lang="vi"
      defaultLocale="vi"
      badge="Công cụ dịch phụ đề AI phía trình duyệt"
      title="Dịch Phụ Đề SRT, VTT & ASS Bằng AI Miễn Phí — Chuẩn Ngữ Cảnh"
      subtitle="Dịch tệp phụ đề sang Tiếng Việt hoặc hơn 47 ngôn ngữ ngay trên trình duyệt bằng khóa API Google Gemini hoặc OpenRouter của chính bạn. Không tải tệp lên máy chủ trung gian, giữ ngữ cảnh hội thoại 3 dòng, xem trước trực tiếp cùng video và xuất phụ đề song ngữ chỉ với 1 nhấp chuột."
      primaryCtaLabel="Mở công cụ dịch ngay"
      primaryCtaHref="/"
      secondaryCtaLabel="Xem hướng dẫn chi tiết"
      secondaryCtaHref="/vi/guide"
      trustPills={[
        "Miễn phí & Không cần đăng ký",
        "100% phía trình duyệt (BYOK)",
        "Gemini & OpenRouter",
        "47+ Ngôn ngữ & Xuất song ngữ",
      ]}
      highlightsTitle="Tính năng nổi bật của SubtitleAI"
      highlights={[
        {
          title: "Riêng tư tuyệt đối với kiến trúc BYOK 100% trình duyệt",
          description:
            "Bạn tự dùng khóa API Google Gemini hoặc OpenRouter (đều có các mô hình miễn phí như Gemma 4 31B IT hoặc OpenRouter Free). Tệp phụ đề gửi thẳng tới nhà cung cấp AI, khóa chỉ lưu trong phiên mặc định và chỉ lưu localStorage khi bạn chọn.",
        },
        {
          title: "Ngữ cảnh nối tiếp 3 dòng & Chia lô thông minh",
          description:
            "Tự động chia lô 15–45 dòng trên 2 luồng song song, kèm 3 câu dịch liền trước để giữ nhất quán đại từ xưng hô, tên nhân vật và văn phong—cộng thêm tự động giãn cách HTTP 429 và Gợi ý AI 3 sắc thái.",
        },
        {
          title: "Nhập SRT, VTT, ASS & Xuất chuyển đổi song ngữ",
          description:
            "Hỗ trợ .srt, .vtt và .ass, tự động xóa UTF-8 BOM và làm sạch thẻ {...} của ASS. Bạn có thể xuất chuyển đổi qua lại giữa 3 định dạng, sao chép nhanh hoặc xuất tệp song ngữ _bilingual_<ngôn_ngữ>.",
        },
        {
          title: "Xem trước video trực tiếp & Đồng bộ từng dòng",
          description:
            "Mở Xem trước video hoặc Chia đôi màn hình với tệp MP4/WebM từ máy hoặc URL video trực tiếp có hỗ trợ CORS. Chuyển lớp phủ Bản dịch, Song ngữ, Nguyên bản và nhấp từng dòng để tua video.",
        },
      ]}
      formatDetailsTitle="Hỗ trợ chi tiết các định dạng phụ đề"
      formatDetails={[
        {
          label: "SubRip (.srt)",
          detail:
            "Giữ nguyên chính xác mốc thời gian HH:MM:SS,mmm, hỗ trợ phụ đề nhiều dòng và đánh số lại thứ tự gọn gàng.",
        },
        {
          label: "WebVTT (.vtt)",
          detail:
            "Xử lý phần đầu WEBVTT, bỏ qua khối NOTE/STYLE/REGION và hỗ trợ cả định dạng MM:SS.mmm lẫn HH:MM:SS.mmm.",
        },
        {
          label: "ASS / SSA (.ass)",
          detail:
            "Đọc các dòng Dialogue trong [Events], tự động lọc thẻ định dạng {...} và chuyển đổi \\N/\\n để dịch sạch sẽ.",
        },
        {
          label: "Xuất song ngữ & Tùy chỉnh Prompt",
          detail:
            "Chọn từ 47 ngôn ngữ cài sẵn hoặc nhập bất kỳ ngôn ngữ nào, chỉnh sửa mẫu prompt chứa biến {language} cho phim, anime hoặc tài liệu chuyên ngành.",
        },
      ]}
      workflowTitle="Quy trình dịch phụ đề 4 bước"
      workflowSteps={[
        {
          title: "Kết nối Gemini hoặc OpenRouter",
          description:
            "Dán khóa API miễn phí từ Google AI Studio (Gemini / Gemma 4) hoặc OpenRouter vào Thanh cấu hình nhà cung cấp.",
        },
        {
          title: "Tải lên tệp SRT, VTT hoặc ASS",
          description:
            "Kéo thả tệp phụ đề của bạn (hoặc nhấn Thử phụ đề mẫu .srt để kiểm tra ngay trong 1 nhấp chuột).",
        },
        {
          title: "Chọn ngôn ngữ & Bắt đầu dịch",
          description:
            "Chọn Tiếng Việt hoặc ngôn ngữ đích bất kỳ, xem ước tính token/chi phí trước khi chạy và theo dõi tiến độ từng lô.",
        },
        {
          title: "Tinh chỉnh, xem thử & Xuất tệp",
          description:
            "Sửa trực tiếp trong bảng, thử 3 phương án Gợi ý từ AI, xem thử với video và tải xuống bản dịch đơn ngữ hoặc song ngữ.",
        },
      ]}
      limitationsTitle="Lưu ý minh bạch khi sử dụng"
      limitations={[
        "SubtitleAI xử lý từng tệp phụ đề một để đảm bảo ngữ cảnh nối tiếp và xem trước video chính xác; khi xong bạn có thể kéo thả tệp mới để thay thế.",
        "Với tệp .ass, các thẻ định dạng nội dòng dạng {...} (như hiệu ứng karaoke, vị trí, màu sắc) được loại bỏ khi nhập để AI dịch chính xác và tệp .ass xuất ra dùng style mặc định.",
        "Cần kết nối internet và khóa API Google Gemini hoặc OpenRouter của chính bạn. Xem trước video qua URL chỉ hỗ trợ liên kết video trực tiếp có CORS (không hỗ trợ link trang YouTube).",
      ]}
      faqTitle="Câu hỏi thường gặp"
      faqs={[
        {
          question: "SubtitleAI có miễn phí và bảo mật tệp phụ đề không?",
          answer:
            "Có. Công cụ SubtitleAI hoàn toàn miễn phí và chạy 100% trên trình duyệt của bạn. Phụ đề và khóa API không được tải lên máy chủ của SubtitleAI mà gửi trực tiếp tới Google Gemini hoặc OpenRouter; cả hai đều có các mô hình miễn phí.",
        },
        {
          question: "Tôi có thể xuất phụ đề song ngữ Anh – Việt không?",
          answer:
            "Có. Sau khi dịch xong, nhấn Xuất phụ đề song ngữ để tải xuống tệp .srt, .vtt hoặc .ass chứa cả câu gốc và bản dịch Tiếng Việt (hoặc ngôn ngữ khác) trên mỗi mốc thời gian.",
        },
        {
          question: "Vì sao không dán được link YouTube vào khung xem trước video?",
          answer:
            "Trình duyệt chỉ phát trực tiếp được tệp video nội bộ (MP4/WebM) hoặc URL video trực tiếp cho phép CORS. Bạn có thể tải xuống tệp phụ đề từ video trước rồi dùng video trên máy để xem trước.",
        },
      ]}
      relatedLinksTitle="Khám phá thêm trang hướng dẫn & định dạng"
      relatedLinks={[
        {
          href: "/",
          label: "Công cụ dịch phụ đề",
          description: "Mở trình dịch AI ngay trên trình duyệt",
        },
        {
          href: "/vi/guide",
          label: "Hướng dẫn sử dụng",
          description: "Cách lấy API key, tùy chỉnh prompt & phím tắt",
        },
        {
          href: "/vi/translate-srt",
          label: "Dịch tệp SRT",
          description: "Hướng dẫn chi tiết định dạng SubRip (.srt)",
        },
        {
          href: "/vi/translate-vtt",
          label: "Dịch tệp WebVTT",
          description: "Dịch phụ đề khóa học & HTML5 (.vtt)",
        },
        {
          href: "/vi/translate-ass",
          label: "Dịch tệp ASS",
          description: "Xử lý hội thoại SubStation Alpha (.ass)",
        },
        {
          href: "/vi/bilingual-subtitles",
          label: "Tạo phụ đề song ngữ",
          description: "Xuất song ngữ & xem trước song ngữ",
        },
      ]}
      jsonLd={{
        path: "/vi",
        softwareName: "SubtitleAI - Trình dịch phụ đề AI Tiếng Việt",
        softwareDescription:
          "Công cụ dịch phụ đề SRT, VTT và ASS miễn phí bằng AI (Google Gemini & OpenRouter) chạy 100% trên trình duyệt, hỗ trợ 47+ ngôn ngữ, xuất song ngữ và xem trước video.",
        breadcrumbName: "Tiếng Việt",
        homeLabel: "Trang chủ",
        inLanguage: "vi",
        featureList: [
          "Dịch phụ đề SRT, VTT và ASS miễn phí trên trình duyệt",
          "Hỗ trợ khóa API Google Gemini và OpenRouter (BYOK)",
          "Ngữ cảnh nối tiếp 3 dòng và 47+ ngôn ngữ đích",
          "Xuất phụ đề đơn ngữ, song ngữ và chuyển đổi định dạng",
          "Xem trước video trực tiếp đồng bộ từng dòng phụ đề",
        ],
      }}
    />
  );
}
