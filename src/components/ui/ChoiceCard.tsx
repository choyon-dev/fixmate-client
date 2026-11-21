"use client";

import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ChoiceCardOption {
  value: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export function ChoiceCardGroup({
  name,
  legend,
  options,
  value,
  onValueChange,
  className,
}: {
  name: string;
  legend: string;
  options: ChoiceCardOption[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}) {
  return (
    <fieldset className={cn("flex flex-col gap-2", className)}>
      <legend className="mb-1.5 text-small font-semibold text-ink">{legend}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => {
          const checked = option.value === value;
          return (
            <label
              key={option.value}
              className={cn(
                "relative flex cursor-pointer flex-col gap-2.5 rounded-tile border-2 p-4 transition-colors duration-150 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus",
                checked ? "border-brand bg-brand-soft" : "border-line bg-surface hover:border-line-strong"
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onValueChange(option.value)}
                className="sr-only"
              />
              <span className="flex items-center justify-between">
                <span
                  aria-hidden
                  className={cn("grid size-10 place-items-center rounded-control [&_svg]:size-5", checked ? "bg-brand text-on-brand" : "bg-sunken text-ink")}
                >
                  {option.icon}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "grid size-5.5 place-items-center rounded-full border-2 transition-colors",
                    checked ? "border-brand bg-brand text-on-brand" : "border-line-strong"
                  )}
                >
                  {checked && <Check className="size-3.5" strokeWidth={3} />}
                </span>
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-base font-semibold text-ink">{option.title}</span>
                <span className="text-small text-muted">{option.description}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
