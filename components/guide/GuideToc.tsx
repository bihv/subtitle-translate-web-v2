"use client";

import { useEffect, useRef, type RefObject } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface GuideTocSubItem {
  id: string;
  title: string;
}

export interface GuideTocItem {
  id: string;
  title: string;
  subItems: GuideTocSubItem[];
}

interface GuideTocListProps {
  items: GuideTocItem[];
  activeId: string;
  onSelectSection: (sectionId: string) => void;
  tocTitle: string;
  mobile?: boolean;
}

export function GuideTocList({
  items,
  activeId,
  onSelectSection,
  tocTitle,
  mobile = false,
}: GuideTocListProps) {
  return (
    <div>
      {!mobile && (
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5 px-2.5">
          {tocTitle}
        </h2>
      )}
      <nav
        aria-label={tocTitle}
        className={cn(
          "space-y-1 pr-1",
          !mobile && "max-h-[calc(100vh-12rem)] overflow-y-auto custom-scrollbar"
        )}
      >
        {items.map((item) => {
          const isChildActive = item.subItems.some((sub) => sub.id === activeId);
          const isActive = activeId === item.id || isChildActive;

          return (
            <div key={item.id} className="space-y-0.5">
              <button
                type="button"
                onClick={() => onSelectSection(item.id)}
                aria-current={activeId === item.id ? "location" : undefined}
                className={cn(
                  "w-full text-left px-2.5 text-sm rounded-r-md rounded-l-none border-l-2 cursor-pointer transition-colors duration-150 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                  mobile ? "min-h-[44px] py-2" : "py-1.5",
                  isActive
                    ? "border-primary bg-primary/8 text-primary font-medium"
                    : "border-transparent text-foreground/80 hover:bg-muted/70 hover:text-foreground"
                )}
              >
                <span className="truncate">{item.title}</span>
              </button>

              {item.subItems.length > 0 && (
                <div className="pl-3.5 space-y-0.5 border-l border-border/70 ml-2.5">
                  {item.subItems.map((subItem) => {
                    const isSubActive = activeId === subItem.id;
                    return (
                      <button
                        key={subItem.id}
                        type="button"
                        onClick={() => onSelectSection(subItem.id)}
                        aria-current={isSubActive ? "location" : undefined}
                        className={cn(
                          "w-full text-left px-2.5 text-xs rounded-md cursor-pointer transition-colors duration-150 truncate block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                          mobile ? "min-h-[40px] py-2" : "py-1",
                          isSubActive
                            ? "bg-primary/8 text-primary font-medium"
                            : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                        )}
                      >
                        {subItem.title}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}

interface MobileTocDrawerProps {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  items: GuideTocItem[];
  activeId: string;
  onSelectSection: (sectionId: string) => void;
  tocTitle: string;
  closeLabel: string;
}

export function MobileTocDrawer({
  open,
  onClose,
  triggerRef,
  items,
  activeId,
  onSelectSection,
  tocTitle,
  closeLabel,
}: MobileTocDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      closeBtnRef.current?.focus();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
          return;
        }

        if (event.key === "Tab" && drawerRef.current) {
          const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          );
          if (focusable.length === 0) return;

          const first = focusable[0];
          const last = focusable[focusable.length - 1];

          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [open, onClose, triggerRef]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 md:hidden print:hidden"
      onClick={onClose}
    >
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label={tocTitle}
        className="fixed left-0 top-0 h-full w-80 max-w-[85vw] bg-card border-r border-border p-4 shadow-lg overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-border">
          <span className="font-display font-semibold text-foreground">
            {tocTitle}
          </span>
          <Button
            ref={closeBtnRef}
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label={closeLabel}
            className="min-h-[44px] min-w-[44px] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <GuideTocList
          items={items}
          activeId={activeId}
          onSelectSection={onSelectSection}
          tocTitle={tocTitle}
          mobile
        />
      </div>
    </div>
  );
}
