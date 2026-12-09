"use client";

import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { useI18n } from "@/lib/i18n/I18nContext";
import { StudioBrandMark } from "@/components/AppHeader";
import { openAnalyticsConsentBanner } from "@/lib/consent";

interface FooterToolLink {
  href: string;
  viHref: string;
  labelKey: string;
  viLabelKey?: string;
  clickLocale?: Locale;
  viClickLocale?: Locale;
}

const FOOTER_LINKS = [
  { href: "/", viHref: "/vi", labelKey: "header.translator" },
  { href: "/guide", viHref: "/vi/guide", labelKey: "header.guide" },
  { href: "/contact", viHref: "/vi/contact", labelKey: "header.contact" },
  { href: "/donate", viHref: "/vi/donate", labelKey: "header.donate" },
  { href: "/privacy", viHref: "/vi/privacy", labelKey: "header.privacy" },
];

const FOOTER_TOOL_LINKS: FooterToolLink[] = [
  { href: "/translate-srt", viHref: "/vi/translate-srt", labelKey: "footer.translateSrt" },
  { href: "/translate-vtt", viHref: "/vi/translate-vtt", labelKey: "footer.translateVtt" },
  { href: "/translate-ass", viHref: "/vi/translate-ass", labelKey: "footer.translateAss" },
  {
    href: "/bilingual-subtitles",
    viHref: "/vi/bilingual-subtitles",
    labelKey: "footer.bilingualSubtitles",
  },
  {
    href: "/features",
    viHref: "/vi/features",
    labelKey: "footer.features",
  },
  {
    href: "/vi",
    viHref: "/",
    labelKey: "footer.vietnamesePage",
    viLabelKey: "footer.englishPage",
    clickLocale: "vi",
    viClickLocale: "en",
  },
];

export function AppFooter() {
  const { locale, t, setLocale } = useI18n();
  const isVi = locale === "vi";

  return (
    <footer className="border-t border-border bg-background print:hidden">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col gap-3 text-sm text-muted-foreground">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <Link
            href={isVi ? "/vi" : "/"}
            className="inline-flex items-center gap-2 rounded-md py-0.5 font-display text-sm font-semibold text-foreground hover:text-primary cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <StudioBrandMark size="sm" />
            <span>{t("common.appTitle")}</span>
          </Link>

          <nav
            aria-label={t("header.navigation")}
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5"
          >
            {FOOTER_LINKS.map((link) => {
              const targetHref = isVi ? link.viHref : link.href;
              return (
                <Link
                  key={link.href}
                  href={targetHref}
                  className="inline-flex items-center min-h-8 px-1 text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors duration-150 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                >
                  {t(link.labelKey)}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={openAnalyticsConsentBanner}
              className="inline-flex items-center min-h-8 px-1 text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors duration-150 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {t("consent.manageButton")}
            </button>
          </nav>
        </div>

        <nav
          aria-label={t("footer.toolsNavigation")}
          className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-1 border-t border-border/50 pt-3 text-xs text-muted-foreground/85"
        >
          {FOOTER_TOOL_LINKS.map((link) => {
            const targetHref = isVi ? link.viHref : link.href;
            const targetLabelKey =
              isVi && link.viLabelKey ? link.viLabelKey : link.labelKey;
            const targetLocale = isVi ? link.viClickLocale : link.clickLocale;
            return (
              <Link
                key={link.href}
                href={targetHref}
                onClick={targetLocale ? () => setLocale(targetLocale) : undefined}
                className="inline-flex items-center min-h-7 px-1 text-xs text-muted-foreground/85 hover:text-foreground cursor-pointer transition-colors duration-150 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {t(targetLabelKey)}
              </Link>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
