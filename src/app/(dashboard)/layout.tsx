"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Skeleton } from "@/components/ui/Skeleton";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      router.replace(`/sign-in?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    if (pathname.startsWith("/dashboard/customer") && user.role !== "customer") {
      const target =
        user.role === "admin" ? "/dashboard/admin" : "/dashboard/technician";
      router.replace(target);
      return;
    }

    if (pathname.startsWith("/dashboard/technician") && user.role !== "technician") {
      const target =
        user.role === "admin" ? "/dashboard/admin" : "/dashboard/customer";
      router.replace(target);
      return;
    }

    if (pathname.startsWith("/dashboard/admin") && user.role !== "admin") {
      const target =
        user.role === "technician" ? "/dashboard/technician" : "/dashboard/customer";
      router.replace(target);
      return;
    }
  }, [user, isLoading, router, pathname]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-canvas p-6 flex flex-col gap-6 max-w-[1500px] mx-auto">
        <div className="flex items-center justify-between pb-4 border-b border-line">
          <Skeleton className="h-9 w-48 rounded-control" />
          <Skeleton className="h-9 w-24 rounded-control" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Skeleton className="h-32 rounded-card" />
          <Skeleton className="h-32 rounded-card" />
          <Skeleton className="h-32 rounded-card" />
          <Skeleton className="h-32 rounded-card" />
        </div>
        <Skeleton className="h-96 rounded-card" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return <DashboardShell>{children}</DashboardShell>;
}
