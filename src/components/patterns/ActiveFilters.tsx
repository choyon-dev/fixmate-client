"use client";

import React from "react";
import { RemovableChip } from "@/components/ui/Chip";
import {
  clearedFilters,
  formatPriceRange,
  labelFor,
  type ServiceFilterOptions,
  type ServiceQuery,
} from "@/lib/serviceQuery";
import { cn, formatPrice } from "@/lib/utils";

interface ChipSpec {
  key: string;
  label: string;
  changes: Partial<ServiceQuery>;
}

export function activeFilterChips(query: ServiceQuery, options: ServiceFilterOptions): ChipSpec[] {
  const chips: ChipSpec[] = [];
  if (query.search) chips.push({ key: "search", label: `“${query.search}”`, changes: { search: "" } });
  if (query.category) chips.push({ key: "category", label: labelFor(options.categories, query.category) ?? query.category, changes: { category: null } });
  if (query.serviceMode) chips.push({ key: "mode", label: labelFor(options.serviceModes, query.serviceMode) ?? query.serviceMode, changes: { serviceMode: null } });
  const price = formatPriceRange(query, options, formatPrice);
  if (price) chips.push({ key: "price", label: price, changes: { minPrice: null, maxPrice: null } });
  query.durations.forEach((duration) =>
    chips.push({ key: `duration-${duration}`, label: labelFor(options.durations, duration) ?? duration, changes: { durations: query.durations.filter((value) => value !== duration) } })
  );
  if (query.minRating) chips.push({ key: "rating", label: labelFor(options.ratings, query.minRating) ?? query.minRating, changes: { minRating: null } });
  query.areas.forEach((area) =>
    chips.push({ key: `area-${area}`, label: labelFor(options.areas, area) ?? area, changes: { areas: query.areas.filter((value) => value !== area) } })
  );
  return chips;
}

export function ActiveFilters({
  query,
  options,
  onChange,
  className,
}: {
  query: ServiceQuery;
  options: ServiceFilterOptions;
  onChange: (changes: Partial<ServiceQuery>) => void;
  className?: string;
}) {
  const chips = activeFilterChips(query, options);
  if (chips.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <span className="sr-only">Active filters:</span>
      {chips.map((chip) => (
        <RemovableChip key={chip.key} label={chip.label} removeLabel={`Remove filter ${chip.label}`} onRemove={() => onChange(chip.changes)} />
      ))}
      <button
        type="button"
        onClick={() => onChange(clearedFilters)}
        className="inline-flex h-9 items-center rounded-full px-3 text-small font-semibold text-muted transition-colors hover:bg-sunken hover:text-ink"
      >
        Reset filters
      </button>
    </div>
  );
}
