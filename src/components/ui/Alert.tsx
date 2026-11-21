import React from "react";
import { CircleCheck, CircleX, Info, TriangleAlert, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "@/lib/variants";

const alertVariants = cva("flex gap-3 rounded-card px-4.5 py-4 text-base", {
  variants: {
    tone: {
      info: "bg-status-requested-fill text-status-requested",
      success: "bg-status-done-fill text-status-done",
      warning: "bg-status-progress-fill text-status-progress",
      danger: "bg-status-rejected-fill text-status-rejected",
    },
  },
  defaultVariants: { tone: "info" },
});

const toneIcons: Record<string, LucideIcon> = {
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleX,
};

export interface AlertProps extends VariantProps<typeof alertVariants> {
  title: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function Alert({ tone, title, children, action, className }: AlertProps) {
  const Icon = toneIcons[tone ?? "info"];
  return (
    <div role={tone === "danger" ? "alert" : "status"} className={cn(alertVariants({ tone }), className)}>
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0" />
      <div className="flex flex-1 flex-col gap-0.5">
        <p className="font-semibold">{title}</p>
        {children && <div className="text-ink/85">{children}</div>}
        {action && <div className="mt-2">{action}</div>}
      </div>
    </div>
  );
}
