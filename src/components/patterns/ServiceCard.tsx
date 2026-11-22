"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardBody, CardFooter, CardMedia, CardMediaBadge, CardTitle } from "@/components/ui/Card";
import { Price } from "@/components/ui/Price";
import { Rating } from "@/components/ui/Rating";
import { Skeleton } from "@/components/ui/Skeleton";
import { TechnicianSummary } from "@/components/patterns/TechnicianSummary";
import type { Service } from "@/lib/api";
import { CategoryIcon } from "@/lib/icons";
import { findCategory, useCategories } from "@/lib/useCategories";
import { findServiceMode, useFilterOptions } from "@/lib/useFilterOptions";
import { cn } from "@/lib/utils";

function MetaItem({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 [&_svg]:size-4.5">
      {icon}
      {children}
    </span>
  );
}

export function ServiceCard({ service, size = "default" }: { service: Service; size?: "default" | "compact" }) {
  const compact = size === "compact";
  const { categories } = useCategories();
  const category = findCategory(categories, service.category);
  const { options } = useFilterOptions();
  const mode = findServiceMode(options, service.serviceMode);
  const href = `/services/${service._id}`;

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
        <div className={cn("flex flex-wrap gap-y-1 text-muted", compact ? "gap-x-3 text-caption" : "gap-x-4 text-small")}>
          <MetaItem icon={<CategoryIcon name={mode?.icon} aria-hidden />}>{mode?.label ?? service.serviceMode}</MetaItem>
          {service.estimatedDuration && <MetaItem icon={<Clock aria-hidden />}>{service.estimatedDuration}</MetaItem>}
        </div>
        <CardTitle className={cn("line-clamp-2 leading-tight", compact ? "min-h-[2.5em] text-[1.125rem]" : "text-[1.375rem]")}>
          <Link href={href} className="rounded-control hover:text-brand">
            {service.title}
          </Link>
        </CardTitle>
        <div className={cn("flex justify-between gap-3", compact ? "flex-col items-start gap-2" : "items-center")}>
          <TechnicianSummary name={service.technicianName ?? "FixMate technician"} area={service.serviceArea} />
          {(service.reviewCount ?? 0) > 0 && (
            <Rating value={service.averageRating ?? 0} count={service.reviewCount ?? 0} size="sm" />
          )}
        </div>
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
    <div aria-hidden className="flex h-full flex-col gap-3 rounded-[24px] border-2 border-line p-2.5">
      <Skeleton className="aspect-[4/3] rounded-2xl" />
      <div className="flex flex-col gap-3 px-2 pb-1.5 pt-2">
        <Skeleton shape="line" className="w-2/5" />
        <Skeleton shape="line" className="h-6 w-4/5" />
        <div className="flex items-center gap-2.5">
          <Skeleton shape="circle" className="size-9.5" />
          <Skeleton shape="line" className="w-1/3" />
        </div>
        <div className="mt-2 flex items-center justify-between border-t-2 border-dotted border-line pt-3.5">
          <Skeleton shape="line" className="h-8 w-20" />
          <Skeleton className="h-9.5 w-28 rounded-[10px]" />
        </div>
      </div>
    </div>
  );
}
