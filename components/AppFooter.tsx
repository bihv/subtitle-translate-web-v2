"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n/I18nContext";
import { StudioBrandMark } from "@/components/AppHeader";
import { openAnalyticsConsentBanner } from "@/lib/consent";

const FOOTER_LINKS = [
  { href: "/", labelKey: "header.translator" },
  { href: "/guide", labelKey: "header.guide" },
  { href: "/contact", labelKey: "header.contact" },
  { href: "/donate", labelKey: "header.donate" },
  { href: "/privacy", labelKey: "header.privacy" },
];

const FOOTER_TOOL_LINKS = [
  { href: "/translate-srt", labelKey: "footer.translateSrt" },
  { href: "/translate-vtt", labelKey: "footer.translateVtt" },
  { href: "/translate-ass", labelKey: "footer.translateAss" },
  { href: "/bilingual-subtitles", labelKey: "footer.bilingualSubtitles" },
  { href: "/vi", labelKey: "footer.vietnamesePage" },
];

export function AppFooter() {
  const { t, setLocale } = useI18n();

  return (
    <footer className="border-t border-border bg-background print:hidden">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col gap-3 text-sm text-muted-foreground">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md py-0.5 font-display text-sm font-semibold text-foreground hover:text-primary cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <StudioBrandMark size="sm" />
            <span>{t("common.appTitle")}</span>
          </Link>

          <nav
            aria-label={t("header.navigation")}
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center min-h-8 px-1 text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors duration-150 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {t(link.labelKey)}
              </Link>
            ))}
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
          {FOOTER_TOOL_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={link.href === "/vi" ? () => setLocale("vi") : undefined}
              className="inline-flex items-center min-h-7 px-1 text-xs text-muted-foreground/85 hover:text-foreground cursor-pointer transition-colors duration-150 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {t(link.labelKey)}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
