import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "@/lib/variants";

const avatarVariants = cva(
  "relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-yellow-soft font-bold text-ink",
  {
    variants: {
      size: {
        sm: "size-8 text-caption",
        md: "size-9.5 text-small",
        lg: "size-12.5 text-body",
        xl: "size-16 text-h3",
      },
    },
    defaultVariants: { size: "md" },
  }
);

const pixelSizes = { sm: 32, md: 38, lg: 50, xl: 64 } as const;

export function initialsFor(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] ?? "FM").slice(0, 2).toUpperCase();
}

export interface AvatarProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children">, VariantProps<typeof avatarVariants> {
  src?: string | null;
  name?: string;
  label?: string;
}

export function Avatar({ src, name = "FixMate user", label, size, className, ...props }: AvatarProps) {
  const pixels = pixelSizes[size ?? "md"];
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(avatarVariants({ size }), className)}
      {...props}
    >
      {src ? (
        <Image src={src} alt="" width={pixels} height={pixels} className="size-full object-cover" />
      ) : (
        initialsFor(name)
      )}
    </span>
  );
}
