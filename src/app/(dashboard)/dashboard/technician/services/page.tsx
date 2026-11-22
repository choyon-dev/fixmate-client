"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import {
  Edit3,
  ExternalLink,
  PlusCircle,
  Search,
  Trash2,
  Wrench,
  Power,
} from "lucide-react";
import { EditServiceModal } from "@/components/technician/EditServiceModal";
import { DeleteServiceModal } from "@/components/technician/DeleteServiceModal";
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

export default function TechnicianServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const [editModalService, setEditModalService] = useState<Service | null>(null);
  const [deleteModalService, setDeleteModalService] = useState<Service | null>(null);

  const loadServices = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get<ApiResponse<{ services: Service[] }>>(
        "/services/my"
      );
      setServices(res.services || []);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to load technician services";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadServices();
  }, [loadServices]);

  const handleToggleAvailability = async (service: Service) => {
    setTogglingId(service._id);
    try {
      const res = await api.patch<ApiResponse<{ service: Service }>>(
        `/services/${service._id}/availability`
      );
      const newAvailability = res.service?.isAvailable ?? !service.isAvailable;
      toast.success(
        `Service is now ${newAvailability ? "active and visible" : "paused from accepting requests"}.`
      );
      setServices((prev) =>
        prev.map((s) =>
          s._id === service._id ? { ...s, isAvailable: newAvailability } : s
        )
      );
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to toggle service availability";
      toast.error(message);
    } finally {
      setTogglingId(null);
    }
  };

  const handleServiceUpdated = (updated: Service) => {
    setServices((prev) =>
      prev.map((s) => (s._id === updated._id ? updated : s))
    );
  };

  const handleServiceDeleted = (deletedId: string) => {
    setServices((prev) => prev.filter((s) => s._id !== deletedId));
  };

  const filteredServices = useMemo(() => {
    if (!searchQuery.trim()) return services;
    const query = searchQuery.toLowerCase();
    return services.filter(
      (s) =>
        s.title?.toLowerCase().includes(query) ||
        s.category?.toLowerCase().includes(query) ||
        s.serviceMode?.toLowerCase().includes(query) ||
        s.serviceArea?.toLowerCase().includes(query)
    );
  }, [services, searchQuery]);

  return (
    <div className="flex flex-col gap-6 w-full pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-head text-h2 sm:text-h1 font-bold text-ink tracking-tight">
            My Services Catalog
          </h1>
          <p className="text-body text-muted mt-1">
            Manage your repair service listings, pricing, and live catalog availability.
          </p>
        </div>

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

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-small font-semibold text-ink">Total Listed:</span>
          <span className="text-caption font-mono px-2 py-0.5 rounded-full bg-sunken text-ink font-semibold">
            {services.length}
          </span>
        </div>

        <div className="w-full sm:w-72">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search my services..."
            leadingIcon={<Search className="size-4" />}
          />
        </div>
      </div>

      {isLoading ? (
        <TableSkeleton rows={5} />
      ) : filteredServices.length === 0 ? (
        <EmptyState
          icon={<Wrench className="size-6 text-brand" />}
          title={
            searchQuery
              ? "No services match your search"
              : "No services listed yet"
          }
          description={
            searchQuery
              ? `No service listings match "${searchQuery}".`
              : "Get started by adding your first specialized repair service to the FixMate catalog."
          }
          action={
            <Link href="/dashboard/technician/add-service">
              <Button variant="primary" leftIcon={<PlusCircle className="size-4" />}>
                List a Service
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
                <TableHead>Price & Duration</TableHead>
                <TableHead>Mode & Area</TableHead>
                <TableHead>Approval</TableHead>
                <TableHead>Availability</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredServices.map((service) => {
                const approval = service.approvalStatus || service.status || "pending";
                return (
                  <TableRow key={service._id}>
                    <TableCell>
                      <div className="flex items-center gap-3 max-w-[300px]">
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
                          </div>
                        </div>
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
                      <div className="flex flex-col max-w-[200px]">
                        <span className="text-small font-medium text-ink">
                          {service.serviceMode || "Home Visit"}
                        </span>
                        <span className="text-caption text-muted truncate">
                          {service.serviceArea || "All Areas"}
                        </span>
                      </div>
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

                    <TableCell>
                      <Button
                        type="button"
                        variant={service.isAvailable ? "secondary" : "ghost"}
                        size="sm"
                        leftIcon={
                          <Power
                            className={`size-3.5 ${
                              service.isAvailable ? "text-status-done" : "text-muted"
                            }`}
                          />
                        }
                        onClick={() => handleToggleAvailability(service)}
                        isLoading={togglingId === service._id}
                      >
                        {service.isAvailable ? "Active" : "Paused"}
                      </Button>
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        {service.slug && (
                          <Link href={`/services/${service.slug}`} target="_blank">
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              aria-label="View public page"
                            >
                              <ExternalLink className="size-4" />
                            </Button>
                          </Link>
                        )}

                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          leftIcon={<Edit3 className="size-3.5" />}
                          onClick={() => setEditModalService(service)}
                        >
                          Edit
                        </Button>

                        <Button
                          type="button"
                          variant="danger"
                          size="sm"
                          aria-label="Delete service"
                          onClick={() => setDeleteModalService(service)}
                        >
                          <Trash2 className="size-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      <EditServiceModal
        isOpen={!!editModalService}
        onClose={() => setEditModalService(null)}
        service={editModalService}
        onSuccess={handleServiceUpdated}
      />

      <DeleteServiceModal
        isOpen={!!deleteModalService}
        onClose={() => setDeleteModalService(null)}
        service={deleteModalService}
        onSuccess={handleServiceDeleted}
      />
    </div>
  );
}
