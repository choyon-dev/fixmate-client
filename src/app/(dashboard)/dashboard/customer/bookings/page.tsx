"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import {
  Calendar,
  CreditCard,
  PlusCircle,
  Search,
  Star,
  Wrench,
  Receipt,
} from "lucide-react";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { Input } from "@/components/ui/Input";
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
import { CustomerBookingCard } from "@/components/dashboard/CustomerBookingCard";
import { CancelBookingModal } from "@/components/dashboard/CancelBookingModal";
import { SubmitReviewModal } from "@/components/dashboard/SubmitReviewModal";
import { DownloadInvoiceButton } from "@/components/dashboard/DownloadInvoiceButton";
import { api, type Booking, type BookingReview, type ApiResponse } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/utils";

type TabValue = "all" | "active" | "completed" | "cancelled";

export default function CustomerBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabValue>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [payingBookingId, setPayingBookingId] = useState<string | null>(null);

  const [cancelModalBooking, setCancelModalBooking] = useState<Booking | null>(
    null
  );
  const [reviewModalBooking, setReviewModalBooking] = useState<Booking | null>(
    null
  );

  const loadBookings = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get<ApiResponse<{ bookings: Booking[] }>>(
        "/bookings/my"
      );
      setBookings(res.bookings || []);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to load repair bookings";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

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

  const activeCount = useMemo(
    () =>
      bookings.filter((b) =>
        ["requested", "accepted", "in-progress"].includes(b.status)
      ).length,
    [bookings]
  );

  const completedCount = useMemo(
    () => bookings.filter((b) => b.status === "completed").length,
    [bookings]
  );

  const cancelledCount = useMemo(
    () =>
      bookings.filter((b) => ["cancelled", "rejected"].includes(b.status))
        .length,
    [bookings]
  );

  const tabItems: TabItem[] = useMemo(
    () => [
      { value: "all", label: "All Bookings", count: bookings.length },
      { value: "active", label: "Active", count: activeCount },
      { value: "completed", label: "Completed", count: completedCount },
      { value: "cancelled", label: "Cancelled", count: cancelledCount },
    ],
    [bookings.length, activeCount, completedCount, cancelledCount]
  );

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      if (activeTab === "active") {
        if (!["requested", "accepted", "in-progress"].includes(booking.status)) {
          return false;
        }
      } else if (activeTab === "completed") {
        if (booking.status !== "completed") {
          return false;
        }
      } else if (activeTab === "cancelled") {
        if (!["cancelled", "rejected"].includes(booking.status)) {
          return false;
        }
      }

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchTitle = booking.serviceTitle?.toLowerCase().includes(query);
        const matchTech = booking.technicianName?.toLowerCase().includes(query);
        const matchCategory = booking.category?.toLowerCase().includes(query);
        const matchId = booking._id?.toLowerCase().includes(query);
        if (!matchTitle && !matchTech && !matchCategory && !matchId) {
          return false;
        }
      }

      return true;
    });
  }, [bookings, activeTab, searchQuery]);

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-head text-h2 sm:text-h1 font-bold text-ink tracking-tight">
            My Repair Bookings
          </h1>
          <p className="text-body text-muted mt-1">
            Review service progress, complete checkout, and download official invoices.
          </p>
        </div>

        <Link href="/services">
          <Button
            variant="primary"
            size="md"
            leftIcon={<PlusCircle className="size-4" />}
          >
            New Repair Request
          </Button>
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <Tabs
          items={tabItems}
          value={activeTab}
          onValueChange={(val) => setActiveTab(val as TabValue)}
          label="Booking status categories"
          idPrefix="customer-bookings"
        />

        <div className="w-full lg:w-72">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by device or technician..."
            leadingIcon={<Search className="size-4" />}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col gap-4">
          <Skeleton className="h-24 rounded-card" />
          <Skeleton className="h-24 rounded-card" />
          <Skeleton className="h-24 rounded-card" />
        </div>
      ) : filteredBookings.length === 0 ? (
        <EmptyState
          icon={<Wrench className="size-6 text-brand" />}
          title={
            searchQuery
              ? "No matching bookings found"
              : activeTab === "all"
              ? "You haven't booked any repairs yet"
              : `No ${activeTab} bookings`
          }
          description={
            searchQuery
              ? `No requests match "${searchQuery}". Try searching with a different keyword.`
              : "Ready to get your appliances or electronics serviced? Our verified technicians are standing by."
          }
          action={
            <Link href="/services">
              <Button variant="primary" leftIcon={<PlusCircle className="size-4" />}>
                Browse Catalog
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
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBookings.map((booking) => {
                  const amount = booking.finalAmount ?? booking.basePrice;
                  return (
                    <TableRow key={booking._id}>
                      <TableCell>
                        <div className="flex items-center gap-3 max-w-[320px]">
                          <div className="relative size-12 rounded-control overflow-hidden border border-line bg-sunken shrink-0">
                            <Image
                              src={booking.serviceImage || "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"}
                              alt={booking.serviceTitle}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          </div>
                          <div className="flex flex-col gap-0.5 truncate">
                            <span className="font-semibold text-ink truncate">
                              {booking.serviceTitle}
                            </span>
                            <div className="flex items-center gap-2">
                              <Badge tone="brand" size="sm">
                                {booking.category}
                              </Badge>
                              <span className="text-caption font-mono text-muted">
                                ID: {booking._id.slice(-6).toUpperCase()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar name={booking.technicianName} size="sm" />
                          <div className="flex flex-col">
                            <span className="text-small font-medium text-ink truncate">
                              {booking.technicianName}
                            </span>
                            <span className="text-caption text-muted truncate">
                              {booking.technicianEmail}
                            </span>
                          </div>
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
                        <StatusBadge
                          status={booking.status as JobStatus}
                          size="sm"
                        />
                      </TableCell>
                      <TableCell>
                        <Badge
                          tone={
                            booking.paymentStatus === "paid" ? "done" : "neutral"
                          }
                          size="sm"
                        >
                          {booking.paymentStatus === "paid" ? "Paid" : "Unpaid"}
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
                              Cancel Request
                            </Button>
                          )}

                          {booking.status === "completed" &&
                            booking.paymentStatus === "unpaid" && (
                              <Button
                                type="button"
                                variant="primary"
                                size="sm"
                                leftIcon={<CreditCard className="size-3.5" />}
                                onClick={() => handlePayNow(booking)}
                                isLoading={payingBookingId === booking._id}
                              >
                                Pay Now
                              </Button>
                            )}

                          {booking.paymentStatus === "paid" && (
                            <>
                              <DownloadInvoiceButton
                                bookingId={booking._id}
                                size="sm"
                              />
                              {!booking.review ? (
                                <Button
                                  type="button"
                                  variant="primary"
                                  size="sm"
                                  leftIcon={<Star className="size-3.5" />}
                                  onClick={() => setReviewModalBooking(booking)}
                                >
                                  Review
                                </Button>
                              ) : (
                                <div
                                  className="inline-flex items-center gap-1 text-yellow px-2 py-1 bg-sunken rounded-control text-caption font-semibold"
                                  title={booking.review.comment}
                                >
                                  <Star className="size-3.5 fill-current" />
                                  <span>{booking.review.rating}.0</span>
                                </div>
                              )}
                            </>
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
            {filteredBookings.map((booking) => (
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
