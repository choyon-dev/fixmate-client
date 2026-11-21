"use client";

import React, { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { controlVariants, useFieldIds } from "@/components/ui/FormField";

export interface SearchFieldProps {
  label: string;
  value: string;
  onSearch: (value: string) => void;
  placeholder?: string;
  delay?: number;
  maxLength?: number;
  id?: string;
  className?: string;
}

export function SearchField({ label, value, onSearch, placeholder, delay = 400, maxLength, id, className }: SearchFieldProps) {
  const { fieldId } = useFieldIds(id, label);
  const [draft, setDraft] = useState(value);
  const [lastValue, setLastValue] = useState(value);
  const timer = useRef<number | undefined>(undefined);
  const onSearchRef = useRef(onSearch);

  if (value !== lastValue) {
    setLastValue(value);
    setDraft(value);
  }

  useEffect(() => {
    onSearchRef.current = onSearch;
  }, [onSearch]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const schedule = (next: string) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => onSearchRef.current(next.trim()), delay);
  };

  const commitNow = (next: string) => {
    window.clearTimeout(timer.current);
    onSearchRef.current(next.trim());
  };

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        commitNow(draft);
      }}
      className={cn("relative flex items-center", className)}
    >
      <label htmlFor={fieldId} className="sr-only">
        {label}
      </label>
      <Search aria-hidden className="pointer-events-none absolute left-4 size-5 text-muted" />
      <input
        id={fieldId}
        type="search"
        value={draft}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(event) => {
          setDraft(event.target.value);
          schedule(event.target.value);
        }}
        className={cn(controlVariants(), "pl-11.5 pr-12 [&::-webkit-search-cancel-button]:hidden")}
      />
      {draft && (
        <button
          type="button"
          onClick={() => {
            setDraft("");
            commitNow("");
            document.getElementById(fieldId)?.focus();
          }}
          aria-label="Clear search"
          className="absolute right-2 grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-sunken hover:text-ink"
        >
          <X aria-hidden className="size-4.5" />
        </button>
      )}
    </form>
  );
}
