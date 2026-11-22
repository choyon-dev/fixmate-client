"use client";

import React from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SearchField } from "@/components/ui/SearchField";
import { SegmentedControl } from "@/components/ui/Tabs";
import { ActiveFilters } from "@/components/patterns/ActiveFilters";
import { panelFilterCount, serviceQueryTitle, type ServiceFilterOptions, type ServiceQuery } from "@/lib/serviceQuery";
import { cn } from "@/lib/utils";

const ANY_MODE = "any";

export function ResultsToolbar({
  query,
  options,
  total,
  isUpdating,
  onChange,
  onSearch,
  onOpenFilters,
  className,
}: {
  query: ServiceQuery;
  options: ServiceFilterOptions;
  total: number | null;
  isUpdating: boolean;
  onChange: (changes: Partial<ServiceQuery>) => void;
  onSearch: (value: string) => void;
  onOpenFilters: () => void;
  className?: string;
}) {
  const panelCount = panelFilterCount(query);
  const countText = isUpdating ? "Updating…" : total === null ? "" : `${total} ${total === 1 ? "service" : "services"}`;

  return (
    <div className={cn("flex flex-col gap-4 @container", className)}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h2 id="results-title" className="font-head text-h2 font-bold text-ink">
          {serviceQueryTitle(query, options)}
        </h2>
        <span aria-live="polite" className="inline-flex h-7 items-center rounded-full bg-sunken px-3 text-small font-semibold text-muted tabular-nums">
          {countText}
        </span>
      </div>

      <div className="relative flex flex-col gap-2 rounded-tile bg-sunken p-2 @3xl:flex-row @3xl:items-center @3xl:gap-0">
        <SearchField
          label="Search repairs"
          placeholder="Search repairs"
          value={query.search}
          maxLength={options.maxSearchLength}
          onSearch={onSearch}
          className="w-full @3xl:flex-1 [&_input]:border-transparent [&_input]:bg-surface"
        />
        <span aria-hidden className="mx-2 hidden h-8 w-0.5 rounded-full bg-line @3xl:block" />
        <div className="flex items-center gap-2">
          <SegmentedControl
            label="Service mode"
            value={query.serviceMode ?? ANY_MODE}
            onValueChange={(value) => onChange({ serviceMode: value === ANY_MODE ? null : value })}
            options={[
              { value: ANY_MODE, label: "Any mode" },
              ...options.serviceModes.map(({ value, label }) => ({ value, label })),
            ]}
            className="@3xl:flex-nowrap"
          />
        </div>
        <span aria-hidden className="mx-2 hidden h-8 w-0.5 rounded-full bg-line @3xl:block" />
        <div className="flex min-w-0 items-center gap-2">
          <Button
            variant="secondary"
            onClick={onOpenFilters}
            leftIcon={<SlidersHorizontal aria-hidden className="size-4.5" />}
            className="lg:hidden"
            aria-label={panelCount ? `Filters, ${panelCount} active` : "Filters"}
          >
            Filters
            {panelCount > 0 && (
              <span className="grid size-6 place-items-center rounded-full bg-brand text-caption text-on-brand tabular-nums">{panelCount}</span>
            )}
          </Button>
          <label className="ml-auto flex min-w-0 items-center gap-2 @3xl:ml-0">
            <span className="whitespace-nowrap pl-2 text-small font-semibold text-muted">Sort</span>
            <span className="relative flex min-w-0 items-center">
            <select
              value={query.sort}
              onChange={(event) => onChange({ sort: event.target.value })}
              className="h-11 w-full min-w-0 cursor-pointer appearance-none truncate rounded-control border-2 border-transparent bg-surface pl-3 pr-10 text-base font-medium text-ink focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand-soft"
            >
              {options.sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-3 size-4.5 text-muted" />
            </span>
          </label>
        </div>
        <span
          aria-hidden
          className={cn(
            "absolute inset-x-6 bottom-0 h-0.5 origin-left rounded-full bg-brand transition-opacity duration-200",
            isUpdating ? "animate-pulse opacity-100" : "opacity-0"
          )}
        />
      </div>

      <ActiveFilters query={query} options={options} onChange={onChange} />
    </div>
  );
}
