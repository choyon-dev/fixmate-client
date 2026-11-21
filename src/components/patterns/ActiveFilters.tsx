"use client";

import React from "react";
import { RemovableChip } from "@/components/ui/Chip";
import { labelFor, type ServiceFilterOptions, type ServiceQuery } from "@/lib/serviceQuery";
import { cn } from "@/lib/utils";

export function ActiveFilters({
  query,
  options,
  onRemove,
  onReset,
  className,
}: {
  query: ServiceQuery;
  options: ServiceFilterOptions;
  onRemove: (key: "search" | "category" | "serviceMode") => void;
  onReset: () => void;
  className?: string;
}) {
  const chips = [
    query.search ? { key: "search" as const, label: `“${query.search}”` } : null,
    query.category ? { key: "category" as const, label: labelFor(options.categories, query.category) ?? query.category } : null,
    query.serviceMode ? { key: "serviceMode" as const, label: labelFor(options.serviceModes, query.serviceMode) ?? query.serviceMode } : null,
  ].filter((chip): chip is { key: "search" | "category" | "serviceMode"; label: string } => chip !== null);

  if (chips.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <span className="sr-only">Active filters:</span>
      {chips.map((chip) => (
        <RemovableChip key={chip.key} label={chip.label} removeLabel={`Remove filter ${chip.label}`} onRemove={() => onRemove(chip.key)} />
      ))}
      <button
        type="button"
        onClick={onReset}
        className="inline-flex h-9 items-center rounded-full px-3 text-small font-semibold text-muted transition-colors hover:bg-sunken hover:text-ink"
      >
        Reset filters
      </button>
    </div>
  );
}
