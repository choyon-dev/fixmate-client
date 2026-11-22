import { Skeleton } from "@/components/ui/Skeleton";

export default function ProfileLoading() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-48 rounded-control" />
        <Skeleton className="h-4 w-80 rounded-control" />
      </div>

      <div className="flex flex-col gap-6 rounded-card border-2 border-line bg-surface p-6">
        <div className="flex items-center gap-5">
          <Skeleton className="size-20 rounded-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-6 w-48 rounded-control" />
            <Skeleton className="h-4 w-32 rounded-control" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-line">
          <Skeleton className="h-10 rounded-control" />
          <Skeleton className="h-10 rounded-control" />
          <Skeleton className="h-10 rounded-control" />
          <Skeleton className="h-10 rounded-control" />
        </div>

        <Skeleton className="h-24 rounded-control" />
        <Skeleton className="h-10 w-36 rounded-control" />
      </div>
    </div>
  );
}
