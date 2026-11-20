"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, LayoutDashboard, LogOut, Menu, UserRound, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ThemeToggle } from "@/context/ThemeContext";
import { buttonStyles } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Skeleton } from "@/components/ui/Skeleton";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/layout/Wordmark";
import { useDismissableLayer } from "@/lib/useDismissableLayer";
import type { User } from "@/lib/api";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
];

const roleLabels: Record<User["role"], string> = {
  customer: "Customer",
  technician: "Technician",
  admin: "Admin",
};

function dashboardHref(role: User["role"]) {
  return `/dashboard/${role}`;
}

function isLinkActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function useHasScrolled() {
  return useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 8,
    () => false
  );
}

function AccountMenu({ user, onSignOut }: { user: User; onSignOut: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);
  const menuRef = useDismissableLayer<HTMLDivElement>({ isOpen, onClose: close });

  const itemStyles =
    "flex h-11 w-full items-center gap-3 rounded-control px-3 text-small font-medium text-ink transition-colors hover:bg-sunken";

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={`Account menu for ${user.name}`}
        className="flex h-11 items-center gap-1.5 rounded-full pl-1 pr-2 transition-colors hover:bg-sunken"
      >
        <Avatar src={user.image} name={user.name} size="sm" />
        <ChevronDown aria-hidden className={cn("size-4 text-ink-muted transition-transform duration-150", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+8px)] z-50 w-72 animate-rise-in rounded-sheet border border-line bg-sheet p-2 shadow-float"
        >
          <div className="flex items-center gap-3 px-3 pb-3 pt-2">
            <Avatar src={user.image} name={user.name} size="md" />
            <div className="flex min-w-0 flex-col gap-1">
              <p className="truncate text-small font-semibold text-ink">{user.name}</p>
              <p className="truncate text-caption text-ink-muted">{user.email}</p>
              <Badge variant={user.role} className="w-fit">
                {roleLabels[user.role]}
              </Badge>
            </div>
          </div>
          <div className="my-1 h-px bg-line" />
          <Link role="menuitem" href={dashboardHref(user.role)} onClick={close} className={itemStyles}>
            <LayoutDashboard aria-hidden className="size-[18px] text-ink-muted" />
            Dashboard
          </Link>
          <Link role="menuitem" href="/dashboard/profile" onClick={close} className={itemStyles}>
            <UserRound aria-hidden className="size-[18px] text-ink-muted" />
            Update profile
          </Link>
          <div className="my-1 h-px bg-line" />
          <button
            role="menuitem"
            type="button"
            onClick={() => {
              close();
              onSignOut();
            }}
            className={itemStyles}
          >
            <LogOut aria-hidden className="size-[18px] text-ink-muted" />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

function MobilePanel({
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

  return (
    <div className="fixed inset-0 z-60 lg:hidden">
      <div aria-hidden onClick={onClose} className="absolute inset-0 animate-fade-in bg-scrim" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="absolute inset-y-0 right-0 flex w-full max-w-sm animate-slide-in-right flex-col bg-ground shadow-float"
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-4">
          <Wordmark onClick={onClose} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className={buttonStyles({ variant: "icon" })}
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>

        <nav aria-label="Main" className="flex flex-col px-2 py-4">
          {navLinks.map((link) => {
            const active = isLinkActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-14 items-center rounded-control px-3 font-display text-h3 font-semibold transition-colors hover:bg-sunken",
                  active ? "text-action" : "text-ink"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-3 border-t border-line p-4">
          {user ? (
            <>
              <div className="flex items-center gap-3 pb-1">
                <Avatar src={user.image} name={user.name} size="md" />
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="truncate text-small font-semibold text-ink">{user.name}</p>
                  <Badge variant={user.role} className="w-fit">
                    {roleLabels[user.role]}
                  </Badge>
                </div>
              </div>
              <Link href={dashboardHref(user.role)} onClick={onClose} className={buttonStyles({ size: "lg" })}>
                Dashboard
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/dashboard/profile"
                  onClick={onClose}
                  className={buttonStyles({ variant: "secondary", size: "lg" })}
                >
                  Profile
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSignOut();
                  }}
                  className={buttonStyles({ variant: "secondary", size: "lg" })}
                >
                  Sign out
                </button>
              </div>
            </>
          ) : (
            <>
              <Link href="/sign-up" onClick={onClose} className={buttonStyles({ size: "lg" })}>
                Sign up
              </Link>
              <Link href="/sign-in" onClick={onClose} className={buttonStyles({ variant: "secondary", size: "lg" })}>
                Sign in
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function PublicNavbar() {
  const pathname = usePathname();
  const { user, logout, isLoading } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const hasScrolled = useHasScrolled();

  const handleSignOut = () => {
    void logout();
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-ground transition-[border-color,box-shadow] duration-150 ease-settle",
        hasScrolled ? "border-line shadow-float" : "border-transparent"
      )}
    >
      <Container className="flex h-16 items-center gap-8 lg:h-[72px]">
        <Wordmark />

        <nav aria-label="Main" className="hidden h-full items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isLinkActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-11 items-center rounded-control px-3 text-small font-semibold transition-colors hover:text-ink",
                  "after:absolute after:inset-x-3 after:-bottom-[14px] after:h-0.5 after:rounded-full after:transition-colors",
                  active ? "text-ink after:bg-action" : "text-ink-muted after:bg-transparent"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <ThemeToggle />

          <div className="hidden items-center gap-2 lg:flex">
            {isLoading ? (
              <Skeleton className="h-9 w-40" />
            ) : user ? (
              <AccountMenu user={user} onSignOut={handleSignOut} />
            ) : (
              <>
                <Link href="/sign-in" className={buttonStyles({ variant: "ghost" })}>
                  Sign in
                </Link>
                <Link href="/sign-up" className={buttonStyles()}>
                  Sign up
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            className={cn(buttonStyles({ variant: "icon" }), "lg:hidden")}
          >
            <Menu aria-hidden className="size-5" />
          </button>
        </div>
      </Container>

      <MobilePanel
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        pathname={pathname}
        user={user}
        onSignOut={handleSignOut}
      />
    </header>
  );
}
