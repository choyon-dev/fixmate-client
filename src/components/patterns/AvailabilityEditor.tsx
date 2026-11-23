"use client";

import React from "react";
import { Check } from "lucide-react";
import { Chip } from "@/components/ui/Chip";
import { Select } from "@/components/ui/Select";
import { Skeleton } from "@/components/ui/Skeleton";
import { useFilterOptions } from "@/lib/useFilterOptions";

export interface AvailabilityValue {
  days: number[];
  startHour: number;
  endHour: number;
}

export function AvailabilityEditor({ value, onChange }: { value: AvailabilityValue; onChange: (next: AvailabilityValue) => void }) {
  const { options } = useFilterOptions();
  const toggleDay = (day: number) =>
    onChange({ ...value, days: value.days.includes(day) ? value.days.filter((item) => item !== day) : [...value.days, day].sort((a, b) => a - b) });
  const hourItems = (options?.hourOptions ?? []).map((hour) => ({ value: String(hour.value), label: hour.label }));

  return (
    <fieldset className="flex flex-col gap-4">
      <legend className="mb-2.5 text-small font-semibold text-ink">Working days and hours</legend>
      <div className="flex flex-wrap gap-2">
        {options
          ? options.weekdays.map((day) => {
              const selected = value.days.includes(day.value);
              return (
                <Chip key={day.value} size="sm" outlined active={selected} icon={selected ? <Check aria-hidden /> : undefined} onClick={() => toggleDay(day.value)}>
                  {day.label}
                </Chip>
              );
            })
          : Array.from({ length: 7 }, (_, index) => <Skeleton key={index} className="h-8 w-24 rounded-full" />)}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:max-w-md">
        <Select label="Start" value={String(value.startHour)} options={hourItems} onChange={(e) => onChange({ ...value, startHour: Number(e.target.value) })} />
        <Select label="Finish" value={String(value.endHour)} options={hourItems} onChange={(e) => onChange({ ...value, endHour: Number(e.target.value) })} />
      </div>
      <p className="text-caption text-muted">Customers can only request days you work. Your hours show on your public profile.</p>
    </fieldset>
  );
}
