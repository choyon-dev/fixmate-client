import { Skeleton } from "@/components/ui/Skeleton";

export default function BookingsLoading() {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-48 rounded-control" />
        <Skeleton className="h-4 w-80 rounded-control" />
      </div>

      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-10 w-96 rounded-full" />
        <Skeleton className="h-10 w-64 rounded-control" />
      </div>

      <div className="flex flex-col gap-4">
        <Skeleton className="h-24 rounded-card" />
        <Skeleton className="h-24 rounded-card" />
        <Skeleton className="h-24 rounded-card" />
        <Skeleton className="h-24 rounded-card" />
      </div>
    </div>
  );
}
