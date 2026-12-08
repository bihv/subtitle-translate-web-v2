"use client";

import React, { useRef, useState, useEffect, useCallback, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { SubtitleItem } from "@/lib/types";
import { srtTimeToVttTime } from "@/lib/subtitleUtils";
import { useI18n } from "@/lib/i18n/I18nContext";
import { cn } from "@/lib/utils";
import {
  Upload,
  Link as LinkIcon,
  FileVideo,
  Eye,
  EyeOff,
  AlertCircle,
  Captions,
  X,
} from "lucide-react";

export interface SubtitlePreviewProps {
  subtitles: SubtitleItem[];
  isTranslating: boolean;
  onSubtitleChange?: (subtitleId: number | null) => void;
  currentPlayingSubtitleId?: number | null;
  selectedMode?: "default" | "sidebyside";
  onModeChange?: (mode: "default" | "sidebyside") => void;
}

type SubtitleDisplayMode = "translated" | "bilingual" | "original";

/**
 * Parse SRT (HH:MM:SS,mmm), VTT (HH:MM:SS.mmm or MM:SS.mmm), or ASS (H:MM:SS.cc)
 * timestamps into seconds.
 */
function timeToSeconds(timeString: string): number {
  const trimmed = timeString.trim();
  if (!trimmed) return 0;

  const [hmsPart, fracPart = ""] = trimmed.split(/[,.]/);
  const parts = hmsPart.split(":").map((part) => Number.parseInt(part, 10));
  if (parts.some(Number.isNaN)) return 0;

  const digitsOnly = fracPart.replace(/\D/g, "");
  const fraction = digitsOnly ? Number(`0.${digitsOnly}`) : 0;

  if (parts.length === 3) {
    const [hours, minutes, seconds] = parts;
    return hours * 3600 + minutes * 60 + seconds + fraction;
  }
  if (parts.length === 2) {
    const [minutes, seconds] = parts;
    return minutes * 60 + seconds + fraction;
  }
  if (parts.length === 1) {
    return parts[0] + fraction;
  }
  return 0;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00:00";
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  return [h, m, s].map((v) => v.toString().padStart(2, "0")).join(":");
}

export function SubtitlePreview({
  subtitles,
  isTranslating,
  onSubtitleChange,
  currentPlayingSubtitleId,
}: SubtitlePreviewProps) {
  const { t } = useI18n();
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeSubtitleIdRef = useRef<number | null>(null);
  const onSubtitleChangeRef = useRef(onSubtitleChange);

  useEffect(() => {
    onSubtitleChangeRef.current = onSubtitleChange;
  }, [onSubtitleChange]);

  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [subtitleMode, setSubtitleMode] =
    useState<SubtitleDisplayMode>("translated");
  const [loading, setLoading] = useState(false);
  const [videoName, setVideoName] = useState<string>("");
  const [videoDuration, setVideoDuration] = useState<number>(0);
  const [isDragging, setIsDragging] = useState(false);

  const [inputMode, setInputMode] = useState<"file" | "url">("file");
  const [showUrlReplace, setShowUrlReplace] = useState(false);
  const [videoUrlInput, setVideoUrlInput] = useState<string>("");
  const [validationError, setValidationError] = useState<string>("");

  const activeVttContent = useMemo(() => {
    if (subtitles.length === 0) return null;

    let vttContent = "WEBVTT\n\n";
    for (const subtitle of subtitles) {
      const startTime = srtTimeToVttTime(subtitle.startTime);
      const endTime = srtTimeToVttTime(subtitle.endTime);

      let text = "";
      if (subtitleMode === "original") {
        text = subtitle.text;
      } else if (subtitleMode === "translated") {
        text = subtitle.translatedText || subtitle.text;
      } else {
        const fallback = isTranslating
          ? t("subtitleTable.translating")
          : t("subtitleTable.waitingToTranslate");
        text = `${subtitle.text}\n${subtitle.translatedText || fallback}`;
      }

      vttContent += `${subtitle.id}\n${startTime} --> ${endTime}\n${text}\n\n`;
    }
    return vttContent;
  }, [subtitles, subtitleMode, isTranslating, t]);

  // Derive the active cue for the Live Active Cue Readout Bar
  const activeCue = useMemo(() => {
    if (subtitles.length === 0) return null;

    if (currentPlayingSubtitleId !== undefined && currentPlayingSubtitleId !== null) {
      const matched = subtitles.find((sub) => sub.id === currentPlayingSubtitleId);
      if (matched) return matched;
    }

    if (videoUrl && currentTime > 0) {
      return (
        subtitles.find((sub) => {
          const start = timeToSeconds(sub.startTime);
          const end = timeToSeconds(sub.endTime);
          return currentTime >= start - 0.1 && currentTime <= end + 0.1;
        }) ?? null
      );
    }

    return null;
  }, [subtitles, currentPlayingSubtitleId, videoUrl, currentTime]);

  // Attach and clean up WebVTT track & blob URL safely on every change or unmount
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoUrl || !showSubtitles || !activeVttContent) {
      return;
    }

    const blobUrl = URL.createObjectURL(
      new Blob([activeVttContent], { type: "text/vtt;charset=utf-8" })
    );

    const track = document.createElement("track");
    track.kind = "subtitles";
    track.label = t("subtitleTable.title");
    track.default = true;
    track.src = blobUrl;

    video.appendChild(track);

    const activateTrack = () => {
      if (track.track) {
        track.track.mode = "showing";
      } else if (video.textTracks[0]) {
        video.textTracks[0].mode = "showing";
      }
    };

    activateTrack();
    const timerId = window.setTimeout(activateTrack, 50);

    return () => {
      window.clearTimeout(timerId);
      track.remove();
      URL.revokeObjectURL(blobUrl);
    };
  }, [activeVttContent, showSubtitles, videoUrl, t]);

  // Revoke local video blob URL when replaced or unmounted
  useEffect(() => {
    return () => {
      if (videoUrl && videoUrl.startsWith("blob:")) {
        URL.revokeObjectURL(videoUrl);
      }
    };
  }, [videoUrl]);

  const updateActiveSubtitle = useCallback(
    (timeSeconds: number) => {
      if (subtitles.length === 0) return;

      const activeSubtitle = subtitles.find((sub) => {
        const start = timeToSeconds(sub.startTime);
        const end = timeToSeconds(sub.endTime);
        return timeSeconds >= start - 0.1 && timeSeconds <= end + 0.1;
      });

      const newActiveId = activeSubtitle?.id ?? null;
      if (newActiveId !== activeSubtitleIdRef.current) {
        activeSubtitleIdRef.current = newActiveId;
        onSubtitleChangeRef.current?.(newActiveId);
      }
    },
    [subtitles]
  );

  // Poll active cue smoothly during playback
  useEffect(() => {
    if (!videoRef.current || !videoUrl || subtitles.length === 0) return;

    const intervalId = window.setInterval(() => {
      const video = videoRef.current;
      if (video && !video.paused) {
        setCurrentTime(video.currentTime);
        updateActiveSubtitle(video.currentTime);
      }
    }, 100);

    return () => window.clearInterval(intervalId);
  }, [videoUrl, subtitles.length, updateActiveSubtitle]);

  // Seek video when parent selects a subtitle row
  useEffect(() => {
    if (
      currentPlayingSubtitleId === undefined ||
      currentPlayingSubtitleId === activeSubtitleIdRef.current
    ) {
      return;
    }

    activeSubtitleIdRef.current = currentPlayingSubtitleId;

    if (videoRef.current && videoUrl && currentPlayingSubtitleId !== null) {
      const target = subtitles.find(
        (sub) => sub.id === currentPlayingSubtitleId
      );
      if (target) {
        const startTime = timeToSeconds(target.startTime);
        videoRef.current.currentTime = startTime;
        videoRef.current.play().catch(() => {
          // Autoplay after seek can be blocked by browser policy
        });
      }
    }
  }, [currentPlayingSubtitleId, subtitles, videoUrl]);

  const handleVideoFile = (file: File) => {
    if (!file.type.startsWith("video/")) {
      setValidationError(t("preview.invalidVideoType"));
      return;
    }

    setValidationError("");
    setLoading(true);
    setShowUrlReplace(false);
    setVideoName(file.name);
    setVideoDuration(0);
    setCurrentTime(0);
    setVideoUrl(URL.createObjectURL(file));
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    handleVideoFile(file);
    e.target.value = "";
  };

  const handleVideoUrl = () => {
    const trimmed = videoUrlInput.trim();
    if (!trimmed) {
      setValidationError(t("preview.urlRequired"));
      return;
    }

    try {
      const parsed = new URL(trimmed);
      if (!["http:", "https:"].includes(parsed.protocol)) {
        setValidationError(t("preview.invalidUrl"));
        return;
      }
    } catch {
      setValidationError(t("preview.invalidUrl"));
      return;
    }

    setValidationError("");
    setLoading(true);
    setShowUrlReplace(false);
    setVideoName(trimmed);
    setVideoDuration(0);
    setCurrentTime(0);
    setVideoUrl(trimmed);
  };

  const handleClearVideo = () => {
    setVideoUrl(null);
    setVideoName("");
    setVideoDuration(0);
    setCurrentTime(0);
    setLoading(false);
    setValidationError("");
    setShowUrlReplace(false);
    activeSubtitleIdRef.current = null;
  };

  const handleInputModeChange = (mode: "file" | "url") => {
    setInputMode(mode);
    setValidationError("");
    if (videoUrl) {
      setShowUrlReplace(mode === "url");
    }
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragging(false);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleVideoFile(file);
    }
  };

  const handleVideoLoaded = () => {
    setLoading(false);
    if (videoRef.current) {
      setVideoDuration(videoRef.current.duration || 0);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const time = videoRef.current.currentTime;
      setCurrentTime(time);
      updateActiveSubtitle(time);
    }
  };

  const trackModes: Array<{ key: SubtitleDisplayMode; label: string }> = [
    { key: "translated", label: t("preview.translatedOnly") },
    { key: "bilingual", label: t("preview.bilingual") },
    { key: "original", label: t("preview.originalOnly") },
  ];

  return (
    <div className="space-y-3">
      <input
        ref={fileInputRef}
        type="file"
        id="video-upload"
        accept="video/*"
        onChange={handleVideoUpload}
        className="sr-only"
      />

      {/* Top Control Header: Input Mode Switcher + Loaded Video Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-border/80 bg-muted/70 p-1">
          <button
            type="button"
            onClick={() => handleInputModeChange("file")}
            aria-pressed={inputMode === "file"}
            className={cn(
              "cursor-pointer flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
              inputMode === "file"
                ? "bg-background text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <FileVideo className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("preview.uploadFile")}</span>
          </button>
          <button
            type="button"
            onClick={() => handleInputModeChange("url")}
            aria-pressed={inputMode === "url"}
            className={cn(
              "cursor-pointer flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
              inputMode === "url"
                ? "bg-background text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <LinkIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("preview.enterUrl")}</span>
          </button>
        </div>

        {videoUrl && (
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="h-8 gap-1.5 rounded-lg px-2.5 text-xs font-medium cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("preview.selectVideo")}</span>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleClearVideo}
              className="h-8 gap-1 rounded-lg px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground cursor-pointer"
              aria-label={t("common.clear")}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("common.clear")}</span>
            </Button>
          </div>
        )}
      </div>

      {/* Empty State: File Dropzone or URL Input */}
      {!videoUrl && inputMode === "file" && (
        <div
          className={cn(
            "rounded-xl border-2 border-dashed transition-[transform,border-color,background-color] duration-150 relative bg-card/60",
            isDragging
              ? "scale-[1.01] border-primary bg-primary/5"
              : "border-border/80 hover:border-primary/40"
          )}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <label
            htmlFor="video-upload"
            className="cursor-pointer flex flex-col items-center justify-center gap-2.5 px-4 py-8 text-center"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted/70 text-primary">
              <Upload className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="space-y-0.5 min-w-0">
              <p className="text-sm font-medium text-foreground">
                {isDragging
                  ? t("preview.dropVideoHere")
                  : t("preview.dragAndDropVideo")}
              </p>
              <p className="text-xs text-muted-foreground">
                {t("fileUpload.orClickToSelect")}
              </p>
            </div>
          </label>
        </div>
      )}

      {(inputMode === "url" && (!videoUrl || showUrlReplace)) && (
        <div className="flex gap-2">
          <Input
            type="url"
            placeholder={t("preview.videoUrlPlaceholder")}
            value={videoUrlInput}
            onChange={(e) => {
              setVideoUrlInput(e.target.value);
              if (validationError) setValidationError("");
            }}
            aria-invalid={Boolean(validationError)}
            className="flex-1 bg-background/80 rounded-lg"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleVideoUrl();
              }
            }}
          />
          <Button
            type="button"
            onClick={handleVideoUrl}
            disabled={!videoUrlInput.trim()}
            className="whitespace-nowrap rounded-lg cursor-pointer"
          >
            {t("preview.loadVideo")}
          </Button>
        </div>
      )}

      {/* Inline Validation Error */}
      {validationError && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-400"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Video Stage (rendered only when a video is loaded) */}
      {videoUrl && (
        <div
          className={cn(
            "relative bg-zinc-950 rounded-xl overflow-hidden border shadow-sm transition-colors",
            isDragging ? "border-primary" : "border-zinc-800"
          )}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          {isDragging && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-zinc-950/85 backdrop-blur-xs border-2 border-dashed border-primary rounded-xl pointer-events-none">
              <Upload className="h-6 w-6 text-primary" aria-hidden="true" />
              <p className="text-sm font-medium text-zinc-100">
                {t("preview.dropVideoHere")}
              </p>
            </div>
          )}

          {/* Top Control & Track Switcher Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-zinc-900 px-3 py-2">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              {videoName && (
                <>
                  <span
                    className="h-2 w-2 rounded-full shrink-0 bg-emerald-500"
                    aria-hidden="true"
                  />
                  <span className="truncate text-xs font-medium text-zinc-200">
                    {videoName}
                  </span>
                </>
              )}
              {videoDuration > 0 && (
                <span className="hidden sm:inline-block text-[11px] font-mono tabular-nums text-zinc-400 shrink-0">
                  {formatTime(currentTime)} / {formatTime(videoDuration)}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {subtitles.length > 0 && (
                <div
                  role="group"
                  aria-label={t("subtitleTable.title")}
                  className="inline-flex items-center rounded-lg border border-white/10 bg-black/50 p-0.5"
                >
                  {trackModes.map((mode) => {
                    const active = subtitleMode === mode.key;
                    return (
                      <button
                        key={mode.key}
                        type="button"
                        onClick={() => setSubtitleMode(mode.key)}
                        aria-pressed={active}
                        className={cn(
                          "cursor-pointer rounded-md px-2 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                          active
                            ? "bg-primary text-primary-foreground shadow-xs"
                            : "text-zinc-400 hover:text-zinc-100"
                        )}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowSubtitles((prev) => !prev)}
                aria-pressed={showSubtitles}
                className={cn(
                  "cursor-pointer inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  showSubtitles
                    ? "border-blue-500/40 bg-blue-500/15 text-blue-200 hover:bg-blue-500/25"
                    : "border-white/10 bg-white/5 text-zinc-400 hover:text-zinc-100"
                )}
              >
                {showSubtitles ? (
                  <EyeOff className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Eye className="h-3 w-3" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">
                  {showSubtitles
                    ? t("preview.hideSubtitles")
                    : t("preview.showSubtitles")}
                </span>
              </button>
            </div>
          </div>

          {/* Theater Video Viewport */}
          <div className="relative aspect-video bg-black">
            <video
              ref={videoRef}
              src={videoUrl}
              controls
              crossOrigin="anonymous"
              className="w-full h-full"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleVideoLoaded}
              onLoadedData={handleVideoLoaded}
              onError={() => setLoading(false)}
            />
            {loading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/70">
                <div className="animate-spin rounded-full h-7 w-7 border-2 border-primary border-t-transparent" />
                <span className="text-zinc-100 text-sm ml-2.5 font-medium">
                  {t("preview.loadingVideo")}
                </span>
              </div>
            )}
          </div>

          {/* Live Active Cue Readout Bar */}
          <div className="border-t border-white/10 bg-zinc-900 px-3.5 py-2.5">
            {activeCue ? (
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0 text-[11px] font-mono tabular-nums">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" aria-hidden="true" />
                    <span className="font-medium text-blue-400">#{activeCue.id}</span>
                    <span className="text-zinc-600" aria-hidden="true">·</span>
                    <span className="text-zinc-400">
                      {activeCue.startTime} → {activeCue.endTime}
                    </span>
                  </div>

                  {videoDuration > 0 && (
                    <span className="sm:hidden text-[11px] font-mono tabular-nums text-zinc-400">
                      {formatTime(currentTime)} / {formatTime(videoDuration)}
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <p
                    className={cn(
                      "leading-relaxed whitespace-pre-wrap break-words",
                      subtitleMode === "original"
                        ? "text-sm font-medium text-zinc-50"
                        : "text-xs text-zinc-400"
                    )}
                  >
                    {activeCue.text}
                  </p>
                  <p
                    className={cn(
                      "leading-relaxed whitespace-pre-wrap break-words",
                      subtitleMode === "original"
                        ? "text-xs text-zinc-400"
                        : "text-sm font-medium text-zinc-50"
                    )}
                  >
                    {activeCue.translatedText ||
                      (isTranslating
                        ? t("subtitleTable.translating")
                        : t("subtitleTable.waitingToTranslate"))}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                <div className="flex items-center gap-2 min-w-0">
                  <Captions className="h-4 w-4 text-zinc-500 shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {showSubtitles && subtitles.length > 0
                      ? t("preview.fullScreenSubtitleTip")
                      : t("subtitleTable.title")}
                  </span>
                </div>
                <span className="font-mono tabular-nums text-[11px] text-zinc-500 shrink-0">
                  {formatTime(currentTime)}
                  {videoDuration > 0 ? ` / ${formatTime(videoDuration)}` : ""}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default SubtitlePreview;
