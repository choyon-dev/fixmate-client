"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import {
  Ban,
  Check,
  Clock,
  Eye,
  ExternalLink,
  Search,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { ServiceDetailsModal } from "@/components/admin/ServiceDetailsModal";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";
import { EmptyState } from "@/components/ui/EmptyState";
import { api, type Service, type ApiResponse } from "@/lib/api";
import { formatPrice } from "@/lib/utils";

type TabValue = "pending" | "all" | "approved" | "rejected";

export default function AdminServicesModerationPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabValue>("pending");
  const [searchQuery, setSearchQuery] = useState("");
  const [actionInProgressId, setActionInProgressId] = useState<string | null>(null);

  const [detailsModalService, setDetailsModalService] = useState<Service | null>(null);

  const loadServices = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get<ApiResponse<{ services: Service[] }>>(
        "/admin/services"
      );
      setServices(res.services || []);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to load services for moderation";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadServices();
  }, [loadServices]);

  const handleModerate = async (serviceId: string, status: "approved" | "rejected") => {
    setActionInProgressId(serviceId);
    try {
      await api.patch<ApiResponse<{ service: Service }>>(
        `/admin/services/${serviceId}/approval`,
        { approvalStatus: status }
      );
      toast.success(
        `Service status updated to ${status === "approved" ? "Approved" : "Rejected"}.`
      );
      setServices((prev) =>
        prev.map((s) => (s._id === serviceId ? { ...s, approvalStatus: status } : s))
      );
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to update service status";
      toast.error(message);
    } finally {
      setActionInProgressId(null);
    }
  };

  const handleStatusUpdatedFromModal = (serviceId: string, newStatus: "approved" | "rejected") => {
    setServices((prev) =>
      prev.map((s) => (s._id === serviceId ? { ...s, approvalStatus: newStatus } : s))
    );
  };

  const pendingCount = useMemo(
    () => services.filter((s) => (s.approvalStatus || s.status) === "pending").length,
    [services]
  );
  const approvedCount = useMemo(
    () => services.filter((s) => (s.approvalStatus || s.status) === "approved").length,
    [services]
  );
  const rejectedCount = useMemo(
    () => services.filter((s) => (s.approvalStatus || s.status) === "rejected").length,
    [services]
  );

  const tabItems: TabItem[] = useMemo(
    () => [
      { value: "pending", label: "Pending Review", count: pendingCount },
      { value: "all", label: "All Services", count: services.length },
      { value: "approved", label: "Approved", count: approvedCount },
      { value: "rejected", label: "Rejected", count: rejectedCount },
    ],
    [pendingCount, services.length, approvedCount, rejectedCount]
  );

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const status = service.approvalStatus || service.status || "pending";
      if (activeTab === "pending" && status !== "pending") return false;
      if (activeTab === "approved" && status !== "approved") return false;
      if (activeTab === "rejected" && status !== "rejected") return false;

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchTitle = service.title?.toLowerCase().includes(query);
        const matchCategory = service.category?.toLowerCase().includes(query);
        const matchTech = service.technicianName?.toLowerCase().includes(query);
        const matchEmail = service.technicianEmail?.toLowerCase().includes(query);
        if (!matchTitle && !matchCategory && !matchTech && !matchEmail) {
          return false;
        }
      }

      return true;
    });
  }, [services, activeTab, searchQuery]);

  return (
    <div className="flex flex-col gap-6 w-full pb-10">
      <div>
        <h1 className="font-head text-h2 sm:text-h1 font-bold text-ink tracking-tight">
          Service Approval & Quality Moderation
        </h1>
        <p className="text-body text-muted mt-1">
          Review, approve, or reject repair service listings submitted by platform technicians.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <Tabs
          items={tabItems}
          value={activeTab}
          onValueChange={(val) => setActiveTab(val as TabValue)}
          label="Approval status categories"
          idPrefix="admin-services"
        />

        <div className="w-full lg:w-72">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, tech, or category..."
            leadingIcon={<Search className="size-4" />}
          />
        </div>
      </div>

      {isLoading ? (
        <TableSkeleton rows={5} />
      ) : filteredServices.length === 0 ? (
        <EmptyState
          icon={<ShieldCheck className="size-6 text-brand" />}
          title={
            searchQuery
              ? "No services match your search"
              : activeTab === "pending"
              ? "No pending services to review"
              : `No ${activeTab} services`
          }
          description={
            searchQuery
              ? `No services match "${searchQuery}". Check the query or filter.`
              : activeTab === "pending"
              ? "All technician submissions have been reviewed. Outstanding listings will appear here."
              : "No records found in this category."
          }
        />
      ) : (
        <div className="w-full overflow-hidden rounded-card border-2 border-line bg-surface">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Technician</TableHead>
                <TableHead>Price & Duration</TableHead>
                <TableHead>Service Area</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Moderation Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredServices.map((service) => {
                const approval = service.approvalStatus || service.status || "pending";
                return (
                  <TableRow key={service._id}>
                    <TableCell>
                      <div className="flex items-center gap-3 max-w-[280px]">
                        <div className="relative size-12 rounded-control overflow-hidden border border-line bg-sunken shrink-0">
                          <Image
                            src={service.image || "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"}
                            alt={service.title}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div className="flex flex-col gap-0.5 truncate">
                          <span className="font-semibold text-ink truncate">
                            {service.title}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <Badge tone="brand" size="sm">
                              {service.category}
                            </Badge>
                            <span className="text-caption font-mono text-muted">
                              ID: {service._id.slice(-6).toUpperCase()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-small font-medium text-ink">
                          {service.technicianName}
                        </span>
                        <span className="text-caption text-muted font-mono truncate max-w-[180px]">
                          {service.technicianEmail}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-semibold text-ink tabular-nums">
                          {formatPrice(service.basePrice)}
                        </span>
                        <span className="text-caption text-muted">
                          {service.estimatedDuration || "1 - 2 hours"}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell>
                      <span className="text-small text-muted truncate max-w-[180px] block">
                        {service.serviceArea || "All Areas"}
                      </span>
                    </TableCell>

                    <TableCell>
                      <Badge
                        tone={
                          approval === "approved"
                            ? "done"
                            : approval === "rejected"
                            ? "rejected"
                            : "progress"
                        }
                        size="sm"
                      >
                        {approval === "approved"
                          ? "Approved"
                          : approval === "rejected"
                          ? "Rejected"
                          : "Pending Review"}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          leftIcon={<Eye className="size-3.5" />}
                          onClick={() => setDetailsModalService(service)}
                        >
                          Details
                        </Button>

                        {approval !== "approved" && (
                          <Button
                            type="button"
                            variant="primary"
                            size="sm"
                            leftIcon={<Check className="size-3.5" />}
                            onClick={() => handleModerate(service._id, "approved")}
                            isLoading={actionInProgressId === service._id}
                          >
                            Approve
                          </Button>
                        )}

                        {approval !== "rejected" && (
                          <Button
                            type="button"
                            variant="danger"
                            size="sm"
                            leftIcon={<Ban className="size-3.5" />}
                            onClick={() => handleModerate(service._id, "rejected")}
                            isLoading={actionInProgressId === service._id}
                          >
                            Reject
                          </Button>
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

      <ServiceDetailsModal
        isOpen={!!detailsModalService}
        onClose={() => setDetailsModalService(null)}
        service={detailsModalService}
        onStatusUpdated={handleStatusUpdatedFromModal}
      />
    </div>
  );
}
