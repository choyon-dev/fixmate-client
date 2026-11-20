"use client";

import React, { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { StatusBadge, type JobStatus } from "@/components/ui/Badge";
import { StatusTrack } from "@/components/repair/StatusTrack";
import { usePrefersReducedMotion } from "@/lib/useMediaQuery";
import { cn, formatPrice } from "@/lib/utils";

const pipeline: { status: JobStatus; label: string }[] = [
  { status: "requested", label: "Requested" },
  { status: "accepted", label: "Accepted" },
  { status: "in-progress", label: "In progress" },
  { status: "completed", label: "Completed" },
  { status: "paid", label: "Paid" },
];

export interface JobTicketData {
  ticketNumber: string;
  device: string;
  fault: string;
  area: string;
  technicianName: string;
  amount: number;
}

export function JobTicket({
  ticket,
  startIndex,
  advanceTo,
  caption,
  className,
}: {
  ticket: JobTicketData;
  startIndex: number;
  advanceTo?: number;
  caption?: string;
  className?: string;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [animatedIndex, setAnimatedIndex] = useState(startIndex);

  useEffect(() => {
    if (advanceTo === undefined) return;
    const timer = window.setTimeout(() => setAnimatedIndex(advanceTo), 1400);
    return () => window.clearTimeout(timer);
  }, [advanceTo]);

  const currentIndex = prefersReducedMotion && advanceTo !== undefined ? advanceTo : animatedIndex;
  const current = pipeline[currentIndex];

  return (
    <div className={cn("ticket-shadow", className)}>
      <article
        aria-label={caption ? `${caption}: ${ticket.device}` : ticket.device}
        className="ticket-notched rounded-sheet border border-line bg-sheet"
      >
        <div className="flex flex-col gap-4 p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-caption text-ink-muted">
              {caption && <span>{caption} </span>}
              <span className="font-display font-semibold text-ink tabular-nums">{ticket.ticketNumber}</span>
            </p>
            <span aria-live="polite">
              <StatusBadge key={current.status} status={current.status} className="animate-fade-in" />
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-h3 font-semibold text-ink">{ticket.device}</h3>
            <p className="text-small text-ink-muted">{ticket.fault}</p>
            <p className="flex items-center gap-1.5 text-small text-ink-muted">
              <MapPin aria-hidden className="size-3.5" />
              {ticket.area}
            </p>
          </div>
          <StatusTrack steps={pipeline} currentIndex={currentIndex} />
        </div>
        <div className="flex h-18 items-center justify-between gap-3 border-t border-dashed border-line-strong px-5">
          <div className="flex items-center gap-2.5">
            <Avatar name={ticket.technicianName} size="sm" />
            <div className="flex flex-col">
              <span className="text-caption text-ink-muted">Technician</span>
              <span className="text-small font-semibold text-ink">{ticket.technicianName}</span>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-caption text-ink-muted">Quoted</span>
            <span className="font-display text-h3 font-semibold text-ink tabular-nums">{formatPrice(ticket.amount)}</span>
          </div>
        </div>
      </article>
    </div>
  );
}
