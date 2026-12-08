"use client";

import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import type { SubtitleItem, TranslationStatus } from "@/lib/types";
import ApiErrorDisplay from "@/components/ApiErrorDisplay";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/lib/i18n/I18nContext";
import { cn } from "@/lib/utils";
import {
  Loader2,
  Edit,
  RotateCw,
  ChevronUp,
  ChevronDown,
  MessageSquareMore,
  Search,
  X,
  AlertCircle,
  Check,
} from "lucide-react";

export interface SubtitleTableProps {
  subtitles: SubtitleItem[];
  onSelectSubtitle?: (id: number) => void;
  onRetrySubtitle: (id: number) => void;
  onUpdateTranslation: (id: number, translatedText: string) => void;
  translating: boolean;
  highlightedSubtitleId?: number | null;
  onSuggestTranslation?: (
    id: number,
    originalText: string,
    currentTranslation: string
  ) => Promise<string[]>;
}

type StatusFilter = "all" | "translated" | "error" | "pending";

function parseSuggestionsPayload(raw: string[]): string[] {
  if (raw.length === 1 && raw[0].includes("```")) {
    const jsonMatch = raw[0].match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
    if (jsonMatch?.[1]) {
      try {
        const parsed = JSON.parse(jsonMatch[1]) as { translations?: unknown };
        if (Array.isArray(parsed.translations)) {
          return parsed.translations
            .map((item) => (typeof item === "string" ? item.trim() : String(item).trim()))
            .filter(Boolean);
        }
      } catch {
        // Fall back to raw suggestions array below
      }
    }
  }
  return raw.map((item) => item.trim()).filter(Boolean);
}

export function SubtitleTable({
  subtitles,
  onSelectSubtitle,
  onRetrySubtitle,
  onUpdateTranslation,
  translating,
  highlightedSubtitleId,
  onSuggestTranslation,
}: SubtitleTableProps) {
  const { t } = useI18n();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>("");
  const [expandedTable, setExpandedTable] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  const tableContainerRef = useRef<HTMLDivElement>(null);
  const editTextareaRef = useRef<HTMLTextAreaElement>(null);
  const suggestionPanelRef = useRef<HTMLDivElement>(null);

  const [suggestingId, setSuggestingId] = useState<number | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState<boolean>(false);
  const [suggestionError, setSuggestionError] = useState<string | null>(null);

  const closeSuggestions = useCallback(() => {
    setSuggestingId(null);
    setSuggestions([]);
    setSuggestionError(null);
    setLoadingSuggestions(false);
  }, []);

  // Scroll highlighted cue row into view when active subtitle changes
  useEffect(() => {
    if (!highlightedSubtitleId || !tableContainerRef.current) return;

    const timerId = window.setTimeout(() => {
      const container = tableContainerRef.current;
      if (!container) return;

      const row = container.querySelector<HTMLElement>(
        `#subtitle-row-${highlightedSubtitleId}`
      );
      if (!row) return;

      const rowRect = row.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();

      const rowTop = rowRect.top - containerRect.top + container.scrollTop;
      const rowBottom = rowTop + row.offsetHeight;
      const isFullyVisible =
        rowTop >= container.scrollTop &&
        rowBottom <= container.scrollTop + container.clientHeight;

      if (!isFullyVisible) {
        let targetScrollTop: number;
        if (rowTop < container.scrollTop) {
          targetScrollTop = rowTop - 36;
        } else if (rowBottom > container.scrollTop + container.clientHeight) {
          targetScrollTop = rowBottom - container.clientHeight + 24;
        } else {
          targetScrollTop =
            rowTop - container.clientHeight / 2 + row.offsetHeight / 2;
        }

        targetScrollTop = Math.max(
          0,
          Math.min(targetScrollTop, container.scrollHeight - container.clientHeight)
        );
        container.scrollTo({ top: targetScrollTop, behavior: "smooth" });
      }
    }, 50);

    return () => window.clearTimeout(timerId);
  }, [highlightedSubtitleId]);

  // Focus textarea when entering inline edit mode
  useEffect(() => {
    if (editingId !== null && editTextareaRef.current) {
      editTextareaRef.current.focus();
      const len = editTextareaRef.current.value.length;
      editTextareaRef.current.setSelectionRange(len, len);
    }
  }, [editingId]);

  // Close AI suggestion panel on Escape or click outside
  useEffect(() => {
    if (suggestingId === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeSuggestions();
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (
        suggestionPanelRef.current &&
        !suggestionPanelRef.current.contains(e.target as Node)
      ) {
        closeSuggestions();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleMouseDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, [suggestingId, closeSuggestions]);

  const statusCounts = useMemo(() => {
    let translated = 0;
    let error = 0;
    let pending = 0;

    for (const sub of subtitles) {
      const st = sub.status ?? "pending";
      if (st === "translated") translated += 1;
      else if (st === "error") error += 1;
      else if (st === "pending") pending += 1;
    }

    return {
      all: subtitles.length,
      translated,
      error,
      pending,
    };
  }, [subtitles]);

  const filteredSubtitles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return subtitles.filter((sub) => {
      const effectiveStatus = sub.status ?? "pending";
      if (statusFilter !== "all" && effectiveStatus !== statusFilter) {
        return false;
      }

      if (!query) return true;
      const matchesOriginal = sub.text.toLowerCase().includes(query);
      const matchesTranslated = (sub.translatedText ?? "")
        .toLowerCase()
        .includes(query);
      return matchesOriginal || matchesTranslated;
    });
  }, [subtitles, searchQuery, statusFilter]);

  const handleEdit = (id: number, text: string) => {
    closeSuggestions();
    setEditingId(id);
    setEditText(text);
  };

  const handleSave = (id: number) => {
    onUpdateTranslation(id, editText);
    setEditingId(null);
    setEditText("");
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditText("");
  };

  const handleSuggestTranslation = async (
    id: number,
    originalText: string,
    currentTranslation: string
  ) => {
    if (!onSuggestTranslation) return;

    if (suggestingId === id && !loadingSuggestions && !suggestionError) {
      closeSuggestions();
      return;
    }

    setEditingId(null);
    setSuggestingId(id);
    setSuggestions([]);
    setSuggestionError(null);
    setLoadingSuggestions(true);

    try {
      const raw = await onSuggestTranslation(id, originalText, currentTranslation);
      const parsed = parseSuggestionsPayload(raw);
      setSuggestions(parsed);
    } catch {
      setSuggestions([]);
      setSuggestionError(t("subtitleTable.suggestions.error"));
    } finally {
      setLoadingSuggestions(false);
    }
  };

  const applyTranslationSuggestion = (suggestion: string) => {
    if (suggestingId === null) return;
    onUpdateTranslation(suggestingId, suggestion);
    closeSuggestions();
  };

  const getStatusBadge = (status?: TranslationStatus) => {
    const effective = status ?? "pending";
    switch (effective) {
      case "pending":
        return (
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-slate-500" aria-hidden="true" />
            {t("subtitleTable.statuses.pending")}
          </span>
        );
      case "translating":
        return (
          <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-primary">
            <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
            {t("subtitleTable.statuses.translating")}
          </span>
        );
      case "translated":
        return (
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            {t("subtitleTable.statuses.translated")}
          </span>
        );
      case "error":
        return (
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-medium text-rose-600 dark:text-rose-400">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" aria-hidden="true" />
            {t("subtitleTable.statuses.error")}
          </span>
        );
    }
  };

  const getSuggestionStyleMeta = (index: number) => {
    if (index === 0) {
      return {
        label: t("subtitleTable.suggestions.common"),
        badgeClass:
          "border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-300",
        cardRing: "hover:border-blue-500/40",
      };
    }
    if (index === 1) {
      return {
        label: t("subtitleTable.suggestions.academic"),
        badgeClass:
          "border-border bg-muted text-foreground",
        cardRing: "hover:border-foreground/30",
      };
    }
    return {
      label: t("subtitleTable.suggestions.creative"),
      badgeClass:
        "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
      cardRing: "hover:border-amber-500/40",
    };
  };

  const filterOptions: Array<{
    key: StatusFilter;
    label: string;
    count: number;
    dotClass?: string;
  }> = [
    { key: "all", label: t("subtitleTable.filterAll"), count: statusCounts.all },
    {
      key: "translated",
      label: t("subtitleTable.filterTranslated"),
      count: statusCounts.translated,
      dotClass: "bg-emerald-500",
    },
    {
      key: "error",
      label: t("subtitleTable.filterErrors"),
      count: statusCounts.error,
      dotClass: "bg-rose-500",
    },
    {
      key: "pending",
      label: t("subtitleTable.filterPending"),
      count: statusCounts.pending,
      dotClass: "bg-slate-400 dark:bg-slate-500",
    },
  ];

  const hasActiveFilter = searchQuery.trim().length > 0 || statusFilter !== "all";

  return (
    <div className="space-y-3">
      {/* Flat Search, Filter & Expand Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border/60 pb-3">
        <div className="relative flex-1 min-w-[200px] sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("subtitleTable.searchPlaceholder")}
            aria-label={t("subtitleTable.searchPlaceholder")}
            className="pl-8 pr-8 h-8 text-sm rounded-lg bg-background"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label={t("common.clear")}
              className="cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex flex-wrap items-center gap-1 rounded-lg bg-muted/60 p-0.5"
            role="group"
            aria-label={t("subtitleTable.status")}
          >
            {filterOptions.map((opt) => {
              const active = statusFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setStatusFilter(opt.key)}
                  aria-pressed={active}
                  className={cn(
                    "cursor-pointer inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                    active
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "text-muted-foreground hover:bg-background/80 hover:text-foreground"
                  )}
                >
                  {opt.dotClass && (
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full shrink-0",
                        active ? "bg-primary-foreground" : opt.dotClass
                      )}
                      aria-hidden="true"
                    />
                  )}
                  <span>{opt.label}</span>
                  <span
                    className={cn(
                      "text-[11px] font-mono tabular-nums",
                      active
                        ? "text-primary-foreground/85"
                        : "text-muted-foreground"
                    )}
                  >
                    {opt.count}
                  </span>
                </button>
              );
            })}
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setExpandedTable((prev) => !prev)}
            aria-expanded={expandedTable}
            className="h-8 gap-1.5 rounded-lg px-2.5 text-xs font-medium cursor-pointer shrink-0"
          >
            {expandedTable ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t("subtitleTable.collapseTable")}</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t("subtitleTable.expandTable")}</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Cue Editor Viewport */}
      <div className="rounded-lg border border-border/70 bg-card overflow-hidden">
        <div
          ref={tableContainerRef}
          className={cn(
            "custom-scrollbar overflow-y-auto overflow-x-hidden",
            expandedTable ? "max-h-[780px]" : "max-h-[440px]"
          )}
        >
          {/* Sticky Column Header */}
          <div className="sticky top-0 z-10 hidden md:grid md:grid-cols-2 gap-4 border-b border-border bg-muted/95 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            <div>{t("subtitleTable.originalText")}</div>
            <div>{t("subtitleTable.translation")}</div>
          </div>

          {filteredSubtitles.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted/60 text-muted-foreground">
                <Search className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="text-sm text-muted-foreground">
                {t("subtitleTable.noMatchingSubtitles")}
              </p>
              {hasActiveFilter && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-3 cursor-pointer"
                  onClick={() => {
                    setSearchQuery("");
                    setStatusFilter("all");
                  }}
                >
                  {t("common.clear")}
                </Button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-border/70">
              {filteredSubtitles.map((subtitle, index) => {
                const isEven = index % 2 === 0;
                const isPlaying = subtitle.id === highlightedSubtitleId;
                const isEditing = editingId === subtitle.id;
                const isShowingSuggestions = suggestingId === subtitle.id;
                const isRowSelectable = Boolean(onSelectSubtitle) && !isEditing;
                const effectiveStatus = subtitle.status ?? "pending";

                const leftBarClass = isPlaying
                  ? "bg-primary"
                  : effectiveStatus === "translated"
                    ? "bg-emerald-500"
                    : effectiveStatus === "translating"
                      ? "bg-amber-500 animate-pulse"
                      : effectiveStatus === "error"
                        ? "bg-rose-500"
                        : "bg-slate-400/50 dark:bg-slate-600/60";

                return (
                  <div
                    key={subtitle.id}
                    id={`subtitle-row-${subtitle.id}`}
                    tabIndex={isRowSelectable ? 0 : undefined}
                    aria-selected={isPlaying || undefined}
                    onClick={() => {
                      if (isRowSelectable && onSelectSubtitle) {
                        onSelectSubtitle(subtitle.id);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (
                        e.target === e.currentTarget &&
                        isRowSelectable &&
                        onSelectSubtitle &&
                        (e.key === "Enter" || e.key === " ")
                      ) {
                        e.preventDefault();
                        onSelectSubtitle(subtitle.id);
                      }
                    }}
                    className={cn(
                      "group relative pl-4 pr-3.5 py-3 sm:pl-5 sm:pr-4 sm:py-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50",
                      isEven ? "bg-card" : "bg-muted/20",
                      effectiveStatus === "translating" &&
                        !isPlaying &&
                        "bg-primary/[0.03]",
                      isPlaying &&
                        "bg-primary/[0.06] ring-1 ring-inset ring-primary/30",
                      isRowSelectable && "cursor-pointer hover:bg-muted/40"
                    )}
                  >
                    {/* Left 3px status accent bar */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-y-0 left-0 w-[3px] transition-colors",
                        leftBarClass
                      )}
                    />

                    {/* Row meta header: #index, timecode, hover action bar, status */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                        <span
                          className={cn(
                            "text-xs font-mono font-semibold tabular-nums",
                            isPlaying ? "text-primary" : "text-foreground/75"
                          )}
                        >
                          #{subtitle.id}
                        </span>

                        <span className="text-xs font-mono tabular-nums text-muted-foreground">
                          {subtitle.startTime}
                          <span className="mx-1 text-muted-foreground/50" aria-hidden="true">
                            →
                          </span>
                          {subtitle.endTime}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 ml-auto shrink-0">
                        {/* Clean hover action bar */}
                        {(effectiveStatus === "translated" ||
                          effectiveStatus === "error") &&
                          !isEditing && (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className={cn(
                                "flex items-center gap-1 transition-opacity duration-150",
                                isShowingSuggestions || effectiveStatus === "error"
                                  ? "opacity-100"
                                  : "opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
                              )}
                            >
                              {effectiveStatus === "translated" && (
                                <>
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="ghost"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleEdit(
                                        subtitle.id,
                                        subtitle.translatedText ?? ""
                                      );
                                    }}
                                    disabled={translating}
                                    className="h-7 px-2 gap-1 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
                                    title={t("subtitleTable.editSubtitle")}
                                    aria-label={t("subtitleTable.editSubtitle")}
                                  >
                                    <Edit className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span className="hidden sm:inline">{t("common.edit")}</span>
                                  </Button>

                                  {onSuggestTranslation && (
                                    <Button
                                      type="button"
                                      size="sm"
                                      variant="ghost"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        void handleSuggestTranslation(
                                          subtitle.id,
                                          subtitle.text,
                                          subtitle.translatedText ?? ""
                                        );
                                      }}
                                      disabled={translating || loadingSuggestions}
                                      className={cn(
                                        "h-7 px-2 gap-1 rounded-lg text-xs cursor-pointer",
                                        isShowingSuggestions
                                          ? "bg-primary/15 text-primary"
                                          : "text-muted-foreground hover:text-primary hover:bg-primary/10"
                                      )}
                                      title={t("subtitleTable.suggestBetterTranslation")}
                                      aria-label={t("subtitleTable.suggestBetterTranslation")}
                                    >
                                      <MessageSquareMore className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span className="hidden sm:inline">
                                        {t("subtitleTable.aiSuggestions")}
                                      </span>
                                    </Button>
                                  )}
                                </>
                              )}

                              {effectiveStatus === "error" && (
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="ghost"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onRetrySubtitle(subtitle.id);
                                  }}
                                  disabled={translating}
                                  className="h-7 px-2 gap-1 rounded-lg text-xs text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 hover:bg-rose-500/10 cursor-pointer"
                                  title={t("subtitleTable.retrySubtitle")}
                                  aria-label={t("subtitleTable.retrySubtitle")}
                                >
                                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>{t("common.retry")}</span>
                                </Button>
                              )}
                            </div>
                          )}

                        {getStatusBadge(subtitle.status)}
                      </div>
                    </div>

                    {/* Dual-Column Cue Content */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 items-start">
                      {/* Original Text */}
                      <div className="min-w-0">
                        <div className="md:hidden text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/80 mb-1">
                          {t("subtitleTable.originalText")}
                        </div>
                        <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap break-words max-h-[140px] custom-scrollbar">
                          {subtitle.text}
                        </p>
                      </div>

                      {/* Translated Text / Inline Editor / Error */}
                      <div className="min-w-0">
                        <div className="md:hidden text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/80 mb-1">
                          {t("subtitleTable.translation")}
                        </div>

                        {isEditing ? (
                          <div
                            className="space-y-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Textarea
                              ref={editTextareaRef}
                              value={editText}
                              aria-label={t("subtitleTable.editSubtitle")}
                              onChange={(e) => setEditText(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" && !e.shiftKey) {
                                  e.preventDefault();
                                  handleSave(subtitle.id);
                                } else if (e.key === "Escape") {
                                  e.preventDefault();
                                  handleCancel();
                                }
                              }}
                              className="w-full min-h-[76px] max-h-[150px] text-sm custom-scrollbar bg-background border-primary/40 focus-visible:ring-primary/50"
                            />
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5">
                                <Button
                                  type="button"
                                  size="sm"
                                  className="h-7 px-2.5 text-xs cursor-pointer"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleSave(subtitle.id);
                                  }}
                                >
                                  <Check className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                                  {t("common.save")}
                                </Button>
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="outline"
                                  className="h-7 px-2.5 text-xs cursor-pointer"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleCancel();
                                  }}
                                >
                                  {t("common.cancel")}
                                </Button>
                              </div>
                              <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
                                <kbd className="rounded border border-border bg-muted px-1 py-0.5">
                                  ↵
                                </kbd>
                                <kbd className="rounded border border-border bg-muted px-1 py-0.5">
                                  ⇧↵
                                </kbd>
                                <kbd className="rounded border border-border bg-muted px-1 py-0.5">
                                  Esc
                                </kbd>
                              </span>
                            </div>
                          </div>
                        ) : effectiveStatus === "error" ? (
                          <div onClick={(e) => e.stopPropagation()}>
                            <ApiErrorDisplay
                              error={subtitle.error || t("errors.translationError")}
                              retryAction={() => onRetrySubtitle(subtitle.id)}
                            />
                          </div>
                        ) : subtitle.translatedText ? (
                          <p className="text-sm leading-relaxed font-medium text-foreground whitespace-pre-wrap break-words max-h-[140px] custom-scrollbar">
                            {subtitle.translatedText}
                          </p>
                        ) : effectiveStatus === "translating" ? (
                          <div
                            className="mt-1 h-4 w-3/5 rounded bg-primary/15 animate-pulse"
                            aria-hidden="true"
                          />
                        ) : (
                          <span className="text-sm text-muted-foreground/45 select-none">
                            —
                          </span>
                        )}
                      </div>
                    </div>

                    {/* 3-Style Suggestions Panel */}
                    {isShowingSuggestions && (
                      <div
                        ref={suggestionPanelRef}
                        onClick={(e) => e.stopPropagation()}
                        role="region"
                        aria-label={t("subtitleTable.suggestions.title")}
                        className="mt-3 rounded-xl border border-border bg-background dark:bg-card text-card-foreground shadow-md overflow-hidden"
                      >
                        <div className="flex items-center justify-between gap-2 border-b border-border bg-muted/40 px-3.5 py-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <MessageSquareMore className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                            <div className="min-w-0">
                              <h4 className="text-xs font-semibold text-foreground truncate">
                                {t("subtitleTable.suggestions.title")}
                              </h4>
                              <p className="text-[11px] text-muted-foreground truncate">
                                {t("subtitleTable.chooseSuggestion")}
                              </p>
                            </div>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 rounded-md text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
                            onClick={closeSuggestions}
                            aria-label={t("common.close")}
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </Button>
                        </div>

                        {loadingSuggestions ? (
                          <div className="py-6 text-center px-3">
                            <Loader2
                              className="w-5 h-5 mx-auto mb-2 animate-spin text-primary"
                              aria-hidden="true"
                            />
                            <p className="text-xs text-muted-foreground">
                              {t("subtitleTable.suggestions.loading")}
                            </p>
                          </div>
                        ) : suggestionError ? (
                          <div className="p-3.5 text-center space-y-2">
                            <div className="flex items-center justify-center gap-1.5 text-xs text-rose-600 dark:text-rose-400">
                              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>{suggestionError}</span>
                            </div>
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              className="h-7 text-xs cursor-pointer"
                              onClick={() =>
                                void handleSuggestTranslation(
                                  subtitle.id,
                                  subtitle.text,
                                  subtitle.translatedText ?? ""
                                )
                              }
                            >
                              <RotateCw className="h-3 w-3 mr-1" aria-hidden="true" />
                              {t("common.retry")}
                            </Button>
                          </div>
                        ) : suggestions.length > 0 ? (
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3">
                            {suggestions.map((suggestion, idx) => {
                              const meta = getSuggestionStyleMeta(idx);
                              return (
                                <div
                                  key={`suggestion-${subtitle.id}-${idx}`}
                                  role="button"
                                  tabIndex={0}
                                  onClick={() =>
                                    applyTranslationSuggestion(suggestion)
                                  }
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                      e.preventDefault();
                                      applyTranslationSuggestion(suggestion);
                                    }
                                  }}
                                  className={cn(
                                    "flex flex-col justify-between gap-2.5 rounded-xl border border-border/80 bg-card/80 p-3 cursor-pointer transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                                    meta.cardRing
                                  )}
                                >
                                  <div className="space-y-2">
                                    <div className="flex items-center justify-between gap-1.5">
                                      <span
                                        className={cn(
                                          "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium",
                                          meta.badgeClass
                                        )}
                                      >
                                        {meta.label}
                                      </span>
                                    </div>
                                    <p className="text-xs sm:text-sm leading-relaxed text-foreground whitespace-pre-wrap break-words">
                                      {suggestion}
                                    </p>
                                  </div>

                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="secondary"
                                    className="h-7 w-full text-xs font-medium text-primary hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      applyTranslationSuggestion(suggestion);
                                    }}
                                  >
                                    {t("subtitleTable.suggestions.apply")}
                                  </Button>
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="py-5 text-center px-3">
                            <p className="text-xs text-muted-foreground">
                              {t("subtitleTable.noSuggestions")}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SubtitleTable;
