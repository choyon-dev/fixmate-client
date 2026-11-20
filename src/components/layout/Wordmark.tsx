import Link from "next/link";
import { cn } from "@/lib/utils";

export function Wordmark({
  href = "/",
  tone = "default",
  className,
  onClick,
}: {
  href?: string;
  tone?: "default" | "deep";
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label="FixMate home"
      className={cn(
        "inline-flex items-baseline gap-[3px] rounded-control font-display text-[1.5rem] leading-none font-semibold tracking-[0.01em]",
        tone === "deep" ? "text-on-deep" : "text-ink",
        className
      )}
    >
      <span>FixMate</span>
      <span
        aria-hidden
        className={cn("size-[7px] rounded-full", tone === "deep" ? "bg-on-deep-muted" : "bg-action")}
      />
    </Link>
  );
}
