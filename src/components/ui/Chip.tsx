"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "@/lib/variants";

export const chipVariants = cva(
  "inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full font-semibold transition-colors duration-150 [&_svg]:shrink-0",
  {
    variants: {
      active: {
        true: "bg-brand text-on-brand",
        false: "text-muted hover:bg-sunken hover:text-ink",
      },
      outlined: {
        true: "border-2",
        false: "",
      },
      size: {
        sm: "h-8 px-3 text-caption [&_svg]:size-4",
        md: "h-9.5 px-3.5 text-small [&_svg]:size-[18px]",
      },
    },
    compoundVariants: [
      { outlined: true, active: false, class: "border-line bg-surface hover:border-line-strong" },
      { outlined: true, active: true, class: "border-brand bg-brand-soft text-brand" },
    ],
    defaultVariants: { active: false, outlined: false, size: "md" },
  }
);

type ChipVariantProps = VariantProps<typeof chipVariants>;

export interface ChipProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">, ChipVariantProps {
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export function Chip({ active, outlined, size, icon, className, children, type = "button", ...props }: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={Boolean(active)}
      className={cn(chipVariants({ active, outlined, size }), className)}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}

export interface ChipLinkProps extends Omit<React.ComponentProps<typeof Link>, "className" | "children">, ChipVariantProps {
  icon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

export function ChipLink({ active, outlined, size, icon, className, children, ...props }: ChipLinkProps) {
  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={cn(chipVariants({ active, outlined, size }), className)}
      {...props}
    >
      {icon}
      {children}
    </Link>
  );
}

export function RemovableChip({
  label,
  removeLabel,
  onRemove,
  className,
}: {
  label: string;
  removeLabel: string;
  onRemove: () => void;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-9 shrink-0 items-center gap-1 rounded-full border-2 border-brand bg-brand-soft pl-3.5 pr-1 text-small font-semibold text-brand",
        className
      )}
    >
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={removeLabel}
        className="grid size-7 place-items-center rounded-full transition-colors hover:bg-brand hover:text-on-brand"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-3.5 fill-none stroke-current" strokeWidth={2.5} strokeLinecap="round">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </span>
  );
}
