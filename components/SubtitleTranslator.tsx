"use client";

import React, { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import {
  AlertCircle,
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  FileText,
  Languages,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import LanguageSelector from "@/components/LanguageSelector";
import ModelSelector from "@/components/ModelSelector";
import TokenEstimatorDisplay from "@/components/TokenEstimatorDisplay";
import BatchErrorDisplay from "@/components/BatchErrorDisplay";
import LoadingIndicator from "@/components/LoadingIndicator";
import ProviderSetupBar from "@/components/ProviderSetupBar";
import FileDropzone from "@/components/FileDropzone";
import ExportMenu from "@/components/ExportMenu";
import { trackCtaClick } from "@/lib/analytics";
import { useSubtitleTranslation } from "@/lib/hooks/useSubtitleTranslation";
import { useI18n } from "@/lib/i18n/I18nContext";
import type { SubtitleFormat } from "@/lib/types";
import { cn } from "@/lib/utils";

const SubtitleTable = dynamic(() => import("@/components/SubtitleTable"), {
  ssr: false,
  loading: () => (
    <div className="h-64 w-full animate-pulse rounded-xl bg-muted/40" />
  ),
});

const SubtitlePreview = dynamic(() => import("@/components/SubtitlePreview"), {
  ssr: false,
  loading: () => (
    <div className="h-64 w-full animate-pulse rounded-xl bg-muted/40" />
  ),
});

export type { SubtitleItem } from "@/lib/types";

export default function SubtitleTranslator() {
  const { t, formatParams } = useI18n();
  const {
    aiProvider,
    setAiProvider,
    activeApiKey,
    hasActiveApiKey,
    handleApiKeyChange,
    activeModel,
    activeModelDisplayName,
    handleModelChange,
    openRouterModels,
    isLoadingOpenRouterModels,

    file,
    fileName,
    subtitleFormat,
    subtitles,
    currentPlayingSubtitleId,
    setCurrentPlayingSubtitleId,
    processFile,
    loadSampleSubtitles,
    clearFile,

    targetLanguage,
    setTargetLanguage,
    customPrompt,
    setCustomPrompt,
    resetCustomPrompt,
    effectivePrompt,

    translating,
    isPaused,
    progress,
    batchSize,
    failedBatches,
    validationError,
    translationError,
    setTranslationError,
    needsProviderSetup,
    dismissProviderPrompt,

    startTranslation,
    togglePauseResume,
    stopTranslation,
    retryBatch,
    retryAllFailedBatches,
    retrySingleSubtitle,
    updateSubtitleTranslation,
    suggestTranslation,
    exportFile,
    copyExportToClipboard,
  } = useSubtitleTranslation();

  const [providerExpandedOverride, setProviderExpandedOverride] = useState<boolean | null>(
    null
  );
  const [showCustomPrompt, setShowCustomPrompt] = useState(false);
  const [showTokenEstimate, setShowTokenEstimate] = useState(true);
  const [showPreview, setShowPreview] = useState(true);
  const [isSplitView, setIsSplitView] = useState(true);
  const [exportFormat, setExportFormat] = useState<SubtitleFormat | "original">("original");

  const effectiveProviderExpanded =
    (needsProviderSetup && !hasActiveApiKey) ||
    (providerExpandedOverride !== null ? providerExpandedOverride : !hasActiveApiKey);

  const hasSubtitles = subtitles.length > 0;
  const hasTranslated = useMemo(
    () => subtitles.some((s) => s.status === "translated"),
    [subtitles]
  );

  const handleTrySample = (location: string) => {
    trackCtaClick(location, "try_sample_srt");
    void loadSampleSubtitles();
  };

  const heroUsps = [
    { key: "free", label: t("hero.uspFree"), isPrivacy: false },
    { key: "noSignup", label: t("hero.uspNoSignup"), isPrivacy: false },
    { key: "privacy", label: t("hero.uspPrivacy"), isPrivacy: true },
    { key: "languages", label: t("hero.uspLanguages"), isPrivacy: false },
    { key: "bilingual", label: t("hero.uspBilingual"), isPrivacy: false },
  ];

  const steps = [
    { key: "upload", label: t("workflow.stepUpload"), done: hasSubtitles },
    { key: "configure", label: t("workflow.stepConfigure"), done: hasActiveApiKey },
    {
      key: "translate",
      label: t("workflow.stepTranslateExport"),
      done: hasTranslated,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 space-y-4">
      {/* Above-the-fold Hero & Guided 3-Step Indicator */}
      <header className="flex flex-col gap-3 rounded-2xl border border-border/80 bg-card/60 px-4 py-4 sm:px-5 sm:py-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5 min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold font-display tracking-tight text-foreground">
              {t("hero.title")}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {t("hero.subtitle")}
            </p>
            <ul
              aria-label={t("common.appDescription")}
              className="flex flex-wrap items-center gap-1.5 pt-0.5"
            >
              {heroUsps.map((usp) => (
                <li
                  key={usp.key}
                  className="inline-flex items-center gap-1 rounded-full border border-border/75 bg-background/80 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                >
                  {usp.isPrivacy && (
                    <ShieldCheck
                      className="h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                  )}
                  <span>{usp.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {!hasSubtitles && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={translating}
              onClick={() => handleTrySample("hero")}
              className="h-9 shrink-0 self-start lg:self-center rounded-xl border-primary/30 bg-primary/5 px-3.5 text-xs font-medium text-primary hover:bg-primary/10 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t("hero.trySample")}
            </Button>
          )}
        </div>

        <ol
          aria-label={t("common.translationTool")}
          className="flex flex-wrap items-center gap-2 pt-1 text-xs"
        >
          {steps.map((step, idx) => (
            <li
              key={step.key}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium transition-colors",
                step.done
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-border/80 bg-background/70 text-muted-foreground"
              )}
            >
              <span
                className={cn(
                  "flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-semibold",
                  step.done
                    ? "bg-emerald-500 text-white"
                    : "bg-muted text-foreground"
                )}
              >
                {step.done ? (
                  <Check className="h-2.5 w-2.5" aria-hidden="true" />
                ) : (
                  idx + 1
                )}
              </span>
              <span>{step.label}</span>
            </li>
          ))}
        </ol>
      </header>

      {/* Provider & Workspace Controls Bar */}
      <ProviderSetupBar
        aiProvider={aiProvider}
        onProviderChange={setAiProvider}
        activeApiKey={activeApiKey}
        hasActiveApiKey={hasActiveApiKey}
        onApiKeyChange={handleApiKeyChange}
        isExpanded={effectiveProviderExpanded}
        onExpandedChange={(expanded) => {
          setProviderExpandedOverride(expanded);
          if (!expanded && needsProviderSetup) {
            dismissProviderPrompt();
          }
        }}
        showConnectPrompt={needsProviderSetup}
        onDismissConnectPrompt={dismissProviderPrompt}
        disabled={translating}
        hasSubtitles={hasSubtitles}
        showPreview={showPreview}
        onTogglePreview={() => setShowPreview((prev) => !prev)}
        isSplitView={isSplitView}
        onToggleSplitView={() => setIsSplitView((prev) => !prev)}
      />

      {/* Global Translation Error Banner */}
      {translationError && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-rose-500/30 bg-rose-500/[0.07] dark:bg-rose-950/35 p-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/15 text-rose-600 dark:text-rose-300">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold font-display text-rose-800 dark:text-rose-200">
                {t("errors.translationError")}
              </h3>
              <p className="mt-1 text-xs text-rose-700 dark:text-rose-300 break-words leading-relaxed">
                {translationError}
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setTranslationError(null)}
            aria-label={t("common.close")}
            className="h-8 w-8 shrink-0 rounded-lg text-rose-600 hover:bg-rose-500/15 dark:text-rose-300 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      )}

      {/* Upload & Translation Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-4 flex flex-col gap-2">
          <FileDropzone
            file={file}
            fileName={fileName}
            subtitleFormat={subtitleFormat}
            subtitleCount={subtitles.length}
            validationError={validationError}
            disabled={translating}
            onFileSelected={processFile}
            onClearFile={clearFile}
          />
          {!hasSubtitles && (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-border/80 bg-muted/25 px-3 py-2 text-xs">
              <span className="text-muted-foreground">{t("hero.sampleHint")}</span>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={translating}
                onClick={() => handleTrySample("upload_card")}
                className="h-7 shrink-0 rounded-lg px-2.5 text-xs font-medium cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                {t("hero.trySample")}
              </Button>
            </div>
          )}
        </div>

        <Card className="lg:col-span-8 rounded-xl border border-border bg-card shadow-xs py-4 gap-3 flex flex-col">
          <CardHeader className="pb-0">
            <CardTitle className="text-base font-display tracking-tight">
              {t("translationSettings.title")}
            </CardTitle>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col justify-between gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ModelSelector
                provider={aiProvider}
                value={activeModel}
                onModelChange={handleModelChange}
                openRouterModels={
                  aiProvider === "openrouter" ? openRouterModels : undefined
                }
                isLoadingModels={
                  aiProvider === "openrouter" ? isLoadingOpenRouterModels : false
                }
                disabled={translating}
              />

              <LanguageSelector
                value={targetLanguage}
                onChange={setTargetLanguage}
                disabled={translating}
              />
            </div>

            {showCustomPrompt && (
              <Textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder={formatParams(
                  t("translationSettings.customPromptDefault"),
                  { language: targetLanguage }
                )}
                disabled={translating}
                className="min-h-[84px] resize-y rounded-lg bg-background text-xs custom-scrollbar"
              />
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowCustomPrompt((prev) => !prev)}
                  aria-expanded={showCustomPrompt}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-sm"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t("translationSettings.toggleCustomPrompt")}</span>
                  {customPrompt.trim() && (
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  )}
                  {showCustomPrompt ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>

                {showCustomPrompt && customPrompt.trim() && (
                  <button
                    type="button"
                    disabled={translating}
                    onClick={resetCustomPrompt}
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    {t("translationSettings.resetPrompt")}
                  </button>
                )}
              </div>

              {!translating && (
                <Button
                  type="button"
                  disabled={!hasSubtitles}
                  onClick={() => void startTranslation()}
                  title={`${t("translationSettings.startTranslation")} — ${activeModelDisplayName}`}
                  className="h-9 rounded-xl px-4 text-sm font-medium cursor-pointer ml-auto"
                >
                  <Languages className="h-4 w-4" aria-hidden="true" />
                  {t("translationSettings.startTranslation")}
                </Button>
              )}
            </div>
          </CardContent>

          {translating && (
            <CardFooter className="border-t border-border pt-4">
              <LoadingIndicator
                progress={progress.percentage}
                isPaused={isPaused}
                label={t("translationSettings.translationInProgress")}
                statusText={
                  isPaused
                    ? t("translationSettings.translationPaused")
                    : t("translationSettings.translationInProgress")
                }
                completedItems={progress.completedItems}
                failedItems={progress.failedItems}
                totalItems={progress.totalItems}
                completedBatches={progress.completedBatches}
                totalBatches={progress.totalBatches}
                batchLabel={t("subtitleTable.batch")}
                onTogglePause={togglePauseResume}
                onStop={stopTranslation}
                pauseLabel={t("common.pause")}
                resumeLabel={t("common.resume")}
                stopLabel={t("common.stop")}
              />
            </CardFooter>
          )}
        </Card>
      </div>

      {/* Review & Preview Split-View / Stacked Workspace */}
      {hasSubtitles && (
        <div className="space-y-4">
          {failedBatches.length > 0 && (
            <BatchErrorDisplay
              failedBatches={failedBatches}
              onRetryBatch={retryBatch}
              onRetryAll={retryAllFailedBatches}
              onCheckApiKey={() => {
                trackCtaClick("batch_error", "check_api_key");
                setProviderExpandedOverride(true);
              }}
              isProcessing={translating}
            />
          )}

          {showTokenEstimate && (
            <TokenEstimatorDisplay
              subtitles={subtitles}
              targetLanguage={targetLanguage}
              customPrompt={effectivePrompt}
              modelId={activeModel}
              aiProvider={aiProvider}
              openRouterModels={
                aiProvider === "openrouter" ? openRouterModels : undefined
              }
              batchSize={batchSize}
              isVisible={showTokenEstimate}
              onHide={() => setShowTokenEstimate(false)}
            />
          )}

          <div
            className={cn(
              "grid grid-cols-1 gap-5 items-start",
              isSplitView && showPreview ? "xl:grid-cols-12" : ""
            )}
          >
            {/* Left Column: Subtitles Table */}
            <div
              className={cn(
                "min-w-0",
                isSplitView && showPreview ? "xl:col-span-7" : "w-full"
              )}
            >
              <Card className="rounded-xl border border-border bg-card shadow-xs py-4 gap-3">
                <CardHeader className="pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle className="text-base font-display tracking-tight">
                        {t("subtitleTable.title")}
                      </CardTitle>

                      {!showTokenEstimate && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowTokenEstimate(true)}
                          className="h-7 rounded-lg px-2 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          {t("tokenEstimate.show")}
                        </Button>
                      )}
                    </div>

                    <ExportMenu
                      originalFormat={subtitleFormat}
                      exportFormat={exportFormat}
                      onExportFormatChange={setExportFormat}
                      hasTranslatedSubtitles={hasTranslated}
                      onExportTranslated={() => exportFile(exportFormat, false)}
                      onExportBilingual={() => exportFile(exportFormat, true)}
                      onCopyTranslated={() => copyExportToClipboard(exportFormat, false)}
                    />
                  </div>
                </CardHeader>

                <CardContent>
                  <SubtitleTable
                    subtitles={subtitles}
                    onSelectSubtitle={setCurrentPlayingSubtitleId}
                    onRetrySubtitle={(id) => void retrySingleSubtitle(id)}
                    onUpdateTranslation={updateSubtitleTranslation}
                    translating={translating}
                    highlightedSubtitleId={currentPlayingSubtitleId}
                    onSuggestTranslation={suggestTranslation}
                  />
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Video Preview */}
            {showPreview && (
              <div
                className={cn(
                  "min-w-0",
                  isSplitView ? "xl:col-span-5 xl:sticky xl:top-20" : "w-full"
                )}
              >
                <Card className="rounded-xl border border-border bg-card shadow-xs overflow-hidden py-4 gap-3">
                  <CardHeader className="pb-0">
                    <CardTitle className="text-base font-display tracking-tight">
                      {t("preview.title")}
                    </CardTitle>
                  </CardHeader>

                  <CardContent>
                    <SubtitlePreview
                      subtitles={subtitles}
                      isTranslating={translating}
                      onSubtitleChange={setCurrentPlayingSubtitleId}
                      currentPlayingSubtitleId={currentPlayingSubtitleId}
                      selectedMode={isSplitView ? "sidebyside" : "default"}
                      onModeChange={(mode) => setIsSplitView(mode === "sidebyside")}
                    />
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
