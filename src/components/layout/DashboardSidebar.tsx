"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Wrench,
  LayoutDashboard,
  CalendarCheck,
  Receipt,
  PlusCircle,
  ClipboardList,
  Users,
  ShieldCheck,
  Calendar,
  CreditCard,
  User as UserIcon,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface DashboardSidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export function DashboardSidebar({
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const getNavItems = () => {
    const role = user?.role || "customer";

    if (role === "admin") {
      return [
        { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
        { href: "/dashboard/admin/users", label: "Manage Users", icon: Users },
        { href: "/dashboard/admin/services", label: "Manage Services", icon: ShieldCheck },
        { href: "/dashboard/admin/bookings", label: "All Bookings", icon: Calendar },
        { href: "/dashboard/admin/transactions", label: "Transactions", icon: CreditCard },
        { href: "/dashboard/profile", label: "Profile", icon: UserIcon },
      ];
    }

    if (role === "technician") {
      return [
        { href: "/dashboard/technician", label: "Overview", icon: LayoutDashboard },
        { href: "/dashboard/technician/add-service", label: "Add Service", icon: PlusCircle },
        { href: "/dashboard/technician/services", label: "My Services", icon: Wrench },
        { href: "/dashboard/technician/requests", label: "Job Requests", icon: ClipboardList },
        { href: "/dashboard/profile", label: "Profile", icon: UserIcon },
      ];
    }

    return [
      { href: "/dashboard/customer", label: "Overview", icon: LayoutDashboard },
      { href: "/dashboard/customer/bookings", label: "My Bookings", icon: CalendarCheck },
      { href: "/dashboard/customer/payments", label: "Payments", icon: Receipt },
      { href: "/dashboard/profile", label: "Profile", icon: UserIcon },
    ];
  };

  const navItems = getNavItems();

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[var(--surface)] border-r border-[var(--border)] transition-all duration-200">
      <div className="h-[68px] flex items-center justify-between px-4 border-b border-[var(--border)]">
        <Link
          href="/"
          className="flex items-center gap-3 overflow-hidden select-none focus-visible:outline-2 focus-visible:outline-[var(--primary)] rounded-[8px]"
        >
          <div className="w-9 h-9 rounded-[8px] bg-[var(--primary)] text-white flex items-center justify-center shrink-0">
            <Wrench className="w-5 h-5" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col min-w-0">
              <span className="font-bold text-base tracking-tight text-[var(--text-primary)] truncate">
                FixMate
              </span>
              <span className="text-[10px] text-[var(--text-secondary)] font-medium tracking-wide uppercase truncate">
                Portal
              </span>
            </div>
          )}
        </Link>

        <button
          type="button"
          onClick={() => setIsCollapsed(!isCollapsed)}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden lg:flex items-center justify-center w-7 h-7 rounded-[6px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--secondary-surface)] transition-colors"
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileOpen(false)}
              title={isCollapsed ? item.label : undefined}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium transition-colors select-none",
                isActive
                  ? "bg-[var(--primary-subtle)] text-[var(--primary)] font-semibold"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--secondary-surface)]",
                isCollapsed && "justify-center px-2"
              )}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-[var(--border)] bg-[var(--secondary-surface)]/30">
        <div
          className={cn(
            "flex items-center gap-3 p-2 rounded-[8px] bg-[var(--surface)] border border-[var(--border)]",
            isCollapsed && "justify-center p-1.5"
          )}
        >
          <Avatar src={user?.avatar} name={user?.name || "User"} size="sm" />
          {!isCollapsed && (
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-xs font-semibold text-[var(--text-primary)] truncate">
                {user?.name || "User"}
              </span>
              <Badge variant={user?.role || "customer"} className="w-fit text-[10px] mt-0.5">
                {user?.role || "customer"}
              </Badge>
            </div>
          )}
          {!isCollapsed && (
            <button
              type="button"
              onClick={() => logout()}
              aria-label="Log out"
              className="p-1.5 text-[var(--danger)] hover:bg-[var(--danger)]/10 rounded-[6px] transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={cn(
          "hidden lg:block fixed inset-y-0 left-0 z-30 transition-all duration-200",
          isCollapsed ? "w-[76px]" : "w-[248px]"
        )}
      >
        {sidebarContent}
      </aside>

      {isMobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="lg:hidden fixed inset-0 z-50 flex animate-in fade-in duration-200"
        >
          <div
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 bg-[#111B18]/60 backdrop-blur-xs"
          />
          <div className="relative w-[280px] max-w-[80vw] h-full z-10 animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
