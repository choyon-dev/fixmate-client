"use client";

import React, { useState, useRef } from "react";
import { toast } from "sonner";
import {
  Camera,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Phone,
  Save,
  Shield,
  Upload,
  User as UserIcon,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { PageHeader } from "@/components/ui/Container";
import { Avatar } from "@/components/ui/Avatar";
import { RoleBadge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { AreaPicker } from "@/components/patterns/AreaPicker";
import { AvailabilityEditor, type AvailabilityValue } from "@/components/patterns/AvailabilityEditor";
import { technicianHref } from "@/lib/catalog";
import { api, uploadToImgBB, type User, type ApiResponse } from "@/lib/api";

export default function ProfilePage() {
  const { user, setUser, logout } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("");
  const [serviceAreas, setServiceAreas] = useState<string[]>([]);
  const [availability, setAvailability] = useState<AvailabilityValue>({ days: [], startHour: 9, endHour: 18 });
  const isTechnician = user?.role === "technician";
  const [bio, setBio] = useState("");
  const [image, setImage] = useState("");

  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const [syncedUser, setSyncedUser] = useState<typeof user | null>(null);
  if (user && user !== syncedUser) {
    setSyncedUser(user);
    setName(user.name || "");
    setPhone(user.phone || "");
    setArea(user.area || "");
    setServiceAreas(user.serviceAreas ?? []);
    if (user.availability) {
      setAvailability({ days: user.availability.days.map((day) => day.value), startHour: user.availability.startHour, endHour: user.availability.endHour });
    }
    setBio(user.bio || "");
    setImage(user.image || "");
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image file size must be less than 5MB");
      return;
    }

    setIsUploadingImage(true);
    try {
      const uploadedUrl = await uploadToImgBB(file);
      setImage(uploadedUrl);
      toast.success("Profile photo uploaded to ImgBB successfully");
    } catch {
      const previewUrl = URL.createObjectURL(file);
      setImage(previewUrl);
      toast.success("Photo loaded for profile update");
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }

    if (isTechnician && (availability.days.length === 0 || availability.startHour >= availability.endHour)) {
      toast.error("Pick at least one working day, and a start time before the finish time");
      return;
    }
    if (isTechnician && serviceAreas.length === 0) {
      toast.error("Choose at least one area you cover");
      return;
    }

    setIsSaving(true);
    try {
      const res = await api.patch<ApiResponse<{ user: User }>>(
        "/users/profile",
        {
          name: name.trim(),
          phone: phone.trim(),
          ...(isTechnician ? { serviceAreas, availability } : { area: area.trim() }),
          bio: bio.trim(),
          image: image.trim(),
        }
      );

      if (res.user) {
        setUser(res.user);
        toast.success("Profile updated successfully");
      } else {
        throw new Error("Failed to receive updated profile data");
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to update profile";
      toast.error(message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      toast.success("Logged out successfully");
    } catch {
      toast.error("Failed to log out");
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto w-full pb-10">
      <PageHeader
        size="compact"
        title="Profile"
        description="Your details and account settings."
        actions={
          isTechnician && user?.slug ? (
            <ButtonLink href={technicianHref(user.slug)} variant="secondary">
              View public profile
            </ButtonLink>
          ) : undefined
        }
      />

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="rounded-card border border-line bg-surface p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="relative group">
              <Avatar
                src={image || user?.image}
                name={name || user?.name || "User"}
                size="xl"
                className="size-20 sm:size-24 border-2 border-line text-h2"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploadingImage}
                aria-label="Upload profile photo"
                className="absolute inset-0 flex items-center justify-center rounded-full bg-overlay/50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              >
                <Camera className="size-6" />
              </button>
            </div>

            <div className="flex flex-col gap-1">
              <h2 className="font-head text-h3 font-bold text-ink truncate">
                {name || user?.name}
              </h2>
              <div className="flex items-center gap-2">
                <RoleBadge role={user?.role || "customer"} />
                <span className="text-caption text-muted font-mono truncate">
                  {user?.email}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <Button
              type="button"
              variant="secondary"
              size="sm"
              leftIcon={<Upload className="size-4" />}
              onClick={() => fileInputRef.current?.click()}
              isLoading={isUploadingImage}
              className="w-full sm:w-auto"
            >
              Upload photo
            </Button>
          </div>
        </div>

        <div className="rounded-card border border-line bg-surface p-6 flex flex-col gap-5">
          <h2 className="font-head text-h3 font-semibold text-ink border-b border-line pb-3">
            Personal information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Input
                label="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
                leadingIcon={<UserIcon className="size-4" />}
              />
            </div>

            <div>
              <Input
                label="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 01700000000"
                leadingIcon={<Phone className="size-4" />}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Input
                label="Email (read-only)"
                value={user?.email || ""}
                disabled
                leadingIcon={<Mail className="size-4" />}
                trailingIcon={<Lock className="size-4 text-muted" />}
                helperText="Email address cannot be changed."
              />
            </div>

            <div>
              <Input
                label="Role (read-only)"
                value={user?.role ? user.role.toUpperCase() : "CUSTOMER"}
                disabled
                leadingIcon={<Shield className="size-4" />}
                trailingIcon={<Lock className="size-4 text-muted" />}
                helperText="Assigned upon registration."
              />
            </div>
          </div>

          <div className={isTechnician ? "sm:col-span-2" : undefined}>
            {isTechnician ? (
              <div className="flex flex-col gap-6">
                <AreaPicker
                  label="Areas you cover"
                  value={serviceAreas}
                  onChange={setServiceAreas}
                  helperText="Shown on your public profile and used as the default for new services."
                />
                <AvailabilityEditor value={availability} onChange={setAvailability} />
              </div>
            ) : (
              <Input
                label="Area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. Uttara Sector 7, Dhaka"
                leadingIcon={<MapPin className="size-4" />}
              />
            )}
          </div>

          <div>
            <label
              htmlFor="profile-bio"
              className="block text-small font-medium text-ink mb-1.5"
            >
              Bio / notes
            </label>
            <Textarea
              id="profile-bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Brief bio or personal preferences..."
              rows={3}
            />
          </div>

          <div>
            <Input
              label="Photo link (optional)"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              leadingIcon={<Camera className="size-4" />}
              helperText="Paste a direct image URL or use the upload photo button above."
            />
          </div>

          <div className="flex justify-end pt-3 border-t border-line">
            <Button
              type="submit"
              variant="primary"
              size="md"
              leftIcon={<Save className="size-4" />}
              isLoading={isSaving}
            >
              Save profile changes
            </Button>
          </div>
        </div>
      </form>

      <div className="rounded-card border border-line bg-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-head text-h3 font-semibold text-ink flex items-center gap-2">
            <Shield className="size-5 text-brand" />
            Session & security
          </h2>
          <p className="text-small text-muted max-w-md">
            Sign out of your active session on this device. You will need to enter your password again to access your dashboard.
          </p>
        </div>

        <Button
          type="button"
          variant="danger"
          size="md"
          leftIcon={<LogOut className="size-4" />}
          onClick={handleLogout}
          isLoading={isLoggingOut}
        >
          Sign out
        </Button>
      </div>
    </div>
  );
}
