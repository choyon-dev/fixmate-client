"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";
import { FilterPanel } from "@/components/patterns/FilterPanel";
import type { ServiceFilterOptions, ServiceQuery } from "@/lib/serviceQuery";

export function FilterSheet({
  isOpen,
  onClose,
  query,
  options,
  total,
  hideCategoryFilter = false,
  onChange,
}: {
  isOpen: boolean;
  onClose: () => void;
  query: ServiceQuery;
  options: ServiceFilterOptions;
  total: number | null;
  hideCategoryFilter?: boolean;
  onChange: (changes: Partial<ServiceQuery>) => void;
}) {
  return (
    <Sheet
      isOpen={isOpen}
      onClose={onClose}
      title="Filter repairs"
      footer={
        <Button size="lg" fullWidth onClick={onClose}>
          {total === null ? "Show results" : `Show ${total} ${total === 1 ? "service" : "services"}`}
        </Button>
      }
    >
      <FilterPanel
        query={query}
        options={options}
        onChange={onChange}
        headingLevel="h3"
        hideCategoryFilter={hideCategoryFilter}
        className="[&>div:first-child>h3]:sr-only"
      />
    </Sheet>
  );
}
