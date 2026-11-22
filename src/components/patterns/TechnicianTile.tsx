import React from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { Rating } from "@/components/ui/Rating";
import type { TechnicianSummary } from "@/lib/api";
import { technicianHref } from "@/lib/catalog";

export function TechnicianTile({ technician }: { technician: TechnicianSummary }) {
  return (
    <Card variant="interactive" fullHeight className="relative gap-4 p-5">
      <div className="flex items-center gap-3.5">
        <Avatar src={technician.image} name={technician.name} size="lg" />
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="flex items-center gap-1.5 font-head text-h3 font-bold text-ink">
            <Link href={technicianHref(technician.slug)} className="truncate after:absolute after:inset-0 after:content-['']">
              {technician.name}
            </Link>
            {technician.verified && <BadgeCheck aria-label="Verified technician" className="size-5 shrink-0 text-brand" />}
          </h2>
          <Rating value={technician.averageRating} count={technician.reviewCount} size="sm" />
        </div>
      </div>
      {technician.areas.length > 0 && (
        <p className="flex items-center gap-1.5 text-small text-muted">
          <MapPin className="size-4 shrink-0" aria-hidden />
          <span className="truncate">{technician.areas.map((area) => area.label).join(", ")}</span>
        </p>
      )}
      <span className="mt-auto inline-flex items-center gap-1.5 text-small font-semibold text-brand">
        View profile
        <ArrowRight className="size-4 transition-transform group-hover/card:translate-x-0.5" aria-hidden />
      </span>
    </Card>
  );
}
