import React from "react";
import Link from "next/link";
import { BadgeCheck, MapPin } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { ChipLink } from "@/components/ui/Chip";
import { AvailabilitySummary } from "@/components/patterns/AvailabilitySummary";
import { areaHref, categoryHref } from "@/lib/catalog";
import { CategoryIcon } from "@/lib/icons";
import { formatDate, formatPrice } from "@/lib/utils";
import type { TechnicianPublicProfile } from "@/lib/api";

function Fact({ value, label, hint }: { value: string; label: string; hint?: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-card border border-line bg-surface px-4 py-3">
      <dt className="text-caption text-muted">{label}</dt>
      <dd className="font-head text-h3 font-bold tabular-nums text-ink">{value}</dd>
      {hint && <dd className="text-caption text-muted">{hint}</dd>}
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

export function TechnicianHeader({
  technician,
  weekdays,
  actions,
}: {
  technician: TechnicianPublicProfile;
  weekdays: Array<{ value: number; short: string; label: string }>;
  actions?: React.ReactNode;
}) {
  const { stats } = technician;
  return (
    <header className="flex flex-col gap-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <Avatar src={technician.image} name={technician.name} size="xl" className="size-24 text-h2" />
        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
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
            <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-body text-muted">
              <MapPin className="size-4 shrink-0" aria-hidden />
              {technician.areas.map((area, index) => (
                <React.Fragment key={area.value}>
                  <Link href={areaHref(area.value)} className="underline decoration-line-strong underline-offset-4 hover:text-brand">
                    {area.label}
                  </Link>
                  {index < technician.areas.length - 1 && <span aria-hidden>·</span>}
                </React.Fragment>
              ))}
            </p>
          )}
          <p className="text-small text-muted">
            On FixMate since {formatDate(technician.memberSince)}
            {stats.lastActiveAt ? ` · Last active ${formatDate(stats.lastActiveAt)}` : ""}
          </p>
        </div>
        {actions && <div className="flex shrink-0 flex-wrap gap-2 sm:self-start">{actions}</div>}
      </div>

      {technician.bio && <p className="max-w-[65ch] text-body leading-relaxed text-ink/90">{technician.bio}</p>}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <dl className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
          <Fact label="Completed jobs" value={String(stats.completedJobs)} />
          <Fact label="Rating" value={stats.reviewCount > 0 ? `${stats.averageRating.toFixed(1)} of 5` : "No reviews yet"} hint={stats.reviewCount > 0 ? `${stats.reviewCount} reviews` : undefined} />
          <Fact
            label="Accepts requests"
            value={stats.acceptanceRate === null ? "No requests yet" : `${stats.acceptanceRate}%`}
            hint={stats.decidedRequests ? `of ${stats.decidedRequests} answered` : undefined}
          />
          <Fact label="Usually accepts in" value={responseText(stats.responseHours)} />
          <Fact label="Jobs in progress" value={String(stats.activeJobs)} />
          <Fact label="Repeat customers" value={String(stats.repeatCustomers)} />
          <Fact label="Services listed" value={String(stats.activeServices)} />
          <Fact
            label="Starting prices"
            value={stats.priceRange ? (stats.priceRange.min === stats.priceRange.max ? formatPrice(stats.priceRange.min) : `${formatPrice(stats.priceRange.min)}–${formatPrice(stats.priceRange.max)}`) : "None listed"}
          />
        </dl>
        <section aria-labelledby="working-hours" className="flex flex-col gap-3 rounded-card border border-line bg-surface p-4">
          <h2 id="working-hours" className="text-small font-semibold text-ink">
            Working hours
          </h2>
          <AvailabilitySummary availability={technician.availability} weekdays={weekdays} size="compact" />
        </section>
      </div>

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
    </header>
  );
}
