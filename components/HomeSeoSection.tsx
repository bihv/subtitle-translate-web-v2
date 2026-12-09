import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FileText,
  Globe,
  HelpCircle,
  Languages,
  MonitorPlay,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const HOME_FAQS = [
  {
    question: "Is SubtitleAI free and private?",
    answer:
      "Yes. SubtitleAI is free to use and runs 100% client-side in your browser. You bring your own Google Gemini or OpenRouter API key (both offer free-tier models), and your subtitles and keys are never uploaded to a SubtitleAI server. Browser key storage is strictly opt-in.",
  },
  {
    question: "Which subtitle formats and languages are supported?",
    answer:
      "You can upload .srt, .vtt, or .ass files one at a time and cross-export into SRT, VTT, or ASS as monolingual or bilingual subtitles across 47+ preset and custom languages. Inline ASS {...} override tags and UTF-8 BOM headers are stripped automatically on import for clean translation.",
  },
  {
    question: "How does live video preview work?",
    answer:
      "Open Video Preview or Split View to load a local video file (such as MP4 or WebM) or a direct, CORS-enabled http:// or https:// video URL, toggle Translated, Bilingual, or Original overlays, and click any subtitle row to seek. YouTube or non-direct streaming page links are not supported.",
  },
  {
    question: "Do I need an API key and internet connection?",
    answer:
      "Yes. You need an internet connection and your own Google Gemini or OpenRouter API key so your browser can send subtitle batches directly to the AI provider. Your local settings remain stored in your browser.",
  },
] as const;

const CAPABILITIES = [
  {
    icon: ShieldCheck,
    title: "100% Client-Side BYOK Privacy",
    description:
      "Bring your own Google Gemini or OpenRouter API key (both include free-tier models). Requests go straight from your browser to the AI provider—keys stay in session memory unless you opt in to browser storage.",
  },
  {
    icon: Sparkles,
    title: "3-Line Rolling Context & Smart Batching",
    description:
      "Dynamic 15–45 cue batches run across 2 concurrent workers with 3-line rolling context for consistent names and tone, automatic HTTP 429 backoff, custom {language} prompts across 47+ languages, and 3-style AI Suggestions.",
  },
  {
    icon: FileText,
    title: "SRT, VTT & ASS Cross-Export + Bilingual",
    description:
      "Process one subtitle file at a time, convert freely between SRT, VTT, and ASS on export, copy translated text, or download dual-language bilingual files. Note: ASS {...} override tags are stripped on import.",
  },
  {
    icon: MonitorPlay,
    title: "Live Video Preview & Row Sync",
    description:
      "Test timing with a local MP4/WebM file or a direct CORS-enabled video URL (no YouTube page links). Switch between Translated, Bilingual, and Original overlays, or click any table row to jump to that cue.",
  },
] as const;

const RESOURCE_LINKS = [
  {
    href: "/translate-srt",
    label: "Translate SRT Files",
    description: "SubRip (.srt) AI translation & timing preservation",
    icon: FileText,
  },
  {
    href: "/translate-vtt",
    label: "Translate WebVTT",
    description: "Course & HTML5 .vtt subtitle translation",
    icon: FileText,
  },
  {
    href: "/translate-ass",
    label: "Translate ASS Subtitles",
    description: "SubStation Alpha dialogue parsing & export",
    icon: FileText,
  },
  {
    href: "/bilingual-subtitles",
    label: "Bilingual Subtitles",
    description: "Dual-language export for study & review",
    icon: Languages,
  },
  {
    href: "/guide",
    label: "User Guide",
    description: "API setup, prompts, shortcuts & troubleshooting",
    icon: BookOpen,
  },
  {
    href: "/privacy",
    label: "Privacy Policy",
    description: "Client-side BYOK & opt-in analytics details",
    icon: ShieldCheck,
  },
  {
    href: "/vi",
    label: "Tiếng Việt",
    description: "Trang giới thiệu dịch phụ đề AI bằng Tiếng Việt",
    icon: Globe,
  },
] as const;

export default function HomeSeoSection() {
  return (
    <section
      aria-labelledby="home-overview-heading"
      className="mt-12 border-t border-border pt-10 pb-4 space-y-10"
    >
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Browser-Based AI Subtitle Studio
        </p>
        <h2
          id="home-overview-heading"
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1.5"
        >
          Private, Context-Aware Subtitle Translation in Your Browser
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground mt-2 leading-relaxed">
          SubtitleAI translates SRT, VTT, and ASS subtitle files into 47+ languages using your own
          Google Gemini or OpenRouter API key—with no server uploads, rolling dialogue context,
          synchronized video preview, and one-click bilingual export.
        </p>
      </div>

      {/* Core Capabilities */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CAPABILITIES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-xl border border-border bg-card p-5 flex items-start gap-3.5"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Compact 4-Question FAQ */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-4.5 w-4.5 text-primary" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold tracking-tight text-foreground">
            Quick Answers
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HOME_FAQS.map((faq) => (
            <article
              key={faq.question}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="font-display text-sm sm:text-base font-semibold text-foreground">
                {faq.question}
              </h3>
              <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Internal Guides & Format Pages */}
      <div className="space-y-3">
        <h2 className="font-display text-lg font-semibold text-foreground">
          Formats, Guides & Resources
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {RESOURCE_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="group rounded-xl border border-border bg-card px-4 py-3.5 hover:border-primary/40 hover:bg-accent/40 transition-colors flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <Icon
                    className="h-4 w-4 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      {link.label}
                    </span>
                    <span className="block text-xs text-muted-foreground mt-0.5 leading-snug">
                      {link.description}
                    </span>
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5 group-hover:text-primary group-hover:translate-x-0.5 transition-all"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
