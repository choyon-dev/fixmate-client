"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Sheet } from "@/components/ui/Sheet";
import { CategoryIcon } from "@/lib/icons";
import type { FilterOption, ServiceFilterOptions, ServiceQuery } from "@/lib/serviceQuery";

function ChipGroup({
  legend,
  options,
  value,
  anyLabel,
  onChange,
}: {
  legend: string;
  options: FilterOption[];
  value: string | null;
  anyLabel: string;
  onChange: (value: string | null) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-1 text-small font-semibold text-ink">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        <Chip outlined active={value === null} onClick={() => onChange(null)}>
          {anyLabel}
        </Chip>
        {options.map((option) => (
          <Chip
            key={option.value}
            outlined
            active={value === option.value}
            onClick={() => onChange(option.value)}
            icon={option.icon ? <CategoryIcon name={option.icon} aria-hidden /> : undefined}
          >
            {option.label}
          </Chip>
        ))}
      </div>
    </fieldset>
  );
}

export function FilterSheet({
  isOpen,
  onClose,
  query,
  options,
  onApply,
}: {
  isOpen: boolean;
  onClose: () => void;
  query: ServiceQuery;
  options: ServiceFilterOptions;
  onApply: (changes: { category: string | null; serviceMode: string | null }) => void;
}) {
  const [category, setCategory] = useState(query.category);
  const [serviceMode, setServiceMode] = useState(query.serviceMode);
  const [wasOpen, setWasOpen] = useState(isOpen);

  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setCategory(query.category);
      setServiceMode(query.serviceMode);
    }
  }

  return (
    <Sheet
      isOpen={isOpen}
      onClose={onClose}
      title="Filters"
      footer={
        <div className="grid grid-cols-[auto_1fr] gap-3">
          <Button
            variant="ghost"
            size="lg"
            onClick={() => {
              setCategory(null);
              setServiceMode(null);
            }}
          >
            Clear
          </Button>
          <Button
            size="lg"
            onClick={() => {
              onApply({ category, serviceMode });
              onClose();
            }}
          >
            Show results
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-7">
        <ChipGroup legend="Category" options={options.categories} value={category} anyLabel="All categories" onChange={setCategory} />
        <ChipGroup legend="Service mode" options={options.serviceModes} value={serviceMode} anyLabel="Any mode" onChange={setServiceMode} />
      </div>
    </Sheet>
  );
}
