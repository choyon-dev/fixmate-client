"use client";

import React from "react";
import { X } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { RoleBadge } from "@/components/ui/Badge";
import { ButtonLink, Button, IconButton } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { NavItem } from "@/components/ui/NavItem";
import { dashboardHref, isLinkActive, primaryNav, roleShortcuts, technicianSignUp } from "@/components/layout/navigation";
import { useDismissableLayer } from "@/lib/useDismissableLayer";
import type { User } from "@/lib/api";

export function MobileMenu({
  isOpen,
  onClose,
  pathname,
  user,
  onSignOut,
}: {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
  user: User | null;
  onSignOut: () => void;
}) {
  const panelRef = useDismissableLayer<HTMLDivElement>({ isOpen, onClose, trapFocus: true, lockScroll: true });

  if (!isOpen) return null;

  const links = [...primaryNav, user ? roleShortcuts[user.role] : technicianSignUp];

  return (
    <div className="fixed inset-0 z-60 lg:hidden">
      <div aria-hidden onClick={onClose} className="absolute inset-0 animate-fade-in bg-scrim" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="absolute inset-y-0 right-0 flex w-full max-w-sm animate-slide-in-right flex-col bg-canvas shadow-lift"
      >
        <div className="flex h-17 shrink-0 items-center justify-between border-b-2 border-line px-4">
          <Logo onClick={onClose} size="sm" />
          <IconButton label="Close menu" onClick={onClose} icon={<X aria-hidden />} />
        </div>

        <nav aria-label="Main" className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
          {links.map((link) => (
            <NavItem key={link.href} href={link.href} onClick={onClose} size="lg" active={isLinkActive(pathname, link.href)}>
              {link.label}
            </NavItem>
          ))}
        </nav>

        <div className="flex shrink-0 flex-col gap-3 border-t-2 border-line p-4">
          {user ? (
            <>
              <div className="flex items-center gap-3 pb-1">
                <Avatar src={user.image} name={user.name} size="lg" />
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="truncate text-base font-semibold text-ink">{user.name}</p>
                  <RoleBadge role={user.role} className="w-fit" />
                </div>
              </div>
              <ButtonLink href={dashboardHref(user.role)} onClick={onClose} size="lg" fullWidth>
                Dashboard
              </ButtonLink>
              <div className="grid grid-cols-2 gap-3">
                <ButtonLink href="/dashboard/profile" onClick={onClose} variant="secondary" size="lg">
                  Profile
                </ButtonLink>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => {
                    onClose();
                    onSignOut();
                  }}
                >
                  Sign out
                </Button>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <ButtonLink href="/sign-in" onClick={onClose} variant="secondary" size="lg">
                Sign in
              </ButtonLink>
              <ButtonLink href="/sign-up" onClick={onClose} size="lg">
                Sign up
              </ButtonLink>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
