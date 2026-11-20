"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, LayoutDashboard, LogOut, Menu, UserRound, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ThemeToggle } from "@/context/ThemeContext";
import { buttonStyles } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Skeleton } from "@/components/ui/Skeleton";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/layout/Wordmark";
import { useDismissableLayer } from "@/lib/useDismissableLayer";
import { categoryHref, repairCategories } from "@/lib/catalog";
import type { User } from "@/lib/api";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
];

const roleLabels: Record<User["role"], string> = {
  customer: "Customer",
  technician: "Technician",
  admin: "Admin",
};

const roleShortcuts: Record<User["role"], { href: string; label: string }> = {
  customer: { href: "/dashboard/customer/bookings", label: "My bookings" },
  technician: { href: "/dashboard/technician/requests", label: "Job requests" },
  admin: { href: "/dashboard/admin/services", label: "Review services" },
};

const technicianSignUp = { href: "/sign-up?role=technician", label: "For technicians" };

function dashboardHref(role: User["role"]) {
  return `/dashboard/${role}`;
}

function isLinkActive(pathname: string, href: string) {
  if (href.includes("#") || href.includes("?")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function useSmartHeader() {
  const [state, setState] = useState({ isHidden: false, hasScrolled: false });

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(window.scrollY, 0);
      const delta = y - lastY;
      if (Math.abs(delta) < 6 && y > 8) return;
      lastY = y;
      setState((prev) => {
        const hasScrolled = y > 8;
        const isHidden = y < 160 ? false : delta > 0;
        return prev.isHidden === isHidden && prev.hasScrolled === hasScrolled ? prev : { isHidden, hasScrolled };
      });
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return state;
}

const navItemStyles = (active: boolean) =>
  cn(
    "relative flex h-11 items-center gap-1 rounded-control px-3 text-small font-semibold transition-colors hover:text-ink",
    "after:absolute after:inset-x-3 after:-bottom-[14px] after:h-0.5 after:rounded-full after:transition-colors",
    active ? "text-ink after:bg-action" : "text-ink-muted after:bg-transparent"
  );

function ServicesMenu({ active }: { active: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);
  const menuRef = useDismissableLayer<HTMLDivElement>({ isOpen, onClose: close });
  const closeTimer = useRef<number | undefined>(undefined);

  const openNow = () => {
    window.clearTimeout(closeTimer.current);
    setIsOpen(true);
  };

  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(close, 140);
  };

  return (
    <div ref={menuRef} className="relative h-full" onMouseEnter={openNow} onMouseLeave={closeSoon}>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="services-menu"
        className={cn(navItemStyles(active), "h-full")}
      >
        Services
        <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-150", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <div
          id="services-menu"
          className="absolute left-0 top-[calc(100%-6px)] z-50 w-[440px] animate-rise-in rounded-sheet border border-line bg-sheet p-2 shadow-float"
        >
          <ul className="grid grid-cols-2 gap-0.5">
            {repairCategories.map(({ value, label, icon: Icon }) => (
              <li key={value}>
                <Link
                  href={categoryHref(value)}
                  onClick={close}
                  className="flex h-11 items-center gap-3 rounded-control px-3 text-small font-medium text-ink transition-colors hover:bg-sunken"
                >
                  <Icon aria-hidden className="size-[18px] text-action" strokeWidth={1.75} />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-1 border-t border-line pt-1">
            <Link
              href="/services"
              onClick={close}
              className="flex h-11 items-center justify-between rounded-control px-3 text-small font-semibold text-action transition-colors hover:bg-sunken"
            >
              Browse all services
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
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

  const primaryLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    ...navLinks.slice(1),
    user ? roleShortcuts[user.role] : technicianSignUp,
  ];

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
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
          <Wordmark onClick={onClose} />
          <button type="button" onClick={onClose} aria-label="Close menu" className={buttonStyles({ variant: "icon" })}>
            <X aria-hidden className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <nav aria-label="Main" className="flex flex-col px-2 py-3">
            {primaryLinks.map((link) => {
              const active = isLinkActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-13 items-center rounded-control px-3 font-display text-h3 font-semibold transition-colors hover:bg-sunken",
                    active ? "text-action" : "text-ink"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mx-4 border-t border-line pb-4 pt-4">
            <p className="px-1 pb-2 text-small font-semibold text-ink-muted">Repair categories</p>
            <ul className="grid grid-cols-2 gap-0.5">
              {repairCategories.map(({ value, label, icon: Icon }) => (
                <li key={value}>
                  <Link
                    href={categoryHref(value)}
                    onClick={onClose}
                    className="flex h-11 items-center gap-2.5 rounded-control px-1 text-small font-medium text-ink transition-colors hover:bg-sunken"
                  >
                    <Icon aria-hidden className="size-[18px] shrink-0 text-action" strokeWidth={1.75} />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-3 border-t border-line p-4">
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
                <Link href="/dashboard/profile" onClick={onClose} className={buttonStyles({ variant: "secondary", size: "lg" })}>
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
            <div className="grid grid-cols-2 gap-3">
              <Link href="/sign-in" onClick={onClose} className={buttonStyles({ variant: "secondary", size: "lg" })}>
                Sign in
              </Link>
              <Link href="/sign-up" onClick={onClose} className={buttonStyles({ size: "lg" })}>
                Sign up
              </Link>
            </div>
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
  const { isHidden, hasScrolled } = useSmartHeader();

  const handleSignOut = () => {
    void logout();
  };

  const contextLink = user ? roleShortcuts[user.role] : technicianSignUp;

  return (
    <>
      <a
        href="#main"
        className="sr-only z-70 rounded-control bg-action px-4 py-2 text-small font-semibold text-on-action focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "sticky top-0 z-40 border-b bg-ground transition-[translate,border-color,box-shadow] duration-200 ease-settle",
          hasScrolled ? "border-line shadow-float" : "border-transparent",
          isHidden && !isMenuOpen ? "-translate-y-full focus-within:translate-y-0" : "translate-y-0"
        )}
      >
        <Container className="flex h-16 items-center gap-6 lg:h-[72px]">
          <Wordmark />

          <nav aria-label="Main" className="hidden h-full items-center gap-0.5 lg:flex">
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={navItemStyles(pathname === "/")}>
              Home
            </Link>
            <ServicesMenu active={isLinkActive(pathname, "/services")} />
            {navLinks.slice(1).map((link) => {
              const active = isLinkActive(pathname, link.href);
              return (
                <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined} className={navItemStyles(active)}>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            {!isLoading && (
              <Link
                href={contextLink.href}
                className={cn(
                  "hidden h-11 items-center rounded-control px-3 text-small font-semibold transition-colors lg:flex",
                  isLinkActive(pathname, contextLink.href) ? "text-ink" : "text-ink-muted hover:text-ink"
                )}
              >
                {contextLink.label}
              </Link>
            )}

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
      </header>

      <MobilePanel
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        pathname={pathname}
        user={user}
        onSignOut={handleSignOut}
      />
    </>
  );
}
