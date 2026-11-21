"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { House, MapPin, Star, Store } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { buttonStyles } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import type { Service } from "@/lib/api";
import { CategoryIcon } from "@/lib/icons";
import { findCategory, useCategories } from "@/lib/useCategories";
import { formatPrice } from "@/lib/utils";

function shortArea(area?: string) {
  if (!area) return null;
  return area.replace(/,\s*Dhaka$/i, "");
}

export function ServiceCard({ service }: { service: Service }) {
  const { categories } = useCategories();
  const category = findCategory(categories, service.category);
  const isHomeVisit = service.serviceMode === "Home Visit";
  const ModeIcon = isHomeVisit ? House : Store;
  const rating = service.averageRating ?? service.rating ?? 0;
  const reviewCount = service.reviewCount ?? 0;
  const href = `/services/${service._id}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-sheet transition-colors duration-150 hover:border-line-strong">
      <div className="relative aspect-[16/10] overflow-hidden bg-sunken">
        <Image
          src={service.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 ease-settle group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-small text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            {category && <CategoryIcon name={category.icon} aria-hidden className="size-4" />}
            {category?.label ?? service.category}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ModeIcon aria-hidden className="size-4" />
            {isHomeVisit ? "Home visit" : "Shop drop-off"}
          </span>
        </div>

        <h3 className="line-clamp-2 text-h3 font-semibold text-ink">
          <Link href={href} className="rounded-control hover:text-action">
            {service.title}
          </Link>
        </h3>

        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Avatar name={service.technicianName} size="sm" />
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-small font-semibold text-ink">{service.technicianName}</span>
              {shortArea(service.serviceArea) && (
                <span className="inline-flex items-center gap-1 truncate text-caption text-ink-muted">
                  <MapPin aria-hidden className="size-3 shrink-0" />
                  {shortArea(service.serviceArea)}
                </span>
              )}
            </div>
          </div>
          {reviewCount > 0 ? (
            <span className="inline-flex shrink-0 items-center gap-1 text-small text-ink">
              <Star aria-hidden className="size-4 fill-status-progress text-status-progress" />
              <span className="font-semibold tabular-nums">{rating.toFixed(1)}</span>
              <span className="text-ink-muted tabular-nums">({reviewCount})</span>
              <span className="sr-only">out of 5 from {reviewCount} reviews</span>
            </span>
          ) : (
            <span className="shrink-0 text-small text-ink-muted">New</span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <p className="flex flex-col">
            <span className="text-caption text-ink-muted">Starting at</span>
            <span className="font-display text-h3 font-semibold text-ink tabular-nums">{formatPrice(service.basePrice)}</span>
          </p>
          <Link
            href={href}
            aria-label={`View details for ${service.title}`}
            className={buttonStyles({ variant: "secondary", size: "sm" })}
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ServiceCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-sheet">
      <Skeleton className="aspect-[16/10] rounded-none" />
      <div className="flex flex-1 flex-col gap-4 p-5">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-6 w-4/5" />
        <div className="flex items-center gap-2.5">
          <Skeleton className="size-8 rounded-full" />
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
          <Skeleton className="h-8 w-20" />
          <Skeleton className="h-9 w-28" />
        </div>
      </div>
    </div>
  );
}
