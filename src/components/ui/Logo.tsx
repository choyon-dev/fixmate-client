import React from "react";
import Link from "next/link";
import { Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "@/lib/variants";

const logoVariants = cva("inline-flex shrink-0 items-center gap-2.5 rounded-control font-head font-extrabold leading-none", {
  variants: {
    tone: {
      default: "text-brand",
      onDeep: "text-on-deep",
    },
    size: {
      sm: "text-[1.375rem]",
      md: "text-[1.625rem]",
    },
  },
  defaultVariants: { tone: "default", size: "md" },
});

const markVariants = cva("relative grid place-items-center rounded-control", {
  variants: {
    tone: {
      default: "bg-brand text-on-brand after:border-canvas",
      onDeep: "bg-on-deep text-deep after:border-deep",
    },
    size: {
      sm: "size-8 [&_svg]:size-4",
      md: "size-9.5 [&_svg]:size-5",
    },
  },
  defaultVariants: { tone: "default", size: "md" },
});

export interface LogoProps extends VariantProps<typeof logoVariants> {
  href?: string;
  className?: string;
  onClick?: () => void;
}

export function Logo({ href = "/", tone, size, className, onClick }: LogoProps) {
  return (
    <Link href={href} onClick={onClick} aria-label="FixMate home" className={cn(logoVariants({ tone, size }), className)}>
      <span
        aria-hidden
        className={cn(
          markVariants({ tone, size }),
          "after:absolute after:-right-1 after:-top-1 after:size-3 after:rounded-full after:border-2 after:bg-yellow"
        )}
      >
        <Wrench strokeWidth={2.25} />
      </span>
      <span>FixMate</span>
    </Link>
  );
}
