"use client";

import React from "react";
import { FilterGroup } from "@/components/ui/FilterGroup";
import { CheckboxList, RadioList } from "@/components/ui/OptionList";
import { RangeSlider } from "@/components/ui/RangeSlider";
import { clearedPanelFilters, panelFilterCount, type ServiceFilterOptions, type ServiceQuery } from "@/lib/serviceQuery";
import { cn, formatPrice } from "@/lib/utils";

const ALL = "";

export function FilterPanel({
  query,
  options,
  onChange,
  headingLevel = "h2",
  hideCategoryFilter = false,
  className,
}: {
  query: ServiceQuery;
  options: ServiceFilterOptions;
  onChange: (changes: Partial<ServiceQuery>) => void;
  headingLevel?: "h2" | "h3";
  hideCategoryFilter?: boolean;
  className?: string;
}) {
  const Heading = headingLevel;
  const activeCount = panelFilterCount(query) - (hideCategoryFilter && query.category ? 1 : 0);
  const totalServices = options.categories.reduce((sum, category) => sum + (category.serviceCount ?? 0), 0);

  const handleResetAll = () => {
    if (hideCategoryFilter) {
      onChange({
        minPrice: null,
        maxPrice: null,
        areas: [],
        durations: [],
        minRating: null,
      });
    } else {
      onChange(clearedPanelFilters);
    }
  };

  return (
    <div className={cn("flex flex-col gap-5", className)}>
      <div className="flex items-center justify-between gap-3">
        <Heading className="font-head text-h3 font-bold text-ink">Filters</Heading>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={handleResetAll}
            className="rounded-full px-2.5 py-1 text-small font-semibold text-muted transition-colors hover:bg-sunken hover:text-ink"
          >
            Reset all
          </button>
        )}
      </div>

      {!hideCategoryFilter && (
        <FilterGroup title="Category" onClear={query.category ? () => onChange({ category: null }) : undefined}>
          <RadioList
            name="filter-category"
            value={query.category ?? ALL}
            onChange={(value) => onChange({ category: value || null })}
            items={[
              { value: ALL, label: "All categories", count: totalServices },
              ...options.categories.map(({ value, label, serviceCount }) => ({ value, label, count: serviceCount })),
            ]}
          />
        </FilterGroup>
      )}

      {options.priceRange.max > options.priceRange.min && (
        <FilterGroup
          title="Starting price"
          onClear={query.minPrice !== null || query.maxPrice !== null ? () => onChange({ minPrice: null, maxPrice: null }) : undefined}
        >
          <RangeSlider
            label="Starting price"
            bounds={options.priceRange}
            value={{ min: query.minPrice, max: query.maxPrice }}
            format={formatPrice}
            onCommit={({ min, max }) => onChange({ minPrice: min, maxPrice: max })}
            className="pt-1"
          />
        </FilterGroup>
      )}

      {options.durations.length > 0 && (
        <FilterGroup title="Time to fix" onClear={query.durations.length ? () => onChange({ durations: [] }) : undefined}>
          <CheckboxList
            values={query.durations}
            onChange={(durations) => onChange({ durations })}
            items={options.durations.map(({ value, label, serviceCount }) => ({ value, label, count: serviceCount }))}
          />
        </FilterGroup>
      )}

      {options.ratings.length > 0 && (
        <FilterGroup title="Rating" onClear={query.minRating ? () => onChange({ minRating: null }) : undefined}>
          <RadioList
            name="filter-rating"
            value={query.minRating ?? ALL}
            onChange={(value) => onChange({ minRating: value || null })}
            items={[
              { value: ALL, label: "Any rating" },
              ...options.ratings.map(({ value, label, serviceCount }) => ({ value, label, count: serviceCount })),
            ]}
          />
        </FilterGroup>
      )}

      {options.areas.length > 0 && (
        <FilterGroup title="Area" onClear={query.areas.length ? () => onChange({ areas: [] }) : undefined}>
          <CheckboxList
            values={query.areas}
            onChange={(areas) => onChange({ areas })}
            items={options.areas
              .filter(({ value, serviceCount }) => (serviceCount ?? 0) > 0 || query.areas.includes(value))
              .map(({ value, label, serviceCount }) => ({ value, label, count: serviceCount }))}
          />
        </FilterGroup>
      )}
    </div>
  );
}
