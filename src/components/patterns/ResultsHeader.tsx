import React from "react";
import { cn } from "@/lib/utils";

export function ResultsHeader({
  title,
  total,
  isUpdating = false,
  className,
}: {
  title: string;
  total: number | null;
  isUpdating?: boolean;
  className?: string;
}) {
  const countText = isUpdating ? "Updating…" : total === null ? "" : `${total} ${total === 1 ? "service" : "services"}`;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <h1 className="font-head text-h1 font-extrabold text-ink">{title}</h1>
      <p aria-live="polite" className="min-h-6 text-body text-muted tabular-nums">
        {countText}
      </p>
    </div>
  );
}
