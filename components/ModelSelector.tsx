"use client";

import React, { useState, useEffect, useMemo, useRef, useId } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Check,
  ChevronDown,
  Cpu,
  Edit3,
  Loader2,
  Search,
  X,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";
import {
  GEMINI_MODELS,
  OPENROUTER_FALLBACK_MODELS,
  formatModelPrice,
} from "@/lib/models";
import { getOpenRouterModels } from "@/lib/openrouterApi";
import type { AIProvider, OpenRouterModel } from "@/lib/types";
import { cn } from "@/lib/utils";

interface NormalizedModel {
  id: string;
  name: string;
  tier: "free" | "paid";
  contextLength: number;
  inputPrice: number;
  outputPrice: number;
  description?: string;
}

export interface ModelSelectorProps {
  provider: AIProvider;
  value: string;
  onModelChange: (modelId: string) => void;
  openRouterModels?: OpenRouterModel[];
  isLoadingModels?: boolean;
  disabled?: boolean;
  className?: string;
}

function highlightMatch(text: string, query: string): React.ReactNode {
  const trimmed = query.trim();
  if (!trimmed) return text;

  const lowerText = text.toLowerCase();
  const lowerQuery = trimmed.toLowerCase();
  const parts: React.ReactNode[] = [];
  let cursor = 0;
  let matchIndex = lowerText.indexOf(lowerQuery, cursor);
  let key = 0;

  while (matchIndex !== -1) {
    if (matchIndex > cursor) {
      parts.push(text.slice(cursor, matchIndex));
    }
    parts.push(
      <mark
        key={key++}
        className="rounded-sm bg-primary/20 px-0.5 text-foreground"
      >
        {text.slice(matchIndex, matchIndex + trimmed.length)}
      </mark>
    );
    cursor = matchIndex + trimmed.length;
    matchIndex = lowerText.indexOf(lowerQuery, cursor);
  }

  if (cursor < text.length) {
    parts.push(text.slice(cursor));
  }

  return parts.length > 0 ? parts : text;
}

function formatContextLength(length: number): string {
  if (!Number.isFinite(length) || length <= 0) return "-";
  if (length >= 1_000_000) return `${(length / 1_000_000).toFixed(1)}M`;
  if (length >= 1_000) return `${Math.round(length / 1_000)}K`;
  return String(length);
}

export default function ModelSelector({
  provider,
  value,
  onModelChange,
  openRouterModels: externalOpenRouterModels,
  isLoadingModels: externalLoading = false,
  disabled = false,
  className = "",
}: ModelSelectorProps) {
  const { t, locale } = useI18n();
  const listboxId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [internalOpenRouterModels, setInternalOpenRouterModels] = useState<OpenRouterModel[]>(
    OPENROUTER_FALLBACK_MODELS
  );
  const [openRouterFetched, setOpenRouterFetched] = useState(false);
  const [isEditingCustomModel, setIsEditingCustomModel] = useState(false);
  const [customModelInput, setCustomModelInput] = useState("");

  // Fetch OpenRouter models only if not supplied by parent
  useEffect(() => {
    if (provider !== "openrouter" || externalOpenRouterModels || openRouterFetched) return;
    let cancelled = false;

    getOpenRouterModels()
      .then((models) => {
        if (!cancelled && models.length > 0) {
          setInternalOpenRouterModels(models);
        }
      })
      .catch((error) => {
        console.error("Failed to load OpenRouter models:", error);
      })
      .finally(() => {
        if (!cancelled) setOpenRouterFetched(true);
      });

    return () => {
      cancelled = true;
    };
  }, [provider, externalOpenRouterModels, openRouterFetched]);

  const isLoading =
    provider === "openrouter" &&
    (externalLoading || (!externalOpenRouterModels && !openRouterFetched));

  const normalizedModels = useMemo<NormalizedModel[]>(() => {
    if (provider === "gemini") {
      const lang = locale === "vi" ? "vi" : "en";
      return GEMINI_MODELS.map((m) => ({
        id: m.id,
        name: m.name,
        tier: m.tier,
        contextLength: m.contextLength,
        inputPrice: m.pricing.inputPrice,
        outputPrice: m.pricing.outputPrice,
        description: m.description?.[lang],
      }));
    }

    const source =
      externalOpenRouterModels && externalOpenRouterModels.length > 0
        ? externalOpenRouterModels
        : internalOpenRouterModels;

    return source.map((m) => ({
      id: m.id,
      name: m.name,
      tier: m.isFree ? "free" : "paid",
      contextLength: m.context_length,
      inputPrice: m.pricing.prompt,
      outputPrice: m.pricing.completion,
    }));
  }, [provider, locale, externalOpenRouterModels, internalOpenRouterModels]);

  const filteredModels = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return normalizedModels;
    return normalizedModels.filter(
      (m) =>
        m.name.toLowerCase().includes(query) ||
        m.id.toLowerCase().includes(query) ||
        (m.description && m.description.toLowerCase().includes(query))
    );
  }, [normalizedModels, searchQuery]);

  const freeModels = useMemo(
    () => filteredModels.filter((m) => m.tier === "free"),
    [filteredModels]
  );
  const paidModels = useMemo(
    () => filteredModels.filter((m) => m.tier === "paid"),
    [filteredModels]
  );
  const orderedModels = useMemo(
    () => [...freeModels, ...paidModels],
    [freeModels, paidModels]
  );

  const selectedModel = useMemo(
    () => normalizedModels.find((m) => m.id === value),
    [normalizedModels, value]
  );

  const isCustomModel = provider === "openrouter" && Boolean(value) && !selectedModel;

  // Close dropdown on click outside
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery("");
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isOpen]);

  // Focus search input when opening
  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    }
  }, [isOpen]);

  const selectModel = (modelId: string) => {
    onModelChange(modelId);
    setIsOpen(false);
    setSearchQuery("");
    setIsEditingCustomModel(false);
  };

  const handleSaveCustomModel = () => {
    const trimmed = customModelInput.trim();
    if (!trimmed) return;
    onModelChange(trimmed);
    setIsEditingCustomModel(false);
    setIsOpen(false);
    setCustomModelInput("");
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!isOpen) {
      if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
      setSearchQuery("");
      return;
    }

    if (orderedModels.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % orderedModels.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + orderedModels.length) % orderedModels.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = orderedModels[activeIndex];
      if (target) {
        selectModel(target.id);
      }
    }
  };

  const renderModelOption = (model: NormalizedModel, indexInOrdered: number) => {
    const isSelected = model.id === value;
    const isHighlighted = indexInOrdered === activeIndex;

    return (
      <button
        key={model.id}
        type="button"
        role="option"
        aria-selected={isSelected}
        onMouseEnter={() => setActiveIndex(indexInOrdered)}
        onClick={() => selectModel(model.id)}
        className={cn(
          "flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer",
          isHighlighted ? "bg-accent text-accent-foreground" : "hover:bg-accent/60",
          isSelected && "bg-primary/10 ring-1 ring-inset ring-primary/25"
        )}
      >
        <Check
          className={cn(
            "mt-0.5 h-4 w-4 shrink-0 text-primary",
            isSelected ? "opacity-100" : "opacity-0"
          )}
          aria-hidden="true"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-foreground truncate">
              {highlightMatch(model.name, searchQuery)}
            </span>
            <span
              className={cn(
                "shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                model.tier === "free"
                  ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300"
              )}
            >
              {model.tier === "free" ? t("aiProvider.free") : t("aiProvider.paid")}
            </span>
          </div>

          {model.description && (
            <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
              {highlightMatch(model.description, searchQuery)}
            </p>
          )}

          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] font-mono tabular-nums text-muted-foreground">
            <span>
              {t("openrouter.context")}: {formatContextLength(model.contextLength)}{" "}
              {t("openrouter.tokens")}
            </span>
            <span>
              {t("openrouter.pricingPrompt")}: {formatModelPrice(model.inputPrice)}
            </span>
            <span>
              {t("openrouter.pricingCompletion")}: {formatModelPrice(model.outputPrice)}
            </span>
          </div>
        </div>
      </button>
    );
  };

  return (
    <div ref={containerRef} className={cn("relative space-y-2", className)}>
      <div className="flex items-center justify-between gap-2">
        <label className="text-sm font-medium text-foreground">
          {provider === "openrouter"
            ? t("openrouter.modelTitle")
            : t("openrouter.selectModel")}
        </label>
        {provider === "openrouter" && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => {
              setCustomModelInput(isCustomModel ? value : "");
              setIsEditingCustomModel((prev) => !prev);
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-sm"
          >
            <Edit3 className="h-3 w-3" aria-hidden="true" />
            {t("openrouter.customModel")}
          </button>
        )}
      </div>

      {isEditingCustomModel && provider === "openrouter" ? (
        <div className="rounded-xl border border-border/80 bg-muted/30 p-3 space-y-2.5">
          <p className="text-xs text-muted-foreground">
            {t("openrouter.customModelDescription")}
          </p>
          <div className="flex items-center gap-2">
            <Input
              value={customModelInput}
              onChange={(e) => setCustomModelInput(e.target.value)}
              placeholder={t("openrouter.customModelPlaceholder")}
              className="h-9 rounded-lg font-mono text-xs"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSaveCustomModel();
                } else if (e.key === "Escape") {
                  e.preventDefault();
                  setIsEditingCustomModel(false);
                }
              }}
              autoFocus
            />
            <Button
              type="button"
              size="sm"
              onClick={handleSaveCustomModel}
              disabled={!customModelInput.trim()}
              className="h-9 rounded-lg cursor-pointer"
            >
              {t("common.save")}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setIsEditingCustomModel(false)}
              className="h-9 rounded-lg cursor-pointer"
            >
              {t("common.cancel")}
            </Button>
          </div>
          <p className="text-[11px] text-muted-foreground">
            {t("openrouter.customModelHint")}
          </p>
        </div>
      ) : (
        <button
          type="button"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-haspopup="listbox"
          disabled={disabled}
          onClick={() => {
            setActiveIndex(0);
            setIsOpen((prev) => !prev);
          }}
          onKeyDown={handleKeyDown}
          className={cn(
            "flex h-10 w-full items-center justify-between gap-2 rounded-xl border border-input bg-background/80 px-3 py-2 text-sm text-foreground cursor-pointer",
            "transition-[border-color,background-color,box-shadow] duration-150",
            "hover:border-primary/40 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2",
            "disabled:cursor-not-allowed disabled:opacity-50"
          )}
        >
          <div className="flex min-w-0 items-center gap-2">
            <Cpu className="h-4 w-4 shrink-0 text-primary/80" aria-hidden="true" />
            {isLoading && !selectedModel ? (
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                {t("common.loading")}
              </span>
            ) : (
              <span className={cn("truncate font-medium", isCustomModel && "font-mono text-xs")}>
                {selectedModel?.name || value || t("openrouter.selectModel")}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {selectedModel && (
              <span
                className={cn(
                  "hidden sm:inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-mono font-semibold tabular-nums",
                  selectedModel.tier === "free"
                    ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300"
                )}
              >
                {selectedModel.tier === "free"
                  ? t("aiProvider.free")
                  : formatModelPrice(selectedModel.inputPrice)}
              </span>
            )}
            {isCustomModel && (
              <span className="hidden sm:inline-flex rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                {t("openrouter.customModel")}
              </span>
            )}
            <ChevronDown
              className={cn(
                "h-4 w-4 text-muted-foreground transition-transform duration-150",
                isOpen && "rotate-180"
              )}
              aria-hidden="true"
            />
          </div>
        </button>
      )}

      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          className="absolute left-0 right-0 z-50 mt-1.5 rounded-xl border border-border bg-popover text-popover-foreground shadow-lg overflow-hidden"
          onKeyDown={handleKeyDown}
        >
          <div className="border-b border-border/80 p-2 bg-muted/30">
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                ref={searchInputRef}
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder={t("openrouter.searchModels")}
                className="h-8 rounded-lg pl-8 pr-8 text-xs bg-background/80"
                autoComplete="off"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    searchInputRef.current?.focus();
                  }}
                  aria-label={t("openrouter.clearSearch")}
                  className="absolute right-2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="max-h-72 overflow-y-auto p-1.5 space-y-2 custom-scrollbar">
            {isLoading && normalizedModels.length === 0 ? (
              <div className="flex items-center justify-center gap-2 py-6 text-xs text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{t("common.loading")}</span>
              </div>
            ) : orderedModels.length === 0 ? (
              <div className="py-6 text-center text-xs text-muted-foreground">
                {t("openrouter.noModelsFound")}
              </div>
            ) : (
              <>
                {freeModels.length > 0 && (
                  <div className="space-y-1">
                    <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      {t("openrouter.freeModels")} ({freeModels.length})
                    </div>
                    {freeModels.map((model, idx) => renderModelOption(model, idx))}
                  </div>
                )}

                {paidModels.length > 0 && (
                  <div className="space-y-1">
                    <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                      {t("openrouter.paidModels")} ({paidModels.length})
                    </div>
                    {paidModels.map((model, idx) =>
                      renderModelOption(model, freeModels.length + idx)
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
