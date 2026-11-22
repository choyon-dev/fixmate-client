import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("fixmate_token")?.value;
  const role = request.cookies.get("fixmate_role")?.value;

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
