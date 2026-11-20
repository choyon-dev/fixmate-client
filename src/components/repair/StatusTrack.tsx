import React from "react";
import { cn } from "@/lib/utils";

export interface TrackStep {
  label: string;
  description?: string;
}

export function StatusTrack({
  steps,
  currentIndex,
  className,
}: {
  steps: TrackStep[];
  currentIndex: number;
  className?: string;
}) {
  return (
    <ol className={cn("flex items-center", className)} aria-label="Repair progress">
      {steps.map((step, index) => {
        const isDone = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isLast = index === steps.length - 1;
        return (
          <li
            key={step.label}
            aria-current={isCurrent ? "step" : undefined}
            className={cn("flex items-center", !isLast && "flex-1")}
          >
            <span className="sr-only">
              {step.label}
              {isDone ? ", done" : isCurrent ? ", current step" : ", upcoming"}
            </span>
            <span
              aria-hidden
              className={cn(
                "relative flex size-3 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-500 ease-settle",
                isDone && "border-action bg-action",
                isCurrent && "border-action bg-sheet",
                !isDone && !isCurrent && "border-line-strong bg-sheet"
              )}
            >
              {isCurrent && <span className="size-1 rounded-full bg-action" />}
            </span>
            {!isLast && (
              <span aria-hidden className="relative mx-1 h-0.5 flex-1 overflow-hidden rounded-full bg-line">
                <span
                  className={cn(
                    "absolute inset-y-0 left-0 rounded-full bg-action transition-[width] duration-500 ease-settle",
                    isDone ? "w-full" : "w-0"
                  )}
                />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function StepList({ steps, className }: { steps: TrackStep[]; className?: string }) {
  return (
    <ol className={cn("grid md:grid-cols-4 md:gap-8", className)}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li key={step.label} className="relative flex gap-4 pb-8 last:pb-0 md:flex-col md:gap-5 md:pb-0">
            {!isLast && (
              <span
                aria-hidden
                className="absolute bottom-0 left-5 top-10 w-0.5 -translate-x-1/2 bg-line md:-right-8 md:bottom-auto md:left-10 md:top-5 md:h-0.5 md:w-auto md:translate-x-0"
              />
            )}
            <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-action bg-ground font-display text-body font-semibold text-action tabular-nums">
              {index + 1}
            </span>
            <div className="flex flex-col gap-1.5 pt-1.5 md:pt-0">
              <h3 className="text-h3 font-semibold text-ink">{step.label}</h3>
              {step.description && <p className="max-w-[36ch] text-body text-ink-muted">{step.description}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
