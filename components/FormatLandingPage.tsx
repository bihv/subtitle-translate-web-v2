import FormatLandingView, {
  type LandingCodeSample,
  type LandingComparisonRow,
  type LandingComparisonSection,
  type LandingFaq,
  type LandingFormatDetail,
  type LandingHighlight,
  type LandingPromptTemplate,
  type LandingRelatedLink,
  type LandingWorkflowStep,
  type LocalizedLandingContent,
} from "@/components/FormatLandingView";

export type {
  LandingCodeSample,
  LandingComparisonRow,
  LandingComparisonSection,
  LandingFaq,
  LandingFormatDetail,
  LandingHighlight,
  LandingPromptTemplate,
  LandingRelatedLink,
  LandingWorkflowStep,
  LocalizedLandingContent,
};

export interface FormatLandingJsonLdConfig {
  path: string;
  softwareName?: string;
  softwareDescription: string;
  featureList: readonly string[];
  inLanguage?: string;
  breadcrumbName: string;
  homeLabel?: string;
  homePath?: string;
}

export interface FormatLandingPageProps extends LocalizedLandingContent {
  lang?: string;
  defaultLocale?: "en" | "vi";
  viContent?: LocalizedLandingContent;
  jsonLd: FormatLandingJsonLdConfig;
}

function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function FormatLandingPage({
  lang,
  defaultLocale,
  viContent,
  jsonLd,
  ...content
}: FormatLandingPageProps) {
  const canonicalUrl = `https://translate.io.vn${jsonLd.path}`;
  const inLanguage = jsonLd.inLanguage ?? defaultLocale ?? "en";
  const activeContent =
    defaultLocale === "vi" && viContent !== undefined ? viContent : content;

  const softwareApplicationJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: jsonLd.softwareName ?? "SubtitleAI",
    url: canonicalUrl,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web",
    browserRequirements: "Requires JavaScript. Modern web browser.",
    inLanguage,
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
    inLanguage,
    mainEntity: activeContent.faqs.map((faq) => ({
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
        item: `https://translate.io.vn${jsonLd.homePath ?? "/"}`,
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
    <>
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
      <FormatLandingView
        lang={lang}
        defaultLocale={defaultLocale}
        content={content}
        viContent={viContent}
      />
    </>
  );
}
