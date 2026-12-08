import type { ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export type GuideCalloutVariant = "tip" | "success" | "warning";

interface GuideCalloutProps {
  variant?: GuideCalloutVariant;
  title?: string;
  children: ReactNode;
  className?: string;
}

const VARIANT_STYLES: Record<
  GuideCalloutVariant,
  {
    container: string;
    iconColor: string;
    Icon: typeof Info;
  }
> = {
  tip: {
    container: "border-primary/25 bg-primary/5",
    iconColor: "text-primary",
    Icon: Info,
  },
  success: {
    container: "border-emerald-500/25 bg-emerald-500/5",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    Icon: CheckCircle2,
  },
  warning: {
    container: "border-amber-500/25 bg-amber-500/5",
    iconColor: "text-amber-600 dark:text-amber-400",
    Icon: AlertTriangle,
  },
};

export function GuideCallout({
  variant = "tip",
  title,
  children,
  className,
}: GuideCalloutProps) {
  const { container, iconColor, Icon } = VARIANT_STYLES[variant];

  return (
    <aside
      role="note"
      className={cn(
        "guide-print-avoid-break rounded-xl border p-4 flex items-start gap-3",
        container,
        className
      )}
    >
      <Icon
        className={cn("h-4 w-4 shrink-0 mt-1", iconColor)}
        aria-hidden="true"
      />
      <div className="min-w-0 text-sm text-foreground/90 leading-relaxed space-y-1">
        {title && (
          <p className="font-semibold text-foreground">{title}</p>
        )}
        <div>{children}</div>
      </div>
    </aside>
  );
}
