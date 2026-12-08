"use client";

import React, { useState, useMemo, useSyncExternalStore } from "react";
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Eye,
  Languages,
  RotateCcw,
  SlidersHorizontal,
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
import SubtitleTable from "@/components/SubtitleTable";
import SubtitlePreview from "@/components/SubtitlePreview";
import LanguageSelector from "@/components/LanguageSelector";
import ModelSelector from "@/components/ModelSelector";
import TokenEstimatorDisplay from "@/components/TokenEstimatorDisplay";
import BatchErrorDisplay from "@/components/BatchErrorDisplay";
import LoadingIndicator from "@/components/LoadingIndicator";
import TranslatorSkeleton from "@/components/TranslatorSkeleton";
import ProviderSetupBar from "@/components/ProviderSetupBar";
import FileDropzone from "@/components/FileDropzone";
import ExportMenu from "@/components/ExportMenu";
import { useSubtitleTranslation } from "@/lib/hooks/useSubtitleTranslation";
import { useI18n } from "@/lib/i18n/I18nContext";
import type { SubtitleFormat } from "@/lib/types";
import { cn } from "@/lib/utils";

export type { SubtitleItem } from "@/lib/types";

const emptySubscribe = () => () => {};

export default function SubtitleTranslator() {
  const { t, formatParams } = useI18n();
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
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
  } = useSubtitleTranslation();

  const [isProviderExpanded, setIsProviderExpanded] = useState(false);
  const [showCustomPrompt, setShowCustomPrompt] = useState(false);
  const [showTokenEstimate, setShowTokenEstimate] = useState(true);
  const [showPreview, setShowPreview] = useState(true);
  const [isSplitView, setIsSplitView] = useState(true);
  const [exportFormat, setExportFormat] = useState<SubtitleFormat | "original">("original");

  const effectiveProviderExpanded =
    isProviderExpanded || (needsProviderSetup && !hasActiveApiKey);

  const hasSubtitles = subtitles.length > 0;
  const hasTranslated = useMemo(
    () => subtitles.some((s) => s.status === "translated"),
    [subtitles]
  );

  if (!isHydrated) {
    return <TranslatorSkeleton />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 space-y-4">
      {/* Provider & Workspace Controls Bar */}
      <ProviderSetupBar
        aiProvider={aiProvider}
        onProviderChange={setAiProvider}
        activeApiKey={activeApiKey}
        hasActiveApiKey={hasActiveApiKey}
        onApiKeyChange={handleApiKeyChange}
        isExpanded={effectiveProviderExpanded}
        onExpandedChange={(expanded) => {
          setIsProviderExpanded(expanded);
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
        <div className="lg:col-span-4">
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
