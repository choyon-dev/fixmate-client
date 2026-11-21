import React from "react";
import {
  Ban,
  BadgeCheck,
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
import { cva, type VariantProps } from "@/lib/variants";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-semibold tabular-nums [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        requested: "bg-status-requested-fill text-status-requested",
        accepted: "bg-status-accepted-fill text-status-accepted",
        progress: "bg-status-progress-fill text-status-progress",
        done: "bg-status-done-fill text-status-done",
        rejected: "bg-status-rejected-fill text-status-rejected",
        neutral: "bg-status-neutral-fill text-status-neutral",
        brand: "bg-brand-soft text-brand",
        new: "bg-yellow-soft text-ink",
        overlay: "bg-overlay text-on-overlay",
      },
      size: {
        sm: "h-6 px-2.5 text-caption [&_svg]:size-3.5",
        md: "h-7 px-3 text-small [&_svg]:size-[15px]",
      },
    },
    defaultVariants: { tone: "neutral", size: "md" },
  }
);

export type BadgeTone = NonNullable<VariantProps<typeof badgeVariants>["tone"]>;

const legacyVariantTones: Record<string, BadgeTone> = {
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
  technician: "brand",
  admin: "accepted",
  default: "neutral",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
  icon?: LucideIcon;
  variant?: string;
}

export function Badge({ tone, size, icon: Icon, variant, className, children, ...props }: BadgeProps) {
  const resolvedTone =
    tone ?? (variant ? legacyVariantTones[variant.toLowerCase().replace(/\s+/g, "-")] : undefined) ?? "neutral";
  return (
    <span className={cn(badgeVariants({ tone: resolvedTone, size }), className)} {...props}>
      {Icon && <Icon aria-hidden strokeWidth={2.25} />}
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
  approved: { label: "Approved", tone: "done", icon: BadgeCheck },
};

export function StatusBadge({
  status,
  size,
  className,
}: {
  status: JobStatus;
  size?: VariantProps<typeof badgeVariants>["size"];
  className?: string;
}) {
  const entry = statusMap[status];
  return (
    <Badge tone={entry.tone} icon={entry.icon} size={size} className={className}>
      {entry.label}
    </Badge>
  );
}

const roleLabels = { customer: "Customer", technician: "Technician", admin: "Admin" } as const;
const roleTones: Record<keyof typeof roleLabels, BadgeTone> = { customer: "neutral", technician: "new", admin: "accepted" };

export function RoleBadge({ role, className }: { role: keyof typeof roleLabels; className?: string }) {
  return (
    <Badge tone={roleTones[role]} size="sm" className={className}>
      {roleLabels[role]}
    </Badge>
  );
}
