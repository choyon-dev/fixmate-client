import React from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function pageWindow(page: number, totalPages: number): (number | "gap")[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1);
  const pages = new Set([1, totalPages, page - 1, page, page + 1]);
  const sorted = [...pages].filter((value) => value >= 1 && value <= totalPages).sort((a, b) => a - b);
  const result: (number | "gap")[] = [];
  sorted.forEach((value, index) => {
    if (index > 0 && value - sorted[index - 1] > 1) result.push("gap");
    result.push(value);
  });
  return result;
}

const itemStyles = "grid size-10.5 place-items-center rounded-full text-small font-semibold tabular-nums transition-colors duration-150";

function PageItem({
  page,
  current,
  disabled,
  label,
  children,
  hrefFor,
  onPageChange,
}: {
  page: number;
  current?: boolean;
  disabled?: boolean;
  label: string;
  children: React.ReactNode;
  hrefFor?: (page: number) => string;
  onPageChange?: (page: number) => void;
}) {
  const classes = cn(
    itemStyles,
    current ? "bg-brand text-on-brand" : "text-muted hover:bg-sunken hover:text-ink",
    disabled && "pointer-events-none opacity-40"
  );

  if (disabled) {
    return (
      <span aria-hidden className={classes}>
        {children}
      </span>
    );
  }

  if (hrefFor) {
    return (
      <Link href={hrefFor(page)} aria-label={label} aria-current={current ? "page" : undefined} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" aria-label={label} aria-current={current ? "page" : undefined} onClick={() => onPageChange?.(page)} className={classes}>
      {children}
    </button>
  );
}

export function Pagination({
  page,
  totalPages,
  hrefFor,
  onPageChange,
  className,
}: {
  page: number;
  totalPages: number;
  hrefFor?: (page: number) => string;
  onPageChange?: (page: number) => void;
  className?: string;
}) {
  if (totalPages <= 1) return null;
  const shared = { hrefFor, onPageChange };

  return (
    <nav aria-label="Pages" className={cn("flex items-center gap-1.5", className)}>
      <PageItem page={page - 1} disabled={page <= 1} label="Previous page" {...shared}>
        <ChevronLeft aria-hidden className="size-4.5" />
      </PageItem>
      {pageWindow(page, totalPages).map((item, index) =>
        item === "gap" ? (
          <span key={`gap-${index}`} aria-hidden className="grid size-10.5 place-items-center text-muted">
            …
          </span>
        ) : (
          <PageItem key={item} page={item} current={item === page} label={`Page ${item}`} {...shared}>
            {item}
          </PageItem>
        )
      )}
      <PageItem page={page + 1} disabled={page >= totalPages} label="Next page" {...shared}>
        <ChevronRight aria-hidden className="size-4.5" />
      </PageItem>
    </nav>
  );
}
