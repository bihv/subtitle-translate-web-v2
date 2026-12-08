"use client";

import React, { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, FileText, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAcceptAttribute } from "@/lib/subtitleUtils";
import type { SubtitleFormat } from "@/lib/types";
import { useI18n } from "@/lib/i18n/I18nContext";
import { cn } from "@/lib/utils";

interface FileDropzoneProps {
  file: File | null;
  fileName: string;
  subtitleFormat: SubtitleFormat;
  subtitleCount: number;
  validationError: string | null;
  disabled?: boolean;
  onFileSelected: (file: File) => Promise<boolean>;
  onClearFile: () => void;
}

const SUPPORTED_FORMAT_CHIPS = ["SRT", "VTT", "ASS"] as const;

export default function FileDropzone({
  file,
  fileName,
  subtitleFormat,
  subtitleCount,
  validationError,
  disabled = false,
  onFileSelected,
  onClearFile,
}: FileDropzoneProps) {
  const { t, locale } = useI18n();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragCounterRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const isLoaded = Boolean(fileName);
  const replaceLabel = locale === "vi" ? "Thay thế" : "Replace";

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    if (selected) {
      void onFileSelected(selected);
    }
    event.target.value = "";
  };

  const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (disabled) return;
    dragCounterRef.current += 1;
    if (event.dataTransfer.items && event.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (disabled) return;
    event.dataTransfer.dropEffect = "copy";
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    dragCounterRef.current = Math.max(0, dragCounterRef.current - 1);
    if (dragCounterRef.current === 0) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    dragCounterRef.current = 0;
    setIsDragging(false);
    if (disabled) return;

    const dropped = event.dataTransfer.files?.[0];
    if (dropped) {
      void onFileSelected(dropped);
    }
  };

  const handleClear = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    onClearFile();
  };

  return (
    <Card
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "rounded-xl border border-border bg-card shadow-xs py-4 gap-3 h-full flex flex-col transition-colors",
        isDragging && isLoaded && "border-primary bg-primary/[0.03]"
      )}
    >
      <CardHeader className="pb-0">
        <CardTitle className="text-base font-display tracking-tight">
          {t("fileUpload.title")}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col justify-center gap-2.5">
        <input
          ref={fileInputRef}
          type="file"
          accept={getAcceptAttribute()}
          onChange={handleFileChange}
          disabled={disabled}
          className="hidden"
        />

        {!isLoaded ? (
          <div
            role="button"
            tabIndex={disabled ? -1 : 0}
            aria-disabled={disabled}
            aria-label={t("fileUpload.dragAndDrop")}
            onClick={() => !disabled && fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (!disabled && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className={cn(
              "group relative flex flex-1 min-h-[116px] flex-col items-center justify-center rounded-xl border border-dashed p-3.5 text-center cursor-pointer",
              "transition-[border-color,background-color] duration-150",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2",
              disabled && "cursor-not-allowed opacity-60",
              isDragging
                ? "border-primary bg-primary/5"
                : validationError && !file
                  ? "border-destructive/60 bg-destructive/5"
                  : "border-border bg-muted/20 hover:border-primary/50 hover:bg-muted/40"
            )}
          >
            <div
              className={cn(
                "mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl border transition-colors",
                isDragging
                  ? "border-primary/40 bg-primary/15 text-primary"
                  : "border-border/80 bg-background/80 text-muted-foreground group-hover:border-primary/30 group-hover:text-primary"
              )}
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
            </div>

            {isDragging ? (
              <p className="text-sm font-semibold text-primary">
                {t("fileUpload.dropFileHere")}
              </p>
            ) : (
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">
                  {t("fileUpload.dragAndDropHere")}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("fileUpload.orClickToSelect")}
                </p>
                <div
                  className="flex items-center justify-center gap-1.5 pt-1"
                  title={t("fileUpload.supportedFormats")}
                >
                  {SUPPORTED_FORMAT_CHIPS.map((fmt) => (
                    <span
                      key={fmt}
                      className="rounded-md border border-border/80 bg-background/80 px-2 py-0.5 text-[10px] font-mono font-semibold tracking-wider text-muted-foreground"
                    >
                      .{fmt.toLowerCase()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div
            className={cn(
              "flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 transition-colors",
              isDragging
                ? "border-dashed border-primary bg-primary/10"
                : "border-emerald-500/25 bg-emerald-500/[0.06] dark:bg-emerald-500/10"
            )}
          >
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
                <FileText className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className="truncate text-xs font-semibold text-foreground"
                  title={fileName}
                >
                  {isDragging ? t("fileUpload.dropFileHere") : fileName}
                </p>
                <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                  <span className="rounded bg-background/80 border border-border/60 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase leading-none text-foreground">
                    {subtitleFormat}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-300 truncate"
                    title={t("fileUpload.successfullyParsed", { count: subtitleCount })}
                  >
                    <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>
                      {subtitleCount} {t("tokenEstimate.subtitles")}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => !disabled && fileInputRef.current?.click()}
                disabled={disabled}
                title={t("fileUpload.selectFile")}
                aria-label={`${replaceLabel} ${fileName}`}
                className="h-7 rounded-lg px-2 text-xs font-medium cursor-pointer"
              >
                <Upload className="h-3 w-3" aria-hidden="true" />
                <span>{replaceLabel}</span>
              </Button>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={handleClear}
                disabled={disabled}
                title={t("fileUpload.clearFile")}
                aria-label={t("fileUpload.clearFile")}
                className="h-7 w-7 shrink-0 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}

        {validationError && (
          <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{validationError}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
