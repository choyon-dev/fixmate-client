"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, LogOut, ChevronRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ThemeToggle } from "@/context/ThemeContext";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";

interface DashboardTopbarProps {
  onMobileMenuToggle: () => void;
}

export function DashboardTopbar({ onMobileMenuToggle }: DashboardTopbarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const getBreadcrumbs = () => {
    const parts = pathname.split("/").filter(Boolean);
    if (parts.length === 0) return [];

    return parts.map((part, index) => {
      const url = "/" + parts.slice(0, index + 1).join("/");
      const formatted = part
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      return { url, label: formatted, isLast: index === parts.length - 1 };
    });
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="sticky top-0 z-20 h-[68px] w-full bg-sheet border-b border-line px-4 sm:px-6 flex items-center justify-between transition-colors">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMobileMenuToggle}
          aria-label="Open mobile sidebar"
          className="lg:hidden p-2 rounded-control border border-line text-ink-muted hover:text-ink hover:bg-sunken transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <nav aria-label="Breadcrumbs" className="hidden sm:flex items-center gap-1.5 text-xs">
          <Link
            href="/dashboard"
            className="text-ink-muted hover:text-ink transition-colors font-medium"
          >
            Dashboard
          </Link>
          {breadcrumbs.slice(1).map((crumb) => (
            <React.Fragment key={crumb.url}>
              <ChevronRight className="w-3.5 h-3.5 text-ink-muted/50" />
              {crumb.isLast ? (
                <span className="font-semibold text-ink">
                  {crumb.label}
                </span>
              ) : (
                <Link
                  href={crumb.url}
                  className="text-ink-muted hover:text-ink transition-colors"
                >
                  {crumb.label}
                </Link>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />

        <div className="flex items-center gap-3 pl-3 border-l border-line">
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-2.5 p-1 rounded-control hover:bg-sunken transition-colors"
          >
            <Avatar src={user?.avatar} name={user?.name || "User"} size="sm" />
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-semibold text-ink leading-tight">
                {user?.name}
              </span>
              <Badge variant={user?.role || "customer"} className="w-fit text-caption py-0 px-1.5 mt-0.5">
                {user?.role}
              </Badge>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => logout()}
            aria-label="Log out"
            className="p-2 rounded-control text-danger hover:bg-danger/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
