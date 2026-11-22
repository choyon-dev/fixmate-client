"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { AlertCircle, Shield } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { Avatar } from "@/components/ui/Avatar";
import { api, type User, type ApiResponse } from "@/lib/api";

const ROLE_OPTIONS = [
  { value: "customer", label: "Customer (Browse & Book Repairs)" },
  { value: "technician", label: "Technician (List Services & Accept Jobs)" },
  { value: "admin", label: "Administrator (Platform Moderation & Management)" },
];

interface ChangeUserRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  currentAdminEmail?: string;
  onSuccess: (updatedUser: User) => void;
}

export function ChangeUserRoleModal({
  isOpen,
  onClose,
  user,
  currentAdminEmail,
  onSuccess,
}: ChangeUserRoleModalProps) {
  const [role, setRole] = useState<"customer" | "technician" | "admin">(user?.role ?? "customer");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [syncedUser, setSyncedUser] = useState(user);
  if (user && user !== syncedUser) {
    setSyncedUser(user);
    setRole(user.role);
  }

  if (!user) return null;

  const isSelf = user.email === currentAdminEmail;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSelf) {
      toast.error("Administrators cannot modify their own platform role");
      return;
    }

    if (role === user.role) {
      onClose();
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await api.patch<ApiResponse<{ user: User }>>(
        `/admin/users/${user._id}/role`,
        { role }
      );

      toast.success(`Role for ${user.name} changed to ${role}.`);
      if (res.user) {
        onSuccess(res.user);
      } else {
        onSuccess({ ...user, role });
      }
      onClose();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to change user role";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Change Platform Role"
      description={`Update access privileges for ${user.name}.`}
      maxWidth="md"
      footer={
        <div className="flex w-full flex-col-reverse gap-2 sm:w-auto sm:flex-row">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={handleSubmit}
            isLoading={isSubmitting}
            disabled={isSelf}
            leftIcon={<Shield className="size-4" />}
          >
            Update Role
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 py-2">
        <div className="flex items-center gap-3 rounded-card border-2 border-line bg-sunken/40 p-3.5">
          <Avatar src={user.image} name={user.name} size="md" />
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-ink truncate">{user.name}</span>
            <span className="text-caption text-muted font-mono truncate">{user.email}</span>
          </div>
        </div>

        {isSelf && (
          <div className="flex items-start gap-2.5 rounded-control border border-status-rejected/30 bg-status-rejected-fill/40 p-3 text-status-rejected text-small">
            <AlertCircle className="size-4 shrink-0 mt-0.5" />
            <span>You cannot modify your own administrative role. Have another administrator perform this action if needed.</span>
          </div>
        )}

        <div>
          <Select
            label="Assigned System Role"
            value={role}
            onChange={(e) => setRole(e.target.value as "customer" | "technician" | "admin")}
            options={ROLE_OPTIONS}
            disabled={isSelf}
          />
        </div>
      </form>
    </Modal>
  );
}
