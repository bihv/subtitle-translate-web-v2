import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";

export const metadata: Metadata = {
  title: "Translate ASS / SSA Subtitles with AI",
  description:
    "Translate SubStation Alpha (.ass) subtitles into 47+ languages free in your browser with Google Gemini or OpenRouter. Parses [Events] Dialogue lines, strips {...} override tags for clean translation, and exports ASS, SRT, or VTT.",
  alternates: {
    canonical: "/translate-ass",
  },
  openGraph: {
    title: "Translate ASS / SSA Subtitles with AI | SubtitleAI",
    description:
      "Translate SubStation Alpha (.ass) subtitles into 47+ languages free in your browser with Google Gemini or OpenRouter. Parses [Events] Dialogue lines and exports ASS, SRT, or VTT.",
    url: "/translate-ass",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Translate ASS Subtitles with SubtitleAI",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Translate ASS / SSA Subtitles with AI | SubtitleAI",
    description:
      "Free client-side ASS (.ass) subtitle translator using Gemini & OpenRouter. Extracts [Events] dialogue, strips {...} override tags cleanly, and exports ASS, SRT, VTT, or bilingual.",
    images: ["/og-image.jpg"],
  },
};

export default function TranslateAssPage() {
  return (
    <FormatLandingPage
      badge="SubStation Alpha (.ass) AI Translator"
      title="Translate ASS Subtitles Online — Clean Dialogue Parsing"
      subtitle="Translate .ass subtitle files into 47+ languages 100% in your browser with your own Google Gemini or OpenRouter API key. SubtitleAI extracts [Events] Dialogue cues, strips inline {...} override tags for clean AI translation, and lets you export ASS, SRT, VTT, or bilingual subtitles."
      primaryCtaLabel="Translate ASS Now"
      highlights={[
        {
          title: "Clean [Events] Dialogue Parsing",
          description:
            "Reads the [Events] Format: header columns dynamically (Start, End, Text) and ignores script metadata so only real spoken dialogue cues enter the translation queue.",
        },
        {
          title: "Clean Override Tag Stripping",
          description:
            "Strips inline {...} ASS override tags and converts \\N / \\n line breaks to standard newlines before translation so markup never confuses the AI model.",
        },
        {
          title: "Context-Aware Anime & Film Prompts",
          description:
            "Customize the {language} prompt for anime honorifics, character speech styles, or domain terms while 3-line rolling context keeps dialogue cohesive across scenes.",
        },
        {
          title: "ASS, SRT, VTT & Bilingual Export",
          description:
            "Exports clean [Script Info] + [V4+ Styles] + [Events] .ass files using \\N line breaks (including two-line bilingual cues), or converts directly to .srt or .vtt.",
        },
      ]}
      formatDetailsTitle="ASS (.ass) Format Support Details"
      formatDetails={[
        {
          label: "[Events] Extraction",
          detail:
            "Parses Dialogue: rows using the file's [Events] Format: column positions for Start, End, and Text (preserving commas inside dialogue).",
        },
        {
          label: "Inline {...} Tag Cleaning",
          detail:
            "Strips inline {\\...} ASS override tags on import and converts \\N/\\n markers into clean multi-line text for accurate translation.",
        },
        {
          label: "ASS Output Structure",
          detail:
            "Generates a valid v4.00+ ASS script with a clean Default Arial style and converts line breaks (including bilingual pairs) back into \\N.",
        },
        {
          label: "Cross-Format Conversion",
          detail:
            "Upload an .ass file and export translated or bilingual subtitles as .ass, .srt, or .vtt at any time.",
        },
      ]}
      workflowSteps={[
        {
          title: "Select Gemini or OpenRouter",
          description:
            "Connect your own Google Gemini or OpenRouter API key. Free-tier models like Gemma 4 31B IT or OpenRouter Free Models work out of the box.",
        },
        {
          title: "Load Your .ass File",
          description:
            "Upload or drop your .ass file. SubtitleAI strips UTF-8 BOM and {...} override tags locally so cues are ready for translation.",
        },
        {
          title: "Set Language & Genre Prompt",
          description:
            "Pick from 47+ languages and optionally add character or honorific instructions inside the customizable {language} prompt.",
        },
        {
          title: "Refine & Export ASS / SRT / VTT",
          description:
            "Check timing in Video Preview (local MP4/WebM or CORS URL), tweak lines with AI Suggestions, and export .ass, .srt, .vtt, or bilingual.",
        },
      ]}
      limitations={[
        "Inline {...} ASS override tags (such as custom animations, karaoke timing, colors, or \\pos positioning) are stripped on import and are not preserved in exported .ass files; exported .ass files use a standard Default style.",
        "Processes one .ass file at a time; requires your own Google Gemini or OpenRouter API key and an internet connection.",
        "Live video preview uses WebVTT overlays on local files or direct CORS-enabled video URLs (YouTube page links are not supported).",
      ]}
      faqs={[
        {
          question: "What happens to ASS {...} styling tags when I translate an .ass file?",
          answer:
            "SubtitleAI strips inline {...} ASS override tags on import so the AI translates clean dialogue without broken markup. On export, it writes a clean v4.00+ ASS file with a standard Default style and \\N line breaks, or converts to SRT/VTT.",
        },
        {
          question: "Does SubtitleAI support bilingual ASS export?",
          answer:
            "Yes. Choosing Export Bilingual Subtitle with ASS selected writes each cue with the original line and translated line separated by \\N.",
        },
        {
          question: "Can I convert an ASS file to SRT or VTT without keeping ASS formatting?",
          answer:
            "Yes. Upload your .ass file, translate it, and choose SRT or VTT in the export selector to download clean SubRip or WebVTT subtitles.",
        },
      ]}
      relatedLinks={[
        {
          href: "/translate-srt",
          label: "Translate SRT (.srt)",
          description: "Standard SubRip subtitle translation",
        },
        {
          href: "/translate-vtt",
          label: "Translate WebVTT (.vtt)",
          description: "HTML5 & course caption translation",
        },
        {
          href: "/bilingual-subtitles",
          label: "Bilingual Subtitles",
          description: "Dual-language study & review export",
        },
      ]}
      jsonLd={{
        path: "/translate-ass",
        softwareName: "SubtitleAI ASS Translator",
        softwareDescription:
          "Free 100% client-side AI ASS (.ass) subtitle translator using Google Gemini and OpenRouter. Extracts [Events] Dialogue cues, strips {...} override tags, and exports ASS, SRT, VTT, or bilingual.",
        breadcrumbName: "Translate ASS",
        featureList: [
          "Parse [Events] Dialogue lines from .ass subtitle files",
          "Strip inline {...} ASS override tags and convert \\N line breaks",
          "3-line rolling context and customizable prompts for anime & film",
          "Export clean v4.00+ ASS, SRT, VTT, or bilingual subtitles",
          "100% browser-based BYOK with Gemini and OpenRouter",
        ],
      }}
      viContent={{
        badge: "Trình dịch AI cho SubStation Alpha (.ass)",
        title: "Dịch Phụ Đề ASS Trực Tuyến — Tách Hội Thoại Sạch Sẽ",
        subtitle:
          "Dịch tệp phụ đề .ass sang hơn 47 ngôn ngữ 100% trên trình duyệt bằng khóa API Google Gemini hoặc OpenRouter của bạn. SubtitleAI trích xuất các dòng Dialogue trong [Events], loại bỏ thẻ định dạng nội dòng {...} để AI dịch chuẩn xác và cho phép xuất ASS, SRT, VTT hoặc phụ đề song ngữ.",
        primaryCtaLabel: "Dịch tệp ASS ngay",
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
            title: "Tách dòng Dialogue trong [Events] sạch sẽ",
            description:
              "Đọc cột Format: trong mục [Events] một cách linh hoạt (Start, End, Text) và bỏ qua phần metadata kịch bản để chỉ đưa lời thoại thực sự vào hàng đợi dịch.",
          },
          {
            title: "Loại bỏ thẻ định dạng {...} gọn gàng",
            description:
              "Loại bỏ các thẻ ghi đè {...} nội dòng của ASS và chuyển \\N / \\n thành xuống dòng chuẩn trước khi dịch để mã định dạng không làm nhiễu mô hình AI.",
          },
          {
            title: "Prompt ngữ cảnh cho Anime & Phim ảnh",
            description:
              "Tùy chỉnh prompt chứa biến {language} cho kính ngữ anime, cách xưng hô nhân vật hoặc thuật ngữ riêng, kết hợp ngữ cảnh nối tiếp 3 dòng xuyên suốt cảnh.",
          },
          {
            title: "Xuất ASS, SRT, VTT & Song ngữ",
            description:
              "Xuất tệp .ass chuẩn [Script Info] + [V4+ Styles] + [Events] dùng ngắt dòng \\N (kể cả phụ đề song ngữ 2 dòng), hoặc chuyển thẳng sang .srt và .vtt.",
          },
        ],
        formatDetailsTitle: "Chi tiết hỗ trợ định dạng ASS (.ass)",
        formatDetails: [
          {
            label: "Trích xuất [Events]",
            detail:
              "Đọc các dòng Dialogue: theo vị trí cột Start, End, Text trong khai báo Format: của mục [Events] (giữ nguyên dấu phẩy bên trong lời thoại).",
          },
          {
            label: "Làm sạch thẻ {...}",
            detail:
              "Loại bỏ thẻ định dạng nội dòng {\\...} khi nhập tệp và đổi dấu \\N/\\n thành xuống dòng chuẩn để bản dịch tự nhiên, chính xác.",
          },
          {
            label: "Cấu trúc đầu ra ASS",
            detail:
              "Tạo tệp ASS v4.00+ hợp lệ với style Default Arial gọn gàng và chuyển các dấu xuống dòng (gồm cả cặp dòng song ngữ) về \\N.",
          },
          {
            label: "Chuyển đổi đa định dạng",
            detail:
              "Tải lên tệp .ass và xuất bản dịch đơn ngữ hoặc song ngữ dưới dạng .ass, .srt hoặc .vtt bất cứ lúc nào.",
          },
        ],
        workflowTitle: "Quy trình 4 bước",
        workflowSteps: [
          {
            title: "Chọn Gemini hoặc OpenRouter",
            description:
              "Kết nối khóa API Google Gemini hoặc OpenRouter của bạn. Các mô hình miễn phí như Gemma 4 31B IT hoặc OpenRouter Free hoạt động ngay.",
          },
          {
            title: "Tải tệp .ass lên",
            description:
              "Chọn hoặc kéo thả tệp .ass. SubtitleAI tự động xóa UTF-8 BOM và lọc thẻ {...} ngay trên trình duyệt để sẵn sàng dịch.",
          },
          {
            title: "Chọn ngôn ngữ & Prompt theo thể loại",
            description:
              "Chọn từ 47+ ngôn ngữ và bổ sung ghi chú xưng hô, kính ngữ vào prompt {language} tùy chỉnh nếu cần.",
          },
          {
            title: "Tinh chỉnh & Xuất ASS / SRT / VTT",
            description:
              "Kiểm tra khớp thời gian qua Xem trước video (tệp MP4/WebM trên máy hoặc URL có CORS), chỉnh sửa bằng Gợi ý AI và xuất .ass, .srt, .vtt hoặc song ngữ.",
          },
        ],
        limitationsTitle: "Lưu ý & Giới hạn quan trọng",
        limitations: [
          "Các thẻ định dạng nội dòng {...} của ASS (như hiệu ứng chuyển động, karaoke, màu sắc hoặc tọa độ \\pos) bị loại bỏ khi nhập và không được giữ lại trong tệp .ass xuất ra; tệp .ass xuất ra dùng style Default tiêu chuẩn.",
          "Xử lý từng tệp .ass một; yêu cầu kết nối internet và khóa API Google Gemini hoặc OpenRouter của riêng bạn.",
          "Xem trước video trực tiếp dùng lớp phủ WebVTT trên tệp video nội bộ hoặc URL video trực tiếp cho phép CORS (không hỗ trợ link trang YouTube).",
        ],
        faqTitle: "Câu hỏi thường gặp",
        faqs: [
          {
            question: "Điều gì xảy ra với các thẻ style {...} khi tôi dịch tệp .ass?",
            answer:
              "SubtitleAI loại bỏ các thẻ ghi đè nội dòng {...} khi nhập tệp để AI dịch lời thoại sạch mà không bị lỗi cú pháp. Khi xuất, công cụ tạo tệp ASS v4.00+ sạch với style Default chuẩn và dấu ngắt dòng \\N, hoặc chuyển sang SRT/VTT.",
          },
          {
            question: "SubtitleAI có hỗ trợ xuất ASS song ngữ không?",
            answer:
              "Có. Khi chọn Xuất phụ đề song ngữ ở định dạng ASS, mỗi dòng phụ đề sẽ chứa nguyên văn và bản dịch ngăn cách nhau bởi \\N.",
          },
          {
            question: "Tôi có thể chuyển tệp ASS sang SRT hoặc VTT mà không cần giữ định dạng ASS không?",
            answer:
              "Có. Bạn chỉ cần tải lên tệp .ass, dịch xong và chọn SRT hoặc VTT ở mục định dạng xuất để tải về tệp SubRip hoặc WebVTT sạch sẽ.",
          },
        ],
        relatedLinksTitle: "Định dạng & Hướng dẫn liên quan",
        relatedLinks: [
          {
            href: "/translate-srt",
            label: "Dịch SRT (.srt)",
            description: "Dịch phụ đề SubRip tiêu chuẩn",
          },
          {
            href: "/translate-vtt",
            label: "Dịch WebVTT (.vtt)",
            description: "Dịch phụ đề HTML5 & khóa học",
          },
          {
            href: "/bilingual-subtitles",
            label: "Phụ đề song ngữ",
            description: "Xuất song ngữ cho việc học & đối chiếu",
          },
        ],
      }}
    />
  );
}
