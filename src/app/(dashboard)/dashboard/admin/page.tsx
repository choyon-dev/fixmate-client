"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  DollarSign,
  ShieldAlert,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { StatMetricCard } from "@/components/dashboard/StatMetricCard";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { Button } from "@/components/ui/Button";
import { Badge, StatusBadge, RoleBadge, type JobStatus } from "@/components/ui/Badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";
import { EmptyState } from "@/components/ui/EmptyState";
import { api, type Booking, type ApiResponse } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/utils";

interface AdminStats {
  totalUsers: number;
  totalTechnicians: number;
  totalCustomers: number;
  pendingServices: number;
  totalServices: number;
  totalBookings: number;
  totalRevenue: number;
}

export default function AdminOverviewPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [statsRes, bookingsRes] = await Promise.all([
        api.get<ApiResponse<{ stats: AdminStats }>>("/admin/stats"),
        api.get<ApiResponse<{ bookings: Booking[] }>>("/admin/bookings?limit=5"),
      ]);

      const rawStats = statsRes.stats as unknown as AdminStats;
      setStats(rawStats || null);
      setRecentBookings(bookingsRes.bookings || []);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to load admin dashboard overview";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const pendingApprovals = stats?.pendingServices ?? 0;

  return (
    <div className="flex flex-col gap-8 w-full pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-head text-h2 sm:text-h1 font-bold text-ink tracking-tight">
            System Administration
          </h1>
          <p className="text-body text-muted mt-1">
            Platform-wide operations, user management, and service approval controls.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/dashboard/admin/services">
            <Button
              variant="primary"
              size="md"
              leftIcon={<ShieldCheck className="size-4" />}
            >
              Review Services
            </Button>
          </Link>
        </div>
      </div>

      {pendingApprovals > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-card border-2 border-status-progress/40 bg-status-progress-fill/40 p-5 text-ink">
          <div className="flex items-start gap-3">
            <div className="flex size-9 items-center justify-center rounded-control bg-status-progress-fill text-status-progress shrink-0">
              <AlertTriangle className="size-5" />
            </div>
            <div>
              <h2 className="font-head text-h4 font-bold text-ink">
                {pendingApprovals} Service {pendingApprovals > 1 ? "Listings" : "Listing"} Awaiting Verification
              </h2>
              <p className="text-small text-muted mt-0.5">
                Technicians have submitted new repair services. Review and approve them to make them live on the catalog.
              </p>
            </div>
          </div>

          <Link href="/dashboard/admin/services">
            <Button variant="primary" size="sm" rightIcon={<ArrowRight className="size-4" />}>
              Open Moderation
            </Button>
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatMetricCard
          label="Total Revenue"
          value={formatPrice(stats?.totalRevenue ?? 0)}
          subtext="Processed platform volume"
          icon={DollarSign}
          tone="brand"
          isLoading={isLoading}
        />
        <StatMetricCard
          label="Total Users"
          value={stats?.totalUsers ?? 0}
          subtext={`${stats?.totalCustomers ?? 0} customers, ${stats?.totalTechnicians ?? 0} technicians`}
          icon={Users}
          tone="neutral"
          isLoading={isLoading}
        />
        <StatMetricCard
          label="Pending Approvals"
          value={stats?.pendingServices ?? 0}
          subtext="Unverified service listings"
          icon={Clock}
          tone={pendingApprovals > 0 ? "progress" : "done"}
          isLoading={isLoading}
        />
        <StatMetricCard
          label="Platform Bookings"
          value={stats?.totalBookings ?? 0}
          subtext={`${stats?.totalServices ?? 0} catalog services`}
          icon={Calendar}
          tone="neutral"
          isLoading={isLoading}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="font-head text-h3 font-bold text-ink">
              Recent Platform Bookings
            </h2>
            <span className="text-caption text-muted tabular-nums">
              ({recentBookings.length})
            </span>
          </div>

          <Link
            href="/dashboard/admin/bookings"
            className="inline-flex items-center gap-1.5 text-small font-semibold text-brand hover:underline"
          >
            <span>All Bookings</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {isLoading ? (
          <TableSkeleton rows={4} />
        ) : recentBookings.length === 0 ? (
          <EmptyState
            icon={<Calendar className="size-6 text-brand" />}
            title="No bookings recorded"
            description="Repair requests submitted by customers will be logged in this audit table."
          />
        ) : (
          <div className="w-full overflow-hidden rounded-card border-2 border-line bg-surface">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Technician</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Payment</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentBookings.map((booking) => (
                  <TableRow key={booking._id}>
                    <TableCell>
                      <div className="flex flex-col gap-0.5 max-w-[240px]">
                        <span className="font-semibold text-ink truncate">
                          {booking.serviceTitle}
                        </span>
                        <span className="text-caption text-muted">
                          {booking.category}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-small font-medium text-ink">
                          {booking.customerName}
                        </span>
                        <span className="text-caption text-muted font-mono truncate">
                          {booking.customerEmail}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-small font-medium text-ink">
                          {booking.technicianName}
                        </span>
                        <span className="text-caption text-muted font-mono truncate">
                          {booking.technicianEmail}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-small text-muted whitespace-nowrap">
                      {formatDate(booking.preferredDate)}
                    </TableCell>
                    <TableCell className="font-semibold text-ink tabular-nums whitespace-nowrap">
                      {formatPrice(booking.finalAmount ?? booking.basePrice)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={booking.status as JobStatus} size="sm" />
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge
                        tone={booking.paymentStatus === "paid" ? "done" : "neutral"}
                        size="sm"
                      >
                        {booking.paymentStatus === "paid" ? "Paid" : "Unpaid"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2">
        <Link
          href="/dashboard/admin/users"
          className="flex items-center justify-between rounded-card border-2 border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-sunken/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-control bg-brand-soft text-brand">
              <Users className="size-5" />
            </div>
            <div>
              <span className="font-head text-h4 font-bold text-ink block">
                Manage Users
              </span>
              <span className="text-caption text-muted">
                Role controls & directory
              </span>
            </div>
          </div>
          <ArrowRight className="size-4 text-muted" />
        </Link>

        <Link
          href="/dashboard/admin/services"
          className="flex items-center justify-between rounded-card border-2 border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-sunken/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-control bg-status-progress-fill text-status-progress">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <span className="font-head text-h4 font-bold text-ink block">
                Service Approvals
              </span>
              <span className="text-caption text-muted">
                Approve or reject listings
              </span>
            </div>
          </div>
          <ArrowRight className="size-4 text-muted" />
        </Link>

        <Link
          href="/dashboard/admin/bookings"
          className="flex items-center justify-between rounded-card border-2 border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-sunken/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-control bg-status-accepted-fill text-status-accepted">
              <Calendar className="size-5" />
            </div>
            <div>
              <span className="font-head text-h4 font-bold text-ink block">
                All Bookings
              </span>
              <span className="text-caption text-muted">
                System-wide audit ledger
              </span>
            </div>
          </div>
          <ArrowRight className="size-4 text-muted" />
        </Link>

        <Link
          href="/dashboard/admin/transactions"
          className="flex items-center justify-between rounded-card border-2 border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-sunken/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-control bg-status-done-fill text-status-done">
              <CreditCard className="size-5" />
            </div>
            <div>
              <span className="font-head text-h4 font-bold text-ink block">
                Transactions
              </span>
              <span className="text-caption text-muted">
                Stripe payment records
              </span>
            </div>
          </div>
          <ArrowRight className="size-4 text-muted" />
        </Link>
      </div>
    </div>
  );
}
