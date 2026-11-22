"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Skeleton } from "@/components/ui/Skeleton";

export default function DashboardIndexPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      router.replace("/sign-in");
      return;
    }

    const target =
      user.role === "admin"
        ? "/dashboard/admin"
        : user.role === "technician"
        ? "/dashboard/technician"
        : "/dashboard/customer";

    router.replace(target);
  }, [user, isLoading, router]);

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full py-12">
      <Skeleton className="h-8 w-64 rounded-control" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Skeleton className="h-32 rounded-card" />
        <Skeleton className="h-32 rounded-card" />
        <Skeleton className="h-32 rounded-card" />
      </div>
    </div>
  );
}
