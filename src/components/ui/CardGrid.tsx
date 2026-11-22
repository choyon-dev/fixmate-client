import React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "@/lib/variants";

const gridVariants = cva("", {
  variants: {
    columns: {
      2: "@xl:grid-cols-2",
      3: "@xl:grid-cols-2 @3xl:grid-cols-3",
      4: "@xl:grid-cols-2 @3xl:grid-cols-3 @[60rem]:grid-cols-4",
    },
    mobile: {
      stack: "grid gap-5",
      rail: "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 no-scrollbar @xl:mx-0 @xl:grid @xl:gap-5 @xl:overflow-visible @xl:px-0 @xl:pb-0",
    },
  },
  defaultVariants: { columns: 3, mobile: "stack" },
});

const itemVariants = cva("", {
  variants: {
    mobile: {
      stack: "",
      rail: "w-[84%] shrink-0 snap-start @xl:w-auto",
    },
  },
  defaultVariants: { mobile: "stack" },
});

export interface CardGridProps<T> extends VariantProps<typeof gridVariants> {
  items: T[];
  getKey: (item: T, index: number) => React.Key;
  renderItem: (item: T, index: number) => React.ReactNode;
  trailing?: React.ReactNode;
  trailingClassName?: string;
  label?: string;
  busy?: boolean;
  className?: string;
}

export function CardGrid<T>({
  items,
  getKey,
  renderItem,
  trailing,
  trailingClassName,
  columns,
  mobile,
  label,
  busy,
  className,
}: CardGridProps<T>) {
  return (
    <div className={cn("@container", className)}>
      <ul aria-label={label} aria-busy={busy || undefined} className={cn(gridVariants({ columns, mobile }), "@xl:gap-6")}>
        {items.map((item, index) => (
          <li key={getKey(item, index)} className={itemVariants({ mobile })}>
            {renderItem(item, index)}
          </li>
        ))}
        {trailing && <li className={trailingClassName}>{trailing}</li>}
      </ul>
    </div>
  );
}
