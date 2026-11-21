"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  value: string;
  label: string;
  count?: number;
}

function moveFocus(event: React.KeyboardEvent, container: HTMLElement | null, selector: string) {
  if (!container) return null;
  const items = Array.from(container.querySelectorAll<HTMLElement>(selector));
  const index = items.indexOf(document.activeElement as HTMLElement);
  if (index === -1) return null;
  let next = index;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % items.length;
  else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + items.length) % items.length;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = items.length - 1;
  else return null;
  event.preventDefault();
  items[next].focus();
  return items[next];
}

export function Tabs({
  items,
  value,
  onValueChange,
  label,
  idPrefix,
  className,
}: {
  items: TabItem[];
  value: string;
  onValueChange: (value: string) => void;
  label: string;
  idPrefix: string;
  className?: string;
}) {
  const listRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      onKeyDown={(event) => {
        const next = moveFocus(event, listRef.current, '[role="tab"]');
        if (next?.dataset.value) onValueChange(next.dataset.value);
      }}
      className={cn("inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-sunken p-1 no-scrollbar", className)}
    >
      {items.map((item) => {
        const selected = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${item.value}`}
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel-${item.value}`}
            tabIndex={selected ? 0 : -1}
            data-value={item.value}
            onClick={() => onValueChange(item.value)}
            className={cn(
              "inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4.5 text-small font-semibold transition-colors duration-150",
              selected ? "bg-surface text-brand shadow-sm" : "text-muted hover:text-ink"
            )}
          >
            {item.label}
            {item.count !== undefined && (
              <span
                className={cn(
                  "min-w-6 rounded-full px-1.5 text-caption tabular-nums",
                  selected ? "bg-brand-soft text-brand" : "bg-surface text-muted"
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function TabPanel({
  idPrefix,
  value,
  children,
  className,
}: {
  idPrefix: string;
  value: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      role="tabpanel"
      id={`${idPrefix}-panel-${value}`}
      aria-labelledby={`${idPrefix}-tab-${value}`}
      tabIndex={0}
      className={className}
    >
      {children}
    </div>
  );
}

export function SegmentedControl({
  options,
  value,
  onValueChange,
  label,
  className,
}: {
  options: { value: string; label: string }[];
  value: string;
  onValueChange: (value: string) => void;
  label: string;
  className?: string;
}) {
  const groupRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={label}
      onKeyDown={(event) => {
        const next = moveFocus(event, groupRef.current, '[role="radio"]');
        if (next?.dataset.value) onValueChange(next.dataset.value);
      }}
      className={cn("inline-flex flex-wrap gap-2", className)}
    >
      {options.map((option) => {
        const checked = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            data-value={option.value}
            onClick={() => onValueChange(option.value)}
            className={cn(
              "inline-flex h-9.5 items-center rounded-full border-2 px-4 text-small font-semibold transition-colors duration-150",
              checked ? "border-brand bg-brand-soft text-brand" : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink"
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
