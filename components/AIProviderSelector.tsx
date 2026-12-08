"use client";

import React from "react";
import { Cpu, Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";
import type { AIProvider } from "@/lib/types";
import { cn } from "@/lib/utils";

export type { AIProvider } from "@/lib/types";

const STORAGE_KEY = "ai_provider";

interface AIProviderSelectorProps {
  value: AIProvider;
  onProviderChange: (provider: AIProvider) => void;
  disabled?: boolean;
}

const PROVIDERS: Array<{
  id: AIProvider;
  nameKey: string;
}> = [
  {
    id: "gemini",
    nameKey: "aiProvider.gemini",
  },
  {
    id: "openrouter",
    nameKey: "aiProvider.openrouter",
  },
];

export default function AIProviderSelector({
  value,
  onProviderChange,
  disabled = false,
}: AIProviderSelectorProps) {
  const { t } = useI18n();

  const handleSelect = (provider: AIProvider) => {
    if (disabled) return;
    onProviderChange(provider);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEY, provider);
      } catch {
        // Ignore restricted storage errors
      }
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label={t("aiProvider.selectProvider")}
      className="inline-flex max-w-full items-center rounded-lg border border-border bg-muted/60 p-1 gap-1"
    >
      {PROVIDERS.map((item) => {
        const isSelected = value === item.id;
        const Icon = item.id === "gemini" ? Cpu : Globe;

        return (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={disabled}
            onClick={() => handleSelect(item.id)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-2 sm:px-2.5 py-1 text-xs font-medium whitespace-nowrap cursor-pointer",
              "transition-[background-color,color,box-shadow] duration-150",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-1",
              "disabled:cursor-not-allowed disabled:opacity-50",
              isSelected
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t(item.nameKey)}</span>
          </button>
        );
      })}
    </div>
  );
}
