import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function readSession(request: NextRequest): { token: string; role: string } | null {
  const token = request.cookies.get("token")?.value;
  if (!token) return null;
  try {
    const payload = token.split(".")[1];
    const json = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(payload.length / 4) * 4, "=")));
    if (typeof json.exp === "number" && json.exp * 1000 < Date.now()) return null;
    return typeof json.role === "string" ? { token, role: json.role } : null;
  } catch {
    return null;
  }
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = readSession(request);
  const token = session?.token;
  const role = session?.role;

  const isAuthRoute = pathname === "/sign-in" || pathname === "/sign-up";
  const isDashboardRoute = pathname.startsWith("/dashboard");

  if (isAuthRoute) {
    if (token && role) {
      const dashboardTarget =
        role === "admin"
          ? "/dashboard/admin"
          : role === "technician"
          ? "/dashboard/technician"
          : "/dashboard/customer";
      return NextResponse.redirect(new URL(dashboardTarget, request.url));
    }
    return NextResponse.next();
  }

  if (isDashboardRoute) {
    if (!token) {
      const redirectUrl = new URL("/sign-in", request.url);
      redirectUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(redirectUrl);
    }

    if (pathname === "/dashboard" || pathname === "/dashboard/") {
      const target =
        role === "admin"
          ? "/dashboard/admin"
          : role === "technician"
          ? "/dashboard/technician"
          : "/dashboard/customer";
      return NextResponse.redirect(new URL(target, request.url));
    }

    if (pathname.startsWith("/dashboard/customer") && role !== "customer") {
      const target = role === "admin" ? "/dashboard/admin" : "/dashboard/technician";
      return NextResponse.redirect(new URL(target, request.url));
    }

    if (pathname.startsWith("/dashboard/technician") && role !== "technician") {
      const target = role === "admin" ? "/dashboard/admin" : "/dashboard/customer";
      return NextResponse.redirect(new URL(target, request.url));
    }

    if (pathname.startsWith("/dashboard/admin") && role !== "admin") {
      const target = role === "technician" ? "/dashboard/technician" : "/dashboard/customer";
      return NextResponse.redirect(new URL(target, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/sign-in", "/sign-up"],
};
