"use client";

import React, { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
  X,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";
import { validateGeminiApiKey } from "@/lib/geminiApi";
import { validateOpenRouterApiKey } from "@/lib/openrouterApi";
import { trackApiKeySaved, trackCtaClick } from "@/lib/analytics";
import type { AIProvider } from "@/lib/types";
import { cn } from "@/lib/utils";

const STORAGE_CONFIG: Record<
  AIProvider,
  { keyStorage: string; savePrefStorage: string; docsUrl: string }
> = {
  gemini: {
    keyStorage: "gemini_api_key",
    savePrefStorage: "save_gemini_api_key",
    docsUrl: "https://aistudio.google.com/app/apikey",
  },
  openrouter: {
    keyStorage: "openrouter_api_key",
    savePrefStorage: "save_openrouter_api_key",
    docsUrl: "https://openrouter.ai/keys",
  },
};

export interface ApiKeyInputProps {
  provider?: AIProvider;
  value?: string;
  onApiKeyChange: (apiKey: string) => void;
  onValidated?: () => void;
  disabled?: boolean;
  autoFocus?: boolean;
}

function subscribeStorage(listener: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", listener);
  return () => window.removeEventListener("storage", listener);
}

function readStorageItem(key: string): string {
  if (typeof window === "undefined") return "";
  try {
    return localStorage.getItem(key) || "";
  } catch {
    return "";
  }
}

export default function ApiKeyInput({
  provider = "gemini",
  value = "",
  onApiKeyChange,
  onValidated,
  disabled = false,
  autoFocus = false,
}: ApiKeyInputProps) {
  const { locale, t } = useI18n();
  const storage = STORAGE_CONFIG[provider];

  const storedKey = useSyncExternalStore(
    subscribeStorage,
    () => readStorageItem(storage.keyStorage),
    () => ""
  );
  const storedSavePref = useSyncExternalStore(
    subscribeStorage,
    () => readStorageItem(storage.savePrefStorage) === "true",
    () => false
  );

  const [apiKeyDraft, setApiKeyDraft] = useState<string | null>(null);
  const [saveKeyOverride, setSaveKeyOverride] = useState<boolean | null>(null);
  const [showKey, setShowKey] = useState<boolean>(false);
  const [isValidating, setIsValidating] = useState<boolean>(false);
  const [validationStateOverride, setValidationStateOverride] = useState<
    "idle" | "valid" | "invalid" | null
  >(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [warningMessage, setWarningMessage] = useState<string | null>(null);
  const [showWarningPopup, setShowWarningPopup] = useState<boolean>(false);

  const apiKey = apiKeyDraft ?? (value || storedKey);
  const saveKey = saveKeyOverride ?? (storedSavePref || Boolean(storedKey));
  const validationState: "idle" | "valid" | "invalid" =
    validationStateOverride ?? (apiKey.trim() ? "valid" : "idle");

  // Close low-credits modal on Escape
  useEffect(() => {
    if (!showWarningPopup) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowWarningPopup(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showWarningPopup]);

  const persistKeyPreference = useCallback(
    (keyToSave: string, shouldSave: boolean) => {
      if (typeof window === "undefined") return;
      try {
        if (shouldSave && keyToSave.trim()) {
          localStorage.setItem(storage.keyStorage, keyToSave.trim());
          localStorage.setItem(storage.savePrefStorage, "true");
        } else {
          localStorage.removeItem(storage.keyStorage);
          localStorage.setItem(storage.savePrefStorage, "false");
        }
      } catch {
        // Ignore storage errors
      }
    },
    [storage.keyStorage, storage.savePrefStorage]
  );

  const handleSaveKey = async () => {
    const trimmed = apiKey.trim();
    if (!trimmed) {
      setValidationStateOverride("invalid");
      setErrorMessage(
        provider === "gemini" ? t("apiKey.isInvalid") : t("openrouter.invalid")
      );
      return;
    }

    setIsValidating(true);
    setErrorMessage(null);
    setWarningMessage(null);

    try {
      if (provider === "gemini") {
        const result = await validateGeminiApiKey(trimmed);
        if (!result.valid) {
          setValidationStateOverride("invalid");
          setErrorMessage(result.error || t("apiKey.isInvalid"));
          return;
        }
        setValidationStateOverride("valid");
      } else {
        const result = await validateOpenRouterApiKey(trimmed);
        if (!result.valid) {
          setValidationStateOverride("invalid");
          setErrorMessage(result.error || t("openrouter.invalid"));
          return;
        }
        setValidationStateOverride("valid");
        if (result.warning) {
          const msg =
            result.warning === "LOW_CREDITS"
              ? t("openrouter.lowCreditsWarning")
              : result.warning;
          setWarningMessage(msg);
          setShowWarningPopup(true);
        }
      }

      persistKeyPreference(trimmed, saveKey);
      setApiKeyDraft(trimmed);
      onApiKeyChange(trimmed);
      trackApiKeySaved(provider);
      onValidated?.();
    } catch (error) {
      setValidationStateOverride("invalid");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : provider === "gemini"
            ? t("apiKey.isInvalid")
            : t("openrouter.invalid")
      );
    } finally {
      setIsValidating(false);
    }
  };

  const handleClearKey = () => {
    setApiKeyDraft("");
    setSaveKeyOverride(false);
    setValidationStateOverride("idle");
    setErrorMessage(null);
    setWarningMessage(null);
    setShowWarningPopup(false);
    persistKeyPreference("", false);
    onApiKeyChange("");
  };

  const handleToggleSavePreference = (checked: boolean) => {
    setSaveKeyOverride(checked);
    if (validationState === "valid" && apiKey.trim()) {
      persistKeyPreference(apiKey, checked);
    }
  };

  const title = provider === "gemini" ? t("apiKey.title") : t("openrouter.title");
  const placeholder =
    provider === "gemini" ? t("apiKey.enterKey") : t("openrouter.placeholder");
  const validLabel =
    provider === "gemini" ? t("apiKey.isValid") : t("openrouter.valid");
  const invalidFallback =
    provider === "gemini" ? t("apiKey.isInvalid") : t("openrouter.invalid");
  const inputId = `api-key-input-${provider}`;
  const saveCheckboxId = `save-api-key-${provider}`;

  return (
    <div className="space-y-2">
      <label htmlFor={inputId} className="sr-only">
        {title}
      </label>

      {/* Row 2: Input + Actions on ONE row */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
        <div className="relative flex flex-1 min-w-0 items-center">
          <Input
            id={inputId}
            type={showKey ? "text" : "password"}
            value={apiKey}
            autoFocus={autoFocus}
            disabled={disabled || isValidating}
            onChange={(e) => {
              setApiKeyDraft(e.target.value);
              if (validationState !== "idle") setValidationStateOverride("idle");
              if (errorMessage) setErrorMessage(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && apiKey.trim() && !isValidating) {
                e.preventDefault();
                void handleSaveKey();
              }
            }}
            placeholder={placeholder}
            autoComplete="off"
            className={cn(
              "h-9 rounded-lg pr-9 font-mono text-xs sm:text-sm bg-background/80",
              validationState === "valid" &&
                "border-emerald-500/70 focus-visible:ring-emerald-500/30",
              validationState === "invalid" &&
                "border-destructive focus-visible:ring-destructive/30"
            )}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={disabled}
            onClick={() => setShowKey((prev) => !prev)}
            aria-label={showKey ? t("apiKey.hide") : t("apiKey.show")}
            title={showKey ? t("apiKey.hide") : t("apiKey.show")}
            className="absolute right-1 h-7 w-7 rounded-md text-muted-foreground hover:text-foreground cursor-pointer"
          >
            {showKey ? (
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </Button>
        </div>

        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
          {apiKey.trim() && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleClearKey}
              disabled={disabled || isValidating}
              className="h-9 rounded-lg flex-1 sm:flex-initial cursor-pointer"
            >
              {t("common.clear")}
            </Button>
          )}
          <Button
            type="button"
            size="sm"
            onClick={() => void handleSaveKey()}
            disabled={disabled || !apiKey.trim() || isValidating}
            className="h-9 rounded-lg flex-1 sm:flex-initial cursor-pointer"
          >
            {isValidating ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                {t("apiKey.validating")}
              </>
            ) : validationState === "valid" ? (
              t("apiKey.update")
            ) : (
              t("apiKey.saveAndUse")
            )}
          </Button>
        </div>
      </div>

      {/* Row 3: Compact 1-line Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
          <div className="flex items-center gap-2">
            <Checkbox
              id={saveCheckboxId}
              checked={saveKey}
              disabled={disabled || isValidating}
              onCheckedChange={(checked) => handleToggleSavePreference(Boolean(checked))}
              className="cursor-pointer"
            />
            <label
              htmlFor={saveCheckboxId}
              className="text-muted-foreground cursor-pointer select-none"
            >
              {t("apiKey.saveInBrowser")}
            </label>
          </div>

          <a
            href={storage.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCtaClick("api_key_input", `get_key_${provider}`)}
            title={provider === "gemini" ? t("apiKey.getKey") : t("openrouter.getKey")}
            className="inline-flex items-center gap-1 font-medium text-primary hover:underline cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <span>{t("apiKey.getKey")}</span>
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center min-w-0">
          {isValidating ? (
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Loader2 className="h-3 w-3 animate-spin shrink-0" aria-hidden="true" />
              <span>{t("apiKey.validating")}</span>
            </span>
          ) : validationState === "valid" ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{validLabel}</span>
            </span>
          ) : validationState === "invalid" ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-destructive">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="break-words">{errorMessage || invalidFallback}</span>
            </span>
          ) : null}
        </div>
      </div>

      {/* Row 4: Client-side & third-party processing notice */}
      <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-muted-foreground">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-primary mt-0.5" aria-hidden="true" />
        <span>
          {t("apiKey.privacyNotice")}{" "}
          <Link
            href={locale === "vi" ? "/vi/privacy" : "/privacy"}
            className="font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-sm"
          >
            {t("apiKey.privacyPolicyLink")}
          </Link>
        </span>
      </p>

      {showWarningPopup && warningMessage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="openrouter-low-credits-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setShowWarningPopup(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-500">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <h3
                  id="openrouter-low-credits-title"
                  className="text-base font-semibold font-display text-amber-700 dark:text-amber-300"
                >
                  {t("openrouter.warningTitle")}
                </h3>
                <p className="mt-2 text-sm text-foreground leading-relaxed">
                  {warningMessage}
                </p>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {t("openrouter.freeModelsRecommendation")}
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={t("common.close")}
                onClick={() => setShowWarningPopup(false)}
                className="h-8 w-8 shrink-0 rounded-lg text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
            <div className="mt-5 flex justify-end">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowWarningPopup(false)}
                className="rounded-lg cursor-pointer"
              >
                {t("common.close")}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
