"use client";

import React from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SearchField } from "@/components/ui/SearchField";
import { Select } from "@/components/ui/Select";
import { SegmentedControl } from "@/components/ui/Tabs";
import type { ServiceFilterOptions, ServiceQuery } from "@/lib/serviceQuery";
import { cn } from "@/lib/utils";

const ANY = "any";

export function FilterBar({
  query,
  options,
  sheetFilterCount,
  onSearch,
  onModeChange,
  onSortChange,
  onOpenSheet,
  className,
}: {
  query: ServiceQuery;
  options: ServiceFilterOptions;
  sheetFilterCount: number;
  onSearch: (value: string) => void;
  onModeChange: (value: string | null) => void;
  onSortChange: (value: string) => void;
  onOpenSheet: () => void;
  className?: string;
}) {
  const modeOptions = [{ value: ANY, label: "Any mode" }, ...options.serviceModes.map(({ value, label }) => ({ value, label }))];
  const sortOptions = options.sortOptions.map(({ value, label }) => ({ value, label }));

  return (
    <div className={cn("flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4", className)}>
      <SearchField
        label="Search repairs"
        placeholder="Search repairs"
        value={query.search}
        maxLength={options.maxSearchLength}
        onSearch={onSearch}
        className="w-full lg:max-w-sm"
      />
      <SegmentedControl
        label="Service mode"
        value={query.serviceMode ?? ANY}
        onValueChange={(value) => onModeChange(value === ANY ? null : value)}
        options={modeOptions}
        className="hidden lg:inline-flex"
      />
      <div className="flex items-center gap-3 lg:ml-auto">
        <Button
          variant="secondary"
          onClick={onOpenSheet}
          leftIcon={<SlidersHorizontal aria-hidden className="size-4.5" />}
          className="lg:hidden"
          aria-label={sheetFilterCount ? `Filters, ${sheetFilterCount} active` : "Filters"}
        >
          Filters
          {sheetFilterCount > 0 && (
            <span className="grid size-6 place-items-center rounded-full bg-brand text-caption text-on-brand tabular-nums">
              {sheetFilterCount}
            </span>
          )}
        </Button>
        <Select
          label="Sort"
          value={query.sort}
          onChange={(event) => onSortChange(event.target.value)}
          options={sortOptions}
          fieldClassName="ml-auto w-auto flex-row items-center gap-2.5 lg:ml-0 [&>label]:whitespace-nowrap"
          className="min-w-44"
        />
      </div>
    </div>
  );
}
