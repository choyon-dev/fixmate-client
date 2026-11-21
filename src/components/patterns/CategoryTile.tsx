import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cardVariants } from "@/components/ui/Card";
import { CategoryIcon } from "@/lib/icons";
import { cn, formatPrice } from "@/lib/utils";
import { cva } from "@/lib/variants";

const iconWell = cva("grid size-13 place-items-center rounded-2xl [&_svg]:size-6.5", {
  variants: {
    tone: {
      brand: "bg-brand-soft text-brand",
      red: "bg-red-soft text-red",
      yellow: "bg-yellow-soft text-yellow-ink",
      neutral: "bg-sunken text-ink",
    },
  },
  defaultVariants: { tone: "brand" },
});

const toneCycle = ["brand", "red", "yellow"] as const;

export function categoryTone(index: number) {
  return toneCycle[index % toneCycle.length];
}

export function CategoryTile({
  href,
  label,
  labelBn,
  icon,
  startingPrice,
  tone = "brand",
  className,
}: {
  href: string;
  label: string;
  labelBn?: string;
  icon: string;
  startingPrice: number | null;
  tone?: (typeof toneCycle)[number];
  className?: string;
}) {
  return (
    <Link href={href} className={cn(cardVariants({ variant: "interactive", fullHeight: true }), "gap-4 p-5", className)}>
      <span aria-hidden className={iconWell({ tone })}>
        <CategoryIcon name={icon} strokeWidth={2} />
      </span>
      <span className="flex flex-col">
        <span className="font-head text-[1.3125rem] font-bold leading-tight text-ink">{label}</span>
        {labelBn && (
          <span lang="bn" className="text-small text-muted">
            {labelBn}
          </span>
        )}
      </span>
      <span className="mt-auto text-small font-semibold text-brand tabular-nums">
        {startingPrice === null ? "No services yet" : `From ${formatPrice(startingPrice)}`}
      </span>
    </Link>
  );
}

export function AllServicesTile({ href = "/services", className }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={cn(cardVariants({ variant: "dashed", fullHeight: true }), "group justify-center gap-4 p-5", className)}>
      <span aria-hidden className={iconWell({ tone: "neutral" })}>
        <ArrowRight className="transition-transform duration-150 group-hover:translate-x-0.5" />
      </span>
      <span className="flex flex-col">
        <span className="font-head text-[1.3125rem] font-bold leading-tight text-ink">All services</span>
        <span className="text-small text-muted">Browse everything</span>
      </span>
    </Link>
  );
}

export function CategoryTileSkeleton() {
  return <div aria-hidden className="skeleton-shimmer h-46 animate-shimmer rounded-tile bg-sunken" />;
}
