"use client";

import React, { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function SearchPill({
  placeholder = "What needs fixing?",
  label = "What needs fixing?",
  defaultValue = "",
  action = "/services",
  tone = "default",
  onSearch,
  maxLength,
  className,
}: {
  placeholder?: string;
  label?: string;
  defaultValue?: string;
  action?: string;
  tone?: "default" | "onDeep";
  onSearch?: (value: string) => void;
  maxLength?: number;
  className?: string;
}) {
  const router = useRouter();
  const inputId = useId();
  const [query, setQuery] = useState(defaultValue);
  const [syncedValue, setSyncedValue] = useState(defaultValue);

  if (defaultValue !== syncedValue) {
    setSyncedValue(defaultValue);
    setQuery(defaultValue);
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (onSearch) {
      onSearch(trimmed);
      return;
    }
    router.push(trimmed ? `${action}?search=${encodeURIComponent(trimmed)}` : action);
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={cn(
        "flex flex-col gap-2 rounded-[22px] p-2 sm:flex-row sm:items-center sm:rounded-full",
        tone === "onDeep" ? "bg-overlay text-on-overlay" : "border-2 border-line-strong bg-surface text-ink focus-within:border-brand",
        className
      )}
    >
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <div className="relative flex flex-1 items-center">
        <Search aria-hidden className={cn("pointer-events-none absolute left-4 size-5", tone === "onDeep" ? "text-on-overlay/70" : "text-muted")} />
        <input
          id={inputId}
          type="search"
          value={query}
          maxLength={maxLength}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          className={cn(
            "h-13 w-full rounded-full bg-transparent pl-12 pr-4 text-body focus:outline-none",
            tone === "onDeep" ? "placeholder:text-on-overlay/65" : "placeholder:text-muted"
          )}
        />
      </div>
      <Button type="submit" size="lg" shape="pill" className="sm:px-7">
        Search
      </Button>
    </form>
  );
}
