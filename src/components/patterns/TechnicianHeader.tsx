import React from "react";
import { BadgeCheck, MapPin } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { ChipLink } from "@/components/ui/Chip";
import { categoryHref } from "@/lib/catalog";
import { CategoryIcon } from "@/lib/icons";
import { formatDate } from "@/lib/utils";
import type { TechnicianPublicProfile } from "@/lib/api";

function Fact({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-card border border-line bg-surface px-4 py-3">
      <dt className="text-caption text-muted">{label}</dt>
      <dd className="font-head text-h3 font-bold tabular-nums text-ink">{value}</dd>
    </div>
  );
}

function responseText(hours: number | null) {
  if (hours === null) return "Not enough jobs yet";
  if (hours < 1) return "Under an hour";
  if (hours < 24) return `About ${Math.round(hours)} ${Math.round(hours) === 1 ? "hour" : "hours"}`;
  const days = Math.round(hours / 24);
  return `About ${days} ${days === 1 ? "day" : "days"}`;
}

export function TechnicianHeader({ technician }: { technician: TechnicianPublicProfile }) {
  const { stats } = technician;
  return (
    <header className="flex flex-col gap-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <Avatar src={technician.image} name={technician.name} size="xl" className="size-24 text-h2" />
        <div className="flex min-w-0 flex-col gap-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-head text-h1 font-extrabold text-ink">{technician.name}</h1>
            {technician.verified ? (
              <Badge tone="brand" icon={BadgeCheck}>
                Verified {technician.verifiedAt ? formatDate(technician.verifiedAt) : ""}
              </Badge>
            ) : (
              <Badge tone="neutral">Not verified yet</Badge>
            )}
          </div>
          {technician.areas.length > 0 && (
            <p className="flex items-center gap-1.5 text-body text-muted">
              <MapPin className="size-4 shrink-0" aria-hidden />
              {technician.areas.map((area) => area.label).join(", ")}
            </p>
          )}
          <p className="text-small text-muted">On FixMate since {formatDate(technician.memberSince)}</p>
        </div>
      </div>

      {technician.bio && <p className="max-w-[65ch] text-body leading-relaxed text-ink/90">{technician.bio}</p>}

      {technician.categories.length > 0 && (
        <ul aria-label="Repairs offered" className="flex flex-wrap gap-2">
          {technician.categories.map((category) => (
            <li key={category.value}>
              <ChipLink href={categoryHref(category.slug)} icon={<CategoryIcon name={category.icon} aria-hidden />} outlined>
                {category.label}
              </ChipLink>
            </li>
          ))}
        </ul>
      )}

      <dl className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <Fact label="Completed jobs" value={String(stats.completedJobs)} />
        <Fact label="Rating" value={stats.reviewCount > 0 ? `${stats.averageRating.toFixed(1)} of 5` : "No reviews yet"} />
        <Fact label="Reviews" value={String(stats.reviewCount)} />
        <Fact label="Usually accepts in" value={responseText(stats.responseHours)} />
      </dl>
    </header>
  );
}
