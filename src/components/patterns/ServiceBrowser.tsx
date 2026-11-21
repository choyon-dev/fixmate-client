"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ActiveFilters } from "@/components/patterns/ActiveFilters";
import { FilterBar } from "@/components/patterns/FilterBar";
import { FilterSheet } from "@/components/patterns/FilterSheet";
import { ResultsHeader } from "@/components/patterns/ResultsHeader";
import {
  serviceQueryHref,
  serviceQueryTitle,
  withQuery,
  type ServiceFilterOptions,
  type ServiceQuery,
} from "@/lib/serviceQuery";
import { cn } from "@/lib/utils";

export function ServiceBrowser({
  query,
  options,
  total,
  basePath = "/services",
  children,
}: {
  query: ServiceQuery;
  options: ServiceFilterOptions;
  total: number | null;
  basePath?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const navigate = (changes: Partial<ServiceQuery>, mode: "push" | "replace" = "push") => {
    const href = serviceQueryHref(withQuery(query, changes), options, basePath);
    startTransition(() => {
      if (mode === "replace") router.replace(href, { scroll: false });
      else router.push(href, { scroll: false });
    });
  };

  const sheetFilterCount = [query.category, query.serviceMode].filter(Boolean).length;

  return (
    <div className="flex flex-col gap-6">
      <ResultsHeader title={serviceQueryTitle(query, options)} total={total} isUpdating={isPending} />
      <div className="flex flex-col gap-4">
        <FilterBar
          query={query}
          options={options}
          sheetFilterCount={sheetFilterCount}
          onSearch={(search) => {
            if (search !== query.search) navigate({ search }, "replace");
          }}
          onModeChange={(serviceMode) => navigate({ serviceMode })}
          onSortChange={(sort) => navigate({ sort })}
          onOpenSheet={() => setIsSheetOpen(true)}
        />
        <ActiveFilters
          query={query}
          options={options}
          onRemove={(key) => navigate(key === "search" ? { search: "" } : { [key]: null })}
          onReset={() => navigate({ search: "", category: null, serviceMode: null })}
        />
      </div>
      <div
        aria-busy={isPending || undefined}
        className={cn("transition-opacity duration-200", isPending && "pointer-events-none opacity-55")}
      >
        {children}
      </div>
      <FilterSheet
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        query={query}
        options={options}
        onApply={(changes) => navigate(changes)}
      />
    </div>
  );
}
