"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Bug,
  Check,
  Copy,
  Heart,
  QrCode,
  Share2,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";
import { cn } from "@/lib/utils";

export default function DonatePageClient() {
  const { t } = useI18n();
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

      {/* Primary Payment Details */}
      <section className="grid gap-5 md:grid-cols-2 mb-8">
        <div className="rounded-xl bg-card border border-border p-6 text-center flex flex-col items-center justify-center">
          <div className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium text-foreground mb-3">
            <QrCode className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            <span className="font-mono">{t("donate.bankNameValue")}</span>
          </div>
          <h2 className="font-display text-lg font-semibold text-foreground mb-1">
            {t("donate.scanQrTitle")}
          </h2>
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
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">
            {t("donate.bankInfoTitle")}
          </h2>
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

      {/* Other Ways */}
      <section className="mb-8">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4">
          {t("donate.otherWays")}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Share2,
              text: t("donate.shareWithFriends"),
            },
            {
              icon: Bug,
              text: t("donate.reportBugs"),
            },
            {
              icon: Star,
              text: t("donate.leaveReview"),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.text}
                className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border"
              >
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-border bg-muted/60 text-foreground shrink-0">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <p className="text-sm text-foreground leading-relaxed pt-0.5">
                  {item.text}
                </p>
              </div>
            );
          })}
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
