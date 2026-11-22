import React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "@/lib/variants";

export function Container({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("mx-auto w-full max-w-page px-gutter", className)} {...props}>
      {children}
    </div>
  );
}

const sectionVariants = cva("py-section", {
  variants: {
    tone: {
      default: "",
      sunken: "bg-sunken",
      deep: "bg-deep text-on-deep",
    },
  },
  defaultVariants: { tone: "default" },
});

export interface SectionProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof sectionVariants> {
  containerClassName?: string;
}

export function Section({ tone, className, containerClassName, children, ...props }: SectionProps) {
  return (
    <section
      data-tone={tone === "deep" ? "deep" : undefined}
      className={cn(sectionVariants({ tone }), className)}
      {...props}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

export function SectionHeader({
  title,
  description,
  action,
  id,
  tone = "default",
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  id?: string;
  tone?: "default" | "inverse";
  className?: string;
}) {
  return (
    <div className={cn("mb-8 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="flex max-w-[58ch] flex-col gap-2.5">
        <h2 id={id} className="font-head text-h2 font-bold">
          {title}
        </h2>
        {description && (
          <p className={cn("text-body", tone === "inverse" ? "text-on-deep-muted" : "text-muted")}>{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function PageHeader({
  title,
  description,
  actions,
  size = "default",
  className,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  size?: "default" | "compact";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className={cn("flex max-w-[65ch] flex-col", size === "compact" ? "gap-1" : "gap-2")}>
        <h1 className={cn("font-head font-extrabold text-ink", size === "compact" ? "text-h2 sm:text-h1" : "text-h1")}>{title}</h1>
        {description && <p className="text-body text-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-3">{actions}</div>}
    </div>
  );
}
