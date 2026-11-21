import React from "react";
import { cn, formatPrice } from "@/lib/utils";
import { cva, type VariantProps } from "@/lib/variants";

const priceVariants = cva("font-head font-extrabold leading-none tabular-nums", {
  variants: {
    size: {
      sm: "text-h3",
      md: "text-[1.875rem]",
      lg: "text-h2",
    },
    tone: {
      brand: "text-brand",
      ink: "text-ink",
      inverse: "text-on-deep",
    },
  },
  defaultVariants: { size: "md", tone: "brand" },
});

export interface PriceProps extends VariantProps<typeof priceVariants> {
  amount: number;
  label?: string;
  className?: string;
}

export function Price({ amount, label, size, tone, className }: PriceProps) {
  return (
    <p className={cn("flex flex-col", className)}>
      {label && <span className={cn("mb-1 text-caption", tone === "inverse" ? "text-on-deep-muted" : "text-muted")}>{label}</span>}
      <span className={priceVariants({ size, tone })}>{formatPrice(amount)}</span>
    </p>
  );
}
