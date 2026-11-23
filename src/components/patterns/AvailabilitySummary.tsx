import React from "react";
import { Clock } from "lucide-react";
import type { Availability } from "@/lib/api";
import { cn } from "@/lib/utils";

export function AvailabilitySummary({
  availability,
  weekdays,
  size = "default",
  className,
}: {
  availability: Availability;
  weekdays: Array<{ value: number; short: string; label: string }>;
  size?: "default" | "compact";
  className?: string;
}) {
  const working = new Set(availability.days.map((day) => day.value));
  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      <ul aria-label="Working days" className="flex flex-wrap gap-1.5">
        {weekdays.map((day) => {
          const on = working.has(day.value);
          return (
            <li
              key={day.value}
              className={cn(
                "inline-flex items-center justify-center rounded-full border font-semibold",
                size === "compact" ? "h-7 min-w-10 px-2 text-caption" : "h-8 min-w-11 px-2.5 text-small",
                on ? "border-brand bg-brand-soft text-brand" : "border-line text-muted line-through decoration-muted/60"
              )}
            >
              <span aria-hidden>{day.short}</span>
              <span className="sr-only">
                {day.label}: {on ? "working" : "day off"}
              </span>
            </li>
          );
        })}
      </ul>
      <p className={cn("flex items-center gap-1.5 text-muted", size === "compact" ? "text-caption" : "text-small")}>
        <Clock className="size-4 shrink-0" aria-hidden />
        {availability.hours}
      </p>
    </div>
  );
}
