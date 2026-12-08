"use client";

import { useId, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface GuideAccordionProps {
  id?: string;
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
  highlighted?: boolean;
}

export function GuideAccordion({
  id,
  title,
  isOpen,
  onToggle,
  children,
  highlighted = false,
}: GuideAccordionProps) {
  const generatedId = useId();
  const triggerId = id ? `${id}-trigger` : `${generatedId}-trigger`;
  const panelId = id ? `${id}-panel` : `${generatedId}-panel`;

  return (
    <div
      id={id}
      className={cn(
        "guide-print-avoid-break scroll-mt-24 rounded-xl border bg-card overflow-hidden transition-colors duration-150",
        highlighted || isOpen ? "border-primary/40" : "border-border"
      )}
    >
      <button
        type="button"
        id={triggerId}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="w-full px-4 py-3 min-h-[44px] flex justify-between items-center gap-3 text-left bg-muted/30 hover:bg-muted/60 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset"
      >
        <span className="font-medium text-sm sm:text-base text-foreground leading-snug">
          {title}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 transition-transform duration-150 motion-reduce:transition-none motion-reduce:transform-none print:hidden",
            isOpen ? "rotate-180 text-primary" : "text-muted-foreground"
          )}
          aria-hidden="true"
        />
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className={cn(
          "px-4 py-3.5 text-sm sm:text-[15px] text-muted-foreground border-t border-border leading-relaxed",
          !isOpen && "hidden print:block"
        )}
      >
        {children}
      </div>
    </div>
  );
}
