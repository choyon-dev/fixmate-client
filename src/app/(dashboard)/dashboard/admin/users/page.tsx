"use client";

import React, { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import {
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
  Search,
  Shield,
  User as UserIcon,
  Users,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ChangeUserRoleModal } from "@/components/admin/ChangeUserRoleModal";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { RoleBadge } from "@/components/ui/Badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";
import { EmptyState } from "@/components/ui/EmptyState";
import { api, type User, type ApiResponse } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export default function ManageUsersPage() {
  const { user: currentAdmin } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [roleModalUser, setRoleModalUser] = useState<User | null>(null);

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      params.set("page", String(page));
      params.set("limit", "10");
      if (searchQuery.trim()) {
        params.set("search", searchQuery.trim());
      }

      const res = await api.get<
        ApiResponse<{
          users: User[];
          total: number;
          totalPages: number;
          currentPage: number;
        }>
      >(`/admin/users?${params.toString()}`);

      setUsers(res.users || []);
      setTotalPages(res.totalPages || 1);
      setTotalCount(res.total || res.users?.length || 0);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to load platform users";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, [page, searchQuery]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleRoleUpdated = (updatedUser: User) => {
    setUsers((prev) =>
      prev.map((u) => (u._id === updatedUser._id ? { ...u, role: updatedUser.role } : u))
    );
  };

  return (
    <div className="flex flex-col gap-6 w-full pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-head text-h2 sm:text-h1 font-bold text-ink tracking-tight">
            User Directory & Access Control
          </h1>
          <p className="text-body text-muted mt-1">
            Manage platform members, assign roles, and monitor customer and technician accounts.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-small font-semibold text-ink">Registered Accounts:</span>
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
        <div className="w-full overflow-hidden rounded-card border-2 border-line bg-surface">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User Profile</TableHead>
                <TableHead>System Role</TableHead>
                <TableHead>Contact Info</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Member Since</TableHead>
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
                      <RoleBadge role={targetUser.role} />
                    </TableCell>

                    <TableCell>
                      <span className="text-small font-mono text-ink">
                        {targetUser.phone || "Not provided"}
                      </span>
                    </TableCell>

                    <TableCell>
                      <span className="text-small text-muted truncate max-w-[180px] block">
                        {targetUser.area || "General Area"}
                      </span>
                    </TableCell>

                    <TableCell className="text-small text-muted whitespace-nowrap">
                      {formatDate(targetUser.createdAt)}
                    </TableCell>

                    <TableCell className="text-right">
                      {isSelf ? (
                        <span className="text-caption text-muted italic font-medium px-2 py-1">
                          Current Admin
                        </span>
                      ) : (
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          leftIcon={<Shield className="size-3.5" />}
                          onClick={() => setRoleModalUser(targetUser)}
                        >
                          Change Role
                        </Button>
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
