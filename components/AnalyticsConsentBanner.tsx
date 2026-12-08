"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n/I18nContext";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import {
  closeAnalyticsConsentBanner,
  getAnalyticsBannerForceOpen,
  getAnalyticsConsent,
  setAnalyticsConsent,
  subscribeAnalyticsBanner,
  subscribeAnalyticsConsent,
  type AnalyticsConsentStatus,
} from "@/lib/consent";

const emptySubscribe = () => () => {};
const getClientMounted = () => true;
const getServerMounted = () => false;
const getServerConsent = (): AnalyticsConsentStatus => "unset";
const getServerForceOpen = () => false;

export function AnalyticsConsentBanner() {
  const { t } = useI18n();

  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientMounted,
    getServerMounted
  );
  const consent = useSyncExternalStore(
    subscribeAnalyticsConsent,
    getAnalyticsConsent,
    getServerConsent
  );
  const forceOpen = useSyncExternalStore(
    subscribeAnalyticsBanner,
    getAnalyticsBannerForceOpen,
    getServerForceOpen
  );

  const isVisible = mounted && (consent === "unset" || forceOpen);

  useEffect(() => {
    if (!forceOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeAnalyticsConsentBanner();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [forceOpen]);

  if (!isVisible) return null;

  return (
    <aside
      aria-label={t("consent.title")}
      className="fixed bottom-4 inset-x-4 sm:left-auto sm:right-6 sm:max-w-md z-50 rounded-2xl border border-border bg-card/95 backdrop-blur-md p-4 sm:p-5 text-card-foreground shadow-xl print:hidden"
    >
      <div className="flex items-start gap-3">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
          <Cookie className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h2 className="font-display text-sm font-semibold text-foreground">
              {t("consent.title")}
            </h2>
            {forceOpen && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={closeAnalyticsConsentBanner}
                aria-label={t("consent.closeBanner")}
                className="h-6 w-6 shrink-0 rounded-md text-muted-foreground hover:text-foreground cursor-pointer -mt-0.5 -mr-1"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            )}
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
            {t("consent.description")}
          </p>
          <div className="mt-2">
            <Link
              href="/privacy"
              onClick={forceOpen ? closeAnalyticsConsentBanner : undefined}
              className="text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-sm"
            >
              {t("consent.learnMore")}
            </Link>
          </div>
          <div className="mt-3.5 flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setAnalyticsConsent("denied", GA_MEASUREMENT_ID)}
              className="h-8 rounded-lg cursor-pointer"
            >
              {t("consent.decline")}
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => setAnalyticsConsent("granted", GA_MEASUREMENT_ID)}
              className="h-8 rounded-lg cursor-pointer"
            >
              {t("consent.accept")}
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
}
