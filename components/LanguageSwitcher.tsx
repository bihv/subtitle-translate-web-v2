"use client";

import { usePathname, useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n/I18nContext";
import { Locale, localeNames } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Check, ChevronDown, Globe } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();
  const pathname = usePathname();
  const router = useRouter();

  const handleLanguageChange = (newLocale: Locale) => {
    if (newLocale !== locale) {
      trackEvent("language_change", {
        from: locale,
        to: newLocale,
      });
      setLocale(newLocale);
    }

    if (pathname === "/vi" && newLocale === "en") {
      setLocale("en");
      router.push("/");
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          aria-label={t("languageSwitcher.label")}
          className="flex items-center gap-1.5 h-9 px-2.5 cursor-pointer"
        >
          <Globe className="w-3.5 h-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
          <span className="font-medium text-sm">{localeNames[locale]}</span>
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="min-w-40 rounded-lg p-1 bg-popover text-popover-foreground border-border shadow-md"
      >
        {Object.entries(localeNames).map(([key, name]) => {
          const isSelected = locale === key;
          return (
            <DropdownMenuItem
              key={key}
              onSelect={() => handleLanguageChange(key as Locale)}
              className={cn(
                "cursor-pointer rounded-md px-2.5 py-2 flex items-center justify-between text-sm transition-colors duration-150",
                isSelected && "bg-muted text-foreground font-medium"
              )}
            >
              <span>{name}</span>
              {isSelected && (
                <Check className="w-4 h-4 ml-2 text-primary shrink-0" aria-hidden="true" />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
