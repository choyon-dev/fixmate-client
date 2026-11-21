import React from "react";
import { StatusBadge, type JobStatus } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { cva } from "@/lib/variants";

const numberVariants = cva("grid size-13 place-items-center rounded-2xl font-head text-[1.75rem] font-extrabold", {
  variants: {
    accent: {
      yellow: "bg-yellow-soft text-ink",
      red: "bg-red-soft text-red",
      green: "bg-brand-soft text-brand",
      solid: "bg-brand text-on-brand",
    },
  },
  defaultVariants: { accent: "green" },
});

export type StepAccent = "yellow" | "red" | "green" | "solid";

export function StepCard({
  number,
  title,
  description,
  status,
  accent = "green",
  className,
}: {
  number: number;
  title: string;
  description: string;
  status?: JobStatus;
  accent?: StepAccent;
  className?: string;
}) {
  return (
    <li className={cn("flex flex-col rounded-tile bg-surface p-6", className)}>
      <span aria-hidden className={numberVariants({ accent })}>
        {number}
      </span>
      <h3 className="mt-4.5 font-head text-h3 font-bold text-ink">
        <span className="sr-only">Step {number}: </span>
        {title}
      </h3>
      <p className="mt-1.5 text-base text-muted">{description}</p>
      {status && <StatusBadge status={status} className="mt-4 self-start" />}
    </li>
  );
}
