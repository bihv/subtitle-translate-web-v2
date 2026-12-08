import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function KbdBadge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <kbd
      className={cn(
        "inline-flex items-center rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] font-medium text-foreground shadow-[0_1px_0_0_var(--border)]",
        className
      )}
    >
      {children}
    </kbd>
  );
}
