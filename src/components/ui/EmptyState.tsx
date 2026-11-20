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
        "flex flex-col items-center justify-center rounded-card border border-dashed border-line px-6 py-12 text-center",
        className
      )}
      {...props}
    >
      {icon && <div className="mb-4 flex text-ink-muted [&_svg]:size-8">{icon}</div>}
      <h3 className="text-h3 font-semibold text-ink">{title}</h3>
      <p className="mt-1 max-w-[42ch] text-body text-ink-muted">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
