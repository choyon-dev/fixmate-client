import React from "react";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export function Rating({
  value,
  count,
  size = "md",
  className,
}: {
  value: number;
  count: number;
  size?: "sm" | "md";
  className?: string;
}) {
  if (count <= 0) {
    return (
      <Badge tone="new" size="sm" className={className}>
        New
      </Badge>
    );
  }

  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1 font-bold text-ink", size === "sm" ? "text-small" : "text-base", className)}>
      <Star aria-hidden className={cn("fill-yellow text-yellow", size === "sm" ? "size-4" : "size-[18px]")} />
      <span className="tabular-nums">{value.toFixed(1)}</span>
      <span className="font-medium text-muted tabular-nums">({count})</span>
      <span className="sr-only">
        out of 5, from {count} {count === 1 ? "review" : "reviews"}
      </span>
    </span>
  );
}
