import React from "react";
import { cn } from "@/lib/utils";

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon, title, description, action, className, ...props }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-tile border-2 border-dashed border-line px-6 py-12 text-center",
        className
      )}
      {...props}
    >
      {icon && (
        <span aria-hidden className="mb-4 grid size-13 place-items-center rounded-2xl bg-brand-soft text-brand [&_svg]:size-6">
          {icon}
        </span>
      )}
      <h3 className="font-head text-h3 font-bold text-ink">{title}</h3>
      <p className="mt-1.5 max-w-[42ch] text-base text-muted">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
