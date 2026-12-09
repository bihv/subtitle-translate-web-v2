import type { Metadata } from "next";
import type { FormatLandingPageProps } from "@/components/FormatLandingPage";
import type { LocalizedLandingContent } from "@/components/FormatLandingView";
import type { Locale } from "@/lib/i18n";

export type FormatPageId = "features" | "srt" | "vtt" | "ass" | "bilingual";

interface LocalizedFormatPageData {
  metadata: {
    title: string;
    description: string;
    ogAlt: string;
    twitterDescription: string;
  };
  content: LocalizedLandingContent;
  jsonLd: {
    softwareName: string;
    softwareDescription: string;
    breadcrumbName: string;
    featureList: readonly string[];
  };
}

interface FormatPageDefinition {
  enPath: string;
  viPath: string;
  en: LocalizedFormatPageData;
  vi: LocalizedFormatPageData;
}

const FORMAT_PAGES: Record<FormatPageId, FormatPageDefinition> = {
  features: {
    enPath: "/features",
    viPath: "/vi/features",
    en: {
      metadata: {
        title: "Features — Free Client-Side AI Subtitle Translator",
        description:
          "Explore SubtitleAI features: 100% client-side BYOK translation with Google Gemini & OpenRouter, 3-line rolling context, 15–45 cue dynamic batching, SRT/VTT/ASS & bilingual export, and live video preview.",
        ogAlt: "SubtitleAI Features Overview",
        twitterDescription:
          "100% browser-based AI subtitle translator using your own Gemini or OpenRouter API key. Supports SRT, VTT & ASS, 47+ languages, 3-line rolling context, bilingual export, and live video preview.",
      },
      content: {
        badge: "Client-Side AI Subtitle Studio",
        title: "SubtitleAI Features — Free, Private & Context-Aware Subtitle Translation",
        subtitle:
          "Translate SRT, WebVTT, and ASS subtitle files into 47+ languages 100% inside your browser using your own Google Gemini or OpenRouter API key. Keep dialogue cohesive with 3-line rolling context, preview cues over live video, and export monolingual or bilingual subtitles in one click.",
        primaryCtaLabel: "Open Translator",
        primaryCtaHref: "/",
        secondaryCtaLabel: "Read User Guide",
        secondaryCtaHref: "/guide",
        trustPills: [
          "100% Client-Side BYOK",
          "Gemini & OpenRouter",
          "3-Line Rolling Context",
          "SRT / VTT / ASS & Bilingual",
        ],
        highlightsTitle: "Core Capabilities",
        highlights: [
          {
            title: "100% Client-Side BYOK Privacy",
            description:
              "Bring your own Google Gemini or OpenRouter API key—both offer free-tier models such as Gemma 4 31B IT and OpenRouter :free models. Subtitles are sent directly from your browser to the AI provider, and keys stay in session memory unless you opt in to browser storage.",
          },
          {
            title: "3-Line Rolling Context & 15–45 Dynamic Batching",
            description:
              "Automatically batches 15–45 cues across 2 concurrent workers and includes the previous 3 translated lines for consistent names and tone, backed by automatic HTTP 429 exponential backoff and 3-style AI Suggestions (Natural, Formal, Creative).",
          },
          {
            title: "SRT, VTT & ASS Import with Cross & Bilingual Export",
            description:
              "Import .srt, .vtt, or .ass files (with automatic UTF-8 BOM removal and ASS {...} tag stripping), convert across formats on export, copy to clipboard, or download dual-language _bilingual_<language>.<ext> tracks.",
          },
          {
            title: "Live Video Preview & Click-to-Seek",
            description:
              "Load a local MP4/WebM file or a direct CORS-enabled video URL inside Video Preview or desktop Split View. Switch overlays between Translated, Bilingual, and Original, and click any subtitle row to seek straight to that moment.",
          },
        ],
        formatDetailsTitle: "Supported Formats & Workflow Tools",
        formatDetails: [
          {
            label: "SubRip (.srt)",
            detail:
              "Preserves HH:MM:SS,mmm (and dot-separated millisecond) cue timestamps, keeps multi-line cues intact, and strips UTF-8 BOM headers automatically.",
          },
          {
            label: "WebVTT (.vtt)",
            detail:
              "Recognizes WEBVTT headers, skips non-dialogue NOTE, STYLE, and REGION blocks, and supports both MM:SS.mmm and HH:MM:SS.mmm timestamps.",
          },
          {
            label: "ASS / SSA (.ass)",
            detail:
              "Extracts [Events] Dialogue cues dynamically, strips inline {...} override tags and converts \\N/\\n breaks for clean AI translation, and writes clean v4.00+ ASS on export.",
          },
          {
            label: "Prompts, Editing & Languages",
            detail:
              "Choose from 47+ preset languages or enter any custom language, customize the {language} prompt, edit lines inline (Enter to save, Shift+Enter for newline), and inspect pre-run token estimates.",
          },
        ],
        workflowTitle: "4-Step Subtitle Translation Workflow",
        workflowSteps: [
          {
            title: "Connect Gemini or OpenRouter",
            description:
              "Paste your own Google AI Studio Gemini key or OpenRouter API key in the Provider Setup Bar—no SubtitleAI account required.",
          },
          {
            title: "Drop Your SRT, VTT, or ASS File",
            description:
              "Upload or drag and drop a subtitle file (or load the 1-click Sample SRT). SubtitleAI parses every cue locally in your browser.",
          },
          {
            title: "Pick Language & Launch Batching",
            description:
              "Select from 47+ languages, tailor the {language} prompt if needed, review token estimates, and monitor live progress across workers.",
          },
          {
            title: "Preview Video, Refine & Export",
            description:
              "Verify timing with click-to-seek Video Preview, refine phrasing with inline edit or 3-style AI Suggestions, and export SRT, VTT, ASS, or bilingual.",
          },
        ],
        limitationsTitle: "Honest Limitations & Requirements",
        limitations: [
          "SubtitleAI processes one subtitle file at a time to keep rolling context and video preview aligned; drop a new file anytime to replace the current workspace.",
          "For .ass files, inline {...} override tags (animations, karaoke, colors, or \\pos positioning) are stripped on import and are not preserved; exported .ass files use a standard Default style (and WebVTT NOTE/STYLE/REGION blocks are skipped on import).",
          "Requires your own Google Gemini or OpenRouter API key and an internet connection. Live video preview supports local video files or direct CORS-enabled HTTP/HTTPS video URLs only (YouTube page links are not supported).",
        ],
        faqTitle: "Frequently Asked Questions",
        faqs: [
          {
            question: "Is SubtitleAI free and private?",
            answer:
              "Yes. SubtitleAI is free to use with no sign-up and runs 100% in your browser. Your subtitle files and API keys never go through a SubtitleAI server—requests go straight from your browser to Google Gemini or OpenRouter, both of which offer free-tier models.",
          },
          {
            question: "Can I translate one format and export to another or bilingual?",
            answer:
              "Yes. You can import .srt, .vtt, or .ass and export your translated or dual-language _bilingual_<language> file in any of those three formats.",
          },
          {
            question: "Why can't I paste a YouTube link into Video Preview?",
            answer:
              "Browsers can only overlay local WebVTT tracks directly onto a local video file (such as MP4 or WebM) or a direct CORS-enabled HTTP/HTTPS video stream URL. Download the subtitle file first and pair it with a local video file or CORS-enabled URL to preview.",
          },
        ],
        relatedLinksTitle: "Explore Tools, Formats & Guides",
        relatedLinks: [
          {
            href: "/",
            label: "Subtitle Translator",
            description: "Open the browser-based AI studio workspace",
          },
          {
            href: "/guide",
            label: "User Guide",
            description: "API key setup, prompt tips & keyboard shortcuts",
          },
          {
            href: "/translate-srt",
            label: "Translate SRT (.srt)",
            description: "SubRip timing preservation & export",
          },
          {
            href: "/translate-vtt",
            label: "Translate WebVTT (.vtt)",
            description: "HTML5 & course caption translation",
          },
          {
            href: "/translate-ass",
            label: "Translate ASS (.ass)",
            description: "SubStation Alpha dialogue parsing",
          },
          {
            href: "/bilingual-subtitles",
            label: "Bilingual Subtitles",
            description: "Dual-language export & video overlay mode",
          },
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI - Free AI Subtitle Translator",
        softwareDescription:
          "Free 100% client-side AI subtitle translator for SRT, VTT, and ASS using Google Gemini and OpenRouter (BYOK) with 3-line rolling context, 47+ languages, bilingual export, and live video preview.",
        breadcrumbName: "Features",
        featureList: [
          "100% client-side BYOK privacy with Google Gemini and OpenRouter",
          "3-line rolling context and dynamic 15-45 cue batching",
          "SRT, VTT, and ASS import with cross-format and bilingual export",
          "47+ preset languages and customizable {language} prompts",
          "Live video preview with click-to-seek and bilingual overlay",
        ],
      },
    },
    vi: {
      metadata: {
        title: "Tính năng — Trình Dịch Phụ Đề AI Miễn Phí",
        description:
          "Khám phá tính năng của SubtitleAI: dịch phụ đề SRT, VTT và ASS sang hơn 47 ngôn ngữ miễn phí 100% trên trình duyệt với Google Gemini hoặc OpenRouter (BYOK), ngữ cảnh 3 dòng, xuất song ngữ và xem trước video trực tiếp.",
        ogAlt: "Tổng quan tính năng SubtitleAI - Công cụ dịch phụ đề AI miễn phí",
        twitterDescription:
          "Công cụ dịch phụ đề SRT, VTT, ASS sang 47+ ngôn ngữ chạy 100% trên trình duyệt với Gemini & OpenRouter, ngữ cảnh 3 dòng, xuất song ngữ và xem trước video trực tiếp.",
      },
      content: {
        badge: "Công cụ dịch phụ đề AI phía trình duyệt",
        title: "Tính năng SubtitleAI — Dịch Phụ Đề SRT, VTT & ASS Miễn Phí, Chuẩn Ngữ Cảnh",
        subtitle:
          "Dịch tệp phụ đề sang Tiếng Việt hoặc hơn 47 ngôn ngữ ngay trên trình duyệt bằng khóa API Google Gemini hoặc OpenRouter của chính bạn. Không tải tệp lên máy chủ trung gian, giữ ngữ cảnh hội thoại 3 dòng, xem trước trực tiếp cùng video và xuất phụ đề song ngữ chỉ với 1 nhấp chuột.",
        primaryCtaLabel: "Mở công cụ dịch ngay",
        primaryCtaHref: "/vi",
        secondaryCtaLabel: "Xem hướng dẫn chi tiết",
        secondaryCtaHref: "/vi/guide",
        trustPills: [
          "Miễn phí & Không cần đăng ký",
          "100% phía trình duyệt (BYOK)",
          "Gemini & OpenRouter",
          "47+ Ngôn ngữ & Xuất song ngữ",
        ],
        highlightsTitle: "Tính năng nổi bật của SubtitleAI",
        highlights: [
          {
            title: "Riêng tư tuyệt đối với kiến trúc BYOK 100% trình duyệt",
            description:
              "Bạn tự dùng khóa API Google Gemini hoặc OpenRouter (đều có các mô hình miễn phí như Gemma 4 31B IT hoặc OpenRouter Free). Tệp phụ đề gửi thẳng tới nhà cung cấp AI, khóa chỉ lưu trong phiên mặc định và chỉ lưu localStorage khi bạn chọn.",
          },
          {
            title: "Ngữ cảnh nối tiếp 3 dòng & Chia lô 15–45 dòng thông minh",
            description:
              "Tự động chia lô 15–45 dòng trên 2 luồng song song, kèm 3 câu dịch liền trước để giữ nhất quán đại từ xưng hô, tên nhân vật và văn phong—cộng thêm tự động giãn cách HTTP 429 và Gợi ý AI 3 sắc thái.",
          },
          {
            title: "Nhập SRT, VTT, ASS & Xuất chuyển đổi song ngữ",
            description:
              "Hỗ trợ .srt, .vtt và .ass, tự động xóa UTF-8 BOM và làm sạch thẻ {...} của ASS. Bạn có thể xuất chuyển đổi qua lại giữa 3 định dạng, sao chép nhanh hoặc xuất tệp song ngữ _bilingual_<ngôn_ngữ>.",
          },
          {
            title: "Xem trước video trực tiếp & Nhấp từng dòng để tua",
            description:
              "Mở Xem trước video hoặc Chia đôi màn hình với tệp MP4/WebM từ máy hoặc URL video trực tiếp có hỗ trợ CORS. Chuyển lớp phủ Bản dịch, Song ngữ, Nguyên bản và nhấp từng dòng để tua video.",
          },
        ],
        formatDetailsTitle: "Hỗ trợ chi tiết các định dạng phụ đề",
        formatDetails: [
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
        ],
        workflowTitle: "Quy trình dịch phụ đề 4 bước",
        workflowSteps: [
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
        ],
        limitationsTitle: "Lưu ý minh bạch khi sử dụng",
        limitations: [
          "SubtitleAI xử lý từng tệp phụ đề một để đảm bảo ngữ cảnh nối tiếp và xem trước video chính xác; khi xong bạn có thể kéo thả tệp mới để thay thế.",
          "Với tệp .ass, các thẻ định dạng nội dòng dạng {...} (như hiệu ứng karaoke, vị trí, màu sắc) được loại bỏ khi nhập để AI dịch chính xác và tệp .ass xuất ra dùng style mặc định.",
          "Cần kết nối internet và khóa API Google Gemini hoặc OpenRouter của chính bạn. Xem trước video qua URL chỉ hỗ trợ liên kết video trực tiếp có CORS (không hỗ trợ link trang YouTube).",
        ],
        faqTitle: "Câu hỏi thường gặp",
        faqs: [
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
        ],
        relatedLinksTitle: "Khám phá thêm trang hướng dẫn & định dạng",
        relatedLinks: [
          {
            href: "/vi",
            label: "Công cụ dịch phụ đề",
            description: "Mở trình dịch AI tiếng Việt ngay trên trình duyệt",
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
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI - Tính năng trình dịch phụ đề AI",
        softwareDescription:
          "Công cụ dịch phụ đề SRT, VTT và ASS miễn phí bằng AI (Google Gemini & OpenRouter) chạy 100% trên trình duyệt, hỗ trợ 47+ ngôn ngữ, xuất song ngữ và xem trước video.",
        breadcrumbName: "Tính năng",
        featureList: [
          "Dịch phụ đề SRT, VTT và ASS miễn phí trên trình duyệt",
          "Hỗ trợ khóa API Google Gemini và OpenRouter (BYOK)",
          "Ngữ cảnh nối tiếp 3 dòng và chia lô 15–45 dòng",
          "Xuất phụ đề đơn ngữ, song ngữ và chuyển đổi định dạng",
          "Xem trước video trực tiếp đồng bộ từng dòng phụ đề",
        ],
      },
    },
  },
  srt: {
    enPath: "/translate-srt",
    viPath: "/vi/translate-srt",
    en: {
      metadata: {
        title: "Translate SRT Files Free with AI",
        description:
          "Translate SubRip (.srt) subtitle files into 47+ languages 100% client-side using your own Google Gemini or OpenRouter API key, with 3-line rolling context, video preview, and bilingual export.",
        ogAlt: "Translate SRT Subtitles with SubtitleAI",
        twitterDescription:
          "Free browser-based SRT subtitle translator powered by BYOK Gemini & OpenRouter. Preserves SubRip timestamps, supports 47+ languages, bilingual export, and live video preview.",
      },
      content: {
        badge: "SubRip (.srt) AI Translator",
        title: "Translate SRT Subtitle Files Online — Free & Client-Side",
        subtitle:
          "Upload any .srt file and translate dialogue into 47+ languages directly in your browser using Google Gemini or OpenRouter. SubRip timestamps stay intact while 3-line rolling context keeps names and tone consistent.",
        primaryCtaLabel: "Translate SRT Now",
        highlights: [
          {
            title: "Exact SubRip Timing Preservation",
            description:
              "Parses cue IDs, HH:MM:SS,mmm timestamps (including dot-separated millisecond variants), and multi-line cues while stripping UTF-8 BOM headers automatically.",
          },
          {
            title: "3-Line Rolling Context & Dynamic Batches",
            description:
              "Automatically batches 15–45 cues across 2 concurrent workers and passes the previous 3 translated lines so character pronouns and terminology stay consistent.",
          },
          {
            title: "100% Client-Side BYOK Privacy",
            description:
              "Your .srt files and Gemini or OpenRouter API keys never touch a SubtitleAI server. Keys stay in session memory unless you opt in to browser storage.",
          },
          {
            title: "Cross-Format & Bilingual SRT Export",
            description:
              "Export translated lines as .srt, convert directly to .vtt or .ass, copy to clipboard, or download a dual-language _bilingual_<lang>.srt file.",
          },
        ],
        formatDetailsTitle: "SRT (.srt) Format Support Details",
        formatDetails: [
          {
            label: "Timestamp Handling",
            detail:
              "Normalizes HH:MM:SS,mmm and HH:MM:SS.mmm SubRip cue timings cleanly without altering start or end offsets.",
          },
          {
            label: "Multi-Line & BOM Safe",
            detail:
              "Preserves multi-line cues inside each block and strips UTF-8 BOM markers so media players render UTF-8 characters reliably.",
          },
          {
            label: "Cross-Format Export",
            detail:
              "Download as .srt, or convert translated or bilingual cues into WebVTT (.vtt) or SubStation Alpha (.ass) in one click.",
          },
          {
            label: "Inline Editing & AI Suggestions",
            detail:
              "Edit any SRT line directly (Enter to save, Shift+Enter for newline) or generate 3 AI phrasing alternatives (Natural, Formal, Creative).",
          },
        ],
        workflowSteps: [
          {
            title: "Connect Gemini or OpenRouter",
            description:
              "Paste your Google AI Studio Gemini key or OpenRouter API key—both providers offer free-tier models such as Gemma 4 31B IT.",
          },
          {
            title: "Drop Your .srt File",
            description:
              "Upload or drag and drop your .srt subtitle file (or test with the 1-click sample SRT). SubtitleAI parses every cue locally.",
          },
          {
            title: "Pick Language & Start Batching",
            description:
              "Choose from 47 preset languages or enter a custom language, optionally customize the {language} prompt, and launch translation.",
          },
          {
            title: "Preview Video & Export",
            description:
              "Verify lines against a local MP4/WebM or direct CORS-enabled video URL, then export as SRT, VTT, ASS, or bilingual SRT.",
          },
        ],
        limitations: [
          "SubtitleAI processes one .srt file at a time to keep rolling context and video preview accurate; drag and drop a new file anytime to replace it.",
          "An active internet connection and your own Google Gemini or OpenRouter API key are required.",
          "Live video preview supports local video files or direct CORS-enabled HTTP/HTTPS video URLs (YouTube page links are not supported).",
        ],
        faqs: [
          {
            question: "Will translating my .srt file change the subtitle timestamps?",
            answer:
              "No. SubtitleAI translates only the dialogue text while keeping every cue's start and end timestamp aligned to the original .srt file.",
          },
          {
            question: "Can I convert my translated SRT into VTT or ASS?",
            answer:
              "Yes. Use the export format selector to download your translated or bilingual subtitles as .srt, .vtt, or .ass regardless of the uploaded format.",
          },
          {
            question: "Is there a free way to translate large SRT files?",
            answer:
              "SubtitleAI itself is free, and both Google Gemini (Gemma 4 31B IT, Gemma 4 26B A4B IT, free-tier Gemini Flash/Lite) and OpenRouter free models allow zero-cost translation within provider rate limits.",
          },
        ],
        relatedLinks: [
          {
            href: "/translate-vtt",
            label: "Translate WebVTT (.vtt)",
            description: "For HTML5 video players and online courses",
          },
          {
            href: "/translate-ass",
            label: "Translate ASS (.ass)",
            description: "SubStation Alpha dialogue translation",
          },
          {
            href: "/bilingual-subtitles",
            label: "Bilingual Subtitles",
            description: "Dual-language export & video overlay mode",
          },
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI SRT Translator",
        softwareDescription:
          "Free 100% client-side AI SRT subtitle translator using Google Gemini and OpenRouter with 3-line rolling context, 47+ languages, video preview, and bilingual export.",
        breadcrumbName: "Translate SRT",
        featureList: [
          "Parse and translate SubRip (.srt) files in the browser",
          "Preserve exact SRT timestamps and multi-line cues",
          "3-line rolling context and dynamic 15-45 cue batching",
          "Export translated or bilingual SRT, VTT, and ASS files",
          "Supports Google Gemini and OpenRouter BYOK API keys",
        ],
      },
    },
    vi: {
      metadata: {
        title: "Dịch Tệp Phụ Đề SRT Miễn Phí Bằng AI",
        description:
          "Dịch phụ đề SubRip (.srt) sang hơn 47 ngôn ngữ hoàn toàn trên trình duyệt bằng khóa API Google Gemini hoặc OpenRouter của bạn, giữ nguyên mốc thời gian, ngữ cảnh 3 dòng và xuất song ngữ.",
        ogAlt: "Dịch phụ đề SRT miễn phí với SubtitleAI",
        twitterDescription:
          "Công cụ dịch phụ đề SRT miễn phí chạy 100% trên trình duyệt với Gemini & OpenRouter. Giữ chuẩn mốc thời gian SubRip, hỗ trợ 47+ ngôn ngữ, xuất song ngữ và xem trước video.",
      },
      content: {
        badge: "Trình dịch AI cho SubRip (.srt)",
        title: "Dịch Tệp Phụ Đề SRT Trực Tuyến — Miễn Phí & Bảo Mật Trình Duyệt",
        subtitle:
          "Tải lên tệp .srt bất kỳ và dịch hội thoại sang hơn 47 ngôn ngữ ngay trên trình duyệt bằng khóa API Google Gemini hoặc OpenRouter của bạn. Mốc thời gian SubRip được giữ nguyên vẹn trong khi ngữ cảnh nối tiếp 3 dòng giúp tên nhân vật và văn phong luôn nhất quán.",
        primaryCtaLabel: "Dịch tệp SRT ngay",
        primaryCtaHref: "/vi",
        secondaryCtaLabel: "Xem hướng dẫn sử dụng",
        secondaryCtaHref: "/vi/guide",
        trustPills: [
          "100% Trình duyệt (BYOK)",
          "Gemini & OpenRouter",
          "47+ Ngôn ngữ",
          "Xuất song ngữ & Đa định dạng",
        ],
        highlightsTitle: "Tính năng nổi bật",
        highlights: [
          {
            title: "Giữ nguyên chính xác mốc thời gian SubRip",
            description:
              "Phân tích số thứ tự dòng, mốc thời gian HH:MM:SS,mmm (bao gồm cả biến thể dùng dấu chấm) và phụ đề nhiều dòng, đồng thời tự động loại bỏ ký tự UTF-8 BOM.",
          },
          {
            title: "Ngữ cảnh nối tiếp 3 dòng & Chia lô linh hoạt",
            description:
              "Tự động chia lô 15–45 dòng trên 2 luồng xử lý song song và truyền kèm 3 câu dịch liền trước để giữ nhất quán đại từ xưng hô và thuật ngữ.",
          },
          {
            title: "Riêng tư tuyệt đối với BYOK 100% phía trình duyệt",
            description:
              "Tệp .srt và khóa API Gemini hoặc OpenRouter của bạn không bao giờ đi qua máy chủ SubtitleAI. Khóa chỉ lưu trong bộ nhớ phiên trừ khi bạn chọn lưu trên trình duyệt.",
          },
          {
            title: "Xuất chuyển đổi định dạng & SRT song ngữ",
            description:
              "Xuất bản dịch ra .srt, chuyển đổi trực tiếp sang .vtt hoặc .ass, sao chép vào khay nhớ tạm hoặc tải về tệp song ngữ _bilingual_<ngôn_ngữ>.srt.",
          },
        ],
        formatDetailsTitle: "Chi tiết hỗ trợ định dạng SRT (.srt)",
        formatDetails: [
          {
            label: "Xử lý mốc thời gian",
            detail:
              "Chuẩn hóa sạch sẽ mốc thời gian SubRip HH:MM:SS,mmm và HH:MM:SS.mmm mà không làm lệch thời điểm bắt đầu hay kết thúc.",
          },
          {
            label: "Hỗ trợ nhiều dòng & BOM",
            detail:
              "Giữ nguyên phụ đề nhiều dòng trong mỗi khối và xóa ký tự UTF-8 BOM để mọi trình phát hiển thị chữ UTF-8 ổn định.",
          },
          {
            label: "Xuất chuyển đổi định dạng",
            detail:
              "Tải xuống dưới dạng .srt hoặc chuyển đổi phụ đề đã dịch/song ngữ sang WebVTT (.vtt) hay SubStation Alpha (.ass) chỉ với 1 nhấp chuột.",
          },
          {
            label: "Sửa trực tiếp & Gợi ý AI",
            detail:
              "Chỉnh sửa từng dòng SRT trực tiếp (Enter để lưu, Shift+Enter để xuống dòng) hoặc tạo 3 phương án diễn đạt từ AI (Tự nhiên, Trang trọng, Sáng tạo).",
          },
        ],
        workflowTitle: "Quy trình 4 bước",
        workflowSteps: [
          {
            title: "Kết nối Gemini hoặc OpenRouter",
            description:
              "Dán khóa API Google AI Studio Gemini hoặc OpenRouter của bạn—cả hai đều có các mô hình miễn phí như Gemma 4 31B IT.",
          },
          {
            title: "Tải lên tệp .srt của bạn",
            description:
              "Chọn hoặc kéo thả tệp phụ đề .srt (hoặc dùng thử phụ đề mẫu SRT với 1 nhấp chuột). SubtitleAI đọc toàn bộ dòng phụ đề ngay trên máy.",
          },
          {
            title: "Chọn ngôn ngữ & Chạy dịch theo lô",
            description:
              "Chọn từ 47 ngôn ngữ cài sẵn hoặc tự nhập ngôn ngữ tùy chọn, chỉnh sửa mẫu prompt {language} nếu muốn và bắt đầu dịch.",
          },
          {
            title: "Xem trước video & Xuất tệp",
            description:
              "Kiểm tra khớp thoại với tệp MP4/WebM trên máy hoặc URL video trực tiếp có CORS, rồi xuất ra SRT, VTT, ASS hoặc SRT song ngữ.",
          },
        ],
        limitationsTitle: "Lưu ý & Giới hạn quan trọng",
        limitations: [
          "SubtitleAI xử lý từng tệp .srt một để đảm bảo ngữ cảnh nối tiếp và xem trước video chính xác; bạn có thể kéo thả tệp mới bất kỳ lúc nào để thay thế.",
          "Cần có kết nối internet và khóa API Google Gemini hoặc OpenRouter của chính bạn.",
          "Tính năng xem trước video trực tiếp chỉ hỗ trợ tệp video trên máy hoặc URL HTTP/HTTPS video trực tiếp cho phép CORS (không hỗ trợ link trang YouTube).",
        ],
        faqTitle: "Câu hỏi thường gặp",
        faqs: [
          {
            question: "Dịch tệp .srt có làm thay đổi mốc thời gian phụ đề không?",
            answer:
              "Không. SubtitleAI chỉ dịch phần lời thoại và giữ nguyên mốc thời gian bắt đầu/kết thúc của từng dòng khớp với tệp .srt gốc.",
          },
          {
            question: "Tôi có thể chuyển đổi tệp SRT đã dịch sang VTT hoặc ASS không?",
            answer:
              "Có. Hãy dùng bộ chọn định dạng xuất để tải xuống phụ đề đơn ngữ hoặc song ngữ dưới dạng .srt, .vtt hoặc .ass bất kể định dạng tệp tải lên.",
          },
          {
            question: "Có cách nào dịch miễn phí các tệp SRT dài không?",
            answer:
              "Bản thân SubtitleAI hoàn toàn miễn phí, và cả Google Gemini (Gemma 4 31B IT, Gemma 4 26B A4B IT, Gemini Flash/Lite miễn phí) lẫn các mô hình miễn phí trên OpenRouter đều cho phép dịch không tốn phí trong giới hạn tốc độ của nhà cung cấp.",
          },
        ],
        relatedLinksTitle: "Định dạng & Hướng dẫn liên quan",
        relatedLinks: [
          {
            href: "/vi/translate-vtt",
            label: "Dịch WebVTT (.vtt)",
            description: "Dành cho trình phát HTML5 và khóa học trực tuyến",
          },
          {
            href: "/vi/translate-ass",
            label: "Dịch ASS (.ass)",
            description: "Dịch hội thoại SubStation Alpha (.ass)",
          },
          {
            href: "/vi/bilingual-subtitles",
            label: "Phụ đề song ngữ",
            description: "Xuất song ngữ & xem trước lớp phủ song ngữ",
          },
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI - Trình dịch phụ đề SRT",
        softwareDescription:
          "Công cụ dịch phụ đề SRT miễn phí chạy 100% trên trình duyệt với Google Gemini và OpenRouter, giữ ngữ cảnh 3 dòng, hỗ trợ 47+ ngôn ngữ, xem trước video và xuất song ngữ.",
        breadcrumbName: "Dịch SRT",
        featureList: [
          "Phân tích và dịch tệp SubRip (.srt) ngay trên trình duyệt",
          "Giữ nguyên chính xác mốc thời gian SRT và phụ đề nhiều dòng",
          "Ngữ cảnh nối tiếp 3 dòng và chia lô tự động 15–45 dòng",
          "Xuất bản dịch hoặc bản song ngữ sang SRT, VTT và ASS",
          "Hỗ trợ khóa API BYOK Google Gemini và OpenRouter",
        ],
      },
    },
  },
  vtt: {
    enPath: "/translate-vtt",
    viPath: "/vi/translate-vtt",
    en: {
      metadata: {
        title: "Translate WebVTT (.vtt) Subtitles with AI",
        description:
          "Translate WebVTT (.vtt) subtitles into 47+ languages free in your browser using Google Gemini or OpenRouter. Skips NOTE/STYLE/REGION blocks, supports MM:SS.mmm & HH:MM:SS.mmm, and exports VTT, SRT, ASS, or bilingual.",
        ogAlt: "Translate WebVTT Subtitles with SubtitleAI",
        twitterDescription:
          "Free client-side WebVTT (.vtt) AI translator powered by Gemini & OpenRouter. Skips NOTE/STYLE/REGION blocks, supports 47+ languages, and exports bilingual VTT or SRT/ASS.",
      },
      content: {
        badge: "WebVTT (.vtt) AI Translator",
        title: "Translate WebVTT (.vtt) Subtitles Online with AI",
        subtitle:
          "Translate HTML5 video captions, online course transcripts, and WebVTT (.vtt) files into 47+ languages 100% inside your browser using your own Gemini or OpenRouter API key.",
        primaryCtaLabel: "Translate VTT Now",
        highlights: [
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
        ],
        formatDetailsTitle: "WebVTT (.vtt) Format Support Details",
        formatDetails: [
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
        ],
        workflowSteps: [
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
        ],
        limitations: [
          "SubtitleAI processes one .vtt file at a time; inline cue positioning settings on timestamp lines are not preserved in exported cues.",
          "NOTE, STYLE, and REGION blocks are skipped on import and are not re-emitted in exported .vtt files.",
          "Requires an internet connection and your own Gemini or OpenRouter API key; video preview requires a local file or direct CORS-enabled URL (no YouTube links).",
        ],
        faqs: [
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
        ],
        relatedLinks: [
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
        ],
      },
      jsonLd: {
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
      },
    },
    vi: {
      metadata: {
        title: "Dịch Phụ Đề WebVTT (.vtt) Miễn Phí Bằng AI",
        description:
          "Dịch phụ đề WebVTT (.vtt) sang hơn 47 ngôn ngữ miễn phí trên trình duyệt với Google Gemini hoặc OpenRouter. Tự động bỏ qua khối NOTE/STYLE/REGION, hỗ trợ MM:SS.mmm & HH:MM:SS.mmm, xuất VTT, SRT, ASS hoặc song ngữ.",
        ogAlt: "Dịch phụ đề WebVTT với SubtitleAI",
        twitterDescription:
          "Công cụ dịch phụ đề WebVTT (.vtt) chạy 100% trên trình duyệt với Gemini & OpenRouter. Bỏ qua khối NOTE/STYLE/REGION, hỗ trợ 47+ ngôn ngữ và xuất VTT song ngữ hoặc SRT/ASS.",
      },
      content: {
        badge: "Trình dịch AI cho WebVTT (.vtt)",
        title: "Dịch Phụ Đề WebVTT (.vtt) Trực Tuyến Bằng AI",
        subtitle:
          "Dịch phụ đề video HTML5, bài giảng trực tuyến và tệp WebVTT (.vtt) sang hơn 47 ngôn ngữ hoàn toàn trên trình duyệt bằng khóa API Gemini hoặc OpenRouter của chính bạn.",
        primaryCtaLabel: "Dịch tệp VTT ngay",
        primaryCtaHref: "/vi",
        secondaryCtaLabel: "Xem hướng dẫn sử dụng",
        secondaryCtaHref: "/vi/guide",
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
            href: "/vi/translate-srt",
            label: "Dịch SRT (.srt)",
            description: "Dịch và chuyển đổi phụ đề SubRip",
          },
          {
            href: "/vi/translate-ass",
            label: "Dịch ASS (.ass)",
            description: "Dịch hội thoại SubStation Alpha (.ass)",
          },
          {
            href: "/vi/bilingual-subtitles",
            label: "Phụ đề song ngữ",
            description: "Xuất song ngữ WebVTT, SRT & ASS",
          },
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI - Trình dịch phụ đề WebVTT",
        softwareDescription:
          "Công cụ dịch phụ đề WebVTT (.vtt) miễn phí 100% trên trình duyệt bằng Google Gemini và OpenRouter, tự động bỏ qua NOTE/STYLE, hỗ trợ 47+ ngôn ngữ và xuất song ngữ.",
        breadcrumbName: "Dịch VTT",
        featureList: [
          "Phân tích phần đầu WebVTT (.vtt) và bỏ qua khối NOTE, STYLE, REGION",
          "Hỗ trợ cả mốc thời gian HH:MM:SS.mmm và MM:SS.mmm của VTT",
          "Ngữ cảnh nối tiếp 3 dòng với Google Gemini và OpenRouter",
          "Xem trước video HTML5 trực tiếp và xuất VTT song ngữ",
          "Xuất chuyển đổi qua lại giữa VTT, SRT và ASS",
        ],
      },
    },
  },
  ass: {
    enPath: "/translate-ass",
    viPath: "/vi/translate-ass",
    en: {
      metadata: {
        title: "Translate ASS / SSA Subtitles with AI",
        description:
          "Translate SubStation Alpha (.ass) subtitles into 47+ languages free in your browser with Google Gemini or OpenRouter. Parses [Events] Dialogue lines, strips {...} override tags for clean translation, and exports ASS, SRT, or VTT.",
        ogAlt: "Translate ASS Subtitles with SubtitleAI",
        twitterDescription:
          "Free client-side ASS (.ass) subtitle translator using Gemini & OpenRouter. Extracts [Events] dialogue, strips {...} override tags cleanly, and exports ASS, SRT, VTT, or bilingual.",
      },
      content: {
        badge: "SubStation Alpha (.ass) AI Translator",
        title: "Translate ASS Subtitles Online — Clean Dialogue Parsing",
        subtitle:
          "Translate .ass subtitle files into 47+ languages 100% in your browser with your own Google Gemini or OpenRouter API key. SubtitleAI extracts [Events] Dialogue cues, strips inline {...} override tags for clean AI translation, and lets you export ASS, SRT, VTT, or bilingual subtitles.",
        primaryCtaLabel: "Translate ASS Now",
        highlights: [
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
        ],
        formatDetailsTitle: "ASS (.ass) Format Support Details",
        formatDetails: [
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
        ],
        workflowSteps: [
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
        ],
        limitations: [
          "Inline {...} ASS override tags (such as custom animations, karaoke timing, colors, or \\pos positioning) are stripped on import and are not preserved in exported .ass files; exported .ass files use a standard Default style.",
          "Processes one .ass file at a time; requires your own Google Gemini or OpenRouter API key and an internet connection.",
          "Live video preview uses WebVTT overlays on local files or direct CORS-enabled video URLs (YouTube page links are not supported).",
        ],
        faqs: [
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
        ],
        relatedLinks: [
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
        ],
      },
      jsonLd: {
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
      },
    },
    vi: {
      metadata: {
        title: "Dịch Phụ Đề ASS / SSA Miễn Phí Bằng AI",
        description:
          "Dịch phụ đề SubStation Alpha (.ass) sang hơn 47 ngôn ngữ miễn phí trên trình duyệt với Google Gemini hoặc OpenRouter. Tách dòng Dialogue trong [Events], làm sạch thẻ {...} để dịch chuẩn xác và xuất ASS, SRT hoặc VTT.",
        ogAlt: "Dịch phụ đề ASS với SubtitleAI",
        twitterDescription:
          "Trình dịch phụ đề ASS (.ass) chạy 100% trên trình duyệt bằng Gemini & OpenRouter. Trích xuất hội thoại [Events], lọc thẻ {...} sạch sẽ và xuất ASS, SRT, VTT hoặc song ngữ.",
      },
      content: {
        badge: "Trình dịch AI cho SubStation Alpha (.ass)",
        title: "Dịch Phụ Đề ASS Trực Tuyến — Tách Hội Thoại Sạch Sẽ",
        subtitle:
          "Dịch tệp phụ đề .ass sang hơn 47 ngôn ngữ 100% trên trình duyệt bằng khóa API Google Gemini hoặc OpenRouter của bạn. SubtitleAI trích xuất các dòng Dialogue trong [Events], loại bỏ thẻ định dạng nội dòng {...} để AI dịch chuẩn xác và cho phép xuất ASS, SRT, VTT hoặc phụ đề song ngữ.",
        primaryCtaLabel: "Dịch tệp ASS ngay",
        primaryCtaHref: "/vi",
        secondaryCtaLabel: "Xem hướng dẫn sử dụng",
        secondaryCtaHref: "/vi/guide",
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
            href: "/vi/translate-srt",
            label: "Dịch SRT (.srt)",
            description: "Dịch phụ đề SubRip tiêu chuẩn",
          },
          {
            href: "/vi/translate-vtt",
            label: "Dịch WebVTT (.vtt)",
            description: "Dịch phụ đề HTML5 & khóa học",
          },
          {
            href: "/vi/bilingual-subtitles",
            label: "Phụ đề song ngữ",
            description: "Xuất song ngữ cho việc học & đối chiếu",
          },
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI - Trình dịch phụ đề ASS",
        softwareDescription:
          "Công cụ dịch phụ đề ASS (.ass) miễn phí 100% trên trình duyệt bằng Google Gemini và OpenRouter. Trích xuất các dòng Dialogue trong [Events], làm sạch thẻ {...} và xuất ASS, SRT, VTT hoặc song ngữ.",
        breadcrumbName: "Dịch ASS",
        featureList: [
          "Tách các dòng Dialogue trong [Events] từ tệp phụ đề .ass",
          "Loại bỏ thẻ ghi đè {...} nội dòng và chuyển đổi ngắt dòng \\N",
          "Ngữ cảnh nối tiếp 3 dòng và prompt tùy chỉnh cho anime & phim ảnh",
          "Xuất tệp ASS v4.00+ sạch, SRT, VTT hoặc phụ đề song ngữ",
          "BYOK 100% trình duyệt với Google Gemini và OpenRouter",
        ],
      },
    },
  },
  bilingual: {
    enPath: "/bilingual-subtitles",
    viPath: "/vi/bilingual-subtitles",
    en: {
      metadata: {
        title: "Bilingual Subtitle Generator (SRT, VTT, ASS)",
        description:
          "Create dual-language bilingual subtitles in SRT, VTT, and ASS formats 100% free in your browser using Google Gemini or OpenRouter AI, with live bilingual video preview and 47+ languages.",
        ogAlt: "SubtitleAI Bilingual Subtitle Generator",
        twitterDescription:
          "Generate dual-language SRT, VTT, and ASS subtitles in 47+ languages 100% client-side with Gemini & OpenRouter, live bilingual video preview, and 3-style AI Suggestions.",
      },
      content: {
        badge: "Dual-Language Subtitle Export & Preview",
        title: "Create Bilingual Subtitles Free with AI (SRT, VTT, ASS)",
        subtitle:
          "Translate any SRT, VTT, or ASS file into 47+ languages and export both original and translated text together—ideal for language learners, translators, and dual-language video review.",
        primaryCtaLabel: "Create Bilingual Subtitles",
        highlights: [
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
        ],
        formatDetailsTitle: "Bilingual Output Across Supported Formats",
        formatDetails: [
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
        ],
        workflowSteps: [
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
        ],
        limitations: [
          "SubtitleAI processes one subtitle file at a time; bilingual export pairs original and translated lines sequentially in standard text (ASS {...} override tags from source files are stripped on import).",
          "Requires your own Google Gemini or OpenRouter API key and an active internet connection.",
          "Live video preview supports local video files or direct CORS-enabled HTTP/HTTPS video URLs (YouTube URLs are not supported).",
        ],
        faqs: [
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
        ],
        relatedLinks: [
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
        ],
      },
      jsonLd: {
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
      },
    },
    vi: {
      metadata: {
        title: "Tạo Phụ Đề Song Ngữ Miễn Phí (SRT, VTT, ASS)",
        description:
          "Tạo phụ đề song ngữ hai ngôn ngữ ở định dạng SRT, VTT và ASS miễn phí 100% trên trình duyệt với Google Gemini hoặc OpenRouter AI, hỗ trợ xem trước video song ngữ và hơn 47 ngôn ngữ.",
        ogAlt: "Công cụ tạo phụ đề song ngữ SubtitleAI",
        twitterDescription:
          "Tạo phụ đề song ngữ SRT, VTT và ASS cho hơn 47 ngôn ngữ chạy 100% trên trình duyệt với Gemini & OpenRouter, xem trước video song ngữ và Gợi ý AI 3 sắc thái.",
      },
      content: {
        badge: "Xuất & Xem trước phụ đề hai ngôn ngữ",
        title: "Tạo Phụ Đề Song Ngữ Miễn Phí Bằng AI (SRT, VTT, ASS)",
        subtitle:
          "Dịch bất kỳ tệp SRT, VTT hoặc ASS nào sang hơn 47 ngôn ngữ và xuất cả câu gốc lẫn bản dịch trong cùng một tệp—lý tưởng cho người học ngoại ngữ, dịch giả và kiểm duyệt video song ngữ.",
        primaryCtaLabel: "Tạo phụ đề song ngữ ngay",
        primaryCtaHref: "/vi",
        secondaryCtaLabel: "Xem hướng dẫn sử dụng",
        secondaryCtaHref: "/vi/guide",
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
            href: "/vi/translate-srt",
            label: "Dịch SRT (.srt)",
            description: "Dịch phụ đề SubRip & giữ nguyên mốc thời gian",
          },
          {
            href: "/vi/translate-vtt",
            label: "Dịch WebVTT (.vtt)",
            description: "Dịch phụ đề HTML5 & khóa học trực tuyến",
          },
          {
            href: "/vi/translate-ass",
            label: "Dịch ASS (.ass)",
            description: "Dịch hội thoại SubStation Alpha (.ass)",
          },
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI - Trình tạo phụ đề song ngữ",
        softwareDescription:
          "Công cụ tạo phụ đề song ngữ miễn phí 100% trên trình duyệt cho SRT, VTT và ASS bằng Google Gemini và OpenRouter, hỗ trợ xem trước video song ngữ và hơn 47 ngôn ngữ.",
        breadcrumbName: "Phụ đề song ngữ",
        featureList: [
          "Xuất phụ đề song ngữ hai ngôn ngữ SRT, VTT và ASS",
          "Xem trước video trực tiếp ở chế độ Song ngữ, Bản dịch và Nguyên bản",
          "47+ ngôn ngữ đích cài sẵn và prompt {language} tùy chỉnh",
          "Ngữ cảnh nối tiếp 3 dòng và 3 sắc thái Gợi ý AI",
          "Riêng tư BYOK 100% trên trình duyệt với Gemini và OpenRouter",
        ],
      },
    },
  },
};

export function getFormatPageMetadata(id: FormatPageId, locale: Locale): Metadata {
  const entry = FORMAT_PAGES[id];
  const localized = entry[locale];
  const selfPath = locale === "vi" ? entry.viPath : entry.enPath;

  return {
    title: localized.metadata.title,
    description: localized.metadata.description,
    alternates: {
      canonical: selfPath,
      languages: {
        en: entry.enPath,
        vi: entry.viPath,
        "x-default": entry.enPath,
      },
    },
    openGraph: {
      title: `${localized.metadata.title} | SubtitleAI`,
      description: localized.metadata.description,
      url: selfPath,
      siteName: "SubtitleAI",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: localized.metadata.ogAlt,
        },
      ],
      locale: locale === "vi" ? "vi_VN" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${localized.metadata.title} | SubtitleAI`,
      description: localized.metadata.twitterDescription,
      images: ["/og-image.jpg"],
    },
  };
}

export function getFormatPageProps(
  id: FormatPageId,
  locale: Locale
): FormatLandingPageProps {
  const entry = FORMAT_PAGES[id];
  const localized = entry[locale];
  const selfPath = locale === "vi" ? entry.viPath : entry.enPath;

  return {
    lang: locale,
    defaultLocale: locale,
    ...localized.content,
    jsonLd: {
      path: selfPath,
      softwareName: localized.jsonLd.softwareName,
      softwareDescription: localized.jsonLd.softwareDescription,
      breadcrumbName: localized.jsonLd.breadcrumbName,
      homeLabel: locale === "vi" ? "Trang chủ" : "Home",
      homePath: locale === "vi" ? "/vi" : "/",
      inLanguage: locale,
      featureList: localized.jsonLd.featureList,
    },
  };
}
