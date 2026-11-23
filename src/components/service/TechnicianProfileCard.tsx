import React from "react";
import { BadgeCheck, MapPin } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { Service } from "@/lib/api";
import { technicianHref } from "@/lib/catalog";
import { AvailabilitySummary } from "@/components/patterns/AvailabilitySummary";

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <span className="block font-head text-h3 font-bold tabular-nums text-ink">{value}</span>
      <span className="text-caption text-muted">{label}</span>
    </div>
  );
}

export function TechnicianProfileCard({ service, weekdays }: { service: Service; weekdays?: Array<{ value: number; short: string; label: string }> }) {
  const tech = service.technician;
  const name = tech?.name || service.technicianName || "Technician";
  const area = tech?.area || service.serviceArea;
  const completed = tech?.completedJobs ?? 0;
  const reviewCount = tech?.reviewCount ?? 0;

  return (
    <Card className="gap-4 rounded-[20px] p-5">
      <div className="flex items-start gap-3.5">
        <Avatar src={tech?.image} name={name} size="lg" />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h2 className="truncate font-head text-h3 font-bold text-ink">{name}</h2>
            {tech?.verified && (
              <Badge tone="brand" size="sm" icon={BadgeCheck}>
                Verified
              </Badge>
            )}
          </div>
          {area && (
            <p className="flex items-center gap-1 text-small text-muted">
              <MapPin className="size-3.5 shrink-0" aria-hidden />
              <span className="truncate">{area}</span>
            </p>
          )}
        </div>
      </div>

      {tech?.bio && <p className="border-t border-line pt-3.5 text-small leading-relaxed text-muted">{tech.bio}</p>}

      <div className="grid grid-cols-2 gap-2 rounded-card bg-sunken/60 p-3 text-center">
        <Stat value={String(completed)} label={completed === 1 ? "Completed job" : "Completed jobs"} />
        <Stat
          value={reviewCount > 0 ? (tech?.averageRating ?? 0).toFixed(1) : "New"}
          label={reviewCount > 0 ? `${reviewCount} ${reviewCount === 1 ? "review" : "reviews"}` : "No reviews yet"}
        />
      </div>

      {tech?.availability && weekdays && (
        <div className="flex flex-col gap-2 border-t border-line pt-3.5">
          <span className="text-caption font-semibold text-muted">Working hours</span>
          <AvailabilitySummary availability={tech.availability} weekdays={weekdays} size="compact" />
        </div>
      )}

      {tech?.slug && (
        <ButtonLink href={technicianHref(tech.slug)} variant="secondary" size="sm" fullWidth>
          View profile
        </ButtonLink>
      )}
    </Card>
  );
}
