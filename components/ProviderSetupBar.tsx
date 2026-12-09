"use client";

import React, { useSyncExternalStore } from "react";
import {
  AlertCircle,
  ChevronUp,
  Columns2,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AIProviderSelector from "@/components/AIProviderSelector";
import ApiKeyInput from "@/components/ApiKeyInput";
import { trackCtaClick, trackGuideApiKeyLinkClick } from "@/lib/analytics";
import { useI18n } from "@/lib/i18n/I18nContext";
import type { AIProvider } from "@/lib/types";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

interface ProviderSetupBarProps {
  isClient?: boolean;
  aiProvider: AIProvider;
  onProviderChange: (provider: AIProvider) => void;
  activeApiKey: string;
  hasActiveApiKey: boolean;
  onApiKeyChange: (key: string) => void;
  isExpanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
  showConnectPrompt: boolean;
  onDismissConnectPrompt: () => void;
  disabled?: boolean;
  hasSubtitles?: boolean;
  showPreview?: boolean;
  onTogglePreview?: () => void;
  isSplitView?: boolean;
  onToggleSplitView?: () => void;
}

export default function ProviderSetupBar({
  isClient: isClientProp,
  aiProvider,
  onProviderChange,
  activeApiKey,
  hasActiveApiKey,
  onApiKeyChange,
  isExpanded,
  onExpandedChange,
  showConnectPrompt,
  onDismissConnectPrompt,
  disabled = false,
  hasSubtitles = false,
  showPreview = false,
  onTogglePreview,
  isSplitView = true,
  onToggleSplitView,
}: ProviderSetupBarProps) {
  const { t } = useI18n();
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isClient = isClientProp ?? hydrated;

  const providerLabel =
    aiProvider === "gemini" ? t("aiProvider.gemini") : t("aiProvider.openrouter");
  const statusText = hasActiveApiKey
    ? t("workflow.readyStatus")
    : t("workflow.notConfiguredStatus");
  const docsUrl =
    aiProvider === "gemini"
      ? "https://aistudio.google.com/app/apikey"
      : "https://openrouter.ai/keys";
  const freeKeyHint =
    aiProvider === "gemini"
      ? t("workflow.freeKeyHintGemini")
      : t("workflow.freeKeyHintOpenRouter");
  const expandedGetKeyLabel =
    aiProvider === "gemini"
      ? t("workflow.getFreeGeminiKey")
      : t("workflow.getFreeOpenRouterKey");

  const handleGetKeyClick = (location: string) => {
    trackCtaClick(location, `get_key_${aiProvider}`);
    trackGuideApiKeyLinkClick(aiProvider, location);
  };

  const viewToggleButtons = (
    <>
      {hasSubtitles && onTogglePreview && (
        <Button
          type="button"
          variant={showPreview ? "secondary" : "outline"}
          size="sm"
          onClick={onTogglePreview}
          className="h-8 rounded-lg cursor-pointer"
        >
          {showPreview ? (
            <>
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              {t("workflow.hidePreview")}
            </>
          ) : (
            <>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              {t("workflow.showPreview")}
            </>
          )}
        </Button>
      )}

      {hasSubtitles && showPreview && onToggleSplitView && (
        <Button
          type="button"
          variant={isSplitView ? "default" : "outline"}
          size="sm"
          onClick={onToggleSplitView}
          className="hidden xl:inline-flex h-8 rounded-lg cursor-pointer"
        >
          <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
          {t("workflow.splitView")}
        </Button>
      )}
    </>
  );

  const connectPromptBanner =
    showConnectPrompt && !hasActiveApiKey ? (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-900 dark:text-amber-200">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <AlertCircle
            className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
            aria-hidden="true"
          />
          <span className="font-medium">{t("workflow.connectProviderPrompt")}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <a
            href={docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleGetKeyClick("connect_prompt")}
            className="inline-flex items-center gap-1 rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-1 text-[11px] font-semibold text-amber-900 hover:bg-amber-500/25 dark:text-amber-100 transition-colors"
          >
            <span>{t("workflow.getFreeKey")}</span>
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-6 w-6 shrink-0 rounded-md text-amber-700 hover:bg-amber-500/20 dark:text-amber-300 cursor-pointer"
            onClick={onDismissConnectPrompt}
            aria-label={t("common.close")}
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    ) : null;

  const showDrawer = !isClient || isExpanded;

  return (
    <div className="rounded-xl border border-border bg-card shadow-xs overflow-hidden">
      {/* Consistent 1-row Provider Command Bar (~52px) always anchored at the top */}
      <div className="flex flex-col items-stretch gap-3 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-foreground">
            <KeyRound className="h-4 w-4" aria-hidden="true" />
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-1.5 text-sm">
            <span className="font-semibold text-foreground whitespace-nowrap">
              {providerLabel}
            </span>
            <span className="text-muted-foreground" aria-hidden="true">
              ·
            </span>
            {!isClient ? (
              <>
                <span className="provider-status-ready-ssr inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium">
                  <span
                    className="h-2 w-2 rounded-full shrink-0 bg-emerald-500"
                    aria-hidden="true"
                  />
                  <span className="text-emerald-700 dark:text-emerald-400">
                    {t("workflow.readyStatus")}
                  </span>
                </span>
                <span className="provider-status-unconfigured-ssr inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium">
                  <span
                    className="h-2 w-2 rounded-full shrink-0 bg-amber-500"
                    aria-hidden="true"
                  />
                  <span className="text-amber-700 dark:text-amber-400">
                    {t("workflow.notConfiguredStatus")}
                  </span>
                </span>
              </>
            ) : (
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium">
                <span
                  className={cn(
                    "h-2 w-2 rounded-full shrink-0",
                    hasActiveApiKey ? "bg-emerald-500" : "bg-amber-500"
                  )}
                  aria-hidden="true"
                />
                <span
                  className={cn(
                    hasActiveApiKey
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-amber-700 dark:text-amber-400"
                  )}
                >
                  {statusText}
                </span>
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {viewToggleButtons}

          {!isClient ? (
            <>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={disabled}
                onClick={() => {
                  trackCtaClick("provider_setup_collapsed", "configure_provider");
                  onExpandedChange(true);
                }}
                aria-expanded={false}
                className="provider-status-ready-ssr h-8 rounded-lg px-3 cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                {t("workflow.editConfig")}
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={disabled}
                onClick={() => onExpandedChange(false)}
                aria-expanded={true}
                className="provider-status-unconfigured-ssr h-8 rounded-lg px-2.5 sm:px-3 text-xs sm:text-sm cursor-pointer"
              >
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                {t("common.collapse")}
              </Button>
            </>
          ) : !isExpanded ? (
            <>
              {!hasActiveApiKey && (
                <a
                  href={docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleGetKeyClick("provider_setup_collapsed")}
                  className="inline-flex items-center gap-1 rounded-lg border border-primary/25 bg-primary/5 px-2.5 py-1.5 text-xs font-medium text-primary hover:bg-primary/10 transition-colors"
                >
                  <span>{t("workflow.getFreeKey")}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              )}

              <Button
                type="button"
                variant={hasActiveApiKey ? "outline" : "default"}
                size="sm"
                disabled={disabled}
                onClick={() => {
                  trackCtaClick("provider_setup_collapsed", "configure_provider");
                  onExpandedChange(true);
                }}
                aria-expanded={false}
                className="h-8 rounded-lg px-3 cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                {hasActiveApiKey
                  ? t("workflow.editConfig")
                  : t("workflow.configureProvider")}
              </Button>
            </>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={disabled}
              onClick={() => onExpandedChange(false)}
              aria-expanded={true}
              className="h-8 rounded-lg px-2.5 sm:px-3 text-xs sm:text-sm cursor-pointer"
            >
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              {t("common.collapse")}
            </Button>
          )}
        </div>
      </div>

      {/* Expandable Provider & API Key Drawer */}
      {showDrawer && (
        <div
          className={cn(
            !isClient && "provider-setup-drawer-ssr",
            "border-t border-border/60 px-3 py-3 sm:px-4 space-y-2.5"
          )}
        >
          <AIProviderSelector
            value={aiProvider}
            onProviderChange={onProviderChange}
            disabled={disabled}
          />

          {connectPromptBanner}

          {!hasActiveApiKey && !showConnectPrompt && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-primary/20 bg-primary/[0.04] px-3 py-2 text-xs text-foreground">
              <span className="text-muted-foreground">{freeKeyHint}</span>
              <a
                href={docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleGetKeyClick("provider_setup_expanded")}
                className="inline-flex items-center gap-1 rounded-md border border-primary/25 bg-primary/10 px-2.5 py-1 font-semibold text-primary hover:bg-primary/15 transition-colors shrink-0"
              >
                <span>{expandedGetKeyLabel}</span>
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}

          <div className="pt-2.5 border-t border-border/60">
            <ApiKeyInput
              key={aiProvider}
              provider={aiProvider}
              value={activeApiKey}
              onApiKeyChange={onApiKeyChange}
              onValidated={() => onExpandedChange(false)}
              disabled={disabled}
              autoFocus={showConnectPrompt && !hasActiveApiKey}
            />
          </div>
        </div>
      )}
    </div>
  );
}
