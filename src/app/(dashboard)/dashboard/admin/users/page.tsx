"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight, Search, Shield, Users, BadgeCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ChangeUserRoleModal } from "@/components/admin/ChangeUserRoleModal";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { Input } from "@/components/ui/Input";
import { PageHeader } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { Badge, RoleBadge } from "@/components/ui/Badge";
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
import { api, type User, type ApiResponse } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export default function ManageUsersPage() {
  const { user: currentAdmin } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [roleModalUser, setRoleModalUser] = useState<User | null>(null);
  const [verifyingId, setVerifyingId] = useState<string | null>(null);

  const toggleVerification = async (target: User) => {
    const verified = target.verification?.status !== "verified";
    setVerifyingId(target._id);
    try {
      const res = await api.patch<ApiResponse<{ user: Pick<User, "verification"> }>>(`/admin/users/${target._id}/verification`, { verified });
      const verification = (res.user as Pick<User, "verification"> | undefined)?.verification;
      setUsers((prev) => prev.map((item) => (item._id === target._id ? { ...item, verification } : item)));
      toast.success(verified ? `${target.name} is now verified` : `Verification removed for ${target.name}`);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Could not update verification");
    } finally {
      setVerifyingId(null);
    }
  };

  const debouncedSearch = useDebouncedValue(searchQuery, 300);
  const { isLoading } = useRemoteLoad([page, debouncedSearch], async (isCurrent) => {
    try {
      const params = new URLSearchParams();
      params.set("page", String(page));
      if (debouncedSearch.trim()) {
        params.set("search", debouncedSearch.trim());
      }

      const res = await api.get<
        ApiResponse<{
          users: User[];
          total: number;
          totalPages: number;
          currentPage: number;
        }>
      >(`/admin/users?${params.toString()}`);

      if (!isCurrent()) return;

      setUsers(res.users || []);
      setTotalPages(res.totalPages || 1);
      setTotalCount(res.total || res.users?.length || 0);
    } catch (err: unknown) {
      if (!isCurrent()) return;
      const message =
        err instanceof Error ? err.message : "Failed to load platform users";
      toast.error(message);
    }
  });

  const handleRoleUpdated = (updatedUser: User) => {
    setUsers((prev) =>
      prev.map((u) => (u._id === updatedUser._id ? { ...u, role: updatedUser.role } : u))
    );
  };

  return (
    <div className="flex flex-col gap-6 w-full pb-10">
      <PageHeader
        size="compact"
        title="Users"
        description="Look up accounts and change roles."
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-small font-semibold text-ink">Registered accounts:</span>
          <span className="text-caption font-mono px-2 py-0.5 rounded-full bg-sunken text-ink font-semibold">
            {totalCount}
          </span>
        </div>

        <div className="w-full sm:w-72">
          <Input
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name, email, or role..."
            leadingIcon={<Search className="size-4" />}
          />
        </div>
      </div>

      {isLoading ? (
        <TableSkeleton rows={6} />
      ) : users.length === 0 ? (
        <EmptyState
          icon={<Users className="size-6 text-brand" />}
          title={
            searchQuery
              ? "No accounts match your search"
              : "No registered accounts found"
          }
          description={
            searchQuery
              ? `No users match "${searchQuery}". Check the query or clear filters.`
              : "Registered customers, technicians, and administrators will appear in this directory."
          }
        />
      ) : (
        <div className="w-full overflow-hidden rounded-card border border-line bg-surface">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User profile</TableHead>
                <TableHead>System role</TableHead>
                <TableHead>Contact info</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Member since</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((targetUser) => {
                const isSelf = targetUser.email === currentAdmin?.email;
                return (
                  <TableRow key={targetUser._id}>
                    <TableCell>
                      <div className="flex items-center gap-3 max-w-[260px]">
                        <Avatar
                          src={targetUser.image}
                          name={targetUser.name}
                          size="md"
                        />
                        <div className="flex flex-col min-w-0">
                          <span className="font-semibold text-ink truncate">
                            {targetUser.name}
                          </span>
                          <span className="text-caption text-muted font-mono truncate">
                            {targetUser.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <RoleBadge role={targetUser.role} />
                        {targetUser.role === "technician" && targetUser.verification?.status === "verified" && (
                          <Badge tone="brand" size="sm" icon={BadgeCheck}>
                            Verified
                          </Badge>
                        )}
                      </div>
                    </TableCell>

                    <TableCell>
                      <span className="text-small font-mono text-ink">
                        {targetUser.phone || "Not provided"}
                      </span>
                    </TableCell>

                    <TableCell>
                      <span className="text-small text-muted truncate max-w-[180px] block">
                        {targetUser.area || "Not provided"}
                      </span>
                    </TableCell>

                    <TableCell className="text-small text-muted whitespace-nowrap">
                      {formatDate(targetUser.createdAt)}
                    </TableCell>

                    <TableCell className="text-right">
                      {isSelf ? (
                        <span className="text-caption text-muted italic font-medium px-2 py-1">
                          Current admin
                        </span>
                      ) : (
                        <div className="flex flex-wrap justify-end gap-2">
                          {targetUser.role === "technician" && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              leftIcon={<BadgeCheck className="size-3.5" />}
                              isLoading={verifyingId === targetUser._id}
                              onClick={() => toggleVerification(targetUser)}
                            >
                              {targetUser.verification?.status === "verified" ? "Remove verification" : "Verify"}
                            </Button>
                          )}
                          <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            leftIcon={<Shield className="size-3.5" />}
                            onClick={() => setRoleModalUser(targetUser)}
                          >
                            Change role
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-line px-5 py-3 text-small">
              <span className="text-muted">
                Page {page} of {totalPages}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  leftIcon={<ChevronLeft className="size-4" />}
                >
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                  rightIcon={<ChevronRight className="size-4" />}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      <ChangeUserRoleModal
        isOpen={!!roleModalUser}
        onClose={() => setRoleModalUser(null)}
        user={roleModalUser}
        currentAdminEmail={currentAdmin?.email}
        onSuccess={handleRoleUpdated}
      />
    </div>
  );
}
