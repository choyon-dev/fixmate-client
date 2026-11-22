"use client";

import React from "react";
import { type LucideIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";

interface StatMetricCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon: LucideIcon;
  tone?: "brand" | "done" | "progress" | "neutral";
  isLoading?: boolean;
  className?: string;
}

const toneStyles = {
  brand: {
    bg: "bg-brand-soft",
    text: "text-brand",
    border: "border-brand/20",
  },
  done: {
    bg: "bg-status-done-fill",
    text: "text-status-done",
    border: "border-status-done/20",
  },
  progress: {
    bg: "bg-status-progress-fill",
    text: "text-status-progress",
    border: "border-status-progress/20",
  },
  neutral: {
    bg: "bg-sunken",
    text: "text-ink",
    border: "border-line",
  },
};

export function StatMetricCard({
  label,
  value,
  subtext,
  icon: Icon,
  tone = "neutral",
  isLoading = false,
  className,
}: StatMetricCardProps) {
  if (isLoading) {
    return (
      <div
        className={cn(
          "flex flex-col justify-between rounded-card border-2 border-line bg-surface p-5",
          className
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <Skeleton className="h-4 w-28 rounded-full" />
          <Skeleton className="size-10 rounded-control shrink-0" />
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-3 w-36 rounded-full" />
        </div>
      </div>
    );
  }

  const currentTone = toneStyles[tone];

  return (
    <div
      className={cn(
        "flex flex-col justify-between rounded-card border-2 border-line bg-surface p-5 transition-all duration-200 hover:border-line-strong",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-small font-medium text-muted">{label}</span>
        <div
          className={cn(
            "flex size-10 items-center justify-center rounded-control transition-colors",
            currentTone.bg,
            currentTone.text
          )}
        >
          <Icon className="size-5" />
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-1">
        <span className="font-head text-h1 font-bold text-ink tabular-nums">
          {value}
        </span>
        {subtext && (
          <span className="text-caption text-muted">{subtext}</span>
        )}
      </div>
    </div>
  );
}
