"use client";

import React, { Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import { ChipLink } from "@/components/ui/Chip";
import { Skeleton } from "@/components/ui/Skeleton";
import { Container } from "@/components/ui/Container";
import { categoryHref } from "@/lib/catalog";
import { CategoryIcon } from "@/lib/icons";
import { useCategories } from "@/lib/useCategories";

const skeletonWidths = [116, 120, 150, 126, 70, 156];

function ChipSkeletons() {
  return (
    <>
      {skeletonWidths.map((width, index) => (
        <li key={index} aria-hidden>
          <Skeleton className="h-9.5 rounded-full" style={{ width }} />
        </li>
      ))}
    </>
  );
}

function hrefFor(baseParams: URLSearchParams | null, category: string | null) {
  if (!baseParams) return category ? categoryHref(category) : "/services";
  const params = new URLSearchParams(baseParams);
  params.delete("page");
  if (category) params.set("category", category);
  else params.delete("category");
  const query = params.toString();
  return query ? `/services?${query}` : "/services";
}

function CategoryChips({
  activeCategory,
  onServices,
  baseParams,
}: {
  activeCategory: string | null;
  onServices: boolean;
  baseParams: URLSearchParams | null;
}) {
  const { status, categories } = useCategories();

  return (
    <>
      <li>
        <ChipLink href={hrefFor(baseParams, null)} active={onServices && !activeCategory} icon={<LayoutGrid aria-hidden />}>
          All services
        </ChipLink>
      </li>
      {status === "loading" && <ChipSkeletons />}
      {categories.map((category) => (
        <li key={category.value}>
          <ChipLink
            href={hrefFor(baseParams, category.value)}
            active={activeCategory === category.value}
            icon={<CategoryIcon name={category.icon} aria-hidden />}
          >
            {category.label}
          </ChipLink>
        </li>
      ))}
    </>
  );
}

function CategoryChipsFromUrl() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const onServices = pathname === "/services";
  return (
    <CategoryChips
      onServices={onServices}
      activeCategory={onServices ? searchParams.get("category") : null}
      baseParams={onServices ? new URLSearchParams(searchParams.toString()) : null}
    />
  );
}

export function CategoryBar() {
  return (
    <nav aria-label="Repair categories" className="border-b-2 border-line">
      <Container>
        <ul className="-mx-2 flex h-14 items-center gap-1 overflow-x-auto px-2 no-scrollbar">
          <Suspense fallback={<CategoryChips onServices={false} activeCategory={null} baseParams={null} />}>
            <CategoryChipsFromUrl />
          </Suspense>
        </ul>
      </Container>
    </nav>
  );
}
