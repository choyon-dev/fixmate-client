import React from "react";
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export default function ServiceDetailLoading() {
  return (
    <div className="pb-section pt-6 sm:pt-8 lg:pt-10">
      <Container>
        <div className="mb-6 flex items-center gap-2">
          <Skeleton shape="line" className="h-4 w-16" />
          <Skeleton shape="line" className="h-4 w-4" />
          <Skeleton shape="line" className="h-4 w-20" />
          <Skeleton shape="line" className="h-4 w-4" />
          <Skeleton shape="line" className="h-4 w-32" />
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <div className="flex flex-col gap-8">
            <Skeleton className="aspect-[16/10] w-full rounded-[24px]" />
            <div className="flex flex-col gap-4">
              <div className="flex gap-2">
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
              <Skeleton shape="line" className="h-10 w-4/5" />
              <div className="flex flex-col gap-2 pt-2">
                <Skeleton shape="line" className="h-6 w-36" />
                <Skeleton shape="line" className="h-4 w-full" />
                <Skeleton shape="line" className="h-4 w-full" />
                <Skeleton shape="line" className="h-4 w-3/4" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Skeleton className="h-20 rounded-card" />
              <Skeleton className="h-20 rounded-card" />
              <Skeleton className="h-20 rounded-card" />
              <Skeleton className="h-20 rounded-card" />
            </div>
          </div>

          <aside className="flex flex-col gap-6">
            <Skeleton className="h-64 rounded-[24px]" />
            <Skeleton className="h-48 rounded-[20px]" />
          </aside>
        </div>
      </Container>
    </div>
  );
}
