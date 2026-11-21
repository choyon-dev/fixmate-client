"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, LayoutDashboard, LogOut, UserRound } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { RoleBadge } from "@/components/ui/Badge";
import { dashboardHref } from "@/components/layout/navigation";
import { useDismissableLayer } from "@/lib/useDismissableLayer";
import type { User } from "@/lib/api";
import { cn } from "@/lib/utils";

const itemStyles =
  "flex h-11 w-full items-center gap-3 rounded-control px-3 text-base font-medium text-ink transition-colors hover:bg-sunken [&_svg]:size-[18px] [&_svg]:text-muted";

export function AccountMenu({ user, onSignOut }: { user: User; onSignOut: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);
  const menuRef = useDismissableLayer<HTMLDivElement>({ isOpen, onClose: close });

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={`Account menu for ${user.name}`}
        className={cn("flex h-11 items-center gap-1.5 rounded-full pl-1 pr-2.5 transition-colors hover:bg-sunken", isOpen && "bg-sunken")}
      >
        <Avatar src={user.image} name={user.name} />
        <ChevronDown aria-hidden className={cn("size-4 text-muted transition-transform duration-150", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+10px)] z-50 w-76 animate-rise-in rounded-[20px] bg-surface p-2 shadow-lift ring-2 ring-line"
        >
          <div className="flex items-center gap-3 px-3 pb-3 pt-2">
            <Avatar src={user.image} name={user.name} size="lg" />
            <div className="flex min-w-0 flex-col gap-1">
              <p className="truncate text-base font-semibold text-ink">{user.name}</p>
              <p className="truncate text-caption text-muted">{user.email}</p>
              <RoleBadge role={user.role} className="w-fit" />
            </div>
          </div>
          <div className="my-1 h-0.5 rounded-full bg-line" />
          <Link role="menuitem" href={dashboardHref(user.role)} onClick={close} className={itemStyles}>
            <LayoutDashboard aria-hidden />
            Dashboard
          </Link>
          <Link role="menuitem" href="/dashboard/profile" onClick={close} className={itemStyles}>
            <UserRound aria-hidden />
            Update profile
          </Link>
          <div className="my-1 h-0.5 rounded-full bg-line" />
          <button
            role="menuitem"
            type="button"
            onClick={() => {
              close();
              onSignOut();
            }}
            className={itemStyles}
          >
            <LogOut aria-hidden />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
