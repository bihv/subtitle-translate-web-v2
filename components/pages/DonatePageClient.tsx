"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Bug,
  Check,
  Copy,
  Globe,
  Heart,
  Landmark,
  QrCode,
  Share2,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";
import { cn } from "@/lib/utils";

const GITHUB_REPO_URL = "https://github.com/bihv/subtitle-translate-web-v2";
const SHARE_URL = "https://translate.io.vn/";

export default function DonatePageClient() {
  const { locale, t } = useI18n();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const bankFields = [
    {
      field: "bank",
      label: t("donate.bankName"),
      value: t("donate.bankNameValue"),
    },
    {
      field: "account",
      label: t("donate.accountNumber"),
      value: t("donate.accountNumberValue"),
    },
    {
      field: "holder",
      label: t("donate.accountHolder"),
      value: t("donate.accountHolderValue"),
    },
  ];

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="container max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-12">
      <div className="border-b border-border pb-6 mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {t("donate.title")}
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-1.5 max-w-2xl">
          {t("donate.heroDescription")}
        </p>
      </div>

      {/* Primary Payment Details — Vietnam Domestic Transfer */}
      <section className="mb-8">
        <div className="mb-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-xs font-medium text-muted-foreground mb-2">
            <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("donate.domesticBadge")}</span>
          </div>
          <h2 className="font-display text-lg font-semibold text-foreground">
            {t("donate.domesticTitle")}
          </h2>
          <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
            {t("donate.domesticDescription")}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl bg-card border border-border p-6 text-center flex flex-col items-center justify-center">
            <div className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium text-foreground mb-3">
              <QrCode className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              <span className="font-mono">{t("donate.bankNameValue")}</span>
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-1">
              {t("donate.scanQrTitle")}
            </h3>
            <p className="text-sm text-muted-foreground mb-5 max-w-xs">
              {t("donate.scanQrDescription")}
            </p>
            <div className="p-3 rounded-xl bg-white border border-border">
              <Image
                src="/qr-donate.png"
                alt={t("donate.qrAlt")}
                width={200}
                height={200}
                className="w-[200px] h-[200px] rounded-lg block object-contain"
              />
            </div>
          </div>

          <div className="rounded-xl bg-card border border-border p-6 flex flex-col justify-center">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">
              {t("donate.bankInfoTitle")}
            </h3>
            <div className="space-y-4">
              {bankFields.map((item) => {
                const isCopied = copiedField === item.field;
                return (
                  <div key={item.field}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </span>
                      <span
                        aria-live="polite"
                        className={cn(
                          "text-xs font-medium text-emerald-600 dark:text-emerald-400 transition-opacity duration-150",
                          isCopied ? "opacity-100" : "opacity-0"
                        )}
                      >
                        {t("donate.copied")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div
                        className={cn(
                          "flex-1 rounded-lg px-3.5 py-2.5 font-mono tabular-nums text-sm text-foreground border select-all transition-colors duration-150",
                          isCopied
                            ? "bg-emerald-500/8 border-emerald-500/40"
                            : "bg-muted/50 border-border"
                        )}
                      >
                        {item.value}
                      </div>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(item.value, item.field)}
                        className={cn(
                          "inline-flex items-center justify-center h-10 w-10 shrink-0 rounded-lg border cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                          isCopied
                            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground"
                        )}
                        title={
                          isCopied ? t("donate.copied") : t("donate.copyToClipboard")
                        }
                        aria-label={
                          isCopied ? t("donate.copied") : t("donate.copyToClipboard")
                        }
                      >
                        {isCopied ? (
                          <Check className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Why Donate */}
      <section className="mb-8">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4">
          {t("donate.whyDonate")}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Heart,
              title: t("donate.reason1Title"),
              desc: t("donate.reason1Description"),
            },
            {
              icon: Zap,
              title: t("donate.reason2Title"),
              desc: t("donate.reason2Description"),
            },
            {
              icon: TrendingUp,
              title: t("donate.reason3Title"),
              desc: t("donate.reason3Description"),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl bg-card border border-border p-5"
              >
                <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-muted/60 text-foreground mb-3">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-semibold text-foreground mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* International & Open-Source Support */}
      <section className="mb-8">
        <div className="mb-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-xs font-medium text-muted-foreground mb-2">
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("donate.otherWaysBadge")}</span>
          </div>
          <h2 className="font-display text-lg font-semibold text-foreground">
            {t("donate.otherWays")}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {t("donate.otherWaysDescription")}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {/* Star on GitHub */}
          <div className="min-w-0 flex flex-col rounded-xl bg-card border border-border p-5 transition-colors duration-150 hover:border-foreground/20">
            <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-muted/60 text-foreground mb-3">
              <Star className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3 className="font-display text-base font-semibold text-foreground mb-1">
              {t("donate.starGithubTitle")}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
              {t("donate.starGithubDescription")}
            </p>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 w-full h-9 px-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2"
            >
              <span>{t("donate.starGithubAction")}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Share SubtitleAI */}
          <div className="min-w-0 flex flex-col rounded-xl bg-card border border-border p-5 transition-colors duration-150 hover:border-foreground/20">
            <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-muted/60 text-foreground mb-3">
              <Share2 className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3 className="font-display text-base font-semibold text-foreground mb-1">
              {t("donate.shareTitle")}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
              {t("donate.shareDescription")}
            </p>
            <button
              type="button"
              onClick={() => copyToClipboard(SHARE_URL, "share")}
              className={cn(
                "inline-flex items-center justify-center gap-1.5 w-full h-9 px-3 rounded-lg border text-sm font-medium cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2",
                copiedField === "share"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              {copiedField === "share" ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t("donate.shareLinkCopied")}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t("donate.shareAction")}</span>
                </>
              )}
            </button>
          </div>

          {/* Report Bugs / Suggest Features */}
          <div className="min-w-0 flex flex-col rounded-xl bg-card border border-border p-5 transition-colors duration-150 hover:border-foreground/20">
            <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-muted/60 text-foreground mb-3">
              <Bug className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3 className="font-display text-base font-semibold text-foreground mb-1">
              {t("donate.reportBugsTitle")}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
              {t("donate.reportBugsDescription")}
            </p>
            <Link
              href={locale === "vi" ? "/vi/contact" : "/contact"}
              className="inline-flex items-center justify-center gap-1.5 w-full h-9 px-3 rounded-lg bg-background text-foreground border border-border hover:bg-accent hover:text-accent-foreground text-sm font-medium cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2"
            >
              <span>{t("donate.reportBugsAction")}</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="rounded-xl bg-card border border-border p-5">
        <h2 className="font-display text-base font-semibold text-foreground mb-1">
          {t("donate.thankYouTitle")}
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {t("donate.thankYouMessage")}
        </p>
      </div>
    </div>
  );
}
