"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  Play,
  PlusCircle,
  Wrench,
  Ban,
  Check,
  ClipboardList,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { StatMetricCard } from "@/components/dashboard/StatMetricCard";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { CompleteJobModal } from "@/components/technician/CompleteJobModal";
import { RejectJobModal } from "@/components/technician/RejectJobModal";
import { Button } from "@/components/ui/Button";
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
import {
  api,
  type Booking,
  type Service,
  type ApiResponse,
} from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/utils";

export default function TechnicianOverviewPage() {
  const { user } = useAuth();
  const [services, setServices] = useState<Service[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [activeJobModalBooking, setActiveJobModalBooking] = useState<Booking | null>(
    null
  );
  const [rejectModalBooking, setRejectModalBooking] = useState<Booking | null>(
    null
  );
  const [actionInProgressId, setActionInProgressId] = useState<string | null>(
    null
  );

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [servicesRes, bookingsRes] = await Promise.all([
        api.get<ApiResponse<{ services: Service[] }>>("/services/my"),
        api.get<ApiResponse<{ bookings: Booking[] }>>("/bookings/technician"),
      ]);
      setServices(servicesRes.services || []);
      setBookings(bookingsRes.bookings || []);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to load technician overview";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAcceptJob = async (booking: Booking) => {
    setActionInProgressId(booking._id);
    try {
      const res = await api.patch<ApiResponse<{ booking: Booking }>>(
        `/bookings/${booking._id}/status`,
        { status: "accepted" }
      );
      toast.success("Job request accepted. Marked as scheduled.");
      const updated = res.booking || {
        ...booking,
        status: "accepted" as const,
        statusHistory: [
          ...booking.statusHistory,
          {
            status: "accepted" as const,
            changedAt: new Date().toISOString(),
            changedBy: user?.email || "",
          },
        ],
      };
      setBookings((prev) =>
        prev.map((b) => (b._id === booking._id ? updated : b))
      );
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to accept job request";
      toast.error(message);
    } finally {
      setActionInProgressId(null);
    }
  };

  const handleStartRepair = async (booking: Booking) => {
    setActionInProgressId(booking._id);
    try {
      const res = await api.patch<ApiResponse<{ booking: Booking }>>(
        `/bookings/${booking._id}/status`,
        { status: "in-progress" }
      );
      toast.success("Repair marked as in-progress.");
      const updated = res.booking || {
        ...booking,
        status: "in-progress" as const,
        statusHistory: [
          ...booking.statusHistory,
          {
            status: "in-progress" as const,
            changedAt: new Date().toISOString(),
            changedBy: user?.email || "",
          },
        ],
      };
      setBookings((prev) =>
        prev.map((b) => (b._id === booking._id ? updated : b))
      );
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to update repair status";
      toast.error(message);
    } finally {
      setActionInProgressId(null);
    }
  };

  const handleJobUpdated = (updatedBooking: Booking) => {
    setBookings((prev) =>
      prev.map((b) => (b._id === updatedBooking._id ? updatedBooking : b))
    );
  };

  const totalServices = services.length;
  const pendingRequests = bookings.filter((b) => b.status === "requested").length;
  const activeJobs = bookings.filter((b) =>
    ["accepted", "in-progress"].includes(b.status)
  ).length;
  const totalEarnings = bookings
    .filter((b) => b.paymentStatus === "paid")
    .reduce((sum, b) => sum + (b.finalAmount ?? b.basePrice ?? 0), 0);

  const pendingOrActiveBookings = bookings
    .filter((b) => ["requested", "accepted", "in-progress"].includes(b.status))
    .slice(0, 5);

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-head text-h2 sm:text-h1 font-bold text-ink tracking-tight">
            Technician Workspace
          </h1>
          <p className="text-body text-muted mt-1">
            Welcome back, {user?.name?.split(" ")[0]}. Manage your active repairs and service catalog.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/dashboard/technician/add-service">
            <Button
              variant="primary"
              size="md"
              leftIcon={<PlusCircle className="size-4" />}
            >
              Add New Service
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatMetricCard
          label="Total Services"
          value={totalServices}
          subtext="In your service catalog"
          icon={Wrench}
          tone="neutral"
          isLoading={isLoading}
        />
        <StatMetricCard
          label="Pending Requests"
          value={pendingRequests}
          subtext="Awaiting response"
          icon={Clock}
          tone="progress"
          isLoading={isLoading}
        />
        <StatMetricCard
          label="Active Jobs"
          value={activeJobs}
          subtext="Under diagnosis & repair"
          icon={ClipboardList}
          tone="neutral"
          isLoading={isLoading}
        />
        <StatMetricCard
          label="Total Earnings"
          value={formatPrice(totalEarnings)}
          subtext="From paid jobs"
          icon={DollarSign}
          tone="brand"
          isLoading={isLoading}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="font-head text-h3 font-bold text-ink">
              Actionable Job Requests
            </h2>
            <span className="text-caption text-muted tabular-nums">
              ({pendingOrActiveBookings.length})
            </span>
          </div>

          <Link
            href="/dashboard/technician/requests"
            className="inline-flex items-center gap-1.5 text-small font-semibold text-brand hover:underline"
          >
            <span>All Requests</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {isLoading ? (
          <TableSkeleton rows={4} />
        ) : pendingOrActiveBookings.length === 0 ? (
          <EmptyState
            icon={<CheckCircle2 className="size-6 text-brand" />}
            title="All caught up!"
            description="You have no pending requests or active jobs at this moment. You will be notified when customers submit requests for your services."
            action={
              <Link href="/dashboard/technician/services">
                <Button variant="secondary" leftIcon={<Wrench className="size-4" />}>
                  Manage My Services
                </Button>
              </Link>
            }
          />
        ) : (
          <div className="w-full overflow-hidden rounded-card border-2 border-line bg-surface">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Scheduled Date</TableHead>
                  <TableHead>Quoted</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingOrActiveBookings.map((booking) => (
                  <TableRow key={booking._id}>
                    <TableCell>
                      <div className="flex flex-col gap-0.5 max-w-[260px]">
                        <span className="font-semibold text-ink truncate">
                          {booking.serviceTitle}
                        </span>
                        <span className="text-caption text-muted truncate">
                          {booking.problemDescription}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-small font-medium text-ink">
                          {booking.customerName}
                        </span>
                        <span className="text-caption text-muted font-mono">
                          {booking.customerPhone}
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
                      <div className="inline-flex items-center justify-end gap-2">
                        {booking.status === "requested" && (
                          <>
                            <Button
                              type="button"
                              variant="primary"
                              size="sm"
                              leftIcon={<Check className="size-3.5" />}
                              onClick={() => handleAcceptJob(booking)}
                              isLoading={actionInProgressId === booking._id}
                            >
                              Accept
                            </Button>
                            <Button
                              type="button"
                              variant="danger"
                              size="sm"
                              leftIcon={<Ban className="size-3.5" />}
                              onClick={() => setRejectModalBooking(booking)}
                            >
                              Reject
                            </Button>
                          </>
                        )}

                        {booking.status === "accepted" && (
                          <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            leftIcon={<Play className="size-3.5 text-brand" />}
                            onClick={() => handleStartRepair(booking)}
                            isLoading={actionInProgressId === booking._id}
                          >
                            Start Repair
                          </Button>
                        )}

                        {booking.status === "in-progress" && (
                          <Button
                            type="button"
                            variant="primary"
                            size="sm"
                            leftIcon={<CheckCircle2 className="size-3.5" />}
                            onClick={() => setActiveJobModalBooking(booking)}
                          >
                            Complete Job
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <Link
          href="/dashboard/technician/add-service"
          className="flex items-center justify-between rounded-card border-2 border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-sunken/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-control bg-brand-soft text-brand">
              <PlusCircle className="size-5" />
            </div>
            <div>
              <span className="font-head text-h4 font-bold text-ink block">
                Add Service
              </span>
              <span className="text-caption text-muted">
                List a new repair specialty
              </span>
            </div>
          </div>
          <ArrowRight className="size-4 text-muted" />
        </Link>

        <Link
          href="/dashboard/technician/services"
          className="flex items-center justify-between rounded-card border-2 border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-sunken/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-control bg-status-accepted-fill text-status-accepted">
              <Wrench className="size-5" />
            </div>
            <div>
              <span className="font-head text-h4 font-bold text-ink block">
                My Services
              </span>
              <span className="text-caption text-muted">
                Manage pricing & availability
              </span>
            </div>
          </div>
          <ArrowRight className="size-4 text-muted" />
        </Link>

        <Link
          href="/dashboard/technician/requests"
          className="flex items-center justify-between rounded-card border-2 border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-sunken/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-control bg-status-done-fill text-status-done">
              <ClipboardList className="size-5" />
            </div>
            <div>
              <span className="font-head text-h4 font-bold text-ink block">
                Job Requests
              </span>
              <span className="text-caption text-muted">
                View all past & ongoing jobs
              </span>
            </div>
          </div>
          <ArrowRight className="size-4 text-muted" />
        </Link>
      </div>

      <CompleteJobModal
        isOpen={!!activeJobModalBooking}
        onClose={() => setActiveJobModalBooking(null)}
        booking={activeJobModalBooking}
        onSuccess={handleJobUpdated}
      />

      <RejectJobModal
        isOpen={!!rejectModalBooking}
        onClose={() => setRejectModalBooking(null)}
        booking={rejectModalBooking}
        onSuccess={handleJobUpdated}
      />
    </div>
  );
}
