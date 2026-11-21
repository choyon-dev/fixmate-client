import React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "@/lib/variants";

const skeletonVariants = cva("skeleton-shimmer animate-shimmer bg-sunken", {
  variants: {
    shape: {
      line: "h-4 rounded-full",
      block: "rounded-card",
      circle: "rounded-full",
    },
  },
  defaultVariants: { shape: "block" },
});

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof skeletonVariants> {}

export function Skeleton({ shape, className, ...props }: SkeletonProps) {
  return <div aria-hidden className={cn(skeletonVariants({ shape }), className)} {...props} />;
}
