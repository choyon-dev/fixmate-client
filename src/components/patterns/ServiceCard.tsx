"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardBody, CardFooter, CardMedia, CardMediaBadge, CardTitle } from "@/components/ui/Card";
import { Price } from "@/components/ui/Price";
import { Rating } from "@/components/ui/Rating";
import { Skeleton } from "@/components/ui/Skeleton";
import { TechnicianByline } from "@/components/patterns/TechnicianByline";
import type { Service } from "@/lib/api";
import { CategoryIcon } from "@/lib/icons";
import { findCategory, useCategories } from "@/lib/useCategories";
import { findServiceMode, useFilterOptions } from "@/lib/useFilterOptions";
import { cn } from "@/lib/utils";

export interface ServiceCardProps {
  service: Service;
  size?: "default" | "compact";
  showTechnician?: boolean;
}

export function ServiceCard({ service, size = "default", showTechnician = true }: ServiceCardProps) {
  const compact = size === "compact";
  const { categories } = useCategories();
  const category = findCategory(categories, service.category);
  const { options } = useFilterOptions();
  const mode = findServiceMode(options, service.serviceMode);
  const href = `/services/${service.slug || service._id}`;

  return (
    <Card variant="framed" as="article" fullHeight>
      <CardMedia framed>
        <Image src={service.image} alt="" fill sizes={compact ? "(min-width: 1280px) 280px, (min-width: 640px) 45vw, 92vw" : "(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"} />
        <CardMediaBadge>
          <Badge tone="overlay">
            {category && <CategoryIcon name={category.icon} aria-hidden />}
            {category?.label ?? service.category}
          </Badge>
        </CardMediaBadge>
      </CardMedia>
      <CardBody inset="framed">
        <div className={cn("flex min-h-6 items-center justify-between gap-3 text-muted", compact ? "text-caption" : "text-small")}>
          <span className="inline-flex items-center gap-1.5 [&_svg]:size-4.5">
            <CategoryIcon name={mode?.icon} aria-hidden />
            {mode?.label ?? service.serviceMode}
          </span>
          {(service.reviewCount ?? 0) > 0 && (
            <Rating value={service.averageRating ?? 0} count={service.reviewCount ?? 0} size="sm" />
          )}
        </div>
        <CardTitle className={cn("line-clamp-2 leading-tight", compact ? "min-h-[2.5em] text-[1.125rem]" : "text-[1.375rem]")}>
          <Link href={href} className="rounded-control hover:text-brand">
            {service.title}
          </Link>
        </CardTitle>
        {showTechnician && (
          <TechnicianByline
            name={service.technician?.name ?? service.technicianName ?? "Technician"}
            slug={service.technician?.slug}
            verified={service.technician?.verified}
            area={service.serviceArea}
            size={compact ? "compact" : "default"}
          />
        )}
        <CardFooter>
          <Price amount={service.basePrice} label="Starting at" size={compact ? "sm" : "md"} />
          <ButtonLink href={href} variant="secondary" size="sm" aria-label={`View details for ${service.title}`}>
            View details
          </ButtonLink>
        </CardFooter>
      </CardBody>
    </Card>
  );
}

export function ServiceCardSkeleton() {
  return (
    <div aria-hidden className="flex h-full flex-col gap-3 rounded-[24px] border border-line p-2.5">
      <Skeleton className="aspect-[4/3] rounded-2xl" />
      <div className="flex flex-col gap-3 px-2 pb-1.5 pt-2">
        <Skeleton shape="line" className="w-2/5" />
        <Skeleton shape="line" className="h-6 w-4/5" />
        <Skeleton shape="line" className="w-1/2" />
        <div className="mt-2 flex items-center justify-between border-t border-dashed border-line pt-3.5">
          <Skeleton shape="line" className="h-8 w-20" />
          <Skeleton className="h-9.5 w-28 rounded-full" />
        </div>
      </div>
    </div>
  );
}
