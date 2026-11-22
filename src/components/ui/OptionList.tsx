"use client";

import React from "react";
import { Checkbox, Radio } from "@/components/ui/Choice";
import { cn } from "@/lib/utils";

export interface OptionListItem {
  value: string;
  label: string;
  count?: number;
}

export function RadioList({
  name,
  items,
  value,
  onChange,
  className,
}: {
  name: string;
  items: OptionListItem[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      {items.map((item) => (
        <Radio
          key={item.value}
          name={name}
          value={item.value}
          checked={value === item.value}
          onChange={() => onChange(item.value)}
          label={item.label}
          meta={item.count}
          className="w-full py-1.5"
        />
      ))}
    </div>
  );
}

export function CheckboxList({
  items,
  values,
  onChange,
  className,
}: {
  items: OptionListItem[];
  values: string[];
  onChange: (values: string[]) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      {items.map((item) => {
        const checked = values.includes(item.value);
        return (
          <Checkbox
            key={item.value}
            value={item.value}
            checked={checked}
            onChange={() => onChange(checked ? values.filter((value) => value !== item.value) : [...values, item.value])}
            label={item.label}
            meta={item.count}
            className="w-full py-1.5"
          />
        );
      })}
    </div>
  );
}
