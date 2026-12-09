import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";

export const metadata: Metadata = {
  title: "Translate WebVTT (.vtt) Subtitles with AI",
  description:
    "Translate WebVTT (.vtt) subtitles into 47+ languages free in your browser using Google Gemini or OpenRouter. Skips NOTE/STYLE/REGION blocks, supports MM:SS.mmm & HH:MM:SS.mmm, and exports VTT, SRT, ASS, or bilingual.",
  alternates: {
    canonical: "/translate-vtt",
  },
  openGraph: {
    title: "Translate WebVTT (.vtt) Subtitles with AI | SubtitleAI",
    description:
      "Translate WebVTT (.vtt) subtitles into 47+ languages free in your browser using Google Gemini or OpenRouter. Skips NOTE/STYLE/REGION blocks and exports VTT, SRT, ASS, or bilingual.",
    url: "/translate-vtt",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Translate WebVTT Subtitles with SubtitleAI",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Translate WebVTT (.vtt) Subtitles with AI | SubtitleAI",
    description:
      "Free client-side WebVTT (.vtt) AI translator powered by Gemini & OpenRouter. Skips NOTE/STYLE/REGION blocks, supports 47+ languages, and exports bilingual VTT or SRT/ASS.",
    images: ["/og-image.jpg"],
  },
};

export default function TranslateVttPage() {
  return (
    <FormatLandingPage
      badge="WebVTT (.vtt) AI Translator"
      title="Translate WebVTT (.vtt) Subtitles Online with AI"
      subtitle="Translate HTML5 video captions, online course transcripts, and WebVTT (.vtt) files into 47+ languages 100% inside your browser using your own Gemini or OpenRouter API key."
      primaryCtaLabel="Translate VTT Now"
      highlights={[
        {
          title: "Smart WebVTT Block Parsing",
          description:
            "Handles WEBVTT headers (including Kind: and Language: metadata) and automatically skips NOTE, STYLE, and REGION blocks so comments and CSS are never sent as dialogue.",
        },
        {
          title: "Flexible VTT Timestamp Support",
          description:
            "Supports both HH:MM:SS.mmm and MM:SS.mmm cue timestamps, strips UTF-8 BOM headers, and generates clean WEBVTT output.",
        },
        {
          title: "Context-Aware & Rate-Limit Safe",
          description:
            "Uses dynamic 15–45 cue batching with 3-line rolling context across 2 concurrent workers and automatic HTTP 429 exponential backoff.",
        },
        {
          title: "Live HTML5 Video Track Preview",
          description:
            "Watch your translated or bilingual WebVTT overlay directly on a local MP4/WebM file or CORS-enabled video URL, and click any row to seek.",
        },
      ]}
      formatDetailsTitle="WebVTT (.vtt) Format Support Details"
      formatDetails={[
        {
          label: "Header & Metadata",
          detail:
            "Recognizes WEBVTT headers with optional Kind: or Language: metadata and writes a valid WEBVTT header on export.",
        },
        {
          label: "NOTE / STYLE / REGION",
          detail:
            "Automatically skips non-dialogue NOTE comments, STYLE CSS blocks, and REGION definitions during parsing.",
        },
        {
          label: "Timestamp Formats",
          detail:
            "Accepts both MM:SS.mmm and HH:MM:SS.mmm timestamps (with optional cue settings) and formats valid WebVTT cue timings.",
        },
        {
          label: "Cross-Format & Bilingual",
          detail:
            "Export translated output back to .vtt, convert to .srt or .ass, or download dual-language _bilingual_<lang>.vtt.",
        },
      ]}
      workflowSteps={[
        {
          title: "Configure Gemini or OpenRouter",
          description:
            "Add your own Google Gemini or OpenRouter API key in the Provider Setup Bar. Free community and Gemini models are supported.",
        },
        {
          title: "Upload Your .vtt File",
          description:
            "Drag and drop a .vtt file onto the workspace. SubtitleAI strips BOM markers and isolates dialogue cues locally.",
        },
        {
          title: "Translate with Rolling Context",
          description:
            "Select your target language from 47+ options, customize your prompt if needed, and monitor live token and progress stats.",
        },
        {
          title: "Review & Export WebVTT",
          description:
            "Test cues with live Video Preview, refine lines with AI Suggestions, and download .vtt, .srt, .ass, or bilingual .vtt.",
        },
      ]}
      limitations={[
        "SubtitleAI processes one .vtt file at a time; inline cue positioning settings on timestamp lines are not preserved in exported cues.",
        "NOTE, STYLE, and REGION blocks are skipped on import and are not re-emitted in exported .vtt files.",
        "Requires an internet connection and your own Gemini or OpenRouter API key; video preview requires a local file or direct CORS-enabled URL (no YouTube links).",
      ]}
      faqs={[
        {
          question: "Does SubtitleAI skip NOTE and STYLE blocks in WebVTT files?",
          answer:
            "Yes. The WebVTT parser skips WEBVTT header metadata, NOTE comments, STYLE blocks, and REGION blocks so only spoken subtitle cues are translated.",
        },
        {
          question: "Are MM:SS.mmm timestamps supported in .vtt files?",
          answer:
            "Yes. Both short MM:SS.mmm and full HH:MM:SS.mmm WebVTT timestamps are parsed accurately.",
        },
        {
          question: "Can I convert a WebVTT file into SRT after translating?",
          answer:
            "Yes. You can import a .vtt file and choose SRT, VTT, or ASS in the export selector—both for monolingual and bilingual downloads.",
        },
      ]}
      relatedLinks={[
        {
          href: "/translate-srt",
          label: "Translate SRT (.srt)",
          description: "SubRip subtitle translation & conversion",
        },
        {
          href: "/translate-ass",
          label: "Translate ASS (.ass)",
          description: "SubStation Alpha dialogue translation",
        },
        {
          href: "/bilingual-subtitles",
          label: "Bilingual Subtitles",
          description: "Dual-language WebVTT, SRT & ASS export",
        },
      ]}
      jsonLd={{
        path: "/translate-vtt",
        softwareName: "SubtitleAI WebVTT Translator",
        softwareDescription:
          "Free 100% client-side AI WebVTT (.vtt) subtitle translator using Google Gemini and OpenRouter with NOTE/STYLE skipping, 47+ languages, and bilingual export.",
        breadcrumbName: "Translate VTT",
        featureList: [
          "Parse WebVTT (.vtt) headers and skip NOTE, STYLE, and REGION blocks",
          "Support both HH:MM:SS.mmm and MM:SS.mmm VTT timestamps",
          "3-line rolling context with Google Gemini and OpenRouter",
          "Live HTML5 video preview and bilingual VTT export",
          "Cross-export between VTT, SRT, and ASS",
        ],
      }}
      viContent={{
        badge: "Trình dịch AI cho WebVTT (.vtt)",
        title: "Dịch Phụ Đề WebVTT (.vtt) Trực Tuyến Bằng AI",
        subtitle:
          "Dịch phụ đề video HTML5, bài giảng trực tuyến và tệp WebVTT (.vtt) sang hơn 47 ngôn ngữ hoàn toàn trên trình duyệt bằng khóa API Gemini hoặc OpenRouter của chính bạn.",
        primaryCtaLabel: "Dịch tệp VTT ngay",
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
            title: "Phân tích khối WebVTT thông minh",
            description:
              "Xử lý phần đầu WEBVTT (gồm siêu dữ liệu Kind: và Language:) và tự động bỏ qua các khối NOTE, STYLE, REGION để ghi chú hay CSS không bị gửi đi dịch như lời thoại.",
          },
          {
            title: "Hỗ trợ linh hoạt mốc thời gian VTT",
            description:
              "Hỗ trợ cả mốc thời gian HH:MM:SS.mmm và MM:SS.mmm, xóa ký tự UTF-8 BOM và xuất ra tệp WEBVTT chuẩn sạch.",
          },
          {
            title: "Giữ ngữ cảnh & Tự động tránh giới hạn tốc độ",
            description:
              "Chia lô linh hoạt 15–45 dòng kèm ngữ cảnh nối tiếp 3 dòng trên 2 luồng song song, kết hợp tự động giãn cách theo cấp số nhân khi gặp HTTP 429.",
          },
          {
            title: "Xem trước trực tiếp trên video HTML5",
            description:
              "Xem lớp phủ WebVTT đã dịch hoặc song ngữ trực tiếp trên tệp MP4/WebM từ máy hoặc URL video hỗ trợ CORS, và nhấp vào từng dòng để tua nhanh.",
          },
        ],
        formatDetailsTitle: "Chi tiết hỗ trợ định dạng WebVTT (.vtt)",
        formatDetails: [
          {
            label: "Phần đầu & Siêu dữ liệu",
            detail:
              "Nhận diện phần đầu WEBVTT kèm metadata Kind: hoặc Language: tùy chọn và ghi lại phần đầu WEBVTT hợp lệ khi xuất tệp.",
          },
          {
            label: "Khối NOTE / STYLE / REGION",
            detail:
              "Tự động bỏ qua các khối chú thích NOTE, khối CSS STYLE và định nghĩa REGION không phải hội thoại trong lúc đọc tệp.",
          },
          {
            label: "Định dạng mốc thời gian",
            detail:
              "Chấp nhận cả mốc thời gian MM:SS.mmm lẫn HH:MM:SS.mmm (kèm thiết lập vị trí cue nếu có) và xuất lại đúng chuẩn WebVTT.",
          },
          {
            label: "Đa định dạng & Song ngữ",
            detail:
              "Xuất bản dịch về .vtt, chuyển sang .srt hoặc .ass, hoặc tải về bản song ngữ _bilingual_<ngôn_ngữ>.vtt.",
          },
        ],
        workflowTitle: "Quy trình 4 bước",
        workflowSteps: [
          {
            title: "Cấu hình Gemini hoặc OpenRouter",
            description:
              "Nhập khóa API Google Gemini hoặc OpenRouter của riêng bạn vào Thanh cấu hình nhà cung cấp. Hỗ trợ cả các mô hình miễn phí.",
          },
          {
            title: "Tải lên tệp .vtt của bạn",
            description:
              "Kéo thả tệp .vtt vào không gian làm việc. SubtitleAI tự xóa BOM và tách riêng từng câu thoại ngay trên trình duyệt.",
          },
          {
            title: "Dịch kèm ngữ cảnh nối tiếp",
            description:
              "Chọn ngôn ngữ đích trong hơn 47 lựa chọn, tùy chỉnh prompt nếu cần và theo dõi tiến độ cùng lượng token trực tiếp.",
          },
          {
            title: "Kiểm tra & Xuất WebVTT",
            description:
              "Kiểm tra khớp thoại qua Xem trước video, tinh chỉnh bằng Gợi ý AI rồi tải xuống .vtt, .srt, .ass hoặc .vtt song ngữ.",
          },
        ],
        limitationsTitle: "Lưu ý & Giới hạn quan trọng",
        limitations: [
          "SubtitleAI xử lý từng tệp .vtt một; các tham số căn chỉnh vị trí nội dòng trên dòng thời gian không được giữ lại trong tệp xuất ra.",
          "Các khối NOTE, STYLE và REGION được bỏ qua khi nhập và không được ghi lại vào tệp .vtt xuất ra.",
          "Yêu cầu kết nối internet và khóa API Gemini hoặc OpenRouter của bạn; xem trước video cần tệp trên máy hoặc URL trực tiếp hỗ trợ CORS (không hỗ trợ link YouTube).",
        ],
        faqTitle: "Câu hỏi thường gặp",
        faqs: [
          {
            question: "SubtitleAI có bỏ qua các khối NOTE và STYLE trong tệp WebVTT không?",
            answer:
              "Có. Trình phân tích WebVTT bỏ qua phần đầu metadata WEBVTT, ghi chú NOTE, khối STYLE và khối REGION để chỉ dịch những câu thoại thực sự.",
          },
          {
            question: "Mốc thời gian dạng MM:SS.mmm trong tệp .vtt có được hỗ trợ không?",
            answer:
              "Có. Cả mốc thời gian rút gọn MM:SS.mmm và đầy đủ HH:MM:SS.mmm của WebVTT đều được đọc chính xác.",
          },
          {
            question: "Tôi có thể chuyển đổi tệp WebVTT sang SRT sau khi dịch không?",
            answer:
              "Có. Bạn có thể nhập tệp .vtt rồi chọn SRT, VTT hoặc ASS ở mục định dạng xuất—áp dụng cho cả bản đơn ngữ lẫn bản song ngữ.",
          },
        ],
        relatedLinksTitle: "Định dạng & Hướng dẫn liên quan",
        relatedLinks: [
          {
            href: "/translate-srt",
            label: "Dịch SRT (.srt)",
            description: "Dịch và chuyển đổi phụ đề SubRip",
          },
          {
            href: "/translate-ass",
            label: "Dịch ASS (.ass)",
            description: "Dịch hội thoại SubStation Alpha (.ass)",
          },
          {
            href: "/bilingual-subtitles",
            label: "Phụ đề song ngữ",
            description: "Xuất song ngữ WebVTT, SRT & ASS",
          },
        ],
      }}
    />
  );
}
