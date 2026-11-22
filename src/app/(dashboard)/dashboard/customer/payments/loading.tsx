import { Skeleton } from "@/components/ui/Skeleton";

export default function PaymentsLoading() {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-48 rounded-control" />
        <Skeleton className="h-4 w-80 rounded-control" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Skeleton className="h-28 rounded-card" />
        <Skeleton className="h-28 rounded-card" />
        <Skeleton className="h-28 rounded-card" />
      </div>

      <Skeleton className="h-72 rounded-card" />
    </div>
  );
}
