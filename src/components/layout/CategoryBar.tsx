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

function CategoryChips({ activeCategory, onServices }: { activeCategory: string | null; onServices: boolean }) {
  const { status, categories } = useCategories();

  return (
    <>
      <li>
        <ChipLink href="/services" active={onServices && !activeCategory} icon={<LayoutGrid aria-hidden />}>
          All services
        </ChipLink>
      </li>
      {status === "loading" && <ChipSkeletons />}
      {categories.map((category) => (
        <li key={category.value}>
          <ChipLink
            href={categoryHref(category.slug)}
            active={activeCategory === category.value || activeCategory === category.slug}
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
  const categorySlug = pathname.startsWith("/categories/") ? pathname.split("/")[2] ?? null : null;
  return <CategoryChips onServices={onServices} activeCategory={categorySlug ?? (onServices ? searchParams.get("category") : null)} />;
}

export function CategoryBar() {
  return (
    <nav aria-label="Repair categories" className="border-b-2 border-line">
      <Container>
        <ul className="-mx-2 flex h-14 items-center gap-1 overflow-x-auto px-2 no-scrollbar">
          <Suspense fallback={<CategoryChips onServices={false} activeCategory={null} />}>
            <CategoryChipsFromUrl />
          </Suspense>
        </ul>
      </Container>
    </nav>
  );
}
