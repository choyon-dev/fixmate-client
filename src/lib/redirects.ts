import type { User } from "@/lib/api";

export function dashboardFor(role: User["role"]) {
  return `/dashboard/${role}`;
}

export function safeRedirect(target: string | null | undefined) {
  if (!target) return null;
  if (!target.startsWith("/") || target.startsWith("//") || target.startsWith("/\\")) return null;
  if (target.startsWith("/sign-in") || target.startsWith("/sign-up")) return null;
  return target;
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}
