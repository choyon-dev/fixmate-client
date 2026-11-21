import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "@/lib/variants";

export const navItemVariants = cva(
  "inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-semibold transition-colors duration-150 [&_svg]:shrink-0",
  {
    variants: {
      active: {
        true: "bg-brand-soft text-brand",
        false: "text-muted hover:bg-sunken hover:text-ink",
      },
      size: {
        md: "h-10.5 rounded-full px-4 text-base [&_svg]:size-[18px]",
        lg: "h-13 w-full rounded-control px-4 font-head text-h3 font-bold [&_svg]:size-5",
      },
    },
    compoundVariants: [{ size: "lg", active: false, class: "text-ink" }],
    defaultVariants: { active: false, size: "md" },
  }
);

export interface NavItemProps
  extends Omit<React.ComponentProps<typeof Link>, "className" | "children">,
    VariantProps<typeof navItemVariants> {
  icon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

export function NavItem({ active, size, icon, className, children, ...props }: NavItemProps) {
  return (
    <Link aria-current={active ? "page" : undefined} className={cn(navItemVariants({ active, size }), className)} {...props}>
      {icon}
      {children}
    </Link>
  );
}
