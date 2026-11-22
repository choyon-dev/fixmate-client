"use client";

import React, { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Search,
  Star,
} from "lucide-react";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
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
import { useDebouncedValue } from "@/lib/useDebouncedValue";
import { useRemoteLoad } from "@/lib/useRemoteLoad";
import { api, type Booking, type ApiResponse } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/utils";

type BookingTab = "all" | "requested" | "accepted" | "in_progress" | "completed" | "cancelled";

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activeTab, setActiveTab] = useState<BookingTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const debouncedSearch = useDebouncedValue(searchQuery, 300);
  const { isLoading } = useRemoteLoad([page, activeTab, debouncedSearch], async (isCurrent) => {
    try {
      const params = new URLSearchParams();
      params.set("page", String(page));
      if (activeTab !== "all") {
        params.set("status", activeTab);
      }
      if (debouncedSearch.trim()) {
        params.set("search", debouncedSearch.trim());
      }

      const res = await api.get<
        ApiResponse<{
          bookings: Booking[];
          total: number;
          totalPages: number;
          currentPage: number;
        }>
      >(`/admin/bookings?${params.toString()}`);

      if (!isCurrent()) return;

      setBookings(res.bookings || []);
      setTotalPages(res.totalPages || 1);
      setTotalCount(res.total || 0);
    } catch (err: unknown) {
      if (!isCurrent()) return;
      const message =
        err instanceof Error ? err.message : "Failed to load master bookings ledger";
      toast.error(message);
    }
  });

  const tabs: TabItem[] = [
    { value: "all", label: "All Bookings" },
    { value: "requested", label: "Requested" },
    { value: "accepted", label: "Accepted" },
    { value: "in_progress", label: "In Progress" },
    { value: "completed", label: "Completed" },
    { value: "cancelled", label: "Cancelled" },
  ];

  return (
    <div className="flex flex-col gap-6 w-full pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-head text-h2 sm:text-h1 font-bold text-ink tracking-tight">
            Master Bookings Ledger
          </h1>
          <p className="text-body text-muted mt-1">
            Audit and track repair requests, dispatch status, and fulfillment across the platform.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <Tabs
          items={tabs}
          value={activeTab}
          onValueChange={(val) => {
            setActiveTab(val as BookingTab);
            setPage(1);
          }}
          label="Filter Bookings by Status"
          idPrefix="admin-bookings-tab"
        />

        <div className="w-full lg:w-72">
          <Input
            leadingIcon={<Search className="size-4" />}
            placeholder="Search service, customer, technician..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>

      {isLoading ? (
        <TableSkeleton rows={8} columns={8} />
      ) : bookings.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-8">
          <EmptyState
            icon={<Calendar className="size-6" />}
            title="No Bookings Found"
            description={
              searchQuery
                ? `No bookings match "${searchQuery}". Try adjusting your search term or filter.`
                : "There are currently no repair bookings matching this status criteria."
            }
          />
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Technician</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Review</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.map((booking) => (
                  <TableRow key={booking._id}>
                    <TableCell>
                      <div className="flex flex-col gap-1 max-w-[220px]">
                        <span className="font-medium text-ink truncate text-small">
                          {booking.serviceTitle}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <Badge tone="neutral" size="sm" className="text-[10px] py-0 px-1.5">
                            {booking.category || "General"}
                          </Badge>
                          <Link
                            href={`/services/${booking.serviceId}`}
                            className="text-muted hover:text-brand transition-colors"
                            target="_blank"
                            title="View Public Service"
                          >
                            <ExternalLink className="size-3" />
                          </Link>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-ink text-small">
                          {booking.customerName}
                        </span>
                        <span className="text-caption text-muted truncate max-w-[150px]">
                          {booking.customerEmail}
                        </span>
                        {booking.customerPhone && (
                          <span className="text-caption text-muted">
                            {booking.customerPhone}
                          </span>
                        )}
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-ink text-small">
                          {booking.technicianName}
                        </span>
                        <span className="text-caption text-muted truncate max-w-[150px]">
                          {booking.technicianEmail}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-ink text-small whitespace-nowrap">
                          {formatDate(booking.preferredDate)}
                        </span>
                        <span className="text-caption text-muted whitespace-nowrap">
                          Booked {formatDate(booking.createdAt)}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell>
                      <span className="font-semibold text-ink text-small">
                        {booking.finalAmount
                          ? formatPrice(booking.finalAmount)
                          : "Pending quote"}
                      </span>
                    </TableCell>

                    <TableCell>
                      <StatusBadge status={booking.status as JobStatus} size="sm" />
                    </TableCell>

                    <TableCell>
                      {booking.paymentStatus === "paid" ? (
                        <Badge tone="done" size="sm">
                          Paid
                        </Badge>
                      ) : (
                        <Badge tone="neutral" size="sm">
                          Unpaid
                        </Badge>
                      )}
                    </TableCell>

                    <TableCell>
                      {booking.review ? (
                        <div className="flex items-center gap-1 text-yellow">
                          <Star className="size-3.5 fill-current" />
                          <span className="text-small font-semibold text-ink">
                            {booking.review.rating}
                          </span>
                        </div>
                      ) : (
                        <span className="text-caption text-muted">-</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2 py-1">
            <span className="text-caption text-muted">
              Showing {bookings.length > 0 ? (page - 1) * 10 + 1 : 0} to{" "}
              {Math.min(page * 10, totalCount)} of {totalCount} total bookings
            </span>

            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                leftIcon={<ChevronLeft className="size-4" />}
              >
                Previous
              </Button>
              <span className="text-small font-medium text-ink px-2">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="secondary"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                rightIcon={<ChevronRight className="size-4" />}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
