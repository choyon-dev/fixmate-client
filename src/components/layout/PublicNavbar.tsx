"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wrench, Menu, X, LayoutDashboard, LogOut, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ThemeToggle } from "@/context/ThemeContext";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/utils";

export function PublicNavbar() {
  const pathname = usePathname();
  const { user, logout, isLoading } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
  ];

  const getDashboardHref = () => {
    if (!user) return "/dashboard/customer";
    if (user.role === "admin") return "/dashboard/admin";
    if (user.role === "technician") return "/dashboard/technician";
    return "/dashboard/customer";
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--surface)]/95 backdrop-blur-md border-b border-[var(--border)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[var(--primary)] rounded-[8px]"
        >
          <div className="w-10 h-10 rounded-[8px] bg-[var(--primary)] text-white flex items-center justify-center transition-transform group-hover:scale-105">
            <Wrench className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight text-[var(--text-primary)]">
              FixMate
            </span>
            <span className="text-[10px] text-[var(--text-secondary)] font-medium tracking-wide uppercase">
              On-Demand Repairs
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3.5 py-2 rounded-[8px] text-sm font-medium transition-colors",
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
          <ThemeToggle />

          {isLoading ? (
            <div className="w-24 h-9 bg-[var(--secondary-surface)] rounded-[8px] animate-pulse" />
          ) : user ? (
            <div className="flex items-center gap-3 pl-2 border-l border-[var(--border)]">
              <Link
                href={getDashboardHref()}
                className="flex items-center gap-2.5 p-1.5 rounded-[8px] hover:bg-[var(--secondary-surface)] transition-colors"
              >
                <Avatar src={user.avatar} name={user.name} size="sm" />
                <div className="flex flex-col text-left">
                  <span className="text-xs font-semibold text-[var(--text-primary)] leading-tight">
                    {user.name}
                  </span>
                  <Badge variant={user.role} className="w-fit text-[10px] py-0 px-1.5 mt-0.5">
                    {user.role}
                  </Badge>
                </div>
              </Link>

              <Link href={getDashboardHref()}>
                <Button variant="outline" size="sm" className="gap-1.5">
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  Dashboard
                </Button>
              </Link>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => logout()}
                aria-label="Log out"
                className="text-[var(--danger)] hover:bg-[var(--danger)]/10"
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
              <Link href="/sign-up">
                <Button variant="primary" size="sm" className="gap-1.5">
                  Get Started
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
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--surface)] px-4 py-5 flex flex-col gap-3 animate-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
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
                <Link href="/sign-up" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="primary" size="sm" className="w-full justify-center gap-2">
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
