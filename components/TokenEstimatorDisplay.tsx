"use client";

import React, { useState, useEffect, useMemo } from "react";
import { EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  formatTokenCount,
  formatCost,
  getTranslationEstimate,
  getOpenRouterModelPricing,
} from "@/lib/tokenEstimator";
import { getModelPricing } from "@/lib/models";
import { getOpenRouterModels } from "@/lib/openrouterApi";
import type { AIProvider, ModelPricing, OpenRouterModel } from "@/lib/types";
import { useI18n } from "@/lib/i18n/I18nContext";

interface TokenEstimatorDisplayProps {
  subtitles: ReadonlyArray<{ text: string }>;
  targetLanguage: string;
  customPrompt: string;
  modelId: string;
  aiProvider: AIProvider;
  openRouterModels?: OpenRouterModel[];
  batchSize?: number;
  isVisible?: boolean;
  onHide?: () => void;
}

export default function TokenEstimatorDisplay({
  subtitles,
  targetLanguage,
  customPrompt,
  modelId,
  aiProvider,
  openRouterModels: externalModels,
  batchSize,
  isVisible = true,
  onHide,
}: TokenEstimatorDisplayProps) {
  const { t } = useI18n();
  const [fetchedModels, setFetchedModels] = useState<OpenRouterModel[]>([]);
  const [modelsLoaded, setModelsLoaded] = useState(false);

  useEffect(() => {
    if (aiProvider !== "openrouter" || externalModels || modelsLoaded) return;
    let cancelled = false;

    getOpenRouterModels()
      .then((models) => {
        if (!cancelled) setFetchedModels(models);
      })
      .catch((error) => {
        console.error("Failed to load OpenRouter models for pricing:", error);
      })
      .finally(() => {
        if (!cancelled) setModelsLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, [aiProvider, externalModels, modelsLoaded]);

  const isLoadingModels = aiProvider === "openrouter" && !externalModels && !modelsLoaded;
  const openRouterModels = externalModels ?? fetchedModels;

  const liveOpenRouterPricing = useMemo<ModelPricing | undefined>(() => {
    if (aiProvider !== "openrouter") return undefined;
    const found = openRouterModels.find((m) => m.id === modelId);
    return found ? getOpenRouterModelPricing(found) : undefined;
  }, [aiProvider, modelId, openRouterModels]);

  const estimate = useMemo(() => {
    return getTranslationEstimate(
      subtitles,
      targetLanguage,
      customPrompt,
      modelId,
      aiProvider,
      liveOpenRouterPricing,
      batchSize
    );
  }, [subtitles, targetLanguage, customPrompt, modelId, aiProvider, liveOpenRouterPricing, batchSize]);

  if (!isVisible || !subtitles || subtitles.length === 0) {
    return null;
  }

  const effectivePricing =
    liveOpenRouterPricing ?? getModelPricing(modelId, aiProvider);
  const hasValidPricing = estimate.pricingSource !== "none" && Boolean(effectivePricing);

  const totalForRatio = estimate.inputTokens + estimate.outputTokens;
  const inputShare =
    totalForRatio > 0 ? Math.round((estimate.inputTokens / totalForRatio) * 100) : 50;
  const outputShare = Math.max(0, 100 - inputShare);

  return (
    <div
      title={t("tokenEstimate.disclaimer")}
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-xl border border-border bg-card px-4 py-2.5 text-xs shadow-xs"
    >
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          <span className="text-muted-foreground">{t("tokenEstimate.input")}</span>
          <span className="font-mono font-semibold tabular-nums text-foreground">
            {formatTokenCount(estimate.inputTokens)}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-foreground/30" aria-hidden="true" />
          <span className="text-muted-foreground">{t("tokenEstimate.output")}</span>
          <span className="font-mono font-semibold tabular-nums text-foreground">
            {formatTokenCount(estimate.outputTokens)}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground">{t("tokenEstimate.total")}</span>
          <span className="font-mono font-semibold tabular-nums text-foreground">
            {formatTokenCount(estimate.totalTokens)}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground">{t("tokenEstimate.cost")}</span>
          <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
            {isLoadingModels
              ? "..."
              : hasValidPricing
                ? formatCost(estimate.estimatedCost)
                : "—"}
          </span>
        </div>
      </div>

      {/* Compact Ratio Bar & Hide Action */}
      <div className="flex items-center gap-3 ml-auto">
        <div className="flex items-center gap-2">
          <div
            className="flex h-1.5 w-20 sm:w-24 overflow-hidden rounded-full bg-muted"
            aria-hidden="true"
          >
            <div
              className="h-full bg-primary"
              style={{ width: `${inputShare}%` }}
            />
            <div
              className="h-full bg-foreground/25"
              style={{ width: `${outputShare}%` }}
            />
          </div>
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
            {inputShare}/{outputShare}%
          </span>
        </div>

        {onHide && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onHide}
            title={t("tokenEstimate.hide")}
            aria-label={t("tokenEstimate.hide")}
            className="h-7 rounded-lg px-2 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("tokenEstimate.hide")}</span>
          </Button>
        )}
      </div>
    </div>
  );
}
