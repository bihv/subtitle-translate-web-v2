import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";

export const metadata: Metadata = {
  title: "Translate SRT Files Free with AI",
  description:
    "Translate SubRip (.srt) subtitle files into 47+ languages 100% client-side using your own Google Gemini or OpenRouter API key, with 3-line rolling context, video preview, and bilingual export.",
  alternates: {
    canonical: "/translate-srt",
  },
  openGraph: {
    title: "Translate SRT Files Free with AI | SubtitleAI",
    description:
      "Translate SubRip (.srt) subtitle files into 47+ languages 100% client-side using your own Google Gemini or OpenRouter API key, with 3-line rolling context, video preview, and bilingual export.",
    url: "/translate-srt",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Translate SRT Subtitles with SubtitleAI",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Translate SRT Files Free with AI | SubtitleAI",
    description:
      "Free browser-based SRT subtitle translator powered by BYOK Gemini & OpenRouter. Preserves SubRip timestamps, supports 47+ languages, bilingual export, and live video preview.",
    images: ["/og-image.jpg"],
  },
};

export default function TranslateSrtPage() {
  return (
    <FormatLandingPage
      badge="SubRip (.srt) AI Translator"
      title="Translate SRT Subtitle Files Online — Free & Client-Side"
      subtitle="Upload any .srt file and translate dialogue into 47+ languages directly in your browser using Google Gemini or OpenRouter. SubRip timestamps stay intact while 3-line rolling context keeps names and tone consistent."
      primaryCtaLabel="Translate SRT Now"
      highlights={[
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
      ]}
      formatDetailsTitle="SRT (.srt) Format Support Details"
      formatDetails={[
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
      ]}
      workflowSteps={[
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
      ]}
      limitations={[
        "SubtitleAI processes one .srt file at a time to keep rolling context and video preview accurate; drag and drop a new file anytime to replace it.",
        "An active internet connection and your own Google Gemini or OpenRouter API key are required.",
        "Live video preview supports local video files or direct CORS-enabled HTTP/HTTPS video URLs (YouTube page links are not supported).",
      ]}
      faqs={[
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
      ]}
      relatedLinks={[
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
      ]}
      jsonLd={{
        path: "/translate-srt",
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
      }}
      viContent={{
        badge: "Trình dịch AI cho SubRip (.srt)",
        title: "Dịch Tệp Phụ Đề SRT Trực Tuyến — Miễn Phí & Bảo Mật Trình Duyệt",
        subtitle:
          "Tải lên tệp .srt bất kỳ và dịch hội thoại sang hơn 47 ngôn ngữ ngay trên trình duyệt bằng khóa API Google Gemini hoặc OpenRouter của bạn. Mốc thời gian SubRip được giữ nguyên vẹn trong khi ngữ cảnh nối tiếp 3 dòng giúp tên nhân vật và văn phong luôn nhất quán.",
        primaryCtaLabel: "Dịch tệp SRT ngay",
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
            href: "/translate-vtt",
            label: "Dịch WebVTT (.vtt)",
            description: "Dành cho trình phát HTML5 và khóa học trực tuyến",
          },
          {
            href: "/translate-ass",
            label: "Dịch ASS (.ass)",
            description: "Dịch hội thoại SubStation Alpha (.ass)",
          },
          {
            href: "/bilingual-subtitles",
            label: "Phụ đề song ngữ",
            description: "Xuất song ngữ & xem trước lớp phủ song ngữ",
          },
        ],
      }}
    />
  );
}
