"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Cookie,
  ExternalLink,
  Mail,
  ShieldCheck,
  Trash2,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n/I18nContext";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import { setApiKey as setGeminiModuleKey } from "@/lib/geminiApi";
import { setOpenRouterApiKey as setOpenRouterModuleKey } from "@/lib/openrouterApi";
import {
  clearLocalAppData,
  getAnalyticsConsent,
  setAnalyticsConsent,
  subscribeAnalyticsConsent,
  type AnalyticsConsentStatus,
} from "@/lib/consent";

const getServerConsentSnapshot = (): AnalyticsConsentStatus => "unset";

export default function PrivacyPageClient() {
  const { locale, t } = useI18n();
  const [clearFeedback, setClearFeedback] = useState<string | null>(null);

  const consent = useSyncExternalStore(
    subscribeAnalyticsConsent,
    getAnalyticsConsent,
    getServerConsentSnapshot
  );

  const handleClearApiKeys = () => {
    const removed = clearLocalAppData({ includePreferences: false });
    setGeminiModuleKey("");
    setOpenRouterModuleKey("");
    setClearFeedback(
      removed > 0
        ? t("privacy.clearedKeysMessage", { count: removed })
        : t("privacy.nothingToClearMessage")
    );
  };

  const handleClearAllLocalData = () => {
    const removed = clearLocalAppData({ includePreferences: true });
    setGeminiModuleKey("");
    setOpenRouterModuleKey("");
    setClearFeedback(
      removed > 0
        ? t("privacy.clearedAllMessage", { count: removed })
        : t("privacy.nothingToClearMessage")
    );
  };

  const statusText =
    consent === "granted"
      ? t("privacy.analyticsStatusGranted")
      : consent === "denied"
        ? t("privacy.analyticsStatusDenied")
        : t("privacy.analyticsStatusUnset");

  return (
    <div className="container max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-12">
      <div className="border-b border-border pb-6 mb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground mb-3">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span>
            {t("privacy.effectiveDateLabel")}: {t("privacy.effectiveDateValue")}
          </span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {t("privacy.title")}
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-2 max-w-3xl leading-relaxed">
          {t("privacy.subtitle")}
        </p>
      </div>

      {/* Client-side highlight */}
      <div className="rounded-xl border border-primary/25 bg-primary/5 p-5 mb-8 flex items-start gap-3.5">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-display text-base font-semibold text-foreground">
            {t("privacy.summaryTitle")}
          </h2>
          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
            {t("privacy.summaryDescription")}
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Section 1 */}
        <section className="rounded-xl bg-card border border-border p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-foreground">
            {t("privacy.section1Title")}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t("privacy.section1Intro")}
          </p>
          <ul className="space-y-2.5 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
            <li>
              <strong className="text-foreground">{t("privacy.dataApiKeyLabel")}</strong>{" "}
              {t("privacy.dataApiKeyText")}
            </li>
            <li>
              <strong className="text-foreground">{t("privacy.dataSubtitlesLabel")}</strong>{" "}
              {t("privacy.dataSubtitlesText")}
            </li>
            <li>
              <strong className="text-foreground">{t("privacy.dataPreferencesLabel")}</strong>{" "}
              {t("privacy.dataPreferencesText")}
            </li>
            <li>
              <strong className="text-foreground">{t("privacy.dataAnalyticsLabel")}</strong>{" "}
              {t("privacy.dataAnalyticsText")}
            </li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="rounded-xl bg-card border border-border p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-foreground">
            {t("privacy.section2Title")}
          </h2>
          <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
            <li>{t("privacy.purpose1")}</li>
            <li>{t("privacy.purpose2")}</li>
            <li>{t("privacy.purpose3")}</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="rounded-xl bg-card border border-border p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-foreground">
            {t("privacy.section3Title")}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t("privacy.section3Intro")}
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
            <li>{t("privacy.thirdPartyGemini")}</li>
            <li>{t("privacy.thirdPartyOpenRouter")}</li>
            <li>{t("privacy.thirdPartyGA")}</li>
          </ul>
          <div className="flex flex-wrap gap-4 pt-1 text-sm">
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline cursor-pointer"
            >
              <span>{t("privacy.thirdPartyGeminiLink")}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="https://openrouter.ai/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline cursor-pointer"
            >
              <span>{t("privacy.thirdPartyOpenRouterLink")}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Section 4 */}
        <section className="rounded-xl bg-card border border-border p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-foreground">
            {t("privacy.section4Title")}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t("privacy.retentionText")}
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t("privacy.securityText")}
          </p>
        </section>

        {/* Section 5: Interactive Controls */}
        <section className="rounded-xl bg-card border border-border p-5 sm:p-6 space-y-5">
          <div className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-foreground">
              {t("privacy.section5Title")}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("privacy.section5Intro")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Analytics Consent Control */}
            <div className="rounded-lg border border-border bg-background/60 p-4 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Cookie className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>{t("privacy.analyticsControlTitle")}</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground flex items-start gap-1.5 leading-relaxed">
                  {consent === "granted" ? (
                    <CheckCircle2
                      className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <span>{statusText}</span>
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant={consent === "granted" ? "secondary" : "default"}
                  onClick={() => setAnalyticsConsent("granted", GA_MEASUREMENT_ID)}
                  className="cursor-pointer"
                >
                  {t("privacy.analyticsAcceptBtn")}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={consent === "denied" ? "secondary" : "outline"}
                  onClick={() => setAnalyticsConsent("denied", GA_MEASUREMENT_ID)}
                  className="cursor-pointer"
                >
                  {t("privacy.analyticsDeclineBtn")}
                </Button>
              </div>
            </div>

            {/* Local Browser Data Control */}
            <div className="rounded-lg border border-border bg-background/60 p-4 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Trash2 className="h-4 w-4 text-destructive shrink-0" aria-hidden="true" />
                  <span>{t("privacy.localDataControlTitle")}</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {t("privacy.localDataControlDescription")}
                </p>
                {clearFeedback && (
                  <p
                    role="status"
                    className="text-xs font-medium text-emerald-700 dark:text-emerald-400 pt-1"
                  >
                    {clearFeedback}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleClearApiKeys}
                  className="cursor-pointer"
                >
                  {t("privacy.clearApiKeysBtn")}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="destructive"
                  onClick={handleClearAllLocalData}
                  className="cursor-pointer"
                >
                  {t("privacy.clearAllLocalBtn")}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Contact */}
        <section className="rounded-xl bg-card border border-border p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-foreground">
            {t("privacy.section6Title")}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t("privacy.section6Text")}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a
              href={`mailto:${t("contact.emailAddress")}`}
              className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline cursor-pointer"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {t("privacy.contactEmailLabel")} {t("contact.emailAddress")}
              </span>
            </a>
            <Link
              href={locale === "vi" ? "/vi/contact" : "/contact"}
              className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary hover:underline cursor-pointer"
            >
              <span>{t("privacy.contactPageLink")}</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
