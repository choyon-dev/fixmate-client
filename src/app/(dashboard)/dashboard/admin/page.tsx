"use client";

import React, { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Clock,
  CreditCard,
  DollarSign,
  ShieldCheck,
  Users,
} from "lucide-react";
import { StatMetricCard } from "@/components/dashboard/StatMetricCard";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { PageHeader } from "@/components/ui/Container";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Badge, StatusBadge, type JobStatus } from "@/components/ui/Badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";
import { EmptyState } from "@/components/ui/EmptyState";
import { Alert } from "@/components/ui/Alert";
import { useRemoteLoad } from "@/lib/useRemoteLoad";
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
  openReports?: number;
  verifiedTechnicians?: number;
}

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);

  const { isLoading } = useRemoteLoad([], async (isCurrent) => {
    try {
      const [statsRes, bookingsRes] = await Promise.all([
        api.get<ApiResponse<{ stats: AdminStats }>>("/admin/stats"),
        api.get<ApiResponse<{ bookings: Booking[] }>>("/admin/bookings?limit=5"),
      ]);

      const rawStats = statsRes.stats as unknown as AdminStats;
      if (!isCurrent()) return;
      setStats(rawStats || null);
      setRecentBookings(bookingsRes.bookings || []);
    } catch (err: unknown) {
      if (!isCurrent()) return;
      const message =
        err instanceof Error ? err.message : "Failed to load admin dashboard overview";
      toast.error(message);
    }
  });

  const pendingApprovals = stats?.pendingServices ?? 0;

  return (
    <div className="flex flex-col gap-8 w-full pb-10">
      <PageHeader
        size="compact"
        title="Admin overview"
        description="Users, services and payments at a glance."
        actions={
          <>
            <ButtonLink href="/dashboard/admin/services" variant="primary" size="md" leftIcon={<ShieldCheck className="size-4" />}>
              Review services
            </ButtonLink>
          </>
        }
      />

      {pendingApprovals > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-card border border-status-progress/40 bg-status-progress-fill/40 p-5 text-ink">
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
              Open moderation
            </Button>
          </Link>
        </div>
      )}

      {(stats?.openReports ?? 0) > 0 && (
        <Alert
          tone="warning"
          title={`${stats?.openReports} open ${stats?.openReports === 1 ? "report" : "reports"} need a look`}
          action={
            <ButtonLink href="/dashboard/admin/reports" variant="secondary" size="sm">
              Review reports
            </ButtonLink>
          }
        >
          Customers flagged listings or technicians. The reporter hears back when you resolve or dismiss.
        </Alert>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatMetricCard
          label="Total revenue"
          value={formatPrice(stats?.totalRevenue ?? 0)}
          subtext="Processed platform volume"
          icon={DollarSign}
          tone="brand"
          isLoading={isLoading}
        />
        <StatMetricCard
          label="Total users"
          value={stats?.totalUsers ?? 0}
          subtext={`${stats?.totalCustomers ?? 0} customers, ${stats?.totalTechnicians ?? 0} technicians (${stats?.verifiedTechnicians ?? 0} verified)`}
          icon={Users}
          tone="neutral"
          isLoading={isLoading}
        />
        <StatMetricCard
          label="Pending approvals"
          value={stats?.pendingServices ?? 0}
          subtext="Services waiting for review"
          icon={Clock}
          tone={pendingApprovals > 0 ? "progress" : "done"}
          isLoading={isLoading}
        />
        <StatMetricCard
          label="Platform bookings"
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
              Recent platform bookings
            </h2>
            <span className="text-caption text-muted tabular-nums">
              ({recentBookings.length})
            </span>
          </div>

          <Link
            href="/dashboard/admin/bookings"
            className="inline-flex items-center gap-1.5 text-small font-semibold text-brand hover:underline"
          >
            <span>All bookings</span>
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
          <div className="w-full overflow-hidden rounded-card border border-line bg-surface">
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
          className="flex items-center justify-between rounded-card border border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-sunken/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-control bg-brand-soft text-brand">
              <Users className="size-5" />
            </div>
            <div>
              <span className="font-head text-h4 font-bold text-ink block">
                Manage users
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
          className="flex items-center justify-between rounded-card border border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-sunken/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-control bg-status-progress-fill text-status-progress">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <span className="font-head text-h4 font-bold text-ink block">
                Service approvals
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
          className="flex items-center justify-between rounded-card border border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-sunken/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-control bg-status-accepted-fill text-status-accepted">
              <Calendar className="size-5" />
            </div>
            <div>
              <span className="font-head text-h4 font-bold text-ink block">
                All bookings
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
          className="flex items-center justify-between rounded-card border border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-sunken/40"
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
