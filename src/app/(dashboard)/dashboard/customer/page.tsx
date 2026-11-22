"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  CalendarCheck,
  Clock,
  CheckCircle2,
  DollarSign,
  PlusCircle,
  Receipt,
  ArrowRight,
  Wrench,
  CreditCard,
  Star,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { StatMetricCard } from "@/components/dashboard/StatMetricCard";
import { CancelBookingModal } from "@/components/dashboard/CancelBookingModal";
import { SubmitReviewModal } from "@/components/dashboard/SubmitReviewModal";
import { CustomerBookingCard } from "@/components/dashboard/CustomerBookingCard";
import { DownloadInvoiceButton } from "@/components/dashboard/DownloadInvoiceButton";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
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
import { Skeleton } from "@/components/ui/Skeleton";
import {
  api,
  type Booking,
  type Payment,
  type BookingReview,
  type ApiResponse,
} from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/utils";

export default function CustomerDashboardOverview() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [payingBookingId, setPayingBookingId] = useState<string | null>(null);

  const [cancelModalBooking, setCancelModalBooking] = useState<Booking | null>(
    null
  );
  const [reviewModalBooking, setReviewModalBooking] = useState<Booking | null>(
    null
  );

  const loadDashboardData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [bookingsRes, paymentsRes] = await Promise.all([
        api.get<ApiResponse<{ bookings: Booking[] }>>("/bookings/my"),
        api.get<ApiResponse<{ payments: Payment[] }>>("/payments/my"),
      ]);

      setBookings(bookingsRes.bookings || []);
      setPayments(paymentsRes.payments || []);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to load dashboard data";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const handleBookingCancelled = (updatedBooking: Booking) => {
    setBookings((prev) =>
      prev.map((b) => (b._id === updatedBooking._id ? updatedBooking : b))
    );
  };

  const handleReviewSubmitted = (review: BookingReview) => {
    if (!reviewModalBooking) return;
    setBookings((prev) =>
      prev.map((b) =>
        b._id === reviewModalBooking._id ? { ...b, review } : b
      )
    );
  };

  const handlePayNow = async (booking: Booking) => {
    setPayingBookingId(booking._id);
    try {
      const res = await api.post<ApiResponse<{ url: string }>>(
        "/payments/create-checkout-session",
        { bookingId: booking._id }
      );
      if (res.url) {
        window.location.href = res.url;
      } else {
        throw new Error("Checkout URL was not received");
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to initiate payment";
      toast.error(message);
      setPayingBookingId(null);
    }
  };

  const totalRequests = bookings.length;
  const activeJobs = bookings.filter((b) =>
    ["requested", "accepted", "in-progress"].includes(b.status)
  ).length;
  const completedJobs = bookings.filter((b) => b.status === "completed").length;
  const totalSpent = payments.reduce((sum, p) => sum + (p.amount || 0), 0);

  const recentBookings = bookings.slice(0, 4);

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-head text-h2 sm:text-h1 font-bold text-ink tracking-tight">
            Welcome back, {user?.name?.split(" ")[0] || "Customer"}
          </h1>
          <p className="text-body text-muted mt-1">
            Track and manage your device repairs, appointments, and payments.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/services">
            <Button
              variant="primary"
              size="md"
              leftIcon={<PlusCircle className="size-4" />}
            >
              Request Repair
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatMetricCard
          label="Total Requests"
          value={isLoading ? "-" : totalRequests}
          subtext="All repair submissions"
          icon={CalendarCheck}
          tone="neutral"
        />
        <StatMetricCard
          label="Active Jobs"
          value={isLoading ? "-" : activeJobs}
          subtext="Under diagnosis & repair"
          icon={Clock}
          tone="progress"
        />
        <StatMetricCard
          label="Completed Jobs"
          value={isLoading ? "-" : completedJobs}
          subtext="Successfully serviced"
          icon={CheckCircle2}
          tone="done"
        />
        <StatMetricCard
          label="Total Spent"
          value={isLoading ? "-" : formatPrice(totalSpent)}
          subtext="Verified payments"
          icon={DollarSign}
          tone="brand"
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="font-head text-h3 font-bold text-ink">
              Recent Repair Bookings
            </h2>
            <span className="text-caption text-muted tabular-nums">
              ({bookings.length})
            </span>
          </div>

          {bookings.length > 0 && (
            <Link
              href="/dashboard/customer/bookings"
              className="inline-flex items-center gap-1.5 text-small font-semibold text-brand hover:underline"
            >
              <span>View All</span>
              <ArrowRight className="size-4" />
            </Link>
          )}
        </div>

        {isLoading ? (
          <div className="flex flex-col gap-3">
            <Skeleton className="h-20 rounded-card" />
            <Skeleton className="h-20 rounded-card" />
            <Skeleton className="h-20 rounded-card" />
          </div>
        ) : bookings.length === 0 ? (
          <EmptyState
            icon={<Wrench className="size-6 text-brand" />}
            title="No repair requests yet"
            description="You haven't requested any repair services yet. Explore our verified technicians and catalog to get started."
            action={
              <Link href="/services">
                <Button variant="primary" leftIcon={<PlusCircle className="size-4" />}>
                  Browse Services
                </Button>
              </Link>
            }
          />
        ) : (
          <>
            <div className="hidden lg:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Service</TableHead>
                    <TableHead>Technician</TableHead>
                    <TableHead>Preferred Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentBookings.map((booking) => {
                    const amount = booking.finalAmount ?? booking.basePrice;
                    return (
                      <TableRow key={booking._id}>
                        <TableCell>
                          <div className="flex flex-col gap-0.5 max-w-[280px]">
                            <span className="font-semibold text-ink truncate">
                              {booking.serviceTitle}
                            </span>
                            <span className="text-caption text-muted">
                              {booking.category}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar name={booking.technicianName} size="sm" />
                            <span className="text-small text-ink truncate">
                              {booking.technicianName}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-small text-muted whitespace-nowrap">
                          {formatDate(booking.preferredDate)}
                        </TableCell>
                        <TableCell className="font-semibold text-ink tabular-nums whitespace-nowrap">
                          {formatPrice(amount)}
                        </TableCell>
                        <TableCell>
                          <StatusBadge
                            status={booking.status as JobStatus}
                            size="sm"
                          />
                        </TableCell>
                        <TableCell>
                          <Badge
                            tone={
                              booking.paymentStatus === "paid"
                                ? "done"
                                : "neutral"
                            }
                            size="sm"
                          >
                            {booking.paymentStatus === "paid"
                              ? "Paid"
                              : "Unpaid"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="inline-flex items-center justify-end gap-2">
                            {booking.status === "requested" && (
                              <Button
                                type="button"
                                variant="danger"
                                size="sm"
                                onClick={() => setCancelModalBooking(booking)}
                              >
                                Cancel
                              </Button>
                            )}

                            {booking.status === "completed" &&
                              booking.paymentStatus === "unpaid" && (
                                <Button
                                  type="button"
                                  variant="primary"
                                  size="sm"
                                  leftIcon={
                                    <CreditCard className="size-3.5" />
                                  }
                                  onClick={() => handlePayNow(booking)}
                                  isLoading={payingBookingId === booking._id}
                                >
                                  Pay Now
                                </Button>
                              )}

                            {booking.paymentStatus === "paid" && (
                              <DownloadInvoiceButton
                                bookingId={booking._id}
                                size="sm"
                              />
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:hidden">
              {recentBookings.map((booking) => (
                <CustomerBookingCard
                  key={booking._id}
                  booking={booking}
                  onOpenCancel={(b) => setCancelModalBooking(b)}
                  onOpenReview={(b) => setReviewModalBooking(b)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <Link
          href="/services"
          className="flex items-center justify-between rounded-card border-2 border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-sunken/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-control bg-brand-soft text-brand">
              <PlusCircle className="size-5" />
            </div>
            <div>
              <span className="font-head text-h4 font-bold text-ink block">
                Book Repair
              </span>
              <span className="text-caption text-muted">
                Explore services and hire technicians
              </span>
            </div>
          </div>
          <ArrowRight className="size-4 text-muted" />
        </Link>

        <Link
          href="/dashboard/customer/bookings"
          className="flex items-center justify-between rounded-card border-2 border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-sunken/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-control bg-status-accepted-fill text-status-accepted">
              <CalendarCheck className="size-5" />
            </div>
            <div>
              <span className="font-head text-h4 font-bold text-ink block">
                My Bookings
              </span>
              <span className="text-caption text-muted">
                Track full repair progress & history
              </span>
            </div>
          </div>
          <ArrowRight className="size-4 text-muted" />
        </Link>

        <Link
          href="/dashboard/customer/payments"
          className="flex items-center justify-between rounded-card border-2 border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-sunken/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-control bg-status-done-fill text-status-done">
              <Receipt className="size-5" />
            </div>
            <div>
              <span className="font-head text-h4 font-bold text-ink block">
                Payments
              </span>
              <span className="text-caption text-muted">
                Receipts, transactions and invoices
              </span>
            </div>
          </div>
          <ArrowRight className="size-4 text-muted" />
        </Link>
      </div>

      <CancelBookingModal
        isOpen={!!cancelModalBooking}
        onClose={() => setCancelModalBooking(null)}
        booking={cancelModalBooking}
        onSuccess={handleBookingCancelled}
      />

      <SubmitReviewModal
        isOpen={!!reviewModalBooking}
        onClose={() => setReviewModalBooking(null)}
        booking={reviewModalBooking}
        onSuccess={handleReviewSubmitted}
      />
    </div>
  );
}
