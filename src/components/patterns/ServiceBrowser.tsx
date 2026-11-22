"use client";

import React, { useOptimistic, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { CarouselSlide } from "@/components/ui/ImageCarousel";
import { FilterPanel } from "@/components/patterns/FilterPanel";
import { FilterSheet } from "@/components/patterns/FilterSheet";
import { ResultsToolbar } from "@/components/patterns/ResultsToolbar";
import { ServicesHero } from "@/components/patterns/ServicesHero";
import { serviceQueryHref, withQuery, type ServiceFilterOptions, type ServiceQuery } from "@/lib/serviceQuery";
import { cn } from "@/lib/utils";

export function ServiceBrowser({
  heroTitle,
  slides,
  query,
  options,
  total,
  basePath = "/services",
  children,
}: {
  heroTitle: string;
  slides: CarouselSlide[];
  query: ServiceQuery;
  options: ServiceFilterOptions;
  total: number | null;
  basePath?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [shownQuery, setShownQuery] = useOptimistic(query);

  const navigate = (changes: Partial<ServiceQuery>, mode: "push" | "replace" = "push") => {
    const next = withQuery(shownQuery, changes);
    const href = serviceQueryHref(next, options, basePath);
    startTransition(() => {
      setShownQuery(next);
      if (mode === "replace") router.replace(href, { scroll: false });
      else router.push(href, { scroll: false });
    });
  };

  const handleSearch = (search: string) => {
    if (search !== shownQuery.search) navigate({ search }, "replace");
  };

  return (
    <div className="flex flex-col gap-14 lg:gap-20">
      <ServicesHero
        title={heroTitle}
        slides={slides}
        search={shownQuery.search}
        maxSearchLength={options.maxSearchLength}
        onSearch={(search) => navigate({ search })}
      />

      <div className="grid items-start gap-8 lg:grid-cols-[16.5rem_minmax(0,1fr)] lg:gap-10">
        <aside aria-label="Filters" className="hidden lg:block">
          <FilterPanel query={shownQuery} options={options} onChange={(changes) => navigate(changes)} />
        </aside>

        <div className="flex min-w-0 flex-col gap-6" aria-labelledby="results-title" role="region">
          <ResultsToolbar
            query={shownQuery}
            options={options}
            total={total}
            isUpdating={isPending}
            onChange={(changes) => navigate(changes)}
            onSearch={handleSearch}
            onOpenFilters={() => setIsSheetOpen(true)}
          />
          <div aria-busy={isPending || undefined} className={cn("transition-opacity duration-200", isPending && "pointer-events-none opacity-55")}>
            {children}
          </div>
        </div>
      </div>

      <FilterSheet
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        query={shownQuery}
        options={options}
        total={total}
        onChange={(changes) => navigate(changes)}
      />
    </div>
  );
}
