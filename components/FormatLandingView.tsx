"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  FileText,
  HelpCircle,
  Layers,
  MessageSquareQuote,
  Sparkles,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";

export interface LandingHighlight {
  title: string;
  description: string;
}

export interface LandingFormatDetail {
  label: string;
  detail: string;
}

export interface LandingWorkflowStep {
  title: string;
  description: string;
}

export interface LandingFaq {
  question: string;
  answer: string;
}

export interface LandingRelatedLink {
  href: string;
  label: string;
  description: string;
}

export interface LandingCodeSample {
  title: string;
  subtitle?: string;
  inputLabel: string;
  inputCode: string;
  outputLabel: string;
  outputCode: string;
}

export interface LandingPromptTemplate {
  title: string;
  description: string;
  promptLabel: string;
  promptText: string;
}

export interface LandingComparisonRow {
  label: string;
  summary: string;
}

export interface LandingComparisonSection {
  title: string;
  rows: readonly LandingComparisonRow[];
}

export interface LocalizedLandingContent {
  badge: string;
  title: string;
  subtitle: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  trustPills?: readonly string[];
  highlightsTitle?: string;
  highlights: readonly LandingHighlight[];
  codeSample?: LandingCodeSample;
  formatDetailsTitle?: string;
  formatDetails?: readonly LandingFormatDetail[];
  promptTemplate?: LandingPromptTemplate;
  comparisonSection?: LandingComparisonSection;
  workflowTitle?: string;
  workflowSteps?: readonly LandingWorkflowStep[];
  limitationsTitle?: string;
  limitations?: readonly string[];
  faqTitle?: string;
  faqs: readonly LandingFaq[];
  relatedLinksTitle?: string;
  relatedLinks: readonly LandingRelatedLink[];
}

export interface FormatLandingViewProps {
  lang?: string;
  defaultLocale?: "en" | "vi";
  content: LocalizedLandingContent;
  viContent?: LocalizedLandingContent;
}

const EN_DEFAULTS = {
  primaryCtaLabel: "Open Translator",
  primaryCtaHref: "/",
  secondaryCtaLabel: "Read User Guide",
  secondaryCtaHref: "/guide",
  trustPills: [
    "100% Client-Side BYOK",
    "Gemini & OpenRouter",
    "47+ Languages",
    "Bilingual & Cross-Format Export",
  ],
  highlightsTitle: "Core Capabilities",
  formatDetailsTitle: "Format Specifications",
  workflowTitle: "How It Works",
  limitationsTitle: "Important Notes & Boundaries",
  faqTitle: "Frequently Asked Questions",
  relatedLinksTitle: "Related Formats & Guides",
  copyPromptLabel: "Copy prompt",
  copiedPromptLabel: "Copied",
} as const;

const VI_DEFAULTS = {
  primaryCtaLabel: "Mở công cụ dịch",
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
  formatDetailsTitle: "Chi tiết định dạng",
  workflowTitle: "Cách hoạt động",
  limitationsTitle: "Lưu ý & Giới hạn quan trọng",
  faqTitle: "Câu hỏi thường gặp",
  relatedLinksTitle: "Định dạng & Hướng dẫn liên quan",
  copyPromptLabel: "Sao chép prompt",
  copiedPromptLabel: "Đã sao chép",
} as const;

export default function FormatLandingView({
  lang,
  defaultLocale,
  content,
  viContent,
}: FormatLandingViewProps) {
  const { locale } = useI18n();
  const effectiveLocale = defaultLocale ?? locale;
  const isViActive = effectiveLocale === "vi" && viContent !== undefined;
  const active = isViActive ? viContent : content;
  const defaults = effectiveLocale === "vi" ? VI_DEFAULTS : EN_DEFAULTS;
  const activeLang = isViActive ? "vi" : lang ?? effectiveLocale;

  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyPrompt = async (promptText: string) => {
    try {
      await navigator.clipboard?.writeText(promptText);
      setCopiedPrompt(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopiedPrompt(false);
      }, 2000);
    } catch {
      // Clipboard API unavailable in non-secure context
    }
  };

  const primaryCtaLabel = active.primaryCtaLabel ?? defaults.primaryCtaLabel;
  const primaryCtaHref =
    active.primaryCtaHref ?? content.primaryCtaHref ?? defaults.primaryCtaHref;
  const secondaryCtaLabel =
    active.secondaryCtaLabel ?? defaults.secondaryCtaLabel;
  const secondaryCtaHref =
    active.secondaryCtaHref ??
    content.secondaryCtaHref ??
    defaults.secondaryCtaHref;
  const trustPills = active.trustPills ?? defaults.trustPills;
  const highlightsTitle = active.highlightsTitle ?? defaults.highlightsTitle;
  const formatDetailsTitle =
    active.formatDetailsTitle ?? defaults.formatDetailsTitle;
  const workflowTitle = active.workflowTitle ?? defaults.workflowTitle;
  const limitationsTitle = active.limitationsTitle ?? defaults.limitationsTitle;
  const faqTitle = active.faqTitle ?? defaults.faqTitle;
  const relatedLinksTitle =
    active.relatedLinksTitle ?? defaults.relatedLinksTitle;

  return (
    <div
      lang={activeLang}
      className="container max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-12 space-y-10"
    >
      {/* Hero */}
      <header className="border-b border-border pb-8 space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span>{active.badge}</span>
        </div>

        <div className="space-y-3 max-w-3xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            {active.title}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {active.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {trustPills.map((pill) => (
            <span
              key={pill}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground"
            >
              <CheckCircle2
                className="h-3.5 w-3.5 text-primary shrink-0"
                aria-hidden="true"
              />
              {pill}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href={primaryCtaHref}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
          >
            <span>{primaryCtaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href={secondaryCtaHref}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground hover:bg-accent transition-colors"
          >
            <BookOpen
              className="h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />
            <span>{secondaryCtaLabel}</span>
          </Link>
        </div>
      </header>

      {/* Core Highlights */}
      <section aria-labelledby="landing-highlights" className="space-y-4">
        <h2
          id="landing-highlights"
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground"
        >
          {highlightsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {active.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border bg-card p-5 space-y-1.5"
            >
              <h3 className="font-display text-base font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Code Sample Comparison */}
      {active.codeSample && (
        <section aria-labelledby="landing-code-sample" className="space-y-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Code2 className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
              <h2
                id="landing-code-sample"
                className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground"
              >
                {active.codeSample.title}
              </h2>
            </div>
            {active.codeSample.subtitle && (
              <p className="text-sm text-muted-foreground leading-relaxed">
                {active.codeSample.subtitle}
              </p>
            )}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl border border-border bg-card overflow-hidden flex flex-col">
              <div className="border-b border-border bg-muted/50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {active.codeSample.inputLabel}
              </div>
              <pre className="p-4 text-xs sm:text-[13px] leading-relaxed font-mono text-foreground overflow-x-auto flex-1">
                <code>{active.codeSample.inputCode}</code>
              </pre>
            </div>
            <div className="rounded-xl border border-primary/25 bg-card overflow-hidden flex flex-col">
              <div className="border-b border-primary/20 bg-primary/5 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-primary">
                {active.codeSample.outputLabel}
              </div>
              <pre className="p-4 text-xs sm:text-[13px] leading-relaxed font-mono text-foreground overflow-x-auto flex-1">
                <code>{active.codeSample.outputCode}</code>
              </pre>
            </div>
          </div>
        </section>
      )}

      {/* Format Specifics */}
      {active.formatDetails && active.formatDetails.length > 0 && (
        <section aria-labelledby="landing-format-details" className="space-y-4">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2
              id="landing-format-details"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground"
            >
              {formatDetailsTitle}
            </h2>
          </div>
          <dl className="rounded-xl border border-border bg-card divide-y divide-border">
            {active.formatDetails.map((row) => (
              <div
                key={row.label}
                className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-6"
              >
                <dt className="text-sm font-semibold text-foreground sm:w-52 shrink-0">
                  {row.label}
                </dt>
                <dd className="text-sm text-muted-foreground leading-relaxed">
                  {row.detail}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Format / Use-Case Prompt Template */}
      {active.promptTemplate && (
        <section
          aria-labelledby="landing-prompt-template"
          className="rounded-xl border border-border bg-card p-5 space-y-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2">
              <MessageSquareQuote
                className="h-5 w-5 text-primary shrink-0"
                aria-hidden="true"
              />
              <h2
                id="landing-prompt-template"
                className="font-display text-lg sm:text-xl font-bold tracking-tight text-foreground"
              >
                {active.promptTemplate.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleCopyPrompt(active.promptTemplate!.promptText)}
              className="inline-flex items-center self-start sm:self-auto gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:bg-accent transition-colors"
            >
              {copiedPrompt ? (
                <>
                  <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{defaults.copiedPromptLabel}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  <span>{defaults.copyPromptLabel}</span>
                </>
              )}
            </button>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {active.promptTemplate.description}
          </p>
          <div className="rounded-lg border border-border bg-muted/40 overflow-hidden">
            <div className="border-b border-border px-3.5 py-2 text-xs font-medium text-muted-foreground">
              {active.promptTemplate.promptLabel}
            </div>
            <pre className="p-3.5 text-xs sm:text-[13px] leading-relaxed font-mono text-foreground whitespace-pre-wrap break-words">
              <code>{active.promptTemplate.promptText}</code>
            </pre>
          </div>
        </section>
      )}

      {/* Comparison / Pitfalls / Integration Matrix */}
      {active.comparisonSection && active.comparisonSection.rows.length > 0 && (
        <section aria-labelledby="landing-comparison" className="space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
            <h2
              id="landing-comparison"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground"
            >
              {active.comparisonSection.title}
            </h2>
          </div>
          <div className="rounded-xl border border-border bg-card divide-y divide-border">
            {active.comparisonSection.rows.map((row) => (
              <div
                key={row.label}
                className="p-4 sm:px-5 grid grid-cols-1 md:grid-cols-[minmax(180px,240px)_1fr] gap-2 md:gap-6 items-baseline"
              >
                <div className="text-sm font-semibold text-foreground">
                  {row.label}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {row.summary}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Workflow Steps */}
      {active.workflowSteps && active.workflowSteps.length > 0 && (
        <section aria-labelledby="landing-workflow" className="space-y-4">
          <h2
            id="landing-workflow"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground"
          >
            {workflowTitle}
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {active.workflowSteps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-xl border border-border bg-card p-5 flex items-start gap-3.5"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/20 font-mono text-xs font-semibold">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Accurate Limitations */}
      {active.limitations && active.limitations.length > 0 && (
        <section
          aria-labelledby="landing-limitations"
          className="rounded-xl border border-primary/20 bg-primary/5 p-5 space-y-3"
        >
          <div className="flex items-center gap-2">
            <AlertCircle
              className="h-4.5 w-4.5 text-primary shrink-0"
              aria-hidden="true"
            />
            <h2
              id="landing-limitations"
              className="font-display text-base font-semibold text-foreground"
            >
              {limitationsTitle}
            </h2>
          </div>
          <ul className="space-y-1.5 text-sm text-muted-foreground list-disc pl-5">
            {active.limitations.map((item) => (
              <li key={item} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* FAQ */}
      <section aria-labelledby="landing-faq" className="space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2
            id="landing-faq"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground"
          >
            {faqTitle}
          </h2>
        </div>
        <div className="space-y-3">
          {active.faqs.map((faq) => (
            <article
              key={faq.question}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="font-display text-base font-semibold text-foreground">
                {faq.question}
              </h3>
              <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Related Links */}
      <section
        aria-labelledby="landing-related"
        className="space-y-3 pt-2 border-t border-border"
      >
        <h2
          id="landing-related"
          className="font-display text-lg font-semibold text-foreground"
        >
          {relatedLinksTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {active.relatedLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group rounded-xl border border-border bg-card p-4 hover:border-primary/40 hover:bg-accent/40 transition-colors flex items-start justify-between gap-3"
            >
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {link.label}
                </span>
                <span className="block text-xs text-muted-foreground mt-0.5 leading-snug">
                  {link.description}
                </span>
              </div>
              <ArrowRight
                className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5 group-hover:text-primary group-hover:translate-x-0.5 transition-all"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
