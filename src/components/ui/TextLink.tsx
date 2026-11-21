import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function TextLink({
  href,
  children,
  arrow = true,
  className,
}: {
  href: string;
  children: React.ReactNode;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-11 items-center gap-1.5 rounded-control px-1 text-base font-semibold text-brand transition-colors hover:text-brand-hover",
        className
      )}
    >
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />}
    </Link>
  );
}
