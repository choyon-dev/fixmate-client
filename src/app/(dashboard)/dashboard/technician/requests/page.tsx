"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import Image from "next/image";
import { toast } from "sonner";
import {
  Ban,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Play,
  Search,
  Star,
  User,
  Wrench,
} from "lucide-react";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { Input } from "@/components/ui/Input";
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
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { CompleteJobModal } from "@/components/technician/CompleteJobModal";
import { RejectJobModal } from "@/components/technician/RejectJobModal";
import { api, type Booking, type ApiResponse } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/utils";

type TabValue = "all" | "requested" | "accepted" | "in-progress" | "completed" | "terminal";

export default function TechnicianRequestsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabValue>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [actionInProgressId, setActionInProgressId] = useState<string | null>(null);

  const [completeModalBooking, setCompleteModalBooking] = useState<Booking | null>(null);
  const [rejectModalBooking, setRejectModalBooking] = useState<Booking | null>(null);

  const loadRequests = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get<ApiResponse<{ bookings: Booking[] }>>(
        "/bookings/technician"
      );
      setBookings(res.bookings || []);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to load technician job requests";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRequests();
  }, [loadRequests]);

  const handleAcceptJob = async (booking: Booking) => {
    setActionInProgressId(booking._id);
    try {
      const res = await api.patch<ApiResponse<{ booking: Booking }>>(
        `/bookings/${booking._id}/status`,
        { status: "accepted" }
      );
      toast.success("Job request accepted.");
      const updated = res.booking || {
        ...booking,
        status: "accepted" as const,
        statusHistory: [
          ...booking.statusHistory,
          {
            status: "accepted" as const,
            changedAt: new Date().toISOString(),
            changedBy: booking.technicianEmail,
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
      toast.success("Job moved to In Progress.");
      const updated = res.booking || {
        ...booking,
        status: "in-progress" as const,
        statusHistory: [
          ...booking.statusHistory,
          {
            status: "in-progress" as const,
            changedAt: new Date().toISOString(),
            changedBy: booking.technicianEmail,
          },
        ],
      };
      setBookings((prev) =>
        prev.map((b) => (b._id === booking._id ? updated : b))
      );
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to start repair";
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

  const requestedCount = useMemo(
    () => bookings.filter((b) => b.status === "requested").length,
    [bookings]
  );
  const acceptedCount = useMemo(
    () => bookings.filter((b) => b.status === "accepted").length,
    [bookings]
  );
  const inProgressCount = useMemo(
    () => bookings.filter((b) => b.status === "in-progress").length,
    [bookings]
  );
  const completedCount = useMemo(
    () => bookings.filter((b) => b.status === "completed").length,
    [bookings]
  );
  const terminalCount = useMemo(
    () => bookings.filter((b) => ["rejected", "cancelled"].includes(b.status)).length,
    [bookings]
  );

  const tabItems: TabItem[] = useMemo(
    () => [
      { value: "all", label: "All Requests", count: bookings.length },
      { value: "requested", label: "Requested", count: requestedCount },
      { value: "accepted", label: "Accepted", count: acceptedCount },
      { value: "in-progress", label: "In Progress", count: inProgressCount },
      { value: "completed", label: "Completed", count: completedCount },
      { value: "terminal", label: "Declined", count: terminalCount },
    ],
    [bookings.length, requestedCount, acceptedCount, inProgressCount, completedCount, terminalCount]
  );

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      if (activeTab === "requested" && booking.status !== "requested") return false;
      if (activeTab === "accepted" && booking.status !== "accepted") return false;
      if (activeTab === "in-progress" && booking.status !== "in-progress") return false;
      if (activeTab === "completed" && booking.status !== "completed") return false;
      if (activeTab === "terminal" && !["rejected", "cancelled"].includes(booking.status)) return false;

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchCustomer = booking.customerName?.toLowerCase().includes(query);
        const matchPhone = booking.customerPhone?.toLowerCase().includes(query);
        const matchService = booking.serviceTitle?.toLowerCase().includes(query);
        const matchAddress = booking.address?.toLowerCase().includes(query);
        if (!matchCustomer && !matchPhone && !matchService && !matchAddress) {
          return false;
        }
      }

      return true;
    });
  }, [bookings, activeTab, searchQuery]);

  return (
    <div className="flex flex-col gap-6 w-full pb-10">
      <div>
        <h1 className="font-head text-h2 sm:text-h1 font-bold text-ink tracking-tight">
          Job Requests & Orders
        </h1>
        <p className="text-body text-muted mt-1">
          Review customer repair requests, schedule appointments, and advance service status.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <Tabs
          items={tabItems}
          value={activeTab}
          onValueChange={(val) => setActiveTab(val as TabValue)}
          label="Job request status categories"
          idPrefix="tech-requests"
        />

        <div className="w-full lg:w-72">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by customer, phone, or service..."
            leadingIcon={<Search className="size-4" />}
          />
        </div>
      </div>

      {isLoading ? (
        <TableSkeleton rows={5} />
      ) : filteredBookings.length === 0 ? (
        <EmptyState
          icon={<Clock className="size-6 text-brand" />}
          title={
            searchQuery
              ? "No matching requests found"
              : activeTab === "all"
              ? "No job requests in queue"
              : `No ${activeTab} job requests`
          }
          description={
            searchQuery
              ? `No requests match "${searchQuery}". Check the query or filter.`
              : "When customers request services from your listings, they will appear here for review."
          }
        />
      ) : (
        <div className="w-full overflow-hidden rounded-card border-2 border-line bg-surface">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service & Issue</TableHead>
                <TableHead>Customer Info</TableHead>
                <TableHead>Service Address</TableHead>
                <TableHead>Scheduled Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBookings.map((booking) => {
                const amount = booking.finalAmount ?? booking.basePrice;
                return (
                  <TableRow key={booking._id}>
                    <TableCell>
                      <div className="flex flex-col gap-1 max-w-[260px]">
                        <span className="font-semibold text-ink truncate">
                          {booking.serviceTitle}
                        </span>
                        <p className="text-caption text-muted line-clamp-2">
                          "{booking.problemDescription}"
                        </p>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-small font-medium text-ink">
                          {booking.customerName}
                        </span>
                        <a
                          href={`tel:${booking.customerPhone}`}
                          className="text-caption font-mono text-brand hover:underline inline-flex items-center gap-1"
                        >
                          <Phone className="size-3" />
                          <span>{booking.customerPhone}</span>
                        </a>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-start gap-1 max-w-[200px] text-small text-muted">
                        <MapPin className="size-3.5 text-muted shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{booking.address}</span>
                      </div>
                    </TableCell>

                    <TableCell className="text-small text-muted whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="size-3.5 text-brand shrink-0" />
                        <span>{formatDate(booking.preferredDate)}</span>
                      </div>
                    </TableCell>

                    <TableCell className="font-semibold text-ink tabular-nums whitespace-nowrap">
                      {formatPrice(amount)}
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <StatusBadge status={booking.status as JobStatus} size="sm" />
                        {booking.status === "completed" && (
                          <Badge
                            tone={booking.paymentStatus === "paid" ? "done" : "neutral"}
                            size="sm"
                          >
                            {booking.paymentStatus === "paid" ? "Paid" : "Unpaid"}
                          </Badge>
                        )}
                      </div>
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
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
                            onClick={() => setCompleteModalBooking(booking)}
                          >
                            Complete Job
                          </Button>
                        )}

                        {booking.status === "completed" && booking.paymentStatus === "paid" && (
                          <div className="flex flex-col items-end gap-0.5">
                            {booking.review ? (
                              <div
                                className="inline-flex items-center gap-1 text-yellow bg-sunken px-2 py-0.5 rounded text-caption font-semibold"
                                title={booking.review.comment}
                              >
                                <Star className="size-3 fill-current" />
                                <span>{booking.review.rating}.0</span>
                              </div>
                            ) : (
                              <span className="text-caption text-muted">Awaiting Review</span>
                            )}
                          </div>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      <CompleteJobModal
        isOpen={!!completeModalBooking}
        onClose={() => setCompleteModalBooking(null)}
        booking={completeModalBooking}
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
