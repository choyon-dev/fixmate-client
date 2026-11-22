import { Skeleton } from "@/components/ui/Skeleton";

export default function AddServiceLoading() {
  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto w-full">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-48 rounded-control" />
        <Skeleton className="h-4 w-80 rounded-control" />
      </div>

      <div className="rounded-card border-2 border-line bg-surface p-6 flex flex-col gap-5">
        <Skeleton className="h-10 rounded-control" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Skeleton className="h-10 rounded-control" />
          <Skeleton className="h-10 rounded-control" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Skeleton className="h-10 rounded-control" />
          <Skeleton className="h-10 rounded-control" />
        </div>
        <Skeleton className="h-10 rounded-control" />
        <Skeleton className="h-28 rounded-control" />
        <Skeleton className="h-24 rounded-control" />
        <Skeleton className="h-10 w-36 rounded-control self-end" />
      </div>
    </div>
  );
}
