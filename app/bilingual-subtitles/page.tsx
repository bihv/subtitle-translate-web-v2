import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";

export const metadata: Metadata = {
  title: "Bilingual Subtitle Generator (SRT, VTT, ASS)",
  description:
    "Create dual-language bilingual subtitles in SRT, VTT, and ASS formats 100% free in your browser using Google Gemini or OpenRouter AI, with live bilingual video preview and 47+ languages.",
  alternates: {
    canonical: "/bilingual-subtitles",
  },
  openGraph: {
    title: "Bilingual Subtitle Generator (SRT, VTT, ASS) | SubtitleAI",
    description:
      "Create dual-language bilingual subtitles in SRT, VTT, and ASS formats 100% free in your browser using Google Gemini or OpenRouter AI, with live bilingual video preview and 47+ languages.",
    url: "/bilingual-subtitles",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SubtitleAI Bilingual Subtitle Generator",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bilingual Subtitle Generator (SRT, VTT, ASS) | SubtitleAI",
    description:
      "Generate dual-language SRT, VTT, and ASS subtitles in 47+ languages 100% client-side with Gemini & OpenRouter, live bilingual video preview, and 3-style AI Suggestions.",
    images: ["/og-image.jpg"],
  },
};

export default function BilingualSubtitlesPage() {
  return (
    <FormatLandingPage
      badge="Dual-Language Subtitle Export & Preview"
      title="Create Bilingual Subtitles Free with AI (SRT, VTT, ASS)"
      subtitle="Translate any SRT, VTT, or ASS file into 47+ languages and export both original and translated text together—ideal for language learners, translators, and dual-language video review."
      primaryCtaLabel="Create Bilingual Subtitles"
      highlights={[
        {
          title: "One-Click Dual-Language Export",
          description:
            "Every translated cue pairs the original line above the translated line in <filename>_bilingual_<language>.<ext> across SRT, VTT, or ASS (using \\N breaks in ASS).",
        },
        {
          title: "Live Bilingual Video Preview",
          description:
            "Preview Bilingual, Translated-only, or Original-only subtitle tracks on top of a local video file or direct CORS-enabled URL—even in fullscreen or Split View.",
        },
        {
          title: "Inline Edit & 3-Style AI Suggestions",
          description:
            "Fine-tune awkward idioms with inline editing or generate Natural, Formal, and Creative alternatives in one click before exporting your bilingual track.",
        },
        {
          title: "100% Client-Side BYOK Privacy",
          description:
            "Runs entirely inside your browser using your own Google Gemini or OpenRouter API key. No file uploads, no account sign-up, and free-tier models supported.",
        },
      ]}
      formatDetailsTitle="Bilingual Output Across Supported Formats"
      formatDetails={[
        {
          label: "Bilingual SRT (.srt)",
          detail:
            "Outputs original text on the first line and translated text on the second line inside each timed SubRip cue.",
        },
        {
          label: "Bilingual WebVTT (.vtt)",
          detail:
            "Outputs dual-line WEBVTT cues ready for HTML5 video players, language-learning extensions, and web courses.",
        },
        {
          label: "Bilingual ASS (.ass)",
          detail:
            "Joins original and translated lines with \\N inside a clean v4.00+ ASS [Events] Dialogue block.",
        },
        {
          label: "Cross-Format Flexibility",
          detail:
            "Upload an .srt, .vtt, or .ass file and export your bilingual file in whichever of the three formats your player prefers.",
        },
      ]}
      workflowSteps={[
        {
          title: "Connect Gemini or OpenRouter",
          description:
            "Enter your Google Gemini or OpenRouter API key. Free models like Gemma 4 31B IT or OpenRouter Free Models work with zero cost.",
        },
        {
          title: "Upload Your Source Subtitle",
          description:
            "Drop a .srt, .vtt, or .ass file (one file at a time). UTF-8 BOM and ASS {...} override tags are cleaned automatically.",
        },
        {
          title: "Translate into Any of 47+ Languages",
          description:
            "Select your target language (or type a custom language) and run context-aware batch translation with 3-line rolling context.",
        },
        {
          title: "Preview Bilingual & Download",
          description:
            "Switch Video Preview to Bilingual mode to check line wrapping, then click Export Bilingual Subtitle in SRT, VTT, or ASS.",
        },
      ]}
      limitations={[
        "SubtitleAI processes one subtitle file at a time; bilingual export pairs original and translated lines sequentially in standard text (ASS {...} override tags from source files are stripped on import).",
        "Requires your own Google Gemini or OpenRouter API key and an active internet connection.",
        "Live video preview supports local video files or direct CORS-enabled HTTP/HTTPS video URLs (YouTube URLs are not supported).",
      ]}
      faqs={[
        {
          question: "How are original and translated lines formatted in bilingual exports?",
          answer:
            "Each cue keeps the original subtitle text followed by a newline (or \\N in ASS) and the translated text, saved as <filename>_bilingual_<language>.<ext>.",
        },
        {
          question: "Can I watch a video with bilingual subtitles before exporting?",
          answer:
            "Yes. Open Video Preview (or Split View on desktop), load a local MP4/WebM file or direct CORS-enabled video URL, and switch the subtitle mode to Bilingual.",
        },
        {
          question: "What happens if a line failed to translate when I export bilingual subtitles?",
          answer:
            "You can retry individual failed lines or batches before exporting; any cue without a valid translation falls back to its original text without breaking timestamps.",
        },
      ]}
      relatedLinks={[
        {
          href: "/translate-srt",
          label: "Translate SRT (.srt)",
          description: "SubRip translation & timing preservation",
        },
        {
          href: "/translate-vtt",
          label: "Translate WebVTT (.vtt)",
          description: "HTML5 & course caption translation",
        },
        {
          href: "/translate-ass",
          label: "Translate ASS (.ass)",
          description: "SubStation Alpha dialogue translation",
        },
      ]}
      jsonLd={{
        path: "/bilingual-subtitles",
        softwareName: "SubtitleAI Bilingual Subtitle Generator",
        softwareDescription:
          "Free 100% client-side AI bilingual subtitle generator for SRT, VTT, and ASS using Google Gemini and OpenRouter with live bilingual video preview and 47+ languages.",
        breadcrumbName: "Bilingual Subtitles",
        featureList: [
          "Export dual-language bilingual SRT, VTT, and ASS subtitles",
          "Live Bilingual, Translated, and Original video preview overlays",
          "47+ preset target languages and customizable {language} prompts",
          "3-line rolling context and 3-style AI Suggestions",
          "100% browser-based BYOK privacy with Gemini and OpenRouter",
        ],
      }}
      viContent={{
        badge: "Xuất & Xem trước phụ đề hai ngôn ngữ",
        title: "Tạo Phụ Đề Song Ngữ Miễn Phí Bằng AI (SRT, VTT, ASS)",
        subtitle:
          "Dịch bất kỳ tệp SRT, VTT hoặc ASS nào sang hơn 47 ngôn ngữ và xuất cả câu gốc lẫn bản dịch trong cùng một tệp—lý tưởng cho người học ngoại ngữ, dịch giả và kiểm duyệt video song ngữ.",
        primaryCtaLabel: "Tạo phụ đề song ngữ ngay",
        secondaryCtaLabel: "Xem hướng dẫn sử dụng",
        trustPills: [
          "100% Trình duyệt (BYOK)",
          "Gemini & OpenRouter",
          "47+ Ngôn ngữ",
          "Xuất song ngữ & Đa định dạng",
        ],
        highlightsTitle: "Tính năng nổi bật",
        highlights: [
          {
            title: "Xuất phụ đề song ngữ chỉ với 1 nhấp chuột",
            description:
              "Mỗi dòng phụ đề ghép câu gốc ở trên và bản dịch ở dưới trong tệp <tên_tệp>_bilingual_<ngôn_ngữ>.<đuôi> cho cả SRT, VTT và ASS (dùng \\N trong ASS).",
          },
          {
            title: "Xem trước video song ngữ trực tiếp",
            description:
              "Chuyển đổi chế độ hiển thị Song ngữ, Chỉ bản dịch hoặc Chỉ nguyên bản trực tiếp trên video MP4/WebM từ máy hoặc URL có hỗ trợ CORS—kể cả toàn màn hình hay Chia đôi màn hình.",
          },
          {
            title: "Chỉnh sửa trực tiếp & 3 sắc thái Gợi ý AI",
            description:
              "Tinh chỉnh nhanh các câu thành ngữ khó bằng sửa trực tiếp hoặc tạo 3 phương án Tự nhiên, Trang trọng, Sáng tạo chỉ với 1 nhấp chuột trước khi xuất bản song ngữ.",
          },
          {
            title: "Riêng tư tuyệt đối với BYOK 100% trình duyệt",
            description:
              "Chạy hoàn toàn trên trình duyệt bằng khóa API Google Gemini hoặc OpenRouter của bạn. Không tải tệp lên máy chủ, không cần tạo tài khoản và hỗ trợ các mô hình miễn phí.",
          },
        ],
        formatDetailsTitle: "Đầu ra song ngữ trên từng định dạng hỗ trợ",
        formatDetails: [
          {
            label: "SRT song ngữ (.srt)",
            detail:
              "Xuất câu gốc ở dòng đầu và bản dịch ở dòng thứ hai trong mỗi khối thời gian SubRip.",
          },
          {
            label: "WebVTT song ngữ (.vtt)",
            detail:
              "Xuất các dòng WEBVTT hai tầng sẵn sàng cho trình phát video HTML5, tiện ích học ngoại ngữ và khóa học web.",
          },
          {
            label: "ASS song ngữ (.ass)",
            detail:
              "Ghép câu gốc và câu dịch bằng ký tự \\N bên trong phần [Events] Dialogue của tệp ASS v4.00+ sạch sẽ.",
          },
          {
            label: "Linh hoạt chuyển đổi định dạng",
            detail:
              "Tải lên .srt, .vtt hoặc .ass rồi xuất tệp song ngữ theo đúng định dạng mà trình phát video của bạn ưu tiên.",
          },
        ],
        workflowTitle: "Quy trình 4 bước",
        workflowSteps: [
          {
            title: "Kết nối Gemini hoặc OpenRouter",
            description:
              "Nhập khóa API Google Gemini hoặc OpenRouter của bạn. Các mô hình miễn phí như Gemma 4 31B IT hay OpenRouter Free hoạt động không tốn phí.",
          },
          {
            title: "Tải lên tệp phụ đề gốc",
            description:
              "Kéo thả một tệp .srt, .vtt hoặc .ass (xử lý từng tệp một). UTF-8 BOM và thẻ {...} của ASS sẽ tự động được làm sạch.",
          },
          {
            title: "Dịch sang bất kỳ ngôn ngữ nào trong 47+ lựa chọn",
            description:
              "Chọn ngôn ngữ đích (hoặc nhập ngôn ngữ tùy ý) và chạy dịch theo lô kèm ngữ cảnh nối tiếp 3 dòng.",
          },
          {
            title: "Xem trước song ngữ & Tải xuống",
            description:
              "Chuyển Xem trước video sang chế độ Song ngữ để kiểm tra ngắt dòng, sau đó nhấn Xuất phụ đề song ngữ ở định dạng SRT, VTT hoặc ASS.",
          },
        ],
        limitationsTitle: "Lưu ý & Giới hạn quan trọng",
        limitations: [
          "SubtitleAI xử lý từng tệp phụ đề một; bản xuất song ngữ ghép câu gốc và câu dịch theo thứ tự văn bản chuẩn (các thẻ ghi đè {...} từ tệp .ass gốc được loại bỏ khi nhập).",
          "Yêu cầu khóa API Google Gemini hoặc OpenRouter của chính bạn cùng kết nối internet ổn định.",
          "Xem trước video trực tiếp chỉ hỗ trợ tệp video trên máy hoặc URL video HTTP/HTTPS trực tiếp cho phép CORS (không hỗ trợ link YouTube).",
        ],
        faqTitle: "Câu hỏi thường gặp",
        faqs: [
          {
            question: "Câu gốc và bản dịch được sắp xếp như thế nào trong tệp song ngữ?",
            answer:
              "Mỗi dòng phụ đề giữ nguyên văn bản gốc, theo sau là dấu xuống dòng (hoặc \\N với ASS) rồi đến bản dịch, được lưu dưới tên <tên_tệp>_bilingual_<ngôn_ngữ>.<đuôi>.",
          },
          {
            question: "Tôi có thể xem thử video kèm phụ đề song ngữ trước khi tải về không?",
            answer:
              "Có. Hãy mở Xem trước video (hoặc Chia đôi màn hình trên máy tính), chọn tệp MP4/WebM từ máy hoặc URL video trực tiếp có CORS rồi chuyển chế độ phụ đề sang Song ngữ.",
          },
          {
            question: "Điều gì xảy ra nếu một dòng bị lỗi dịch khi tôi xuất phụ đề song ngữ?",
            answer:
              "Bạn có thể thử dịch lại từng dòng hoặc lô bị lỗi trước khi xuất; mọi dòng chưa có bản dịch hợp lệ sẽ tự giữ lại nguyên văn gốc mà không làm hỏng mốc thời gian.",
          },
        ],
        relatedLinksTitle: "Định dạng & Hướng dẫn liên quan",
        relatedLinks: [
          {
            href: "/translate-srt",
            label: "Dịch SRT (.srt)",
            description: "Dịch phụ đề SubRip & giữ nguyên mốc thời gian",
          },
          {
            href: "/translate-vtt",
            label: "Dịch WebVTT (.vtt)",
            description: "Dịch phụ đề HTML5 & khóa học trực tuyến",
          },
          {
            href: "/translate-ass",
            label: "Dịch ASS (.ass)",
            description: "Dịch hội thoại SubStation Alpha (.ass)",
          },
        ],
      }}
    />
  );
}
