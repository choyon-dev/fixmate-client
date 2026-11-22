"use client";

import React, { useId } from "react";
import { Check } from "lucide-react";
import { Chip } from "@/components/ui/Chip";
import { Skeleton } from "@/components/ui/Skeleton";
import { useFilterOptions } from "@/lib/useFilterOptions";

export function AreaPicker({
  label,
  helperText,
  value,
  onChange,
  required = false,
}: {
  label: string;
  helperText?: string;
  value: string[];
  onChange: (next: string[]) => void;
  required?: boolean;
}) {
  const { options } = useFilterOptions();
  const helperId = useId();
  const toggle = (area: string) => onChange(value.includes(area) ? value.filter((item) => item !== area) : [...value, area]);

  return (
    <fieldset className="flex flex-col gap-2.5" aria-describedby={helperText ? helperId : undefined}>
      <legend className="mb-2.5 text-small font-semibold text-ink">
        {label}
        {required && <span className="text-red"> *</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options
          ? options.areas.map((area) => {
              const selected = value.includes(area.value);
              return (
                <Chip
                  key={area.value}
                  active={selected}
                  outlined
                  size="sm"
                  icon={selected ? <Check aria-hidden /> : undefined}
                  onClick={() => toggle(area.value)}
                >
                  {area.label}
                </Chip>
              );
            })
          : Array.from({ length: 8 }, (_, index) => <Skeleton key={index} className="h-8 w-24 rounded-full" />)}
      </div>
      {helperText && (
        <p id={helperId} className="text-caption text-muted">
          {helperText}
        </p>
      )}
    </fieldset>
  );
}
