import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface GuideSectionHeaderProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  iconAccent?: "default" | "warning" | "primary";
}

export function GuideSectionHeader({
  icon: Icon,
  title,
  description,
  iconAccent = "default",
}: GuideSectionHeaderProps) {
  const iconWrapClass =
    iconAccent === "warning"
      ? "bg-amber-500/12 text-amber-600 dark:text-amber-400 border-amber-500/20"
      : iconAccent === "primary"
        ? "bg-primary/10 text-primary border-primary/20"
        : "bg-muted text-foreground border-border";

  return (
    <div className="space-y-1.5">
      <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-foreground flex items-center gap-2.5">
        <span
          className={cn(
            "inline-flex h-8 w-8 items-center justify-center rounded-lg border shrink-0",
            iconWrapClass
          )}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <span>{title}</span>
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

interface GuideStepListProps {
  steps: string[];
  accent?: "primary" | "emerald";
}

export function GuideStepList({
  steps,
  accent = "primary",
}: GuideStepListProps) {
  const badgeClass =
    accent === "emerald"
      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20"
      : "bg-primary/10 text-primary border-primary/20";

  return (
    <ol className="divide-y divide-border/70 border-y border-border/70">
      {steps.map((step, index) => (
        <li
          key={`${index}-${step}`}
          className="flex items-start gap-3 py-3 text-sm sm:text-[15px] leading-relaxed text-foreground/90"
        >
          <span
            className={cn(
              "font-mono tabular-nums text-xs font-semibold inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border mt-0.5",
              badgeClass
            )}
          >
            {index + 1}
          </span>
          <span className="min-w-0 break-words">{step}</span>
        </li>
      ))}
    </ol>
  );
}
