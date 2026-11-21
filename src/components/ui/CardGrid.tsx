import React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "@/lib/variants";

const gridVariants = cva("", {
  variants: {
    columns: {
      2: "sm:grid sm:grid-cols-2",
      3: "sm:grid sm:grid-cols-2 lg:grid-cols-3",
      4: "sm:grid sm:grid-cols-2 lg:grid-cols-4",
    },
    mobile: {
      stack: "grid gap-5.5",
      rail: "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 no-scrollbar sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0",
    },
  },
  defaultVariants: { columns: 3, mobile: "stack" },
});

const itemVariants = cva("", {
  variants: {
    mobile: {
      stack: "",
      rail: "w-[84%] shrink-0 snap-start sm:w-auto",
    },
  },
  defaultVariants: { mobile: "stack" },
});

export interface CardGridProps<T> extends VariantProps<typeof gridVariants> {
  items: T[];
  getKey: (item: T, index: number) => React.Key;
  renderItem: (item: T, index: number) => React.ReactNode;
  label?: string;
  busy?: boolean;
  className?: string;
}

export function CardGrid<T>({ items, getKey, renderItem, columns, mobile, label, busy, className }: CardGridProps<T>) {
  return (
    <ul
      aria-label={label}
      aria-busy={busy || undefined}
      className={cn(gridVariants({ columns, mobile }), "sm:gap-5.5 lg:gap-6.5", className)}
    >
      {items.map((item, index) => (
        <li key={getKey(item, index)} className={itemVariants({ mobile })}>
          {renderItem(item, index)}
        </li>
      ))}
    </ul>
  );
}
