import React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "requested"
  | "accepted"
  | "in-progress"
  | "completed"
  | "rejected"
  | "cancelled"
  | "unpaid"
  | "paid"
  | "pending"
  | "approved"
  | "customer"
  | "technician"
  | "admin"
  | "default";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant | string;
}

export function Badge({ variant = "default", className, children, ...props }: BadgeProps) {
  const normalizedVariant = variant.toLowerCase().replace(/\s+/g, "-");

  const variantStyles: Record<string, string> = {
    requested:
      "bg-[var(--info)]/10 text-[var(--info)] border border-[var(--info)]/20",
    accepted:
      "bg-[var(--info)]/15 text-[var(--info)] border border-[var(--info)]/25",
    "in-progress":
      "bg-[var(--warning)]/10 text-[var(--warning)] border border-[var(--warning)]/20",
    completed:
      "bg-[var(--success)]/10 text-[var(--success)] border border-[var(--success)]/20",
    rejected:
      "bg-[var(--danger)]/10 text-[var(--danger)] border border-[var(--danger)]/20",
    cancelled:
      "bg-[var(--danger)]/10 text-[var(--danger)] border border-[var(--danger)]/20",
    unpaid:
      "bg-[var(--warning)]/10 text-[var(--warning)] border border-[var(--warning)]/20",
    paid:
      "bg-[var(--success)]/10 text-[var(--success)] border border-[var(--success)]/20",
    pending:
      "bg-[var(--warning)]/10 text-[var(--warning)] border border-[var(--warning)]/20",
    approved:
      "bg-[var(--success)]/10 text-[var(--success)] border border-[var(--success)]/20",
    customer:
      "bg-[var(--secondary-surface)] text-[var(--text-primary)] border border-[var(--border)]",
    technician:
      "bg-[var(--primary-subtle)] text-[var(--primary)] border border-[var(--primary)]/20",
    admin:
      "bg-[#17251F] text-white dark:bg-[#EFF2ED] dark:text-[#17251F] border border-transparent",
    default:
      "bg-[var(--secondary-surface)] text-[var(--text-secondary)] border border-[var(--border)]",
  };

  const style = variantStyles[normalizedVariant] || variantStyles.default;

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium tracking-tight select-none tabular-nums",
        style,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
