import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  HelpCircle,
  Sparkles,
} from "lucide-react";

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

export interface FormatLandingJsonLdConfig {
  path: string;
  softwareName?: string;
  softwareDescription: string;
  featureList: readonly string[];
  inLanguage?: string;
  breadcrumbName: string;
  homeLabel?: string;
}

export interface FormatLandingPageProps {
  lang?: string;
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
  formatDetailsTitle: string;
  formatDetails: readonly LandingFormatDetail[];
  workflowTitle?: string;
  workflowSteps: readonly LandingWorkflowStep[];
  limitationsTitle?: string;
  limitations: readonly string[];
  faqTitle?: string;
  faqs: readonly LandingFaq[];
  relatedLinksTitle?: string;
  relatedLinks: readonly LandingRelatedLink[];
  jsonLd: FormatLandingJsonLdConfig;
}

function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function FormatLandingPage({
  lang,
  badge,
  title,
  subtitle,
  primaryCtaLabel = "Open Translator",
  primaryCtaHref = "/",
  secondaryCtaLabel = "Read User Guide",
  secondaryCtaHref = "/guide",
  trustPills = [
    "100% Client-Side BYOK",
    "Gemini & OpenRouter",
    "47+ Languages",
    "Bilingual & Cross-Format Export",
  ],
  highlightsTitle = "Core Capabilities",
  highlights,
  formatDetailsTitle,
  formatDetails,
  workflowTitle = "How It Works",
  workflowSteps,
  limitationsTitle = "Important Notes & Boundaries",
  limitations,
  faqTitle = "Frequently Asked Questions",
  faqs,
  relatedLinksTitle = "Related Formats & Guides",
  relatedLinks,
  jsonLd,
}: FormatLandingPageProps) {
  const canonicalUrl = `https://translate.io.vn${jsonLd.path}`;

  const softwareApplicationJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: jsonLd.softwareName ?? "SubtitleAI",
    url: canonicalUrl,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web",
    browserRequirements: "Requires JavaScript. Modern web browser.",
    inLanguage: jsonLd.inLanguage ?? "en",
    description: jsonLd.softwareDescription,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [...jsonLd.featureList],
  };

  const faqPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: jsonLd.homeLabel ?? "Home",
        item: "https://translate.io.vn/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: jsonLd.breadcrumbName,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <div
      lang={lang}
      className="container max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-12 space-y-10"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(softwareApplicationJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(faqPageJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />

      {/* Hero */}
      <header className="border-b border-border pb-8 space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span>{badge}</span>
        </div>

        <div className="space-y-3 max-w-3xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {subtitle}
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
            <BookOpen className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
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
          {highlights.map((item) => (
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

      {/* Format Specifics */}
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
        <div className="rounded-xl border border-border bg-card divide-y divide-border">
          {formatDetails.map((row) => (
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
        </div>
      </section>

      {/* Workflow Steps */}
      <section aria-labelledby="landing-workflow" className="space-y-4">
        <h2
          id="landing-workflow"
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground"
        >
          {workflowTitle}
        </h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {workflowSteps.map((step, index) => (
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

      {/* Accurate Limitations */}
      <section
        aria-labelledby="landing-limitations"
        className="rounded-xl border border-primary/20 bg-primary/5 p-5 space-y-3"
      >
        <div className="flex items-center gap-2">
          <AlertCircle className="h-4.5 w-4.5 text-primary shrink-0" aria-hidden="true" />
          <h2
            id="landing-limitations"
            className="font-display text-base font-semibold text-foreground"
          >
            {limitationsTitle}
          </h2>
        </div>
        <ul className="space-y-1.5 text-sm text-muted-foreground list-disc pl-5">
          {limitations.map((item) => (
            <li key={item} className="leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      </section>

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
          {faqs.map((faq) => (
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
      <section aria-labelledby="landing-related" className="space-y-3 pt-2 border-t border-border">
        <h2
          id="landing-related"
          className="font-display text-lg font-semibold text-foreground"
        >
          {relatedLinksTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {relatedLinks.map((link) => (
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
