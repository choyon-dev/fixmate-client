import type { User } from "@/lib/api";

export const primaryNav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/technicians", label: "Technicians" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
];

export const roleShortcuts: Record<User["role"], { href: string; label: string }> = {
  customer: { href: "/dashboard/customer/bookings", label: "My bookings" },
  technician: { href: "/dashboard/technician/requests", label: "Job requests" },
  admin: { href: "/dashboard/admin/services", label: "Review services" },
};

export const technicianSignUp = { href: "/sign-up?role=technician", label: "For technicians" };

export function dashboardHref(role: User["role"]) {
  return `/dashboard/${role}`;
}

export function isLinkActive(pathname: string, href: string) {
  if (href.includes("#") || href.includes("?")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
