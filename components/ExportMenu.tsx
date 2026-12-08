"use client";

import React from "react";
import { Download, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SubtitleFormat } from "@/lib/types";
import { useI18n } from "@/lib/i18n/I18nContext";
import { cn } from "@/lib/utils";

interface ExportMenuProps {
  originalFormat: SubtitleFormat;
  exportFormat: SubtitleFormat | "original";
  onExportFormatChange: (format: SubtitleFormat | "original") => void;
  hasTranslatedSubtitles: boolean;
  onExportTranslated: () => void;
  onExportBilingual: () => void;
}

const FORMAT_OPTIONS: SubtitleFormat[] = ["srt", "vtt", "ass"];

export default function ExportMenu({
  originalFormat,
  exportFormat,
  onExportFormatChange,
  hasTranslatedSubtitles,
  onExportTranslated,
  onExportBilingual,
}: ExportMenuProps) {
  const { t } = useI18n();
  const activeFormat: SubtitleFormat =
    exportFormat === "original" ? originalFormat : exportFormat;

  return (
    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
      {/* Segmented Format Selector */}
      <div
        role="radiogroup"
        aria-label={t("export.exportFormat")}
        className={cn(
          "inline-flex h-8 items-center rounded-lg border border-border/80 bg-muted/60 p-0.5",
          !hasTranslatedSubtitles && "opacity-60"
        )}
      >
        {FORMAT_OPTIONS.map((fmt) => {
          const isSelected = activeFormat === fmt;
          const isOriginal = fmt === originalFormat;
          return (
            <button
              key={fmt}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={!hasTranslatedSubtitles}
              title={isOriginal ? `${fmt.toUpperCase()} (${t("export.keepOriginalFormat")})` : fmt.toUpperCase()}
              onClick={() =>
                onExportFormatChange(isOriginal ? "original" : fmt)
              }
              className={cn(
                "inline-flex h-full items-center gap-1 rounded-md px-2 py-0.5 text-xs font-mono font-semibold uppercase tracking-wide cursor-pointer",
                "transition-[background-color,color,box-shadow] duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                "disabled:cursor-not-allowed",
                isSelected
                  ? "bg-background text-foreground shadow-xs ring-1 ring-border/70"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span>{fmt}</span>
              {isOriginal && (
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    isSelected ? "bg-primary" : "bg-muted-foreground/50"
                  )}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      <Button
        type="button"
        size="sm"
        disabled={!hasTranslatedSubtitles}
        onClick={onExportTranslated}
        title={t("export.exportTranslated")}
        className="h-8 rounded-lg px-2.5 sm:px-3 text-xs cursor-pointer"
      >
        <Download className="h-3.5 w-3.5" aria-hidden="true" />
        {t("export.exportTranslated")}
      </Button>

      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={!hasTranslatedSubtitles}
        onClick={onExportBilingual}
        title={t("export.bilingualDescription")}
        className="h-8 rounded-lg px-2.5 sm:px-3 text-xs cursor-pointer"
      >
        <Languages className="h-3.5 w-3.5" aria-hidden="true" />
        {t("export.exportBilingual")}
      </Button>
    </div>
  );
}
