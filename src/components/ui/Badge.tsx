import React from "react";
import {
  Ban,
  CircleCheck,
  CircleDashed,
  CircleDot,
  CircleX,
  Clock,
  Handshake,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type BadgeTone =
  | "requested"
  | "accepted"
  | "progress"
  | "done"
  | "rejected"
  | "neutral"
  | "action";

const toneStyles: Record<BadgeTone, string> = {
  requested: "bg-status-requested-fill text-status-requested",
  accepted: "bg-status-accepted-fill text-status-accepted",
  progress: "bg-status-progress-fill text-status-progress",
  done: "bg-status-done-fill text-status-done",
  rejected: "bg-status-rejected-fill text-status-rejected",
  neutral: "bg-status-neutral-fill text-status-neutral",
  action: "bg-action-soft text-action",
};

const variantTones: Record<string, BadgeTone> = {
  requested: "requested",
  accepted: "accepted",
  "in-progress": "progress",
  completed: "done",
  paid: "done",
  approved: "done",
  rejected: "rejected",
  cancelled: "neutral",
  unpaid: "neutral",
  pending: "progress",
  customer: "neutral",
  technician: "action",
  admin: "accepted",
  default: "neutral",
};

export type BadgeVariant = keyof typeof variantTones;

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant | string;
  tone?: BadgeTone;
  icon?: LucideIcon;
}

export function Badge({ variant = "default", tone, icon: Icon, className, children, ...props }: BadgeProps) {
  const resolvedTone = tone ?? variantTones[variant.toLowerCase().replace(/\s+/g, "-")] ?? "neutral";

  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1 rounded-full px-2.5 text-caption font-semibold whitespace-nowrap tabular-nums",
        toneStyles[resolvedTone],
        className
      )}
      {...props}
    >
      {Icon && <Icon aria-hidden className="size-3.5 shrink-0" strokeWidth={2.25} />}
      {children}
    </span>
  );
}

export type JobStatus =
  | "requested"
  | "accepted"
  | "in-progress"
  | "completed"
  | "rejected"
  | "cancelled"
  | "paid"
  | "unpaid"
  | "pending"
  | "approved";

const statusMap: Record<JobStatus, { label: string; tone: BadgeTone; icon: LucideIcon }> = {
  requested: { label: "Requested", tone: "requested", icon: CircleDot },
  accepted: { label: "Accepted", tone: "accepted", icon: Handshake },
  "in-progress": { label: "In progress", tone: "progress", icon: Wrench },
  completed: { label: "Completed", tone: "done", icon: CircleCheck },
  rejected: { label: "Rejected", tone: "rejected", icon: CircleX },
  cancelled: { label: "Cancelled", tone: "neutral", icon: Ban },
  paid: { label: "Paid", tone: "done", icon: CircleCheck },
  unpaid: { label: "Unpaid", tone: "neutral", icon: CircleDashed },
  pending: { label: "Pending review", tone: "progress", icon: Clock },
  approved: { label: "Approved", tone: "done", icon: CircleCheck },
};

export function StatusBadge({ status, className }: { status: JobStatus; className?: string }) {
  const entry = statusMap[status];
  return (
    <Badge tone={entry.tone} icon={entry.icon} className={className}>
      {entry.label}
    </Badge>
  );
}
