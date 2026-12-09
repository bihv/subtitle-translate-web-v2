"use client";

import Link from "next/link";
import { ArrowUpRight, Cookie, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";
import { StudioBrandMark } from "@/components/AppHeader";
import { openAnalyticsConsentBanner } from "@/lib/consent";
import { cn } from "@/lib/utils";

interface FooterNavLink {
  href: string;
  viHref?: string;
  labelKey: string;
  external?: boolean;
}

interface FooterNavColumn {
  id: string;
  headingKey: string;
  className?: string;
  links: FooterNavLink[];
}

const GITHUB_REPO_URL = "https://github.com/bihv/subtitle-translate-web-v2";

const FOOTER_NAV_COLUMNS: FooterNavColumn[] = [
  {
    id: "footer-nav-product",
    headingKey: "footer.productHeading",
    links: [
      { href: "/", viHref: "/vi", labelKey: "header.translator" },
      { href: "/features", viHref: "/vi/features", labelKey: "footer.features" },
      { href: "/guide", viHref: "/vi/guide", labelKey: "header.guide" },
      { href: "/donate", viHref: "/vi/donate", labelKey: "header.donate" },
    ],
  },
  {
    id: "footer-nav-formats",
    headingKey: "footer.formatsHeading",
    links: [
      { href: "/translate-srt", viHref: "/vi/translate-srt", labelKey: "footer.translateSrt" },
      { href: "/translate-vtt", viHref: "/vi/translate-vtt", labelKey: "footer.translateVtt" },
      { href: "/translate-ass", viHref: "/vi/translate-ass", labelKey: "footer.translateAss" },
      {
        href: "/bilingual-subtitles",
        viHref: "/vi/bilingual-subtitles",
        labelKey: "footer.bilingualSubtitles",
      },
    ],
  },
  {
    id: "footer-nav-support",
    headingKey: "footer.supportHeading",
    className: "col-span-2 sm:col-span-1",
    links: [
      { href: "/contact", viHref: "/vi/contact", labelKey: "header.contact" },
      { href: "/privacy", viHref: "/vi/privacy", labelKey: "header.privacy" },
      { href: GITHUB_REPO_URL, labelKey: "footer.githubLabel", external: true },
    ],
  },
];

const FOCUS_RING_CLASS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const FOOTER_LINK_CLASS = cn(
  "inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-7 px-2 -mx-2 sm:px-1.5 sm:-mx-1.5 py-2 sm:py-0.5 rounded-md text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors duration-150 motion-reduce:transition-none",
  FOCUS_RING_CLASS
);

export function AppFooter() {
  const { locale, t } = useI18n();
  const isVi = locale === "vi";
  const homeHref = isVi ? "/vi" : "/";
  const currentYear = String(new Date().getFullYear());

  return (
    <footer className="border-t border-border bg-card/40 print:hidden">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          <div className="lg:col-span-5 flex flex-col items-start">
            <Link
              href={homeHref}
              className={cn(
                "inline-flex items-center gap-2.5 min-h-[44px] sm:min-h-8 py-1 pr-1 rounded-md font-display text-base font-semibold tracking-tight text-foreground hover:text-primary cursor-pointer transition-colors duration-150 motion-reduce:transition-none",
                FOCUS_RING_CLASS
              )}
            >
              <StudioBrandMark size="md" />
              <span>{t("common.appTitle")}</span>
            </Link>

            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t("footer.tagline")}
            </p>

            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium text-foreground">
              <ShieldCheck
                className="h-3.5 w-3.5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>{t("footer.trustBadge")}</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-6 sm:gap-8">
            {FOOTER_NAV_COLUMNS.map((column) => (
              <nav
                key={column.id}
                aria-labelledby={column.id}
                className={column.className}
              >
                <h2
                  id={column.id}
                  className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground"
                >
                  {t(column.headingKey)}
                </h2>
                <ul role="list" className="space-y-0.5">
                  {column.links.map((link) => {
                    const targetHref =
                      isVi && link.viHref ? link.viHref : link.href;

                    if (link.external) {
                      return (
                        <li key={link.href}>
                          <a
                            href={targetHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={FOOTER_LINK_CLASS}
                          >
                            <span>{t(link.labelKey)}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            {" "}
                            <span className="sr-only">
                              {t("footer.externalLinkHint")}
                            </span>
                          </a>
                        </li>
                      );
                    }

                    return (
                      <li key={link.href}>
                        <Link href={targetHref} className={FOOTER_LINK_CLASS}>
                          <span>{t(link.labelKey)}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <span>{t("footer.copyright", { year: currentYear })}</span>
            <span aria-hidden="true">·</span>
            <span>{t("footer.openSourceNote")}</span>
          </div>

          <button
            type="button"
            onClick={openAnalyticsConsentBanner}
            className={cn(
              "inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-8 px-2.5 py-2 sm:py-1 rounded-md border border-border bg-background text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 cursor-pointer transition-colors duration-150 motion-reduce:transition-none",
              FOCUS_RING_CLASS
            )}
          >
            <Cookie className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t("consent.manageButton")}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
