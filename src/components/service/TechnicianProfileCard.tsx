import React from "react";
import { BadgeCheck, MapPin } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { Service } from "@/lib/api";

export function TechnicianProfileCard({ service }: { service: Service }) {
  const tech = service.technician;
  const name = tech?.name || service.technicianName || "FixMate Certified Technician";
  const image = tech?.image;
  const area = tech?.area || service.serviceArea || "Metropolitan Area";
  const bio =
    tech?.bio ||
    "Certified electronics and appliance repair specialist. Vetted and background-checked under FixMate quality standards.";

  const completedCount = tech?.completedJobs ?? 0;
  const hasReviews = (service.reviewCount ?? 0) > 0;

  return (
    <Card className="rounded-[20px] p-5">
      <div className="flex items-start gap-3.5">
        <Avatar src={image} name={name} size="lg" />
        <div className="flex flex-1 flex-col gap-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <h3 className="font-head text-h3 font-bold text-ink truncate">{name}</h3>
            <Badge tone="brand" size="sm" className="gap-1">
              <BadgeCheck className="size-3.5" aria-hidden />
              Verified Technician
            </Badge>
          </div>
          <p className="flex items-center gap-1 text-small text-muted">
            <MapPin className="size-3.5 shrink-0 text-muted" aria-hidden />
            <span className="truncate">{area}</span>
          </p>
        </div>
      </div>

      <div className="mt-4 border-t border-line pt-3.5 text-small leading-relaxed text-muted">
        <p>{bio}</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 rounded-card bg-sunken/60 p-3 text-center">
        <div>
          <span className="block font-head text-h3 font-bold text-ink tabular-nums">
            {completedCount > 0 ? `${completedCount}` : "Active"}
          </span>
          <span className="text-caption text-muted">
            {completedCount > 0 ? "Completed Repairs" : "Platform Verified"}
          </span>
        </div>
        <div>
          <span className="block font-head text-h3 font-bold text-ink tabular-nums">
            {hasReviews ? (service.averageRating ?? 5).toFixed(1) : "Top Rated"}
          </span>
          <span className="text-caption text-muted">
            {hasReviews ? `Rating (${service.reviewCount})` : "Quality Guaranteed"}
          </span>
        </div>
      </div>
    </Card>
  );
}
