import { Skeleton } from "@/components/ui/Skeleton";

export default function CustomerDashboardLoading() {
  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-64 rounded-control" />
        <Skeleton className="h-4 w-96 rounded-control" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Skeleton className="h-32 rounded-card" />
        <Skeleton className="h-32 rounded-card" />
        <Skeleton className="h-32 rounded-card" />
        <Skeleton className="h-32 rounded-card" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-48 rounded-control" />
          <Skeleton className="h-8 w-28 rounded-control" />
        </div>
        <Skeleton className="h-72 rounded-card" />
      </div>
    </div>
  );
}
