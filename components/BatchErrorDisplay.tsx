"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RotateCw } from "lucide-react";
import type { FailedBatchInfo } from "@/lib/types";
import { useI18n } from "@/lib/i18n/I18nContext";

interface BatchErrorDisplayProps {
  failedBatches: FailedBatchInfo[];
  onRetryBatch: (batchIndex: number) => Promise<void>;
  onRetryAll?: () => Promise<void>;
  isProcessing: boolean;
}

export default function BatchErrorDisplay({
  failedBatches,
  onRetryBatch,
  onRetryAll,
  isProcessing,
}: BatchErrorDisplayProps) {
  const { t } = useI18n();
  const [retryingBatches, setRetryingBatches] = useState<number[]>([]);

  if (failedBatches.length === 0) {
    return null;
  }

  const handleRetry = async (batchIndex: number) => {
    setRetryingBatches((prev) => (prev.includes(batchIndex) ? prev : [...prev, batchIndex]));
    try {
      await onRetryBatch(batchIndex);
    } catch (error) {
      console.error(`BatchErrorDisplay: Error retrying batch ${batchIndex}:`, error);
    } finally {
      setRetryingBatches((prev) => prev.filter((idx) => idx !== batchIndex));
    }
  };

  const handleRetryAll = async () => {
    const indices = failedBatches.map((b) => b.batchIndex);
    if (indices.length === 0) return;

    setRetryingBatches(indices);
    try {
      if (onRetryAll) {
        await onRetryAll();
      } else {
        for (const index of indices) {
          await onRetryBatch(index);
          setRetryingBatches((prev) => prev.filter((idx) => idx !== index));
        }
      }
    } catch (error) {
      console.error("BatchErrorDisplay: Error retrying all batches:", error);
    } finally {
      setRetryingBatches([]);
    }
  };

  return (
    <div className="rounded-2xl border border-rose-500/30 bg-rose-500/[0.06] dark:bg-rose-950/25 shadow-sm overflow-hidden">
      <div className="flex flex-wrap items-start gap-3 border-b border-rose-500/20 bg-rose-500/10 px-4 py-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/15 text-rose-600 dark:text-rose-300">
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold font-display text-rose-800 dark:text-rose-200">
            {t("batchErrorDisplay.failedBatches", {
              count: failedBatches.length,
              batches:
                failedBatches.length === 1
                  ? t("batchErrorDisplay.batch")
                  : t("batchErrorDisplay.batches"),
            })}
          </h3>
          <p className="text-xs text-rose-700 dark:text-rose-300/90 mt-0.5">
            {t("batchErrorDisplay.description")}
          </p>
        </div>

        {failedBatches.length > 1 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void handleRetryAll()}
            disabled={isProcessing || retryingBatches.length > 0}
            className="shrink-0 rounded-xl border-rose-500/35 bg-background/80 text-rose-700 dark:text-rose-200 hover:bg-rose-500/15 cursor-pointer"
          >
            {retryingBatches.length > 0 ? (
              <>
                <RotateCw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                {t("common.retrying")}
              </>
            ) : (
              t("common.retryAll")
            )}
          </Button>
        )}
      </div>

      <div className="p-3 grid gap-2 max-h-72 overflow-y-auto custom-scrollbar">
        {failedBatches.map((batch) => {
          const { batchIndex, batchSize, items, error } = batch;
          const firstId = items[0]?.id ?? batchIndex * batchSize + 1;
          const lastId = items[items.length - 1]?.id ?? firstId + Math.max(0, items.length - 1);
          const errorMessage = error || items[0]?.error || t("apiError.unknownError");
          const isRetrying = retryingBatches.includes(batchIndex);

          return (
            <div
              key={`batch-${batchIndex}`}
              className="flex items-start justify-between gap-3 rounded-xl border border-rose-500/20 bg-card/90 px-3.5 py-2.5"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-foreground">
                  <span className="font-mono tabular-nums font-semibold">
                    {t("subtitleTable.batch")} #{batchIndex + 1}
                  </span>
                  <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-mono tabular-nums text-muted-foreground">
                    #{firstId}–#{lastId} · {items.length || batchSize} {t("subtitleTable.subtitles")}
                  </span>
                </div>
                <div className="mt-1 text-xs text-rose-700 dark:text-rose-300 truncate">
                  {errorMessage}
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isRetrying || isProcessing}
                onClick={() => void handleRetry(batchIndex)}
                className="h-8 shrink-0 rounded-lg border-rose-500/30 px-2.5 text-xs text-rose-700 dark:text-rose-200 hover:bg-rose-500/15 cursor-pointer"
              >
                {isRetrying ? (
                  <>
                    <RotateCw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    {t("common.retrying")}
                  </>
                ) : (
                  <>
                    <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                    {t("batchErrorDisplay.retryBatch")}
                  </>
                )}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
