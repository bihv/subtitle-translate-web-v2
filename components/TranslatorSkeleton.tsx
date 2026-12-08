"use client";

export default function TranslatorSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 space-y-5 animate-pulse">
      {/* Provider Command Bar Skeleton */}
      <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-muted" />
          <div className="h-4 w-36 rounded bg-muted" />
        </div>
        <div className="h-8 w-28 rounded-lg bg-muted" />
      </div>

      {/* Upload & Translation Settings Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-4 rounded-xl border border-border bg-card p-5 space-y-3">
          <div className="h-5 w-36 rounded bg-muted" />
          <div className="h-44 w-full rounded-xl border border-dashed border-border bg-muted/40" />
        </div>

        <div className="lg:col-span-8 rounded-xl border border-border bg-card p-5 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="h-5 w-44 rounded bg-muted" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="h-4 w-24 rounded bg-muted" />
                <div className="h-10 rounded-xl bg-muted" />
              </div>
              <div className="space-y-2">
                <div className="h-4 w-28 rounded bg-muted" />
                <div className="h-10 rounded-xl bg-muted" />
              </div>
            </div>
            <div className="h-4 w-32 rounded bg-muted" />
          </div>
          <div className="flex justify-end pt-1">
            <div className="h-10 w-40 rounded-xl bg-primary/20" />
          </div>
        </div>
      </div>
    </div>
  );
}
