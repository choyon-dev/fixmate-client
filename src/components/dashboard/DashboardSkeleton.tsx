import React from "react";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";

export function StatCardSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between rounded-card border-2 border-line bg-surface p-5",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-4 w-28 rounded-full" />
        <Skeleton className="size-10 rounded-control shrink-0" />
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <Skeleton className="h-8 w-24 rounded-full" />
        <Skeleton className="h-3 w-36 rounded-full" />
      </div>
    </div>
  );
}

export function TableSkeleton({
  rows = 4,
  columns = 6,
  className,
}: {
  rows?: number;
  columns?: number;
  className?: string;
}) {
  return (
    <div className={cn("w-full overflow-hidden rounded-card border-2 border-line bg-surface", className)}>
      <div className="border-b border-line bg-sunken/60 px-5 py-3.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6 w-full">
          {[...Array(columns)].map((_, i) => (
            <Skeleton
              key={i}
              className={cn(
                "h-4 rounded-full",
                i === 0 ? "w-36" : i === 1 ? "w-28" : i === 2 ? "w-24" : "w-20",
                i >= 3 && "hidden sm:block",
                i >= 5 && "hidden md:block"
              )}
            />
          ))}
        </div>
      </div>

      <div className="divide-y divide-line">
        {[...Array(rows)].map((_, r) => (
          <div
            key={r}
            className="flex items-center justify-between gap-4 px-5 py-4"
          >
            <div className="flex items-center gap-3 min-w-[240px]">
              <Skeleton className="size-11 rounded-control shrink-0" />
              <div className="flex flex-col gap-1.5 flex-1">
                <Skeleton className="h-4 w-44 rounded-full" />
                <Skeleton className="h-3 w-24 rounded-full" />
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 min-w-[140px]">
              <Skeleton className="size-7 rounded-full shrink-0" />
              <div className="flex flex-col gap-1">
                <Skeleton className="h-3.5 w-24 rounded-full" />
                <Skeleton className="h-2.5 w-16 rounded-full" />
              </div>
            </div>

            <Skeleton className="hidden md:block h-4 w-24 rounded-full" />
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-8 w-24 rounded-control" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function OverviewSkeleton() {
  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-9 w-64 rounded-control" />
          <Skeleton className="h-4 w-96 max-w-full rounded-full" />
        </div>
        <Skeleton className="h-10 w-36 rounded-control shrink-0" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-44 rounded-full" />
          <Skeleton className="h-4 w-20 rounded-full" />
        </div>
        <TableSkeleton rows={4} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="rounded-card border-2 border-line bg-surface p-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-control" />
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-24 rounded-full" />
              <Skeleton className="h-3 w-36 rounded-full" />
            </div>
          </div>
          <Skeleton className="size-4 rounded-full" />
        </div>
        <div className="rounded-card border-2 border-line bg-surface p-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-control" />
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-24 rounded-full" />
              <Skeleton className="h-3 w-36 rounded-full" />
            </div>
          </div>
          <Skeleton className="size-4 rounded-full" />
        </div>
        <div className="rounded-card border-2 border-line bg-surface p-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-control" />
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-24 rounded-full" />
              <Skeleton className="h-3 w-36 rounded-full" />
            </div>
          </div>
          <Skeleton className="size-4 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function BookingsSkeleton() {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-9 w-56 rounded-control" />
          <Skeleton className="h-4 w-96 max-w-full rounded-full" />
        </div>
        <Skeleton className="h-10 w-44 rounded-control shrink-0" />
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2 p-1 bg-sunken rounded-full overflow-hidden w-fit">
          <Skeleton className="h-8 w-28 rounded-full" />
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-8 w-28 rounded-full" />
          <Skeleton className="h-8 w-24 rounded-full" />
        </div>

        <Skeleton className="h-10 w-full lg:w-72 rounded-control" />
      </div>

      <TableSkeleton rows={5} />
    </div>
  );
}

export function PaymentsSkeleton() {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-9 w-64 rounded-control" />
          <Skeleton className="h-4 w-96 max-w-full rounded-full" />
        </div>
        <Skeleton className="h-10 w-36 rounded-control shrink-0" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <Skeleton className="h-6 w-48 rounded-full" />
        <Skeleton className="h-10 w-full sm:w-72 rounded-control" />
      </div>

      <TableSkeleton rows={4} />
    </div>
  );
}
