"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cardVariants } from "@/components/ui/Card";
import { useFilterOptions } from "@/lib/useFilterOptions";
import { cn } from "@/lib/utils";

export function BrowseAllTile({ href = "/services", className }: { href?: string; className?: string }) {
  const { options } = useFilterOptions();
  const total = options?.categories.reduce((sum, category) => sum + (category.serviceCount ?? 0), 0) ?? null;
  const categoryCount = options?.categories.filter((category) => (category.serviceCount ?? 0) > 0).length ?? null;

  return (
    <Link
      href={href}
      className={cn(cardVariants({ variant: "dashed", fullHeight: true }), "group justify-between gap-6 p-7", className)}
    >
      <span className="flex flex-col gap-2">
        <span className="font-head text-h2 font-bold text-ink">
          {total === null ? "Browse all services" : `Browse all ${total} services`}
        </span>
        {categoryCount !== null && (
          <span className="text-body text-muted">
            Across {categoryCount} repair categories, with filters for price, area, time and rating.
          </span>
        )}
      </span>
      <span className="inline-flex items-center gap-2 font-semibold text-brand">
        View all services
        <ArrowRight aria-hidden className="size-5 transition-transform duration-150 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
