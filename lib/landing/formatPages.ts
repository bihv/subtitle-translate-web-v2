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
    keywords: string[];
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
          "Explore SubtitleAI features: 100% client-side BYOK translation with 7 Google Gemini models & OpenRouter, 3-line rolling context, 15–45 cue dynamic batching, live Video Preview, and bilingual export.",
        ogAlt: "SubtitleAI Features Overview",
        twitterDescription:
          "100% browser-based AI subtitle translator using your own Gemini or OpenRouter API key. Supports SRT, VTT & ASS, 47+ languages, 3-line rolling context, bilingual export, and live video preview.",
        keywords: [
          "free ai subtitle translator",
          "online subtitle translator",
          "gemini subtitle translator",
          "openrouter subtitle translator",
          "bilingual subtitle export",
          "live video subtitle preview",
        ],
      },
      content: {
        badge: "Client-Side AI Subtitle Studio",
        title:
          "SubtitleAI Features — Free, Private & Context-Aware Subtitle Translation",
        subtitle:
          "Translate SRT, WebVTT, and ASS subtitle files into 47+ languages 100% inside your browser using your own Google Gemini or OpenRouter API key. Keep dialogue cohesive with 3-line rolling context, preview cues over live video, and export monolingual or bilingual tracks in one click.",
        primaryCtaLabel: "Open Translator",
        primaryCtaHref: "/",
        secondaryCtaLabel: "Read User Guide",
        secondaryCtaHref: "/guide",
        trustPills: [
          "100% Client-Side BYOK",
          "7 Gemini & OpenRouter Models",
          "3-Line Rolling Context",
          "15–45 Cue Dynamic Batching",
        ],
        highlightsTitle: "Core Capabilities",
        highlights: [
          {
            title: "100% Client-Side BYOK Privacy",
            description:
              "Bring your own Google Gemini key (7 built-in models: Gemma 4 31B IT, Gemma 4 26B A4B IT, Gemini 3.8 Flash, Gemini 3.1 Flash-Lite, and Gemini 4 Hydrogen/Neon/Carbon) or OpenRouter key. Files go straight from your browser to the provider, and keys stay in session memory unless you opt in to browser storage.",
          },
          {
            title: "3-Line Rolling Context & 15–45 Dynamic Batching",
            description:
              "Automatically sizes batches from 15 to 45 cues across 2 concurrent workers, feeds the previous 3 translated lines forward for consistent names and pronouns, applies HTTP 429 exponential backoff, and estimates token cost before you run.",
          },
          {
            title: "SRT, VTT & ASS Import with Cross & Bilingual Export",
            description:
              "Drop .srt, .vtt, or .ass files (with automatic UTF-8 BOM stripping and ASS {...} tag cleaning), convert between formats on download, copy to clipboard, or export dual-language _bilingual_<language>.<ext> tracks.",
          },
          {
            title: "Live Video Preview, Split View & Click-to-Seek",
            description:
              "Pair a local MP4/WebM file or CORS-enabled video URL inside Video Preview or desktop Split View. Switch overlays between Translated, Bilingual, and Original, click any cue row to seek, or polish lines with 3-style AI Suggestions.",
          },
        ],
        formatDetailsTitle: "Workspace Architecture & Model Controls",
        formatDetails: [
          {
            label: "Provider & Model Lineup",
            detail:
              "Supports 7 Google AI Studio models (including free-tier Gemma 4 31B IT and Gemma 4 26B A4B IT) plus live OpenRouter model discovery with free :free community fallbacks.",
          },
          {
            label: "Token & Cost Estimator",
            detail:
              "Calculates projected input/output tokens and USD cost using the exact same dynamic batch size (15–45 cues) before starting translation.",
          },
          {
            label: "Inline Edit & AI Suggestions",
            detail:
              "Edit any row inline (Enter to save, Shift+Enter for newline), retry failed cues individually, or request Natural / Everyday, Formal / Academic, and Creative / Expressive rewrites.",
          },
          {
            label: "47+ Languages & Prompt Vars",
            detail:
              "Pick from 47 preset target languages or type a custom language, and tailor the {language} prompt template for genre tone or domain terminology.",
          },
        ],
        comparisonSection: {
          title: "SubtitleAI vs. Cloud SaaS Tools vs. Raw AI Chat",
          rows: [
            {
              label: "Privacy & File Handling",
              summary:
                "SubtitleAI processes files locally in your browser and sends requests straight to Gemini or OpenRouter. Cloud SaaS translators upload your scripts to third-party servers.",
            },
            {
              label: "Pricing & Rate Limits",
              summary:
                "Zero SubtitleAI subscription or per-minute markup—use free-tier Gemma/Gemini or OpenRouter :free keys, or pay standard API token rates directly to your provider.",
            },
            {
              label: "Timestamps & Cue Alignment",
              summary:
                "Unlike copy-pasting chunks into raw AI chat (which often merges cues or drifts timestamps), SubtitleAI indexes every cue in JSON batches and enforces exact length validation.",
            },
            {
              label: "Video Review & Cross-Export",
              summary:
                "Built-in Video Preview, Split View, and cross-format export (.srt, .vtt, .ass, or bilingual) eliminate manual post-processing scripts.",
            },
          ],
        },
        workflowTitle: "4-Step Subtitle Translation Workflow",
        workflowSteps: [
          {
            title: "Connect Gemini or OpenRouter",
            description:
              "Paste your Google AI Studio Gemini key or OpenRouter API key in the Provider Setup Bar—no SubtitleAI account required.",
          },
          {
            title: "Drop Your SRT, VTT, or ASS File",
            description:
              "Upload or drag and drop a subtitle file (or load the 1-click Sample SRT). SubtitleAI parses every cue locally in your browser.",
          },
          {
            title: "Pick Language & Launch Batching",
            description:
              "Select from 47+ languages, customize the {language} prompt if needed, review pre-run token estimates, and monitor live progress.",
          },
          {
            title: "Preview Video, Refine & Export",
            description:
              "Verify timing with click-to-seek Video Preview, polish lines via inline edit or 3-style AI Suggestions, and export SRT, VTT, ASS, or bilingual.",
          },
        ],
        limitationsTitle: "Honest Limitations & Boundaries",
        limitations: [
          "SubtitleAI processes one subtitle file at a time so rolling context and video preview remain synchronized; drop a new file anytime to replace the workspace.",
          "Inline ASS {...} override tags (karaoke, animations, \\pos coordinates) and WebVTT NOTE/STYLE/REGION blocks are stripped on import; exported ASS uses a standard Default style.",
          "Requires an active internet connection and your own Gemini or OpenRouter API key. Video Preview supports local video files or direct CORS-enabled URLs (YouTube page links are not supported).",
        ],
        faqTitle: "Frequently Asked Questions",
        faqs: [
          {
            question: "Is SubtitleAI free and private?",
            answer:
              "Yes. SubtitleAI has no sign-up or subscription fee and runs 100% client-side. Your subtitle files and API keys never pass through a SubtitleAI server—requests go straight to Google Gemini or OpenRouter, both of which offer free-tier models.",
          },
          {
            question: "Can I translate one format and export to another or bilingual?",
            answer:
              "Yes. You can import .srt, .vtt, or .ass and download translated or dual-language _bilingual_<language> output in any of those three formats.",
          },
          {
            question: "Why can't I paste a YouTube link into Video Preview?",
            answer:
              "Browsers can only render local WebVTT tracks directly over a local video file (MP4/WebM) or a direct CORS-enabled HTTP/HTTPS video stream URL. Download the subtitle file first and pair it with a local video file or CORS-enabled URL to preview.",
          },
        ],
        relatedLinksTitle: "Explore Format Guides & Specialized Workflows",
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
            description: "SubRip timing normalization & NLE editor workflows",
          },
          {
            href: "/translate-vtt",
            label: "Translate WebVTT (.vtt)",
            description: "HTML5 <track>, LMS courses & NOTE/STYLE parsing",
          },
          {
            href: "/translate-ass",
            label: "Translate ASS (.ass)",
            description: "Anime fansubbing, [Events] parsing & Aegisub notes",
          },
          {
            href: "/bilingual-subtitles",
            label: "Bilingual Subtitles",
            description: "Dual-language immersion, shadowing & Split View",
          },
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI - Free AI Subtitle Translator",
        softwareDescription:
          "Free 100% client-side AI subtitle translator for SRT, VTT, and ASS using Google Gemini and OpenRouter (BYOK) with 3-line rolling context, 47+ languages, bilingual export, and live video preview.",
        breadcrumbName: "Features",
        featureList: [
          "100% client-side BYOK privacy with 7 Google Gemini models and OpenRouter",
          "3-line rolling context and dynamic 15-45 cue batching",
          "SRT, VTT, and ASS import with cross-format and bilingual export",
          "47+ preset languages and customizable {language} prompts",
          "Live video preview, Split View, and 3-style AI Suggestions",
        ],
      },
    },
    vi: {
      metadata: {
        title: "Tính năng — Trình Dịch Phụ Đề AI Miễn Phí",
        description:
          "Khám phá tính năng SubtitleAI: dịch phụ đề SRT, VTT và ASS 100% trên trình duyệt với 7 mô hình Google Gemini & OpenRouter (BYOK), ngữ cảnh 3 dòng, chia lô 15–45 dòng, xem trước video và xuất song ngữ.",
        ogAlt: "Tổng quan tính năng SubtitleAI - Công cụ dịch phụ đề AI miễn phí",
        twitterDescription:
          "Trình dịch phụ đề SRT, VTT, ASS sang 47+ ngôn ngữ chạy 100% trên trình duyệt với Gemini & OpenRouter, ngữ cảnh 3 dòng, xuất song ngữ và xem trước video trực tiếp.",
        keywords: [
          "tính năng dịch phụ đề ai",
          "dịch phụ đề online miễn phí",
          "dịch phụ đề bằng gemini",
          "dịch phụ đề bằng openrouter",
          "xuất phụ đề song ngữ",
        ],
      },
      content: {
        badge: "Công cụ dịch phụ đề AI phía trình duyệt",
        title:
          "Tính năng SubtitleAI — Dịch Phụ Đề Miễn Phí, Riêng Tư & Chuẩn Ngữ Cảnh",
        subtitle:
          "Dịch tệp SRT, WebVTT và ASS sang Tiếng Việt hoặc hơn 47 ngôn ngữ 100% ngay trên trình duyệt bằng khóa API Google Gemini hoặc OpenRouter của chính bạn. Giữ mạch hội thoại với ngữ cảnh 3 dòng, xem trước video trực tiếp và xuất bản đơn ngữ hoặc song ngữ chỉ với 1 nhấp chuột.",
        primaryCtaLabel: "Mở công cụ dịch ngay",
        primaryCtaHref: "/vi",
        secondaryCtaLabel: "Xem hướng dẫn chi tiết",
        secondaryCtaHref: "/vi/guide",
        trustPills: [
          "100% Trình duyệt (BYOK)",
          "7 Mô hình Gemini & OpenRouter",
          "Ngữ cảnh nối tiếp 3 dòng",
          "Chia lô 15–45 dòng",
        ],
        highlightsTitle: "Tính năng nổi bật của SubtitleAI",
        highlights: [
          {
            title: "Riêng tư tuyệt đối với kiến trúc BYOK 100% trình duyệt",
            description:
              "Tự dùng khóa API Google Gemini (tích hợp sẵn 7 mô hình: Gemma 4 31B IT, Gemma 4 26B A4B IT, Gemini 3.8 Flash, Gemini 3.1 Flash-Lite và Gemini 4 Hydrogen/Neon/Carbon) hoặc OpenRouter. Tệp gửi thẳng tới nhà cung cấp AI và khóa chỉ lưu trong phiên trừ khi bạn chọn lưu trên trình duyệt.",
          },
          {
            title: "Ngữ cảnh nối tiếp 3 dòng & Chia lô 15–45 dòng thông minh",
            description:
              "Tự động chọn kích thước lô 15–45 dòng trên 2 luồng song song, truyền kèm 3 câu dịch liền trước để giữ nhất quán đại từ xưng hô và tên riêng, tự động giãn cách HTTP 429 và ước tính token/chi phí trước khi chạy.",
          },
          {
            title: "Nhập SRT, VTT, ASS & Xuất chuyển đổi song ngữ",
            description:
              "Hỗ trợ .srt, .vtt và .ass (tự xóa UTF-8 BOM và lọc thẻ {...} của ASS), chuyển đổi qua lại giữa 3 định dạng khi tải về, sao chép nhanh hoặc xuất tệp song ngữ _bilingual_<ngôn_ngữ>.<đuôi>.",
          },
          {
            title: "Xem trước video, Chia đôi màn hình & Nhấp để tua",
            description:
              "Mở tệp MP4/WebM từ máy hoặc URL video hỗ trợ CORS trong Xem trước video hoặc Chia đôi màn hình. Đổi lớp phủ Bản dịch / Song ngữ / Nguyên bản, nhấp từng dòng để tua video và tinh chỉnh bằng Gợi ý AI 3 sắc thái.",
          },
        ],
        formatDetailsTitle: "Kiến trúc không gian làm việc & Điều khiển mô hình",
        formatDetails: [
          {
            label: "Danh sách mô hình AI",
            detail:
              "Hỗ trợ 7 mô hình Google AI Studio (gồm Gemma 4 31B IT và Gemma 4 26B A4B IT miễn phí) cùng danh mục OpenRouter trực tiếp kèm các mô hình :free dự phòng.",
          },
          {
            label: "Ước tính token & chi phí",
            detail:
              "Tính trước tổng token đầu vào/đầu ra và chi phí USD dựa trên đúng thuật toán chia lô 15–45 dòng trước khi bạn bấm dịch.",
          },
          {
            label: "Sửa trực tiếp & Gợi ý AI",
            detail:
              "Chỉnh từng dòng trực tiếp (Enter để lưu, Shift+Enter xuống dòng), dịch lại từng dòng lỗi hoặc gọi 3 sắc thái Gợi ý AI: Tự nhiên, Trang trọng, Sáng tạo.",
          },
          {
            label: "47+ ngôn ngữ & Biến {language}",
            detail:
              "Chọn từ 47 ngôn ngữ cài sẵn hoặc tự nhập ngôn ngữ đích bất kỳ, đồng thời tùy chỉnh prompt chứa {language} cho từng thể loại phim hoặc tài liệu.",
          },
        ],
        comparisonSection: {
          title: "So sánh SubtitleAI với Công cụ SaaS & Dán vào Chat AI thô",
          rows: [
            {
              label: "Quyền riêng tư & Tải tệp",
              summary:
                "SubtitleAI xử lý tệp ngay trên trình duyệt và gọi thẳng tới Gemini hoặc OpenRouter. Công cụ SaaS đám mây tải kịch bản của bạn lên máy chủ bên thứ ba.",
            },
            {
              label: "Chi phí & Giới hạn",
              summary:
                "Không phí thuê bao hay phụ thu mỗi phút—dùng miễn phí với Gemma/Gemini gói free hoặc mô hình :free trên OpenRouter, hoặc trả đúng giá token gốc cho nhà cung cấp.",
            },
            {
              label: "Khớp mốc thời gian & Số dòng",
              summary:
                "Khác với việc dán từng đoạn vào chat AI dễ bị gộp dòng hoặc lệch timestamp, SubtitleAI đánh chỉ mục JSON từng câu và kiểm tra chặt số lượng dòng trả về.",
            },
            {
              label: "Kiểm duyệt video & Xuất đa định dạng",
              summary:
                "Tích hợp sẵn Xem trước video, Chia đôi màn hình và xuất chuyển đổi .srt, .vtt, .ass hoặc song ngữ mà không cần script hậu kỳ.",
            },
          ],
        },
        workflowTitle: "Quy trình dịch phụ đề 4 bước",
        workflowSteps: [
          {
            title: "Kết nối Gemini hoặc OpenRouter",
            description:
              "Dán khóa API miễn phí từ Google AI Studio (Gemini / Gemma 4) hoặc OpenRouter vào Thanh cấu hình nhà cung cấp—không cần đăng ký tài khoản.",
          },
          {
            title: "Tải lên tệp SRT, VTT hoặc ASS",
            description:
              "Kéo thả tệp phụ đề của bạn (hoặc bấm Thử phụ đề mẫu .srt để kiểm tra ngay trong 1 nhấp chuột).",
          },
          {
            title: "Chọn ngôn ngữ & Bắt đầu dịch",
            description:
              "Chọn Tiếng Việt hoặc ngôn ngữ đích bất kỳ, xem ước tính token/chi phí trước khi chạy và theo dõi tiến độ từng lô.",
          },
          {
            title: "Tinh chỉnh, xem thử & Xuất tệp",
            description:
              "Kiểm tra khớp thoại với video qua Chia đôi màn hình, sửa nhanh bằng Gợi ý AI 3 sắc thái và xuất bản dịch đơn ngữ hoặc song ngữ.",
          },
        ],
        limitationsTitle: "Lưu ý minh bạch khi sử dụng",
        limitations: [
          "SubtitleAI xử lý từng tệp phụ đề một để giữ ngữ cảnh nối tiếp và xem trước video chính xác; kéo thả tệp mới bất kỳ lúc nào để thay thế.",
          "Các thẻ định dạng nội dòng {...} của ASS (karaoke, hiệu ứng, tọa độ \\pos) và khối NOTE/STYLE/REGION của WebVTT được bỏ qua khi nhập; tệp .ass xuất ra dùng style Default.",
          "Cần kết nối internet và khóa API Google Gemini hoặc OpenRouter của bạn. Xem trước video hỗ trợ tệp trên máy hoặc URL video trực tiếp có CORS (không hỗ trợ link YouTube).",
        ],
        faqTitle: "Câu hỏi thường gặp",
        faqs: [
          {
            question: "SubtitleAI có miễn phí và bảo mật tệp phụ đề không?",
            answer:
              "Có. SubtitleAI hoàn toàn miễn phí, không cần tạo tài khoản và chạy 100% trên trình duyệt. Phụ đề và khóa API không qua máy chủ SubtitleAI mà gửi thẳng tới Google Gemini hoặc OpenRouter; cả hai đều có mô hình miễn phí.",
          },
          {
            question: "Tôi có thể chuyển đổi định dạng hoặc xuất song ngữ Anh – Việt không?",
            answer:
              "Có. Bạn có thể nhập .srt, .vtt hoặc .ass rồi tải xuống bản dịch đơn ngữ hoặc song ngữ _bilingual_<ngôn_ngữ> ở bất kỳ định dạng nào trong 3 định dạng trên.",
          },
          {
            question: "Vì sao không dán được link YouTube vào khung xem trước video?",
            answer:
              "Trình duyệt chỉ phát trực tiếp được lớp phủ WebVTT trên tệp video nội bộ (MP4/WebM) hoặc URL video HTTP/HTTPS cho phép CORS. Hãy tải tệp phụ đề về trước và ghép với tệp video trên máy để xem trước.",
          },
        ],
        relatedLinksTitle: "Khám phá thêm trang chuyên sâu theo định dạng",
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
            description: "Chuẩn hóa mốc thời gian SubRip & quy trình dựng phim",
          },
          {
            href: "/vi/translate-vtt",
            label: "Dịch tệp WebVTT",
            description: "HTML5 <track>, bài giảng LMS & lọc khối NOTE/STYLE",
          },
          {
            href: "/vi/translate-ass",
            label: "Dịch tệp ASS",
            description: "Dịch anime/phim bộ, tách [Events] & so sánh Aegisub",
          },
          {
            href: "/vi/bilingual-subtitles",
            label: "Tạo phụ đề song ngữ",
            description: "Học ngoại ngữ, shadowing & Chia đôi màn hình",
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
          "Hỗ trợ 7 mô hình Google Gemini và OpenRouter (BYOK)",
          "Ngữ cảnh nối tiếp 3 dòng và chia lô 15–45 dòng",
          "Xuất phụ đề đơn ngữ, song ngữ và chuyển đổi định dạng",
          "Xem trước video trực tiếp, Chia đôi màn hình và Gợi ý AI",
        ],
      },
    },
  },

  srt: {
    enPath: "/translate-srt",
    viPath: "/vi/translate-srt",
    en: {
      metadata: {
        title: "Translate SRT Files Free — SubRip Parser & NLE Workflows",
        description:
          "Translate SubRip (.srt) files in your browser while normalizing dot timestamps, recovering missing cue IDs, stripping UTF-8 BOMs, and exporting clean .srt for YouTube Studio, CapCut, and Premiere Pro.",
        ogAlt: "Translate SRT Subtitles with SubtitleAI",
        twitterDescription:
          "SubRip (.srt) AI translator for YouTube, CapCut, and Premiere Pro. Normalizes H:MM:SS.mmm timings, recovers missing cue numbers, strips UTF-8 BOM, and exports clean or bilingual SRT.",
        keywords: [
          "srt translator",
          "ai srt translator",
          "srt translator ai free",
          "gemini srt translator",
          "translate srt file",
          "free srt translator",
        ],
      },
      content: {
        badge: "SubRip (.srt) Engineering & NLE Guide",
        title:
          "Translate SRT Files — Built for YouTube, CapCut & Premiere Pro",
        subtitle:
          "Real-world .srt files from auto-captioners and video editors often arrive with UTF-8 BOM headers, dot-separated milliseconds, or missing cue numbers. SubtitleAI normalizes every SubRip block locally before translating dialogue with 3-line rolling context.",
        primaryCtaLabel: "Translate SRT Now",
        primaryCtaHref: "/",
        secondaryCtaLabel: "Read User Guide",
        secondaryCtaHref: "/guide",
        trustPills: [
          "HH:MM:SS,mmm Normalization",
          "Auto Cue ID Recovery",
          "UTF-8 BOM Stripping",
          "YouTube / CapCut / Premiere Ready",
        ],
        highlightsTitle: "How SubtitleAI Handles Real-World .srt Files",
        highlights: [
          {
            title: "Timestamp & Separator Normalization",
            description:
              "Accepts single-digit hours (0:00:01.500) and dot-separated milliseconds exported by web tools, then normalizes every cue to strict HH:MM:SS,mmm SubRip format.",
          },
          {
            title: "Missing Cue ID Recovery",
            description:
              "If a block omits its numeric index line, the SubRip parser assigns sequential fallback IDs automatically without dropping dialogue or shifting timing offsets.",
          },
          {
            title: "UTF-8 BOM & Multi-Line Safety",
            description:
              "Strips leading UTF-8 BOM bytes (0xFEFF) on import and keeps intentional multi-line speaker turns inside the same cue block intact across export.",
          },
          {
            title: "One-Click NLE & Bilingual Export",
            description:
              "Download clean <filename>_<language>.srt for YouTube Studio, CapCut, or Premiere Pro, export dual-language _bilingual_<language>.srt, or cross-convert to .vtt / .ass.",
          },
        ],
        codeSample: {
          title: "Real SubRip (.srt) Normalization & Translation Example",
          subtitle:
            "How SubtitleAI's SubRip parser cleans single-digit hours, dot-separated milliseconds, and missing cue numbers while preserving line breaks.",
          inputLabel: "Input (.srt with UTF-8 BOM, dot ms & missing cue #2)",
          inputCode: `1
0:00:01.500 --> 0:00:04.250
Hey everyone, welcome back
to the studio!

00:00:05.100 --> 00:00:07.800
Today we're testing SubRip timing.`,
          outputLabel: "Exported (example_vietnamese.srt)",
          outputCode: `1
00:00:01,500 --> 00:00:04,250
Xin chào mọi người, chào mừng trở lại
phòng thu!

2
00:00:05,100 --> 00:00:07,800
Hôm nay chúng ta sẽ kiểm tra mốc thời gian SubRip.`,
        },
        formatDetailsTitle: "SubRip (.srt) Parser Specifications",
        formatDetails: [
          {
            label: "Cue Timestamp Regex",
            detail:
              "Matches (\\d{1,2}:\\d{2}:\\d{2}[,.]\\d{3}) --> (\\d{1,2}:\\d{2}:\\d{2}[,.]\\d{3}) and pads hours/minutes/seconds to HH:MM:SS,mmm.",
          },
          {
            label: "Empty-Block Filtering",
            detail:
              "Skips trailing blank blocks or cues whose dialogue text is empty so empty timestamps never waste AI batch tokens.",
          },
          {
            label: "Export Naming Pattern",
            detail:
              "Saves monolingual files as <name>_<language>.srt and bilingual files as <name>_bilingual_<language>.srt in clean UTF-8.",
          },
        ],
        promptTemplate: {
          title: "YouTube & Short-Form Editor Prompt Template",
          description:
            "Paste this into Customize prompt when translating vlogs, tutorials, or Shorts for YouTube Studio, CapCut, or Premiere Pro. Keep {language} intact.",
          promptLabel: "Prompt for tight NLE pacing (keep {language})",
          promptText:
            "Translate the following subtitle to {language} using natural spoken phrasing for video viewers. Keep each line concise (around 42 characters per line when possible) to match fast editing cuts, preserve any existing line breaks, and avoid adding speaker names or extra explanations.",
        },
        comparisonSection: {
          title: "SRT Editor & Player Pitfalls Solved",
          rows: [
            {
              label: "YouTube Studio Captions",
              summary:
                "YouTube rejects files with broken cue numbering or mixed timestamp separators. SubtitleAI outputs sequentially numbered HH:MM:SS,mmm blocks ready for direct upload.",
            },
            {
              label: "CapCut Desktop & Web",
              summary:
                "CapCut exports sometimes use dot milliseconds or non-sequential IDs after manual trims. Re-exporting through SubtitleAI restores strict comma-millisecond SubRip numbering.",
            },
            {
              label: "Premiere Pro & DaVinci Resolve",
              summary:
                "NLE caption tracks choke on stray whitespace blocks and encoding glitches. Clean UTF-8 export with normalized line endings imports cleanly onto your timeline.",
            },
            {
              label: "VLC & Desktop Media Players",
              summary:
                "Accented characters (Vietnamese, French, Turkish, Polish) stay readable in UTF-8 without leftover BOM artifacts before cue #1.",
            },
          ],
        },
        faqTitle: "SubRip (.srt) Frequently Asked Questions",
        faqs: [
          {
            question:
              "What if my .srt file uses dots (00:01:02.500) or is missing cue numbers?",
            answer:
              "SubtitleAI accepts both comma and dot millisecond separators (with 1- or 2-digit hours) and automatically recovers missing numeric cue IDs sequentially while keeping start and end timestamps unchanged.",
          },
          {
            question:
              "Will multi-line dialogue inside a single SRT cue stay on separate lines?",
            answer:
              "Yes. Lines inside the same blank-line-delimited SubRip block are joined with newlines during parsing and written back inside the same timed cue on export.",
          },
          {
            question:
              "Can I clean up an auto-generated SRT without paying per video minute?",
            answer:
              "Yes. SubtitleAI runs locally in your browser at zero cost, and using free-tier Google Gemini (such as Gemma 4 31B IT) or OpenRouter :free models lets you translate long SRT files without per-minute SaaS fees.",
          },
        ],
        relatedLinksTitle: "Other Formats & Guides",
        relatedLinks: [
          {
            href: "/translate-vtt",
            label: "Translate WebVTT (.vtt)",
            description: "HTML5 <track>, LMS courses & NOTE/STYLE parsing",
          },
          {
            href: "/translate-ass",
            label: "Translate ASS (.ass)",
            description: "Anime fansubbing, [Events] parsing & Aegisub notes",
          },
          {
            href: "/bilingual-subtitles",
            label: "Bilingual Subtitles",
            description: "Dual-language export & Split View review",
          },
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI SRT Translator",
        softwareDescription:
          "Free browser-based SubRip (.srt) AI translator for YouTube Studio, CapCut, and Premiere Pro. Normalizes dot-millisecond timestamps, recovers missing cue IDs, strips UTF-8 BOM, and exports clean or bilingual SRT.",
        breadcrumbName: "Translate SRT",
        featureList: [
          "Normalize H:MM:SS.mmm and HH:MM:SS,mmm SubRip timestamps",
          "Automatic sequential cue ID recovery and UTF-8 BOM stripping",
          "Preserve multi-line SubRip cues for YouTube, CapCut, and Premiere Pro",
          "3-line rolling context and customizable {language} NLE prompt",
          "Cross-export translated or bilingual SRT to VTT and ASS",
        ],
      },
    },
    vi: {
      metadata: {
        title: "Dịch Tệp SRT Miễn Phí — Chuẩn Hóa SubRip cho YouTube, CapCut & Premiere",
        description:
          "Dịch phụ đề SubRip (.srt) ngay trên trình duyệt, tự chuẩn hóa mốc thời gian dùng dấu chấm, khôi phục số thứ tự bị thiếu, xóa UTF-8 BOM và xuất .srt sạch cho YouTube Studio, CapCut và Premiere Pro.",
        ogAlt: "Dịch phụ đề SRT miễn phí với SubtitleAI",
        twitterDescription:
          "Trình dịch phụ đề SRT (.srt) cho YouTube, CapCut & Premiere Pro. Chuẩn hóa H:MM:SS.mmm, khôi phục ID dòng bị thiếu, xóa UTF-8 BOM và xuất SRT đơn ngữ hoặc song ngữ.",
        keywords: [
          "dịch file srt",
          "dịch file srt sang tiếng việt",
          "dịch phụ đề srt miễn phí",
          "dịch srt bằng ai",
          "dịch phụ đề youtube capcut premiere",
        ],
      },
      content: {
        badge: "Kỹ thuật SubRip (.srt) & Quy trình dựng phim",
        title:
          "Dịch Tệp SRT — Tối Ưu cho YouTube Studio, CapCut & Premiere Pro",
        subtitle:
          "Các tệp .srt từ công cụ tách lời tự động hay phần mềm dựng phim thường dính UTF-8 BOM, mốc thời gian dùng dấu chấm hoặc thiếu số thứ tự. SubtitleAI chuẩn hóa toàn bộ khối SubRip ngay trên trình duyệt trước khi dịch kèm ngữ cảnh 3 dòng.",
        primaryCtaLabel: "Dịch tệp SRT ngay",
        primaryCtaHref: "/vi",
        secondaryCtaLabel: "Xem hướng dẫn sử dụng",
        secondaryCtaHref: "/vi/guide",
        trustPills: [
          "Chuẩn hóa HH:MM:SS,mmm",
          "Khôi phục số thứ tự dòng",
          "Xóa ký tự UTF-8 BOM",
          "Sẵn sàng cho YouTube / CapCut / Premiere",
        ],
        highlightsTitle: "Cách SubtitleAI xử lý các tệp .srt thực tế",
        highlights: [
          {
            title: "Chuẩn hóa mốc thời gian & dấu phân cách",
            description:
              "Chấp nhận giờ 1 chữ số (0:00:01.500) và dấu chấm mili-giây từ các công cụ web, sau đó chuẩn hóa toàn bộ về chuẩn SubRip HH:MM:SS,mmm nghiêm ngặt.",
          },
          {
            title: "Tự khôi phục số thứ tự dòng bị thiếu",
            description:
              "Nếu một khối phụ đề bị thiếu dòng số thứ tự phía trên, trình phân tích SubRip sẽ tự gán ID tuần tự mà không bỏ sót câu thoại hay làm lệch thời gian.",
          },
          {
            title: "An toàn UTF-8 BOM & Phụ đề nhiều dòng",
            description:
              "Loại bỏ byte UTF-8 BOM (0xFEFF) ở đầu tệp khi nhập và giữ nguyên ngắt dòng có chủ đích bên trong từng khối thoại khi xuất ra.",
          },
          {
            title: "Xuất chuẩn NLE & Song ngữ chỉ với 1 nhấp chuột",
            description:
              "Tải về <tên_tệp>_<ngôn_ngữ>.srt sạch cho YouTube Studio, CapCut, Premiere Pro, xuất _bilingual_<ngôn_ngữ>.srt hoặc chuyển sang .vtt / .ass.",
          },
        ],
        codeSample: {
          title: "Ví dụ chuẩn hóa & dịch tệp SubRip (.srt) thực tế",
          subtitle:
            "Cách trình phân tích của SubtitleAI làm sạch giờ 1 chữ số, mili-giây dùng dấu chấm và khối thiếu số thứ tự nhưng vẫn giữ nguyên ngắt dòng.",
          inputLabel: "Đầu vào (.srt có UTF-8 BOM, dấu chấm ms & thiếu số #2)",
          inputCode: `1
0:00:01.500 --> 0:00:04.250
Hey everyone, welcome back
to the studio!

00:00:05.100 --> 00:00:07.800
Today we're testing SubRip timing.`,
          outputLabel: "Đầu ra xuất tệp (example_vietnamese.srt)",
          outputCode: `1
00:00:01,500 --> 00:00:04,250
Xin chào mọi người, chào mừng trở lại
phòng thu!

2
00:00:05,100 --> 00:00:07,800
Hôm nay chúng ta sẽ kiểm tra mốc thời gian SubRip.`,
        },
        formatDetailsTitle: "Thông số kỹ thuật trình phân tích SubRip (.srt)",
        formatDetails: [
          {
            label: "Biểu thức mốc thời gian",
            detail:
              "Khớp chuẩn (\\d{1,2}:\\d{2}:\\d{2}[,.]\\d{3}) --> (\\d{1,2}:\\d{2}:\\d{2}[,.]\\d{3}) và tự đệm số 0 về dạng HH:MM:SS,mmm.",
          },
          {
            label: "Lọc khối rỗng",
            detail:
              "Bỏ qua các khối trống cuối tệp hoặc mốc thời gian không có lời thoại để không tốn token khi chạy lô AI.",
          },
          {
            label: "Quy ước tên tệp xuất",
            detail:
              "Lưu bản đơn ngữ là <tên>_<ngôn_ngữ>.srt và bản song ngữ là <tên>_bilingual_<ngôn_ngữ>.srt ở định dạng UTF-8 sạch.",
          },
        ],
        promptTemplate: {
          title: "Mẫu Prompt tối ưu cho YouTube & Dựng phim ngắn",
          description:
            "Dán mẫu này vào mục Tùy chỉnh prompt khi dịch vlog, video hướng dẫn hoặc Shorts cho YouTube Studio, CapCut, Premiere Pro. Giữ nguyên biến {language}.",
          promptLabel: "Prompt giữ nhịp cắt cảnh gọn (giữ {language})",
          promptText:
            "Dịch phụ đề sau sang {language} bằng văn nói tự nhiên cho người xem video. Giữ mỗi dòng ngắn gọn (khoảng dưới 42 ký tự mỗi dòng khi có thể) để khớp nhịp cắt cảnh nhanh, giữ nguyên các dấu xuống dòng sẵn có và không thêm tên người nói hay giải thích thừa.",
        },
        comparisonSection: {
          title: "Khắc phục lỗi phổ biến trên phần mềm dựng phim & trình phát",
          rows: [
            {
              label: "YouTube Studio Captions",
              summary:
                "YouTube từ chối tệp có số thứ tự lỗi hoặc lẫn dấu chấm/phẩy ở timestamp. SubtitleAI xuất lại từng khối HH:MM:SS,mmm đánh số tuần tự chuẩn xác.",
            },
            {
              label: "CapCut Desktop & Web",
              summary:
                "Tệp xuất từ CapCut đôi khi sai số thứ tự sau khi cắt ghép. Chạy qua SubtitleAI giúp khôi phục đánh số SubRip và dấu phẩy mili-giây chuẩn.",
            },
            {
              label: "Premiere Pro & DaVinci Resolve",
              summary:
                "Timeline dựng phim dễ lỗi khi gặp dòng trắng thừa hoặc lỗi mã hóa ký tự. Bản xuất UTF-8 sạch không BOM nhập thẳng vào timeline mượt mà.",
            },
            {
              label: "VLC & Trình phát máy tính",
              summary:
                "Chữ tiếng Việt có dấu hiển thị sắc nét bằng UTF-8 mà không bị ký tự lạ ở đầu dòng phụ đề số 1.",
            },
          ],
        },
        faqTitle: "Câu hỏi thường gặp về định dạng SRT (.srt)",
        faqs: [
          {
            question:
              "Nếu tệp .srt của tôi dùng dấu chấm (00:01:02.500) hoặc thiếu số thứ tự thì sao?",
            answer:
              "SubtitleAI đọc được cả dấu phẩy lẫn dấu chấm mili-giây (với giờ 1 hoặc 2 chữ số) và tự khôi phục số thứ tự tuần tự bị thiếu mà vẫn giữ nguyên mốc thời gian bắt đầu và kết thúc.",
          },
          {
            question:
              "Phụ đề nhiều dòng trong cùng một khối SRT có giữ nguyên xuống dòng không?",
            answer:
              "Có. Các dòng nằm trong cùng một khối SubRip được giữ nguyên dấu xuống dòng khi đọc và xuất lại đúng trong cùng mốc thời gian đó.",
          },
          {
            question:
              "Tôi có thể dịch tệp SRT dài mà không bị tính phí theo phút video không?",
            answer:
              "Có. SubtitleAI chạy miễn phí ngay trên trình duyệt, và khi dùng các mô hình miễn phí của Google Gemini (như Gemma 4 31B IT) hoặc OpenRouter :free, bạn có thể dịch tệp SRT dài mà không tốn phí SaaS theo phút.",
          },
        ],
        relatedLinksTitle: "Định dạng & Hướng dẫn liên quan",
        relatedLinks: [
          {
            href: "/vi/translate-vtt",
            label: "Dịch WebVTT (.vtt)",
            description: "HTML5 <track>, khóa học LMS & lọc khối NOTE/STYLE",
          },
          {
            href: "/vi/translate-ass",
            label: "Dịch ASS (.ass)",
            description: "Dịch anime, tách [Events] & so sánh với Aegisub",
          },
          {
            href: "/vi/bilingual-subtitles",
            label: "Phụ đề song ngữ",
            description: "Xuất song ngữ & Chia đôi màn hình xem thử",
          },
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI - Trình dịch phụ đề SRT",
        softwareDescription:
          "Công cụ dịch phụ đề SubRip (.srt) miễn phí trên trình duyệt cho YouTube Studio, CapCut và Premiere Pro. Chuẩn hóa mốc thời gian, khôi phục số thứ tự, xóa UTF-8 BOM và xuất SRT sạch hoặc song ngữ.",
        breadcrumbName: "Dịch SRT",
        featureList: [
          "Chuẩn hóa mốc thời gian SubRip H:MM:SS.mmm và HH:MM:SS,mmm",
          "Khôi phục số thứ tự bị thiếu và xóa UTF-8 BOM tự động",
          "Giữ nguyên phụ đề nhiều dòng cho YouTube, CapCut và Premiere Pro",
          "Ngữ cảnh nối tiếp 3 dòng và prompt {language} tối ưu dựng phim",
          "Chuyển đổi SRT đơn ngữ hoặc song ngữ sang VTT và ASS",
        ],
      },
    },
  },

  vtt: {
    enPath: "/translate-vtt",
    viPath: "/vi/translate-vtt",
    en: {
      metadata: {
        title: "Translate WebVTT (.vtt) Files — HTML5 <track> & LMS Course Captions",
        description:
          "Translate WebVTT (.vtt) subtitles for HTML5 <track> players, Coursera/Udemy/LMS courses, and web accessibility. Automatically skips Kind:/Language: headers and NOTE/STYLE/REGION blocks while normalizing MM:SS.mmm cues.",
        ogAlt: "Translate WebVTT Subtitles with SubtitleAI",
        twitterDescription:
          "WebVTT (.vtt) AI translator for HTML5 <track> and LMS courses. Skips WEBVTT metadata, NOTE, STYLE & REGION blocks, normalizes MM:SS.mmm cues, and exports valid WEBVTT or bilingual tracks.",
        keywords: [
          "vtt translator",
          "translate vtt file",
          "webvtt subtitle translator",
          "ai vtt translator free",
          "translate course captions",
        ],
      },
      content: {
        badge: "WebVTT (.vtt) & HTML5 Accessibility Guide",
        title:
          "Translate WebVTT (.vtt) Files for HTML5 Video & Online Courses",
        subtitle:
          "WebVTT files carry header metadata, CSS STYLE rules, REGION layouts, and instructor NOTE comments that break naive translators. SubtitleAI strips non-dialogue blocks locally, normalizes MM:SS.mmm and H:MM:SS.mmm cues, and writes clean WEBVTT ready for <track> tags.",
        primaryCtaLabel: "Translate VTT Now",
        primaryCtaHref: "/",
        secondaryCtaLabel: "Read User Guide",
        secondaryCtaHref: "/guide",
        trustPills: [
          "Skips NOTE / STYLE / REGION",
          "MM:SS.mmm & HH:MM:SS.mmm",
          "HTML5 <track> Ready",
          "LMS & Accessibility Safe",
        ],
        highlightsTitle: "WebVTT Parsing Built for Web & Course Creators",
        highlights: [
          {
            title: "WEBVTT Header, Kind: & Language: Awareness",
            description:
              "Recognizes top-of-file WEBVTT headers along with Kind: captions and Language: metadata so header lines never leak into cue #1.",
          },
          {
            title: "NOTE, STYLE & REGION Block Isolation",
            description:
              "Detects and skips NOTE reviewer comments, ::cue CSS STYLE blocks, and REGION definitions automatically—saving tokens and preventing translated CSS syntax errors.",
          },
          {
            title: "Short MM:SS.mmm & Cue Settings Handling",
            description:
              "Parses both compact MM:SS.mmm and full H:MM:SS.mmm timings even when trailing cue settings (such as align:start position:10%) appear on the timestamp line.",
          },
          {
            title: "HTML5 <track> & Cross-Format Flexibility",
            description:
              "Outputs valid WEBVTT for <video> elements, Coursera/Udemy/Moodle portals, or converts VTT lectures directly into .srt for desktop NLEs.",
          },
        ],
        codeSample: {
          title: "WebVTT Header/Block Filtering & HTML5 <track> Output",
          subtitle:
            "SubtitleAI skips WEBVTT metadata, NOTE comments, and STYLE CSS, normalizes MM:SS.mmm timings, and emits clean cues you can drop straight into an HTML5 <video> element.",
          inputLabel: "Input (.vtt with Kind:, NOTE, STYLE & MM:SS.mmm)",
          inputCode: `WEBVTT
Kind: captions
Language: en

NOTE Instructor intro — do not translate

STYLE
::cue { color: #ffffff; }

00:12.400 --> 00:15.850 align:start position:10%
Welcome to Module 1: Web Accessibility.`,
          outputLabel: "Exported (.vtt) + HTML5 <track> Integration",
          outputCode: `WEBVTT

1
00:00:12.400 --> 00:00:15.850
Chào mừng đến với Học phần 1: Khả năng tiếp cận Web.

<!-- Embed in HTML5 <video> -->
<video controls>
  <source src="lesson-01.mp4" type="video/mp4" />
  <track kind="captions" src="lesson-01_vietnamese.vtt" srclang="vi" label="Tiếng Việt" default />
</video>`,
        },
        formatDetailsTitle: "WebVTT (.vtt) Technical Behavior",
        formatDetails: [
          {
            label: "Header Metadata",
            detail:
              "Reads WEBVTT headers (plus Kind:, Language:, etc.) and includes a defensive fallback if a malformed file omits the blank line before cue #1.",
          },
          {
            label: "Non-Cue Blocks",
            detail:
              "Any block beginning with NOTE, STYLE, or REGION is skipped on import and is not re-emitted in exported .vtt output.",
          },
          {
            label: "Cue Settings & Output",
            detail:
              "Trailing positioning attributes on timestamp lines are stripped during normalization, writing clean HH:MM:SS.mmm --> HH:MM:SS.mmm WEBVTT cues.",
          },
        ],
        promptTemplate: {
          title: "Online Course & Technical Lecture Prompt Template",
          description:
            "Use this template in Customize prompt for Coursera/Udemy lectures, documentation walkthroughs, or accessible training videos. Keep {language} in place.",
          promptLabel: "Prompt for LMS & technical captions (keep {language})",
          promptText:
            "Translate the following course subtitle to {language} in a clear, instructional tone suitable for accessible captions. Keep programming keywords, UI button labels, and technical acronyms accurate (retain English terms in parentheses where helpful) and avoid overly long sentences.",
        },
        comparisonSection: {
          title: "WebVTT Integration & LMS Workflow Notes",
          rows: [
            {
              label: "HTML5 <track> & CORS",
              summary:
                "Browsers block cross-origin .vtt <track> files unless the host returns Access-Control-Allow-Origin headers or the track is served from the same origin.",
            },
            {
              label: "Coursera / Udemy / Moodle",
              summary:
                "Export clean UTF-8 WEBVTT with sequential cue IDs and HH:MM:SS.mmm timestamps—no stray NOTE blocks or malformed BOM headers to trigger LMS upload errors.",
            },
            {
              label: "STYLE & Positioning Trade-off",
              summary:
                "Because STYLE, REGION, and inline cue positioning settings (like align:start) are stripped on import, re-add custom CSS ::cue styling afterward if your player requires fixed screen regions.",
            },
            {
              label: "VTT-to-SRT Conversion",
              summary:
                "Need to bring a web lecture transcript into Premiere Pro or CapCut? Import .vtt and switch the export format dropdown to .srt in one click.",
            },
          ],
        },
        faqTitle: "WebVTT (.vtt) Frequently Asked Questions",
        faqs: [
          {
            question:
              "Does SubtitleAI translate NOTE comments or STYLE CSS blocks in .vtt files?",
            answer:
              "No. The WebVTT parser detects WEBVTT header metadata as well as NOTE, STYLE, and REGION blocks and skips them before batching, so only spoken subtitle cues reach the AI model.",
          },
          {
            question:
              "Are short MM:SS.mmm timestamps and cue positioning tags supported?",
            answer:
              "Yes. Both MM:SS.mmm and H:MM:SS.mmm timestamps (with optional trailing settings like align:start) are parsed accurately and normalized to HH:MM:SS.mmm on export.",
          },
          {
            question:
              "Why won't my translated .vtt <track> load on an external CDN?",
            answer:
              "HTML5 <video> <track> elements enforce CORS when the .vtt file is hosted on a different domain. Serve the .vtt file from the same origin or enable CORS headers on your CDN.",
          },
        ],
        relatedLinksTitle: "Other Formats & Guides",
        relatedLinks: [
          {
            href: "/translate-srt",
            label: "Translate SRT (.srt)",
            description: "SubRip timing normalization & NLE workflows",
          },
          {
            href: "/translate-ass",
            label: "Translate ASS (.ass)",
            description: "Anime fansubbing, [Events] parsing & Aegisub notes",
          },
          {
            href: "/bilingual-subtitles",
            label: "Bilingual Subtitles",
            description: "Dual-language study tracks & Split View review",
          },
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI WebVTT Translator",
        softwareDescription:
          "Free browser-based WebVTT (.vtt) AI translator for HTML5 <track>, online courses, and web accessibility. Skips WEBVTT headers and NOTE/STYLE/REGION blocks, normalizes MM:SS.mmm cues, and exports VTT, SRT, or bilingual.",
        breadcrumbName: "Translate VTT",
        featureList: [
          "Skip WEBVTT headers (Kind:, Language:) and NOTE/STYLE/REGION blocks",
          "Parse MM:SS.mmm, H:MM:SS.mmm, and trailing cue positioning settings",
          "HTML5 <track> and LMS course-ready WEBVTT export",
          "3-line rolling context and technical lecture {language} prompt",
          "One-click VTT to SRT, ASS, or bilingual conversion",
        ],
      },
    },
    vi: {
      metadata: {
        title: "Dịch WebVTT (.vtt) — Phụ Đề HTML5 <track> & Khóa Học LMS",
        description:
          "Dịch phụ đề WebVTT (.vtt) cho trình phát HTML5 <track>, khóa học Coursera/Udemy/LMS và chuẩn tiếp cận web. Tự động bỏ qua phần đầu Kind:/Language: và các khối NOTE/STYLE/REGION, chuẩn hóa mốc MM:SS.mmm.",
        ogAlt: "Dịch phụ đề WebVTT với SubtitleAI",
        twitterDescription:
          "Trình dịch WebVTT (.vtt) cho HTML5 <track> & khóa học LMS. Bỏ qua metadata WEBVTT, NOTE, STYLE, REGION, chuẩn hóa MM:SS.mmm và xuất WEBVTT sạch hoặc song ngữ.",
        keywords: [
          "dịch file vtt",
          "dịch phụ đề webvtt",
          "dịch phụ đề khóa học online",
          "công cụ dịch vtt miễn phí",
        ],
      },
      content: {
        badge: "WebVTT (.vtt) & Hướng dẫn HTML5 / LMS",
        title:
          "Dịch Phụ Đề WebVTT (.vtt) cho Video HTML5 & Khóa Học Trực Tuyến",
        subtitle:
          "Tệp WebVTT thường chứa siêu dữ liệu đầu tệp, quy tắc CSS STYLE, vùng REGION và ghi chú NOTE dễ làm hỏng khi dịch thủ công. SubtitleAI tự lọc bỏ các khối phi hội thoại ngay trên trình duyệt, chuẩn hóa mốc MM:SS.mmm lẫn H:MM:SS.mmm và xuất tệp WEBVTT sạch cho thẻ <track>.",
        primaryCtaLabel: "Dịch tệp VTT ngay",
        primaryCtaHref: "/vi",
        secondaryCtaLabel: "Xem hướng dẫn sử dụng",
        secondaryCtaHref: "/vi/guide",
        trustPills: [
          "Bỏ qua NOTE / STYLE / REGION",
          "MM:SS.mmm & HH:MM:SS.mmm",
          "Chuẩn thẻ HTML5 <track>",
          "Tối ưu khóa học LMS",
        ],
        highlightsTitle: "Xử lý WebVTT chuẩn cho lập trình web & giảng viên",
        highlights: [
          {
            title: "Nhận diện phần đầu WEBVTT, Kind: & Language:",
            description:
              "Tự tách và bỏ qua dòng WEBVTT cùng các metadata như Kind: captions hay Language: để phần tiêu đề không bao giờ bị dịch nhầm thành câu thoại số 1.",
          },
          {
            title: "Tách biệt khối NOTE, STYLE & REGION",
            description:
              "Phát hiện và bỏ qua ghi chú NOTE, khối CSS ::cue STYLE và định nghĩa REGION tự động—tiết kiệm token và tránh lỗi cú pháp CSS bị dịch.",
          },
          {
            title: "Hỗ trợ mốc rút gọn MM:SS.mmm & tham số cue",
            description:
              "Đọc chuẩn cả mốc ngắn MM:SS.mmm lẫn đầy đủ H:MM:SS.mmm ngay cả khi dòng thời gian có thêm tham số như align:start position:10%.",
          },
          {
            title: "Tương thích HTML5 <track> & Chuyển đổi sang SRT",
            description:
              "Xuất tệp WEBVTT hợp lệ cho thẻ <video>, hệ thống Coursera/Udemy/Moodle hoặc chuyển thẳng sang .srt cho phần mềm dựng phim.",
          },
        ],
        codeSample: {
          title: "Ví dụ lọc khối WebVTT & Nhúng thẻ HTML5 <track>",
          subtitle:
            "SubtitleAI bỏ qua metadata WEBVTT, ghi chú NOTE và CSS STYLE, chuẩn hóa mốc MM:SS.mmm và tạo tệp .vtt sạch sẵn sàng nhúng vào thẻ <video>.",
          inputLabel: "Đầu vào (.vtt có Kind:, NOTE, STYLE & MM:SS.mmm)",
          inputCode: `WEBVTT
Kind: captions
Language: en

NOTE Instructor intro — do not translate

STYLE
::cue { color: #ffffff; }

00:12.400 --> 00:15.850 align:start position:10%
Welcome to Module 1: Web Accessibility.`,
          outputLabel: "Đầu ra (.vtt) + Nhúng HTML5 <track>",
          outputCode: `WEBVTT

1
00:00:12.400 --> 00:00:15.850
Chào mừng đến với Học phần 1: Khả năng tiếp cận Web.

<!-- Nhúng vào HTML5 <video> -->
<video controls>
  <source src="lesson-01.mp4" type="video/mp4" />
  <track kind="captions" src="lesson-01_vietnamese.vtt" srclang="vi" label="Tiếng Việt" default />
</video>`,
        },
        formatDetailsTitle: "Chi tiết kỹ thuật trình phân tích WebVTT (.vtt)",
        formatDetails: [
          {
            label: "Siêu dữ liệu đầu tệp",
            detail:
              "Đọc phần đầu WEBVTT (Kind:, Language:, v.v.) và có cơ chế dự phòng nếu tệp thiếu dòng trống trước câu thoại đầu tiên.",
          },
          {
            label: "Khối không phải hội thoại",
            detail:
              "Mọi khối bắt đầu bằng NOTE, STYLE hoặc REGION đều bị bỏ qua khi nhập và không được ghi lại vào tệp .vtt xuất ra.",
          },
          {
            label: "Tham số vị trí & Đầu ra",
            detail:
              "Các tham số căn chỉnh cuối dòng thời gian được làm sạch khi chuẩn hóa, xuất ra từng cue chuẩn HH:MM:SS.mmm --> HH:MM:SS.mmm.",
          },
        ],
        promptTemplate: {
          title: "Mẫu Prompt cho Bài giảng trực tuyến & Tài liệu kỹ thuật",
          description:
            "Dán mẫu này vào mục Tùy chỉnh prompt khi dịch bài giảng Coursera/Udemy, video lập trình hoặc đào tạo nội bộ. Giữ nguyên biến {language}.",
          promptLabel: "Prompt cho phụ đề bài giảng LMS (giữ {language})",
          promptText:
            "Dịch phụ đề khóa học sau sang {language} với văn phong sư phạm rõ ràng, chuẩn mực cho phụ đề dễ tiếp cận. Giữ chính xác từ khóa lập trình, tên nút giao diện và thuật ngữ chuyên ngành (có thể giữ nguyên thuật ngữ tiếng Anh trong ngoặc nếu cần) và tránh câu quá dài.",
        },
        comparisonSection: {
          title: "Lưu ý tích hợp WebVTT & Hệ thống LMS",
          rows: [
            {
              label: "HTML5 <track> & CORS",
              summary:
                "Trình duyệt chặn tệp .vtt khác tên miền nếu máy chủ không bật header Access-Control-Allow-Origin hoặc không đặt cùng origin với trang web.",
            },
            {
              label: "Coursera / Udemy / Moodle",
              summary:
                "Xuất bản WEBVTT UTF-8 sạch với số thứ tự liên tục và mốc HH:MM:SS.mmm—không dính khối NOTE hay ký tự BOM gây lỗi khi tải lên LMS.",
            },
            {
              label: "Giới hạn với STYLE & REGION",
              summary:
                "Vì các khối STYLE, REGION và tham số vị trí như align:start bị bỏ qua khi nhập, hãy thêm lại CSS ::cue nếu trình phát của bạn cần cố định vị trí riêng.",
            },
            {
              label: "Chuyển đổi VTT sang SRT",
              summary:
                "Cần đưa phụ đề khóa học web vào Premiere Pro hay CapCut? Nhập tệp .vtt và đổi định dạng xuất sang .srt chỉ với 1 nhấp chuột.",
            },
          ],
        },
        faqTitle: "Câu hỏi thường gặp về WebVTT (.vtt)",
        faqs: [
          {
            question:
              "SubtitleAI có gửi các ghi chú NOTE hay khối CSS STYLE đi dịch không?",
            answer:
              "Không. Trình phân tích WebVTT nhận diện phần đầu WEBVTT cũng như các khối NOTE, STYLE và REGION để bỏ qua trước khi chia lô, nên chỉ lời thoại thực sự được gửi tới mô hình AI.",
          },
          {
            question:
              "Mốc thời gian rút gọn MM:SS.mmm và tham số căn lề cue có được hỗ trợ không?",
            answer:
              "Có. Cả mốc MM:SS.mmm lẫn H:MM:SS.mmm (kèm các tham số cuối dòng như align:start) đều được đọc chuẩn và chuẩn hóa về HH:MM:SS.mmm khi xuất.",
          },
          {
            question:
              "Vì sao thẻ <track> .vtt của tôi không hiển thị khi lưu trên CDN ngoài?",
            answer:
              "Thẻ <track> trong HTML5 <video> bắt buộc chính sách CORS khi tệp .vtt nằm ở tên miền khác. Hãy đặt tệp .vtt cùng tên miền hoặc bật header CORS trên CDN của bạn.",
          },
        ],
        relatedLinksTitle: "Định dạng & Hướng dẫn liên quan",
        relatedLinks: [
          {
            href: "/vi/translate-srt",
            label: "Dịch SRT (.srt)",
            description: "Chuẩn hóa SubRip cho YouTube, CapCut & Premiere",
          },
          {
            href: "/vi/translate-ass",
            label: "Dịch ASS (.ass)",
            description: "Dịch anime, tách [Events] & so sánh với Aegisub",
          },
          {
            href: "/vi/bilingual-subtitles",
            label: "Phụ đề song ngữ",
            description: "Xuất song ngữ học ngoại ngữ & Chia đôi màn hình",
          },
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI - Trình dịch phụ đề WebVTT",
        softwareDescription:
          "Công cụ dịch phụ đề WebVTT (.vtt) miễn phí trên trình duyệt cho HTML5 <track> và khóa học LMS. Tự động bỏ qua phần đầu WEBVTT và khối NOTE/STYLE/REGION, chuẩn hóa MM:SS.mmm và xuất VTT, SRT hoặc song ngữ.",
        breadcrumbName: "Dịch VTT",
        featureList: [
          "Bỏ qua phần đầu WEBVTT (Kind:, Language:) và khối NOTE/STYLE/REGION",
          "Hỗ trợ mốc MM:SS.mmm, H:MM:SS.mmm và tham số vị trí cue",
          "Xuất WEBVTT hợp chuẩn cho HTML5 <track> và khóa học LMS",
          "Ngữ cảnh nối tiếp 3 dòng và prompt {language} cho bài giảng",
          "Chuyển đổi nhanh giữa VTT, SRT, ASS và phụ đề song ngữ",
        ],
      },
    },
  },

  ass: {
    enPath: "/translate-ass",
    viPath: "/vi/translate-ass",
    en: {
      metadata: {
        title: "Translate ASS / SSA Subtitles — Anime & Drama Fansubbing Guide",
        description:
          "Translate SubStation Alpha (.ass) subtitles in your browser for anime and drama fansubbing. Parses [Events] Dialogue columns dynamically, skips Comment: lines, strips {...} override tags while preserving \\N breaks, and writes clean v4.00+ ASS.",
        ogAlt: "Translate ASS Subtitles with SubtitleAI",
        twitterDescription:
          "ASS (.ass) AI translator for anime & drama dialogue. Parses [Events] Dialogue:, strips {...} override tags, preserves \\N breaks & dialogue commas, and exports v4.00+ ASS, SRT, or VTT.",
        keywords: [
          "ass translator",
          "translate ass subtitles",
          "anime subtitle translator",
          "substation alpha translator",
          "ass to srt translator",
        ],
      },
      content: {
        badge: "SubStation Alpha (.ass) & Fansubbing Guide",
        title:
          "Translate ASS Subtitles — Clean [Events] Dialogue for Anime & Drama",
        subtitle:
          "Fansub .ass scripts pack karaoke templates, Comment: lines, and inline {\\pos...} override tags that cause raw AI prompts to hallucinate markup. SubtitleAI extracts spoken [Events] Dialogue cues cleanly, strips {\\...} tags, keeps \\N breaks, and writes standard v4.00+ ASS—or converts directly to SRT/VTT.",
        primaryCtaLabel: "Translate ASS Now",
        primaryCtaHref: "/",
        secondaryCtaLabel: "Read User Guide",
        secondaryCtaHref: "/guide",
        trustPills: [
          "[Events] Column-Aware",
          "Skips Comment: Lines",
          "Strips {...} & Keeps \\N",
          "v4.00+ ASS / SRT / VTT",
        ],
        highlightsTitle: "How SubtitleAI Parses SubStation Alpha (.ass)",
        highlights: [
          {
            title: "Dynamic [Events] Format: Parsing",
            description:
              "Reads the [Events] Format: header to locate Start, End, and Text columns in any order, joins trailing commas inside Text so dialogue punctuation is never truncated, and skips Comment: rows.",
          },
          {
            title: "Inline {\\...} Override Cleaning & \\N Preservation",
            description:
              "Removes inline {\\pos(...)}, {\\fad(...)}, and color/font override tags before translation while converting \\N and \\n line breaks into clean newlines (and back to \\N on ASS export).",
          },
          {
            title: "Centisecond Rounding & Carry-Over",
            description:
              "Maps h:mm:ss.cc ASS timestamps accurately into millisecond cues and uses carry-over centisecond rounding when writing Dialogue: 0,Start,End,Default,,0,0,0,,Text lines.",
          },
          {
            title: "Anime Honorifics & Tone Consistency",
            description:
              "Combine 3-line rolling context with a custom {language} fansub prompt so character speech styles, honorifics, and recurring attack names stay consistent across episodes.",
          },
        ],
        codeSample: {
          title: "Real ASS [Events] Parsing & v4.00+ Output Example",
          subtitle:
            "Comment: lines and inline {\\...} override tags are stripped on import, \\N line breaks are preserved, and export writes a clean ScriptType: v4.00+ file with the Default style.",
          inputLabel: "Input (.ass with Comment:, Sign style & {\\pos\\fad})",
          inputCode: `[Script Info]
ScriptType: v4.00+

[V4+ Styles]
Style: Sign,Arial,24,&H00FFFFFF,...

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Comment: 0,0:00:00.00,0:00:01.00,OP,,0,0,0,,Karaoke template
Dialogue: 0,0:00:01.20,0:00:04.50,Sign,,0,0,0,,{\\pos(640,60)\\fad(200,200)}Line 1\\NLine 2`,
          outputLabel: "Exported (clean v4.00+ Default ASS)",
          outputCode: `[Script Info]
Title: Generated by SubtitleAI
ScriptType: v4.00+
WrapStyle: 0
ScaledBorderAndShadow: yes
YCbCr Matrix: None

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Arial,20,&H00FFFFFF,&H000000FF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,2,2,10,10,10,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,0:00:01.20,0:00:04.50,Default,,0,0,0,,Dòng 1\\NDòng 2`,
        },
        promptTemplate: {
          title: "Anime & Drama Fansubbing Prompt Template",
          description:
            "Paste into Customize prompt for anime episodes, J-drama/K-drama dialogue, or donghua. Keep {language} intact so SubtitleAI injects your target language.",
          promptLabel: "Prompt for anime & drama dialogue (keep {language})",
          promptText:
            "Translate the following anime/drama subtitle to {language}. Preserve character speech registers (casual, polite, or archaic), keep honorifics or relationship terms natural for {language} fansub readers, maintain existing line breaks, and keep lines concise for fast dialogue.",
        },
        comparisonSection: {
          title: "Honest Comparison: SubtitleAI vs. Aegisub vs. Subtitle Edit",
          rows: [
            {
              label: "Typesetting & {\\...} Override Tags",
              summary:
                "Aegisub and Subtitle Edit preserve multi-style fonts, \\pos sign placements, and karaoke timing. SubtitleAI strips {\\...} tags on import and outputs a single clean Default Arial style—use Aegisub afterward if you need custom typesetting.",
            },
            {
              label: "Comment: & Karaoke Template Lines",
              summary:
                "SubtitleAI ignores Comment: lines completely so Aegisub karaoke templates and translator notes are never sent to the AI or re-emitted.",
            },
            {
              label: "Context-Aware AI Translation",
              summary:
                "SubtitleAI excels at fast browser-based batch translation with 3-line rolling context, 7 Gemini models + OpenRouter, 3-style AI Suggestions, and zero local software install.",
            },
            {
              label: "Cross-Format Export",
              summary:
                "Convert heavy .ass fansubs into lightweight .srt or .vtt (or bilingual ASS with \\N breaks) in one click for TVs, mobile players, and web embeds.",
            },
          ],
        },
        faqTitle: "ASS (.ass) Frequently Asked Questions",
        faqs: [
          {
            question:
              "Are {\\pos}, {\\fad}, and custom [V4+ Styles] kept in exported .ass files?",
            answer:
              "No. SubtitleAI strips inline {\\...} override tags (regex /\\{\\\\[^}]*\\}/g) on import so markup never corrupts AI output, and writes a clean v4.00+ ASS script using a standard Default Arial style. If you need complex sign typesetting, apply styling in Aegisub after translating dialogue.",
          },
          {
            question:
              "Does SubtitleAI break if an ASS Dialogue line contains commas?",
            answer:
              "No. After reading the [Events] Format: columns, the parser slices from the Text column index to the end of the line and rejoins with commas, preserving all spoken commas.",
          },
          {
            question:
              "How are multi-line cues and bilingual ASS lines represented on export?",
            answer:
              "Standard newlines—including original + translated pairs in bilingual ASS exports—are converted to ASS \\N line breaks inside each Dialogue: row.",
          },
        ],
        relatedLinksTitle: "Other Formats & Guides",
        relatedLinks: [
          {
            href: "/translate-srt",
            label: "Translate SRT (.srt)",
            description: "Convert ASS dialogue to standard SubRip",
          },
          {
            href: "/translate-vtt",
            label: "Translate WebVTT (.vtt)",
            description: "HTML5 <track>, LMS courses & NOTE/STYLE parsing",
          },
          {
            href: "/bilingual-subtitles",
            label: "Bilingual Subtitles",
            description: "Dual-language ASS \\N & Split View review",
          },
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI ASS Translator",
        softwareDescription:
          "Free browser-based SubStation Alpha (.ass) AI translator for anime and drama fansubbing. Parses [Events] Dialogue dynamically, skips Comment: rows, strips {...} override tags, preserves \\N breaks, and exports clean v4.00+ ASS, SRT, or VTT.",
        breadcrumbName: "Translate ASS",
        featureList: [
          "Dynamic [Events] Format: column parsing and Comment: line skipping",
          "Strip inline {\\...} ASS override tags and preserve \\N line breaks",
          "Preserve commas inside Dialogue: text and round timestamps cleanly",
          "Anime & drama {language} prompt with 3-line rolling context",
          "Export clean v4.00+ ASS, bilingual ASS, SRT, or VTT",
        ],
      },
    },
    vi: {
      metadata: {
        title: "Dịch Phụ Đề ASS / SSA — Hướng Dẫn Fansub Anime & Phim Bộ",
        description:
          "Dịch phụ đề SubStation Alpha (.ass) ngay trên trình duyệt cho anime và phim bộ. Tách cột Dialogue trong [Events] linh hoạt, bỏ qua dòng Comment:, lọc thẻ {...} nhưng giữ ngắt dòng \\N và xuất ASS v4.00+ sạch.",
        ogAlt: "Dịch phụ đề ASS với SubtitleAI",
        twitterDescription:
          "Trình dịch phụ đề ASS (.ass) cho anime & phim bộ. Đọc cột [Events] Dialogue:, lọc thẻ {...}, giữ \\N & dấu phẩy thoại, xuất ASS v4.00+, SRT hoặc VTT.",
        keywords: [
          "dịch phụ đề ass",
          "dịch file ass sang tiếng việt",
          "dịch phụ đề anime",
          "công cụ fansub ass miễn phí",
        ],
      },
      content: {
        badge: "SubStation Alpha (.ass) & Hướng dẫn Fansub",
        title:
          "Dịch Phụ Đề ASS — Tách Hội Thoại [Events] Sạch cho Anime & Phim Bộ",
        subtitle:
          "Tệp .ass của nhóm fansub thường chứa mẫu karaoke, dòng Comment: và thẻ định dạng {\\pos...} dễ khiến AI bị rối cú pháp. SubtitleAI trích xuất đúng các dòng Dialogue trong [Events], làm sạch thẻ {\\...}, giữ ngắt dòng \\N và xuất tệp ASS v4.00+ chuẩn—hoặc chuyển thẳng sang SRT/VTT.",
        primaryCtaLabel: "Dịch tệp ASS ngay",
        primaryCtaHref: "/vi",
        secondaryCtaLabel: "Xem hướng dẫn sử dụng",
        secondaryCtaHref: "/vi/guide",
        trustPills: [
          "Đọc cột [Events] linh hoạt",
          "Bỏ qua dòng Comment:",
          "Lọc {...} & Giữ \\N",
          "Xuất ASS v4.00+ / SRT / VTT",
        ],
        highlightsTitle: "Cách SubtitleAI phân tích SubStation Alpha (.ass)",
        highlights: [
          {
            title: "Đọc cấu trúc cột Format: trong [Events]",
            description:
              "Tự xác định vị trí cột Start, End và Text theo khai báo Format:, ghép lại phần văn bản sau cột Text để giữ nguyên mọi dấu phẩy trong lời thoại và tự bỏ qua các dòng Comment:.",
          },
          {
            title: "Làm sạch thẻ {\\...} nội dòng & Giữ ngắt dòng \\N",
            description:
              "Loại bỏ các thẻ {\\pos(...)}, {\\fad(...)}, màu sắc hoặc phông chữ trước khi dịch, đồng thời chuyển \\N / \\n thành xuống dòng chuẩn (và đổi ngược về \\N khi xuất ASS).",
          },
          {
            title: "Làm tròn phần trăm giây chuẩn xác",
            description:
              "Quy đổi mốc thời gian h:mm:ss.cc của ASS sang mili-giây chính xác và xử lý nhớ khi làm tròn phần trăm giây lúc ghi dòng Dialogue: 0,Start,End,Default,,0,0,0,,Text.",
          },
          {
            title: "Nhất quán xưng hô & kính ngữ anime",
            description:
              "Kết hợp ngữ cảnh nối tiếp 3 dòng với mẫu prompt {language} cho anime/phim bộ để giữ xuyên suốt cách xưng hô (anh/em, tôi/cậu, senpai...) qua từng cảnh.",
          },
        ],
        codeSample: {
          title: "Ví dụ tách [Events] & Xuất tệp ASS v4.00+ thực tế",
          subtitle:
            "Các dòng Comment: và thẻ định dạng {\\...} bị loại bỏ khi nhập, ngắt dòng \\N được giữ nguyên và tệp xuất ra dùng cấu trúc ScriptType: v4.00+ với style Default.",
          inputLabel: "Đầu vào (.ass có Comment:, style Sign & {\\pos\\fad})",
          inputCode: `[Script Info]
ScriptType: v4.00+

[V4+ Styles]
Style: Sign,Arial,24,&H00FFFFFF,...

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Comment: 0,0:00:00.00,0:00:01.00,OP,,0,0,0,,Karaoke template
Dialogue: 0,0:00:01.20,0:00:04.50,Sign,,0,0,0,,{\\pos(640,60)\\fad(200,200)}Line 1\\NLine 2`,
          outputLabel: "Đầu ra xuất tệp (ASS v4.00+ Default sạch)",
          outputCode: `[Script Info]
Title: Generated by SubtitleAI
ScriptType: v4.00+
WrapStyle: 0
ScaledBorderAndShadow: yes
YCbCr Matrix: None

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Arial,20,&H00FFFFFF,&H000000FF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,2,2,10,10,10,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,0:00:01.20,0:00:04.50,Default,,0,0,0,,Dòng 1\\NDòng 2`,
        },
        promptTemplate: {
          title: "Mẫu Prompt cho Fansub Anime & Phim Bộ",
          description:
            "Dán mẫu này vào mục Tùy chỉnh prompt khi dịch tập phim anime, phim Nhật/Hàn hoặc hoạt hình Trung Quốc. Giữ nguyên biến {language}.",
          promptLabel: "Prompt giữ sắc thái xưng hô anime/phim bộ (giữ {language})",
          promptText:
            "Dịch phụ đề anime/phim bộ sau sang {language}. Giữ đúng sắc thái xưng hô của từng nhân vật (thân mật, kính trọng hoặc cổ trang), xử lý tự nhiên các kính ngữ theo văn phong fansub {language}, giữ nguyên các dấu xuống dòng sẵn có và viết câu thoại gọn gàng.",
        },
        comparisonSection: {
          title: "So sánh thực tế: SubtitleAI vs. Aegisub vs. Subtitle Edit",
          rows: [
            {
              label: "Typeset & Thẻ định dạng {\\...}",
              summary:
                "Aegisub và Subtitle Edit giữ nguyên nhiều style phông chữ, tọa độ biển hiệu \\pos và hiệu ứng karaoke. SubtitleAI lọc bỏ thẻ {\\...} khi nhập và xuất style Default Arial gọn—hãy dùng Aegisub sau bước dịch nếu cần typeset phức tạp.",
            },
            {
              label: "Dòng Comment: & Mẫu Karaoke",
              summary:
                "SubtitleAI bỏ qua hoàn toàn các dòng Comment: để mẫu karaoke hay ghi chú của biên dịch trong Aegisub không bị gửi đi dịch.",
            },
            {
              label: "Dịch AI giữ ngữ cảnh trên trình duyệt",
              summary:
                "SubtitleAI vượt trội ở tốc độ dịch theo lô ngay trên trình duyệt với ngữ cảnh 3 dòng, 7 mô hình Gemini + OpenRouter và Gợi ý AI 3 sắc thái mà không cần cài phần mềm.",
            },
            {
              label: "Chuyển đổi định dạng gọn nhẹ",
              summary:
                "Biến tệp fansub .ass nặng nề thành .srt hoặc .vtt nhẹ nhàng (hoặc ASS song ngữ dùng \\N) chỉ với 1 nhấp chuột để xem trên TV, điện thoại hoặc trình duyệt.",
            },
          ],
        },
        faqTitle: "Câu hỏi thường gặp về ASS (.ass)",
        faqs: [
          {
            question:
              "Thẻ {\\pos}, {\\fad} và các mục [V4+ Styles] tùy chỉnh có được giữ lại khi xuất .ass không?",
            answer:
              "Không. SubtitleAI loại bỏ thẻ ghi đè nội dòng {\\...} khi nhập để mã định dạng không làm hỏng bản dịch AI, và xuất tệp ASS v4.00+ sạch với style Default Arial. Nếu cần typeset biển hiệu phức tạp, bạn nên căn chỉnh lại bằng Aegisub sau khi dịch xong lời thoại.",
          },
          {
            question:
              "Dấu phẩy bên trong lời thoại của dòng Dialogue ASS có bị cắt mất không?",
            answer:
              "Không. Sau khi đọc cột Format: trong [Events], trình phân tích lấy toàn bộ phần từ cột Text đến hết dòng và nối lại bằng dấu phẩy nên không mất dấu câu.",
          },
          {
            question:
              "Phụ đề nhiều dòng và phụ đề ASS song ngữ được định dạng ra sao khi xuất?",
            answer:
              "Mọi dấu xuống dòng chuẩn—bao gồm cả cặp câu gốc + bản dịch khi xuất ASS song ngữ—đều được chuyển thành ký tự ngắt dòng \\N bên trong từng dòng Dialogue:.",
          },
        ],
        relatedLinksTitle: "Định dạng & Hướng dẫn liên quan",
        relatedLinks: [
          {
            href: "/vi/translate-srt",
            label: "Dịch SRT (.srt)",
            description: "Chuyển hội thoại ASS sang SubRip tiêu chuẩn",
          },
          {
            href: "/vi/translate-vtt",
            label: "Dịch WebVTT (.vtt)",
            description: "HTML5 <track>, khóa học LMS & lọc khối NOTE/STYLE",
          },
          {
            href: "/vi/bilingual-subtitles",
            label: "Phụ đề song ngữ",
            description: "Xuất ASS song ngữ \\N & Chia đôi màn hình",
          },
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI - Trình dịch phụ đề ASS",
        softwareDescription:
          "Công cụ dịch phụ đề SubStation Alpha (.ass) miễn phí trên trình duyệt cho fansub anime và phim bộ. Tách cột Dialogue trong [Events], bỏ qua Comment:, lọc thẻ {...}, giữ \\N và xuất ASS v4.00+, SRT hoặc VTT.",
        breadcrumbName: "Dịch ASS",
        featureList: [
          "Đọc cột Format: trong [Events] linh hoạt và bỏ qua dòng Comment:",
          "Loại bỏ thẻ ghi đè {\\...} nội dòng và giữ nguyên ngắt dòng \\N",
          "Bảo toàn dấu phẩy trong lời thoại Dialogue: và làm tròn thời gian chuẩn",
          "Prompt {language} cho anime & phim bộ kết hợp ngữ cảnh 3 dòng",
          "Xuất tệp ASS v4.00+ sạch, ASS song ngữ, SRT hoặc VTT",
        ],
      },
    },
  },

  bilingual: {
    enPath: "/bilingual-subtitles",
    viPath: "/vi/bilingual-subtitles",
    en: {
      metadata: {
        title: "Bilingual Subtitles Generator — Immersion, Shadowing & Split View",
        description:
          "Create dual-language subtitles for language immersion, shadowing, and bilingual video review. Exports <name>_bilingual_<language> in SRT, VTT, and ASS (\\N), with live Bilingual/Translated/Original video preview and Split View.",
        ogAlt: "SubtitleAI Bilingual Subtitle Generator",
        twitterDescription:
          "Dual-language subtitle studio for language learners & translators. Export _bilingual_<language> in SRT, VTT, or ASS (\\N), practice shadowing with Split View, and refine idioms with 3-style AI Suggestions.",
        keywords: [
          "bilingual subtitles",
          "bilingual subtitle generator",
          "dual language subtitle translator",
          "make bilingual srt",
          "shadowing subtitles",
        ],
      },
      content: {
        badge: "Dual-Language Immersion & Shadowing Studio",
        title:
          "Bilingual Subtitles — Language Immersion, Shadowing & Video Review",
        subtitle:
          "Pair original audio lines directly above natural translations in SRT, VTT, or ASS without juggling two subtitle files. Watch in desktop Split View, toggle Bilingual / Translated / Original overlays as you shadow, and export _bilingual_<language>.<ext> in one click.",
        primaryCtaLabel: "Create Bilingual Subtitles",
        primaryCtaHref: "/",
        secondaryCtaLabel: "Read User Guide",
        secondaryCtaHref: "/guide",
        trustPills: [
          "_bilingual_<language> Export",
          "Split View & Click-to-Seek",
          "Bilingual / Translated / Original",
          "3-Style AI Suggestions",
        ],
        highlightsTitle: "Built for Language Learners & Bilingual Reviewers",
        highlights: [
          {
            title: "Stacked Dual-Line Formatting in SRT, VTT & ASS",
            description:
              "Places the original source text on line 1 and the translated text on line 2 inside every timed cue—or joins them with \\N in ASS—saved as <filename>_bilingual_<language>.<ext>.",
          },
          {
            title: "Shadowing-Friendly Split View & Click-to-Seek",
            description:
              "Toggle Split View on desktop to keep your local MP4/WebM (or CORS-enabled video) beside the full subtitle table. Click any cue row to jump straight back to that phrase while shadowing.",
          },
          {
            title: "Instant Bilingual / Translated / Original Overlay Switch",
            description:
              "Start in Original mode to test listening comprehension, switch to Bilingual inside Video Preview to check vocabulary in context, or isolate Translated lines before exporting.",
          },
          {
            title: "3-Style AI Suggestions for Idioms & Nuance",
            description:
              "When literal machine output misses an idiom, click AI Suggestions on that row to compare Natural / Everyday, Formal / Academic, and Creative / Expressive alternatives side by side.",
          },
        ],
        codeSample: {
          title: "Bilingual Output Comparison: SRT Two-Line Cue vs. ASS \\N",
          subtitle:
            "SubtitleAI exports <filename>_bilingual_<language>.<ext> using newline stacking in SRT/VTT and \\N line breaks inside ASS [Events] Dialogue rows.",
          inputLabel: "Bilingual SRT (clip_bilingual_vietnamese.srt)",
          inputCode: `1
00:00:12,400 --> 00:00:15,850
I couldn't agree more.
Tôi hoàn toàn đồng ý.`,
          outputLabel: "Bilingual ASS (clip_bilingual_vietnamese.ass)",
          outputCode: `[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,0:00:12.40,0:00:15.85,Default,,0,0,0,,I couldn't agree more.\\NTôi hoàn toàn đồng ý.`,
        },
        promptTemplate: {
          title: "Language-Learner & Immersion Prompt Template",
          description:
            "Use this in Customize prompt when generating bilingual study decks or shadowing subtitles so translated lines stay idiomatic yet easy to map back to the spoken source. Keep {language}.",
          promptLabel: "Prompt for bilingual study & shadowing (keep {language})",
          promptText:
            "Translate the following spoken subtitle to {language} for a bilingual language-learning track. Keep the phrasing natural and idiomatic while staying close enough to the original clause structure so learners can match expressions quickly. Keep lines concise and preserve existing line breaks.",
        },
        comparisonSection: {
          title: "Bilingual Review & Shadowing Toolkit Inside SubtitleAI",
          rows: [
            {
              label: "Split View (Desktop Side-by-Side)",
              summary:
                "Pairs the live HTML5 video player beside the editable cue table so you can read ahead, edit phrasing inline (Enter to save), and replay lines without scrolling away.",
            },
            {
              label: "3-Mode Video Track Overlay",
              summary:
                "Switch live WebVTT tracks between Bilingual (both lines), Translated, and Original—even during fullscreen playback—without re-exporting.",
            },
            {
              label: "3-Style AI Suggestions",
              summary:
                "Click AI Suggestions on any tricky line to inspect Natural / Everyday, Formal / Academic, and Creative / Expressive options and apply the best fit in one click.",
            },
            {
              label: "Safe Fallback for Untranslated Cues",
              summary:
                "If any cue has an error or hasn't finished translating yet, bilingual export safely falls back to the original line without corrupting cue count or timestamps.",
            },
          ],
        },
        faqTitle: "Bilingual Subtitles Frequently Asked Questions",
        faqs: [
          {
            question:
              "What filename and line order does Export Bilingual Subtitle use?",
            answer:
              "It downloads <filename>_bilingual_<language>.<ext> (with spaces in the language name converted to underscores). Each cue places the original text first, followed by a newline (or \\N in ASS) and the translated text.",
          },
          {
            question:
              "Which format—SRT, VTT, or ASS—is best for dual-language playback?",
            answer:
              "Bilingual .srt works across almost all desktop players (VLC, IINA, PotPlayer, mpv). Choose .vtt for browser <video> players and course platforms, or .ass when your player relies on \\N line breaks inside SubStation Alpha scripts.",
          },
          {
            question:
              "Can I refine idioms in a bilingual subtitle before downloading?",
            answer:
              "Yes. Use inline editing on any row or click AI Suggestions to generate Natural / Everyday, Formal / Academic, and Creative / Expressive variations, and check line wrapping in Bilingual Video Preview before exporting.",
          },
        ],
        relatedLinksTitle: "Format Guides & Related Workflows",
        relatedLinks: [
          {
            href: "/translate-srt",
            label: "Translate SRT (.srt)",
            description: "SubRip timing normalization & NLE workflows",
          },
          {
            href: "/translate-vtt",
            label: "Translate WebVTT (.vtt)",
            description: "HTML5 <track>, LMS courses & NOTE/STYLE parsing",
          },
          {
            href: "/translate-ass",
            label: "Translate ASS (.ass)",
            description: "Anime fansubbing, [Events] parsing & Aegisub notes",
          },
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI Bilingual Subtitle Generator",
        softwareDescription:
          "Free browser-based bilingual subtitle studio for language immersion, shadowing, and dual-language video review. Exports _bilingual_<language> in SRT, VTT, and ASS (\\N) with Split View and 3-style AI Suggestions.",
        breadcrumbName: "Bilingual Subtitles",
        featureList: [
          "Export <filename>_bilingual_<language> in SRT, VTT, and ASS (\\N)",
          "Desktop Split View with click-to-seek cue navigation",
          "Live Bilingual, Translated, and Original WebVTT video overlays",
          "3-style AI Suggestions (Natural, Formal, Creative) for idioms",
          "Language-learner {language} prompt template and safe cue fallback",
        ],
      },
    },
    vi: {
      metadata: {
        title: "Tạo Phụ Đề Song Ngữ — Học Ngoại Ngữ, Shadowing & Chia Đôi Màn Hình",
        description:
          "Tạo phụ đề song ngữ cho việc học ngoại ngữ, luyện nói shadowing và kiểm duyệt video hai ngôn ngữ. Xuất tệp <tên>_bilingual_<ngôn_ngữ> dạng SRT, VTT, ASS (\\N) cùng Chia đôi màn hình và Xem trước Song ngữ / Bản dịch / Nguyên bản.",
        ogAlt: "Công cụ tạo phụ đề song ngữ SubtitleAI",
        twitterDescription:
          "Studio phụ đề song ngữ cho người học ngoại ngữ & dịch giả. Xuất _bilingual_<ngôn_ngữ> dạng SRT, VTT, ASS (\\N), luyện shadowing với Chia đôi màn hình và Gợi ý AI 3 sắc thái.",
        keywords: [
          "tạo phụ đề song ngữ",
          "dịch phụ đề song ngữ",
          "xuất file srt song ngữ",
          "phụ đề song ngữ học tiếng anh",
        ],
      },
      content: {
        badge: "Học ngoại ngữ, Shadowing & Kiểm duyệt song ngữ",
        title:
          "Tạo Phụ Đề Song Ngữ — Học Qua Phim, Shadowing & Chia Đôi Màn Hình",
        subtitle:
          "Ghép câu thoại gốc ngay phía trên bản dịch trong cùng một tệp SRT, VTT hoặc ASS mà không cần nạp hai track rời. Luyện nghe nói với Chia đôi màn hình trên máy tính, bật tắt lớp phủ Song ngữ / Bản dịch / Nguyên bản và xuất _bilingual_<ngôn_ngữ>.<đuôi> chỉ với 1 nhấp chuột.",
        primaryCtaLabel: "Tạo phụ đề song ngữ ngay",
        primaryCtaHref: "/vi",
        secondaryCtaLabel: "Xem hướng dẫn sử dụng",
        secondaryCtaHref: "/vi/guide",
        trustPills: [
          "Xuất _bilingual_<ngôn_ngữ>",
          "Chia đôi màn hình & Nhấp để tua",
          "Đổi Song ngữ / Bản dịch / Nguyên bản",
          "Gợi ý AI 3 sắc thái",
        ],
        highlightsTitle: "Thiết kế cho người học ngoại ngữ & kiểm duyệt bản dịch",
        highlights: [
          {
            title: "Xếp chồng hai dòng chuẩn trên SRT, VTT & ASS",
            description:
              "Đặt nguyên văn ở dòng 1 và bản dịch ở dòng 2 trong từng mốc thời gian—hoặc nối bằng \\N trong ASS—lưu thành <tên_tệp>_bilingual_<ngôn_ngữ>.<đuôi>.",
          },
          {
            title: "Chia đôi màn hình & Nhấp dòng để tua luyện Shadowing",
            description:
              "Bật Chia đôi màn hình trên máy tính để đặt video MP4/WebM (hoặc URL có CORS) ngay cạnh bảng phụ đề. Nhấp vào bất kỳ dòng nào để tua lại đúng câu đó khi luyện nói.",
          },
          {
            title: "Chuyển nhanh chế độ Song ngữ / Bản dịch / Nguyên bản",
            description:
              "Xem ở chế độ Nguyên bản để tự luyện nghe, chuyển sang Song ngữ trong Xem trước video để đối chiếu từ vựng theo ngữ cảnh hoặc tách riêng Bản dịch trước khi xuất.",
          },
          {
            title: "Gợi ý AI 3 sắc thái cho thành ngữ khó",
            description:
              "Khi câu dịch tự động chưa mượt, nhấn Gợi ý AI ở dòng đó để đối chiếu 3 phương án Tự nhiên / Thông dụng, Trang trọng / Học thuật và Sáng tạo / Biểu cảm.",
          },
        ],
        codeSample: {
          title: "So sánh đầu ra song ngữ: SRT 2 dòng vs. ASS \\N",
          subtitle:
            "SubtitleAI xuất <tên_tệp>_bilingual_<ngôn_ngữ>.<đuôi> bằng xuống dòng chuẩn trong SRT/VTT và ký tự \\N bên trong dòng Dialogue của ASS.",
          inputLabel: "SRT song ngữ (clip_bilingual_vietnamese.srt)",
          inputCode: `1
00:00:12,400 --> 00:00:15,850
I couldn't agree more.
Tôi hoàn toàn đồng ý.`,
          outputLabel: "ASS song ngữ (clip_bilingual_vietnamese.ass)",
          outputCode: `[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,0:00:12.40,0:00:15.85,Default,,0,0,0,,I couldn't agree more.\\NTôi hoàn toàn đồng ý.`,
        },
        promptTemplate: {
          title: "Mẫu Prompt tối ưu cho Học ngoại ngữ & Luyện nghe nói",
          description:
            "Dán vào mục Tùy chỉnh prompt khi tạo phụ đề song ngữ học qua phim hoặc shadowing để bản dịch vừa tự nhiên vừa dễ đối chiếu cấu trúc câu gốc. Giữ nguyên {language}.",
          promptLabel: "Prompt cho phụ đề học tập song ngữ (giữ {language})",
          promptText:
            "Dịch phụ đề hội thoại sau sang {language} cho bản phụ đề song ngữ học ngoại ngữ. Giữ cách diễn đạt tự nhiên nhưng đủ sát cấu trúc vế câu gốc để người học dễ đối chiếu cụm từ nhanh chóng. Giữ câu ngắn gọn và giữ nguyên dấu xuống dòng sẵn có.",
        },
        comparisonSection: {
          title: "Bộ công cụ luyện Shadowing & Đối chiếu song ngữ trong SubtitleAI",
          rows: [
            {
              label: "Chia đôi màn hình (Desktop Split View)",
              summary:
                "Đặt trình phát video HTML5 song song với bảng phụ đề giúp bạn vừa nghe, vừa sửa trực tiếp từng dòng (Enter để lưu) mà không bị trôi trang.",
            },
            {
              label: "Chuyển 3 chế độ lớp phủ Video",
              summary:
                "Đổi trực tiếp giữa Song ngữ (cả hai dòng), Bản dịch và Nguyên bản ngay trên video—kể cả khi bật toàn màn hình—mà không cần xuất tệp lại.",
            },
            {
              label: "Gợi ý AI 3 sắc thái",
              summary:
                "Nhấn Gợi ý AI trên những câu chơi chữ hoặc thành ngữ để xem 3 lựa chọn Tự nhiên, Trang trọng, Sáng tạo và áp dụng chỉ bằng 1 nhấp chuột.",
            },
            {
              label: "Giữ nguyên văn an toàn nếu thiếu bản dịch",
              summary:
                "Nếu dòng nào bị lỗi hoặc chưa dịch xong, chức năng xuất song ngữ tự giữ lại câu gốc của dòng đó mà không làm lệch số lượng hay mốc thời gian.",
            },
          ],
        },
        faqTitle: "Câu hỏi thường gặp về Phụ đề song ngữ",
        faqs: [
          {
            question:
              "Tệp Xuất phụ đề song ngữ được đặt tên và xếp dòng như thế nào?",
            answer:
              "Tệp tải về có tên <tên_tệp>_bilingual_<ngôn_ngữ>.<đuôi> (khoảng trắng trong tên ngôn ngữ đổi thành dấu gạch dưới). Mỗi dòng phụ đề xếp văn bản gốc ở trên, theo sau là xuống dòng (hoặc \\N với ASS) và bản dịch ở dưới.",
          },
          {
            question:
              "Nên chọn SRT, VTT hay ASS khi xem phim phụ đề song ngữ?",
            answer:
              "SRT song ngữ tương thích hầu hết trình phát máy tính (VLC, IINA, PotPlayer, mpv). Chọn .vtt cho trình phát web <video> hoặc nền tảng học tập, và chọn .ass khi trình phát của bạn dùng chuẩn ngắt dòng \\N của SubStation Alpha.",
          },
          {
            question:
              "Tôi có thể chỉnh lại các câu thành ngữ khó trước khi tải bản song ngữ không?",
            answer:
              "Có. Bạn có thể sửa trực tiếp từng dòng trong bảng hoặc dùng Gợi ý AI (Tự nhiên, Trang trọng, Sáng tạo), rồi bật chế độ Song ngữ trong Xem trước video để kiểm tra ngắt dòng trước khi xuất tệp.",
          },
        ],
        relatedLinksTitle: "Định dạng & Hướng dẫn liên quan",
        relatedLinks: [
          {
            href: "/vi/translate-srt",
            label: "Dịch SRT (.srt)",
            description: "Chuẩn hóa SubRip cho YouTube, CapCut & Premiere",
          },
          {
            href: "/vi/translate-vtt",
            label: "Dịch WebVTT (.vtt)",
            description: "HTML5 <track>, khóa học LMS & lọc khối NOTE/STYLE",
          },
          {
            href: "/vi/translate-ass",
            label: "Dịch ASS (.ass)",
            description: "Dịch anime, tách [Events] & so sánh với Aegisub",
          },
        ],
      },
      jsonLd: {
        softwareName: "SubtitleAI - Trình tạo phụ đề song ngữ",
        softwareDescription:
          "Công cụ tạo phụ đề song ngữ miễn phí trên trình duyệt cho học ngoại ngữ, shadowing và kiểm duyệt video. Xuất _bilingual_<ngôn_ngữ> dạng SRT, VTT, ASS (\\N) kèm Chia đôi màn hình và Gợi ý AI 3 sắc thái.",
        breadcrumbName: "Phụ đề song ngữ",
        featureList: [
          "Xuất <tên_tệp>_bilingual_<ngôn_ngữ> dạng SRT, VTT và ASS (\\N)",
          "Chia đôi màn hình trên máy tính kèm nhấp từng dòng để tua video",
          "Lớp phủ video trực tiếp ở chế độ Song ngữ, Bản dịch và Nguyên bản",
          "Gợi ý AI 3 sắc thái (Tự nhiên, Trang trọng, Sáng tạo) cho thành ngữ",
          "Mẫu prompt {language} cho người học ngoại ngữ và cơ chế giữ nguyên văn an toàn",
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
    keywords: localized.metadata.keywords,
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
