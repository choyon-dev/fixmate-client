import React from "react";
import { cn } from "@/lib/utils";

export function StatChip({
  icon,
  children,
  tone = "default",
  className,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  tone?: "default" | "onDeep";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-small [&_strong]:font-bold [&_svg]:size-4",
        tone === "onDeep" ? "bg-on-deep/10 text-on-deep [&_svg]:text-yellow" : "bg-sunken text-muted [&_strong]:text-ink [&_svg]:text-brand",
        className
      )}
    >
      {icon}
      <span>{children}</span>
    </span>
  );
}
