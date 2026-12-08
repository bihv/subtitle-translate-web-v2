"use client";

import React from "react";
import { AlertTriangle, KeyRound, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n/I18nContext";

interface ApiErrorDisplayProps {
  error: string;
  retryAction?: () => void;
  onCheckApiKey?: () => void;
}

export default function ApiErrorDisplay({
  error,
  retryAction,
  onCheckApiKey,
}: ApiErrorDisplayProps) {
  const { t } = useI18n();

  const lower = error.toLowerCase();
  const isAuthError =
    error.includes("401") ||
    error.includes("403") ||
    lower.includes("unauthorized") ||
    lower.includes("forbidden") ||
    lower.includes("api key");

  const getReadableErrorMessage = (): string => {
    if (error.includes("429") || lower.includes("rate limit")) {
      return t("apiError.rateLimit");
    }
    if (error.includes("403") || lower.includes("forbidden")) {
      return t("apiError.forbidden");
    }
    if (error.includes("401") || lower.includes("unauthorized") || lower.includes("invalid api key")) {
      return t("apiError.unauthorized");
    }
    if (
      error.includes("500") ||
      error.includes("502") ||
      error.includes("503") ||
      lower.includes("server error")
    ) {
      return t("apiError.serverError");
    }
    if (lower.includes("network") || lower.includes("failed to fetch")) {
      return t("apiError.networkError");
    }
    return error || t("apiError.unknownError");
  };

  return (
    <div className="rounded-xl border border-rose-500/30 bg-rose-500/[0.07] dark:bg-rose-950/35 p-3 text-sm flex items-start gap-2.5">
      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-rose-500/30 bg-rose-500/15 text-rose-600 dark:text-rose-300">
        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-rose-800 dark:text-rose-200">
          {t("apiError.title")}
        </p>
        <p className="mt-0.5 text-xs text-rose-700 dark:text-rose-300 break-words leading-relaxed">
          {getReadableErrorMessage()}
        </p>

        {(retryAction || (isAuthError && onCheckApiKey)) && (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {retryAction && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={retryAction}
                className="h-7 rounded-lg border-rose-500/35 bg-background/80 px-2.5 text-xs text-rose-700 dark:text-rose-200 hover:bg-rose-500/15 cursor-pointer"
              >
                <RotateCw className="h-3 w-3" aria-hidden="true" />
                {t("apiError.retry")}
              </Button>
            )}
            {isAuthError && onCheckApiKey && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={onCheckApiKey}
                className="h-7 rounded-lg border-rose-500/35 bg-background/80 px-2.5 text-xs text-rose-700 dark:text-rose-200 hover:bg-rose-500/15 cursor-pointer"
              >
                <KeyRound className="h-3 w-3" aria-hidden="true" />
                {t("apiError.checkApiKey")}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
