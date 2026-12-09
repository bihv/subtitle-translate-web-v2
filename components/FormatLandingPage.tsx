import FormatLandingView, {
  type LandingFaq,
  type LandingFormatDetail,
  type LandingHighlight,
  type LandingRelatedLink,
  type LandingWorkflowStep,
  type LocalizedLandingContent,
} from "@/components/FormatLandingView";

export type {
  LandingFaq,
  LandingFormatDetail,
  LandingHighlight,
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
}

export interface FormatLandingPageProps extends LocalizedLandingContent {
  lang?: string;
  viContent?: LocalizedLandingContent;
  jsonLd: FormatLandingJsonLdConfig;
}

function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function FormatLandingPage({
  lang,
  viContent,
  jsonLd,
  ...content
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
    mainEntity: content.faqs.map((faq) => ({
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
      <FormatLandingView lang={lang} content={content} viContent={viContent} />
    </>
  );
}
