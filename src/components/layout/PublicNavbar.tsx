"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Wrench, Menu, X, LayoutDashboard, LogOut, ArrowRight, Search } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ThemeToggle } from "@/context/ThemeContext";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

export function PublicNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, isLoading } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [trackModalOpen, setTrackModalOpen] = useState(false);
  const [trackingId, setTrackingId] = useState("");
  const [isVisible, setIsVisible] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsAtTop(currentScrollY < 20);

      if (currentScrollY > 80 && currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/services", label: "Browse Services" },
    { href: "/#service-modes", label: "Service Modes" },
    { href: "/#how-it-works", label: "How It Works" },
    { href: "/sign-up?role=technician", label: "For Technicians" },
    { href: "/about", label: "About" },
  ];

  const getDashboardHref = () => {
    if (!user) return "/dashboard/customer";
    if (user.role === "admin") return "/dashboard/admin";
    if (user.role === "technician") return "/dashboard/technician";
    return "/dashboard/customer";
  };

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId.trim()) return;
    setTrackModalOpen(false);
    if (user) {
      router.push(`/dashboard/customer/bookings?id=${encodeURIComponent(trackingId.trim())}`);
    } else {
      router.push(`/sign-in?redirect=${encodeURIComponent(`/dashboard/customer/bookings?id=${trackingId.trim()}`)}`);
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-3 sm:top-4 inset-x-0 z-50 transition-all duration-300 ease-in-out pointer-events-none px-4 sm:px-6 lg:px-8",
          isVisible ? "translate-y-0 opacity-100" : "-translate-y-[150%] opacity-0"
        )}
      >
        <div className="max-w-7xl mx-auto pointer-events-auto">
          <div
            className={cn(
              "h-[64px] rounded-[16px] sm:rounded-full border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between transition-shadow",
              isAtTop ? "shadow-md" : "shadow-xl border-[var(--primary)]/20"
            )}
          >
            <Link
              href="/"
              className="flex items-center gap-3 select-none group focus-visible:outline-2 focus-visible:outline-[var(--primary)] rounded-[8px]"
            >
              <div className="w-9 h-9 rounded-[8px] bg-[var(--primary)] text-white flex items-center justify-center transition-transform group-hover:scale-105">
                <Wrench className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-[var(--text-primary)]">
                FixMate
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={cn(
                      "px-3.5 py-1.5 rounded-[8px] text-sm font-medium transition-colors",
                      isActive
                        ? "text-[var(--primary)] bg-[var(--primary-subtle)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--secondary-surface)]"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <button
                type="button"
                onClick={() => setTrackModalOpen(true)}
                className="px-3 py-1.5 rounded-[8px] border border-[var(--border)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--secondary-surface)] transition-colors flex items-center gap-1.5"
              >
                <Search className="w-3.5 h-3.5 text-[var(--primary)]" />
                <span>Track Repair</span>
              </button>

              <ThemeToggle />

              {isLoading ? (
                <div className="w-24 h-9 bg-[var(--secondary-surface)] rounded-[8px] animate-pulse" />
              ) : user ? (
                <div className="flex items-center gap-2.5 pl-2 border-l border-[var(--border)]">
                  <Link
                    href={getDashboardHref()}
                    className="flex items-center gap-2 p-1.5 rounded-[8px] hover:bg-[var(--secondary-surface)] transition-colors"
                  >
                    <Avatar src={user.avatar} name={user.name} size="sm" />
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-semibold text-[var(--text-primary)] leading-tight">
                        {user.name}
                      </span>
                      <Badge variant={user.role} className="w-fit text-[9px] py-0 px-1 mt-0.5">
                        {user.role}
                      </Badge>
                    </div>
                  </Link>

                  <Link href={getDashboardHref()}>
                    <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                      <LayoutDashboard className="w-3.5 h-3.5" />
                      Dashboard
                    </Button>
                  </Link>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => logout()}
                    aria-label="Log out"
                    className="p-2 text-[var(--danger)] hover:bg-[var(--danger)]/10"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link href="/sign-in">
                    <Button variant="ghost" size="sm">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/services">
                    <Button variant="primary" size="sm" className="gap-1.5">
                      Book a Repair
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="p-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--secondary-surface)] transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-2 p-4 rounded-[16px] border border-[var(--border)] bg-[var(--surface)]/98 backdrop-blur-lg shadow-2xl flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-150">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setTrackModalOpen(true);
                }}
                className="w-full py-2.5 px-3.5 rounded-[8px] border border-[var(--border)] text-xs font-medium text-[var(--text-primary)] bg-[var(--secondary-surface)] flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4 text-[var(--primary)]" />
                <span>Track Existing Repair Status</span>
              </button>

              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "px-3.5 py-2.5 rounded-[8px] text-sm font-medium transition-colors",
                        isActive
                          ? "text-[var(--primary)] bg-[var(--primary-subtle)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--secondary-surface)]"
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-[var(--border)] flex flex-col gap-2">
                {user ? (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3 p-2 bg-[var(--secondary-surface)] rounded-[8px]">
                      <Avatar src={user.avatar} name={user.name} size="sm" />
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-[var(--text-primary)]">
                          {user.name}
                        </span>
                        <Badge variant={user.role} className="w-fit text-[10px] mt-0.5">
                          {user.role}
                        </Badge>
                      </div>
                    </div>
                    <Link href={getDashboardHref()} onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="outline" size="sm" className="w-full gap-2 justify-center">
                        <LayoutDashboard className="w-4 h-4" />
                        Open Dashboard
                      </Button>
                    </Link>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        logout();
                      }}
                      className="w-full justify-center"
                    >
                      Log Out
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Link href="/sign-in" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="outline" size="sm" className="w-full justify-center">
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/services" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="primary" size="sm" className="w-full justify-center gap-2">
                        Book a Repair
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      <Modal
        isOpen={trackModalOpen}
        onClose={() => setTrackModalOpen(false)}
        title="Track Repair Status"
        description="Enter your Booking ID or customer email to view real-time repair progress and technician notes."
        maxWidth="sm"
      >
        <form onSubmit={handleTrackSubmit} className="flex flex-col gap-4">
          <Input
            label="Booking ID or Device Serial"
            placeholder="e.g., 673... or FM-8942"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            required
            autoFocus
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setTrackModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Check Status
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
