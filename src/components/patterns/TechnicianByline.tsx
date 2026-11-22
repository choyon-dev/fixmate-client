import React from "react";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { technicianHref } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function TechnicianByline({
  name,
  slug,
  verified = false,
  area,
  size = "default",
  className,
}: {
  name: string;
  slug?: string | null;
  verified?: boolean;
  area?: string;
  size?: "default" | "compact";
  className?: string;
}) {
  const nameNode = (
    <span className="inline-flex min-w-0 items-center gap-1 font-semibold text-ink">
      <span className="truncate">{name}</span>
      {verified && <BadgeCheck aria-label="Verified technician" className="size-4 shrink-0 text-brand" />}
    </span>
  );

  return (
    <p className={cn("flex min-w-0 flex-col gap-0.5 text-muted", size === "compact" ? "text-caption" : "text-small", className)}>
      {slug ? (
        <Link href={technicianHref(slug)} className="relative z-10 w-fit max-w-full rounded-control hover:text-brand [&:hover>span]:text-brand">
          {nameNode}
        </Link>
      ) : (
        nameNode
      )}
      {area && <span className="truncate">{area}</span>}
    </p>
  );
}
