"use client";

import React, { useState, useEffect, useRef, useMemo, useId } from "react";
import { Input } from "@/components/ui/input";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";
import { cn } from "@/lib/utils";

interface LanguageSelectorProps {
  value: string;
  onChange: (language: string) => void;
  disabled?: boolean;
}

const LANGUAGES = [
  { flag: "🇿🇦", name: "Afrikaans" },
  { flag: "🇦🇱", name: "Albanian" },
  { flag: "🇸🇦", name: "Arabic" },
  { flag: "🇦🇲", name: "Armenian" },
  { flag: "🇧🇩", name: "Bengali" },
  { flag: "🇧🇬", name: "Bulgarian" },
  { flag: "🇨🇳", name: "Chinese (Simplified)" },
  { flag: "🇹🇼", name: "Chinese (Traditional)" },
  { flag: "🇭🇷", name: "Croatian" },
  { flag: "🇨🇿", name: "Czech" },
  { flag: "🇩🇰", name: "Danish" },
  { flag: "🇳🇱", name: "Dutch" },
  { flag: "🇺🇸", name: "English" },
  { flag: "🇪🇪", name: "Estonian" },
  { flag: "🇵🇭", name: "Filipino" },
  { flag: "🇫🇮", name: "Finnish" },
  { flag: "🇫🇷", name: "French" },
  { flag: "🇩🇪", name: "German" },
  { flag: "🇬🇷", name: "Greek" },
  { flag: "🇮🇱", name: "Hebrew" },
  { flag: "🇮🇳", name: "Hindi" },
  { flag: "🇭🇺", name: "Hungarian" },
  { flag: "🇮🇸", name: "Icelandic" },
  { flag: "🇮🇩", name: "Indonesian" },
  { flag: "🇮🇹", name: "Italian" },
  { flag: "🇯🇵", name: "Japanese" },
  { flag: "🇰🇷", name: "Korean" },
  { flag: "🇱🇻", name: "Latvian" },
  { flag: "🇱🇹", name: "Lithuanian" },
  { flag: "🇲🇾", name: "Malay" },
  { flag: "🇳🇴", name: "Norwegian" },
  { flag: "🇮🇷", name: "Persian" },
  { flag: "🇵🇱", name: "Polish" },
  { flag: "🇵🇹", name: "Portuguese" },
  { flag: "🇷🇴", name: "Romanian" },
  { flag: "🇷🇺", name: "Russian" },
  { flag: "🇷🇸", name: "Serbian" },
  { flag: "🇸🇰", name: "Slovak" },
  { flag: "🇸🇮", name: "Slovenian" },
  { flag: "🇪🇸", name: "Spanish" },
  { flag: "🇹🇿", name: "Swahili" },
  { flag: "🇸🇪", name: "Swedish" },
  { flag: "🇹🇭", name: "Thai" },
  { flag: "🇹🇷", name: "Turkish" },
  { flag: "🇺🇦", name: "Ukrainian" },
  { flag: "🇵🇰", name: "Urdu" },
  { flag: "🇻🇳", name: "Vietnamese" },
];

export default function LanguageSelector({
  value,
  onChange,
  disabled = false,
}: LanguageSelectorProps) {
  const { t } = useI18n();
  const listboxId = useId();
  const inputId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const [filter, setFilter] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredLanguages = useMemo(() => {
    const query = filter.trim().toLowerCase();
    if (!query) return LANGUAGES;
    return LANGUAGES.filter((lang) => lang.name.toLowerCase().includes(query));
  }, [filter]);

  const selectedLanguage = useMemo(
    () => LANGUAGES.find((lang) => lang.name.toLowerCase() === value.trim().toLowerCase()),
    [value]
  );

  // Close on click outside without any setTimeout blur hacks
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setFilter("");
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isOpen]);

  // Keep keyboard-highlighted option scrolled into view
  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const activeItem = listRef.current.children[activeIndex] as HTMLElement | undefined;
    activeItem?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, isOpen]);

  const selectLanguage = (name: string) => {
    onChange(name);
    setFilter("");
    setIsOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      setIsOpen(false);
      setFilter("");
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setActiveIndex(0);
      } else if (filteredLanguages.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filteredLanguages.length);
      }
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (isOpen && filteredLanguages.length > 0) {
        setActiveIndex(
          (prev) => (prev - 1 + filteredLanguages.length) % filteredLanguages.length
        );
      }
      return;
    }

    if (event.key === "Enter" && isOpen && filteredLanguages.length > 0) {
      event.preventDefault();
      const target = filteredLanguages[activeIndex];
      if (target) {
        selectLanguage(target.name);
      }
    }
  };

  return (
    <div ref={containerRef} className="space-y-2">
      <label htmlFor={inputId} className="text-sm font-medium text-foreground block">
        {t("translationSettings.targetLanguage")}
      </label>

      <div className="relative w-full">
        <div className="relative flex items-center">
          <span
            className="pointer-events-none absolute left-3 flex items-center text-sm select-none"
            aria-hidden="true"
          >
            {selectedLanguage ? (
              selectedLanguage.flag
            ) : (
              <Globe className="h-4 w-4 text-muted-foreground" />
            )}
          </span>

          <Input
            id={inputId}
            type="text"
            role="combobox"
            aria-expanded={isOpen}
            aria-controls={listboxId}
            aria-autocomplete="list"
            disabled={disabled}
            value={value}
            onChange={(e) => {
              const nextValue = e.target.value;
              onChange(nextValue);
              setFilter(nextValue);
              setActiveIndex(0);
              setIsOpen(true);
            }}
            onFocus={() => {
              setFilter("");
              setActiveIndex(0);
              setIsOpen(true);
            }}
            onKeyDown={handleKeyDown}
            placeholder={t("translationSettings.selectLanguage")}
            autoComplete="off"
            className="h-10 w-full rounded-xl bg-background/80 pl-9 pr-9 font-medium"
          />

          <button
            type="button"
            tabIndex={-1}
            disabled={disabled}
            aria-label={t("translationSettings.selectLanguage")}
            onClick={() => {
              setFilter("");
              setIsOpen((prev) => !prev);
            }}
            className="absolute right-2.5 flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground hover:text-foreground cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-150",
                isOpen && "rotate-180"
              )}
              aria-hidden="true"
            />
          </button>
        </div>

        {isOpen && filteredLanguages.length > 0 && (
          <ul
            ref={listRef}
            id={listboxId}
            role="listbox"
            className="absolute left-0 right-0 z-50 mt-1.5 max-h-64 overflow-y-auto rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg custom-scrollbar"
          >
            {filteredLanguages.map((language, index) => {
              const isSelected = language.name.toLowerCase() === value.trim().toLowerCase();
              const isHighlighted = index === activeIndex;

              return (
                <li
                  key={language.name}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    selectLanguage(language.name);
                  }}
                  className={cn(
                    "flex cursor-pointer select-none items-center justify-between rounded-lg px-2.5 py-2 text-sm transition-colors",
                    isHighlighted
                      ? "bg-accent text-accent-foreground"
                      : "hover:bg-accent/60",
                    isSelected && "bg-primary/10 font-medium ring-1 ring-inset ring-primary/25"
                  )}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <span aria-hidden="true">{language.flag}</span>
                    <span>{language.name}</span>
                  </span>
                  {isSelected && (
                    <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
