"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface RangeValue {
  min: number | null;
  max: number | null;
}

function clamp(value: number, low: number, high: number) {
  return Math.min(Math.max(value, low), high);
}

export function RangeSlider({
  label,
  bounds,
  value,
  onCommit,
  format,
  step = 1,
  delay = 400,
  className,
}: {
  label: string;
  bounds: { min: number; max: number };
  value: RangeValue;
  onCommit: (value: RangeValue) => void;
  format: (value: number) => string;
  step?: number;
  delay?: number;
  className?: string;
}) {
  const resolved: [number, number] = [value.min ?? bounds.min, value.max ?? bounds.max];
  const [draft, setDraft] = useState<[number, number]>(resolved);
  const [syncedKey, setSyncedKey] = useState(`${resolved[0]}-${resolved[1]}`);
  const timer = useRef<number | undefined>(undefined);
  const onCommitRef = useRef(onCommit);

  const incomingKey = `${resolved[0]}-${resolved[1]}`;
  if (incomingKey !== syncedKey) {
    setSyncedKey(incomingKey);
    setDraft(resolved);
  }

  useEffect(() => {
    onCommitRef.current = onCommit;
  }, [onCommit]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const span = Math.max(bounds.max - bounds.min, 1);
  const percent = (amount: number) => ((amount - bounds.min) / span) * 100;

  const update = (next: [number, number], immediate = false) => {
    const low = clamp(Math.min(next[0], next[1]), bounds.min, bounds.max);
    const high = clamp(Math.max(next[0], next[1]), bounds.min, bounds.max);
    setDraft([low, high]);
    window.clearTimeout(timer.current);
    const commit = () =>
      onCommitRef.current({
        min: low <= bounds.min ? null : low,
        max: high >= bounds.max ? null : high,
      });
    if (immediate) commit();
    else timer.current = window.setTimeout(commit, delay);
  };

  const lowerOnTop = draft[0] > bounds.max - span * 0.1;
  const boxStyles =
    "h-11 w-full rounded-control border-2 border-line-strong bg-surface pl-7 pr-2 text-base text-ink tabular-nums focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand-soft";

  return (
    <div className={cn("flex flex-col gap-4", className)} role="group" aria-label={label}>
      <div className="relative h-8">
        <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-line" />
        <div
          className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-brand"
          style={{ left: `${percent(draft[0])}%`, right: `${100 - percent(draft[1])}%` }}
        />
        <input
          type="range"
          aria-label={`Minimum ${label.toLowerCase()}`}
          aria-valuetext={format(draft[0])}
          min={bounds.min}
          max={bounds.max}
          step={step}
          value={draft[0]}
          onChange={(event) => update([Number(event.target.value), draft[1]])}
          className={cn("range-dual-input", lowerOnTop ? "z-20" : "z-10")}
        />
        <input
          type="range"
          aria-label={`Maximum ${label.toLowerCase()}`}
          aria-valuetext={format(draft[1])}
          min={bounds.min}
          max={bounds.max}
          step={step}
          value={draft[1]}
          onChange={(event) => update([draft[0], Number(event.target.value)])}
          className="range-dual-input z-10"
        />
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        {(["min", "max"] as const).map((edge, index) => (
          <React.Fragment key={edge}>
            {index === 1 && (
              <span aria-hidden className="text-muted">
                –
              </span>
            )}
            <label className="relative flex items-center">
              <span className="sr-only">{edge === "min" ? `Minimum ${label.toLowerCase()}` : `Maximum ${label.toLowerCase()}`}</span>
              <span aria-hidden className="pointer-events-none absolute left-3 text-small text-muted">
                {format(0).replace(/[\d.,\s]/g, "")}
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={bounds.min}
                max={bounds.max}
                step={step}
                value={draft[index]}
                onChange={(event) => {
                  const next: [number, number] = [...draft];
                  next[index] = Number(event.target.value);
                  setDraft(next);
                }}
                onBlur={() => update(draft, true)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") update(draft, true);
                }}
                className={boxStyles}
              />
            </label>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
