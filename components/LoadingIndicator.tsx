"use client";

import React from "react";
import { PauseCircle, PlayCircle, StopCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LoadingIndicatorProps {
  progress?: number;
  showPercentage?: boolean;
  isPaused?: boolean;
  label?: string;
  completedItems?: number;
  failedItems?: number;
  totalItems?: number;
  completedBatches?: number;
  totalBatches?: number;
  statusText?: string;
  batchLabel?: string;
  onTogglePause?: () => void;
  onStop?: () => void;
  pauseLabel?: string;
  resumeLabel?: string;
  stopLabel?: string;
}

export default function LoadingIndicator({
  progress = 0,
  showPercentage = true,
  isPaused = false,
  label,
  completedItems,
  failedItems = 0,
  totalItems,
  completedBatches,
  totalBatches,
  statusText,
  batchLabel,
  onTogglePause,
  onStop,
  pauseLabel,
  resumeLabel,
  stopLabel,
}: LoadingIndicatorProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(progress)));
  const hasHudDetails =
    typeof totalItems === "number" ||
    Boolean(statusText) ||
    Boolean(onTogglePause) ||
    Boolean(onStop);

  const processedItems =
    typeof completedItems === "number" ? completedItems + failedItems : undefined;

  if (!hasHudDetails) {
    return (
      <div className="flex items-center gap-3 w-full">
        <div
          role="progressbar"
          aria-label={label}
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
          className="relative flex-1 h-2.5 rounded-full bg-muted/80 border border-border/50 overflow-hidden"
        >
          <div
            className={cn(
              "h-full w-full rounded-full transition-transform duration-300 ease-out origin-left",
              isPaused ? "bg-amber-500 dark:bg-amber-400" : "bg-primary"
            )}
            style={{ transform: `translateX(-${100 - clamped}%)` }}
          />
        </div>
        {showPercentage && (
          <span
            className={cn(
              "inline-flex items-center justify-center rounded-md px-2 py-0.5 text-xs font-mono font-semibold tabular-nums border",
              isPaused
                ? "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                : "border-primary/25 bg-primary/10 text-primary"
            )}
          >
            {clamped}%
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="w-full rounded-xl border border-border/80 bg-muted/35 dark:bg-muted/20 p-3.5 space-y-3">
      {/* Top Status + Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={cn(
              "h-2 w-2 shrink-0 rounded-full",
              isPaused ? "bg-amber-500" : "bg-primary"
            )}
            aria-hidden="true"
          />

          <span
            className={cn(
              "text-xs font-medium truncate",
              isPaused
                ? "text-amber-700 dark:text-amber-300"
                : "text-foreground"
            )}
          >
            {statusText || label}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {typeof processedItems === "number" && typeof totalItems === "number" && (
            <span className="inline-flex items-center rounded-md border border-border/70 bg-background/70 px-2 py-0.5 text-[11px] font-mono tabular-nums text-muted-foreground">
              {processedItems}/{totalItems}
            </span>
          )}

          {typeof completedBatches === "number" &&
            typeof totalBatches === "number" &&
            totalBatches > 0 && (
              <span className="inline-flex items-center rounded-md border border-border/70 bg-background/70 px-2 py-0.5 text-[11px] font-mono tabular-nums text-muted-foreground">
                {batchLabel ? `${batchLabel} ` : ""}
                {completedBatches}/{totalBatches}
              </span>
            )}

          {showPercentage && (
            <span
              className={cn(
                "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-mono font-semibold tabular-nums",
                isPaused
                  ? "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                  : "border-primary/25 bg-primary/10 text-primary"
              )}
            >
              {clamped}%
            </span>
          )}

          {(onTogglePause || onStop) && (
            <div className="flex items-center gap-1.5 ml-1">
              {onTogglePause && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onTogglePause}
                  className="h-7 px-2.5 text-xs rounded-lg cursor-pointer"
                >
                  {isPaused ? (
                    <>
                      <PlayCircle className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      {resumeLabel}
                    </>
                  ) : (
                    <>
                      <PauseCircle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                      {pauseLabel}
                    </>
                  )}
                </Button>
              )}

              {onStop && (
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={onStop}
                  className="h-7 px-2.5 text-xs rounded-lg cursor-pointer"
                >
                  <StopCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {stopLabel}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Studio Progress Bar (compositor-safe transform) */}
      <div
        role="progressbar"
        aria-label={label || statusText}
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className="relative h-2 w-full rounded-full bg-background/80 border border-border/60 overflow-hidden"
      >
        <div
          className={cn(
            "h-full w-full rounded-full transition-transform duration-300 ease-out",
            isPaused ? "bg-amber-500 dark:bg-amber-400" : "bg-primary"
          )}
          style={{ transform: `translateX(-${100 - clamped}%)` }}
        />
      </div>
    </div>
  );
}
