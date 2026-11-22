"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { OverviewSkeleton } from "@/components/dashboard/DashboardSkeleton";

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
      <DashboardShell>
        <OverviewSkeleton />
      </DashboardShell>
    );
  }

  if (!user) {
    return null;
  }

  return <DashboardShell>{children}</DashboardShell>;
}
