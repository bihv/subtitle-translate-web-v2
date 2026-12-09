"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Heart, Languages, Mail, Menu, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  viHref?: string;
  labelKey: string;
  icon: typeof Languages;
  exact?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", viHref: "/vi", labelKey: "header.translator", icon: Languages, exact: true },
  { href: "/guide", viHref: "/vi/guide", labelKey: "header.guide", icon: BookOpen },
  { href: "/contact", viHref: "/vi/contact", labelKey: "header.contact", icon: Mail },
  { href: "/donate", viHref: "/vi/donate", labelKey: "header.donate", icon: Heart },
];

export function StudioBrandMark({ size = "md" }: { size?: "sm" | "md" }) {
  const isSmall = size === "sm";
  const gradientId = useId();
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center shrink-0",
        isSmall ? "h-6 w-6" : "h-8 w-8"
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 512 512"
        fill="none"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="40"
            y1="24"
            x2="472"
            y2="488"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#3B82F6" />
            <stop offset="0.55" stopColor="#2563EB" />
            <stop offset="1" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
        <rect width="512" height="512" rx="116" fill={`url(#${gradientId})`} />
        <rect
          x="3"
          y="3"
          width="506"
          height="506"
          rx="113"
          stroke="#FFFFFF"
          strokeOpacity="0.18"
          strokeWidth="6"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          fill="#FFFFFF"
          d="M132 140H302C302 189 341 226 390 226C401 226 411 224 422 220V334C422 362.7 398.7 386 370 386H132C103.3 386 80 362.7 80 334V192C80 163.3 103.3 140 132 140ZM140 248C130.1 248 122 256.1 122 266C122 275.9 130.1 284 140 284H292C301.9 284 310 275.9 310 266C310 256.1 301.9 248 292 248H140ZM140 310C130.1 310 122 318.1 122 328C122 337.9 130.1 346 140 346H360C369.9 346 378 337.9 378 328C378 318.1 369.9 310 360 310H140Z"
        />
        <path
          fill="#FFFFFF"
          d="M390 78C394.2 115 413 133.8 450 138C413 142.2 394.2 161 390 198C385.8 161 367 142.2 330 138C367 133.8 385.8 115 390 78Z"
        />
      </svg>
    </span>
  );
}

export function AppHeader() {
  const pathname = usePathname();
  const { locale, t } = useI18n();
  const isVi = locale === "vi";
  const homeHref = isVi ? "/vi" : "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const isActiveRoute = (item: NavItem) => {
    const paths = item.viHref ? [item.href, item.viHref] : [item.href];
    if (item.exact) {
      return paths.some((path) => pathname === path);
    }
    return paths.some(
      (path) => pathname === path || pathname.startsWith(`${path}/`)
    );
  };

  const getItemHref = (item: NavItem) =>
    isVi && item.viHref ? item.viHref : item.href;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm print:hidden">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Link
            href={homeHref}
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 shrink-0 rounded-md py-1 pr-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2"
          >
            <StudioBrandMark />
            <span className="font-display text-base font-semibold tracking-tight text-foreground">
              {t("common.appTitle")}
            </span>
          </Link>

          <nav
            aria-label={t("header.navigation")}
            className="hidden md:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isActiveRoute(item);
              return (
                <Link
                  key={item.href}
                  href={getItemHref(item)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                    active
                      ? "bg-muted text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t(item.labelKey)}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="md:hidden h-9 w-9 cursor-pointer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen ? t("header.closeMenu") : t("header.openMenu")
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-x-0 top-14 bottom-0 z-40 bg-black/40 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-primary-nav"
            className="relative z-50 md:hidden border-t border-border bg-background shadow-lg"
          >
            <nav
              aria-label={t("header.navigation")}
              className="container max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = isActiveRoute(item);
                return (
                  <Link
                    key={item.href}
                    href={getItemHref(item)}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-lg min-h-[44px] px-3 py-2 text-sm cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                      active
                        ? "bg-muted text-foreground font-medium"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t(item.labelKey)}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
