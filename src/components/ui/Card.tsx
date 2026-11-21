import React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "@/lib/variants";

export const cardVariants = cva("flex flex-col border-2 border-line bg-surface text-ink", {
  variants: {
    variant: {
      plain: "rounded-card",
      interactive:
        "group/card rounded-tile transition-[border-color,transform,box-shadow] duration-200 ease-settle hover:-translate-y-[3px] hover:border-brand hover:shadow-lift",
      framed:
        "group/card rounded-[24px] p-2.5 transition-[border-color,transform,box-shadow] duration-200 ease-settle hover:-translate-y-[3px] hover:border-brand hover:shadow-lift",
      dashed: "rounded-tile border-dashed border-line-strong bg-transparent transition-colors duration-150 hover:border-brand hover:bg-surface",
    },
    fullHeight: {
      true: "h-full",
      false: "",
    },
  },
  defaultVariants: { variant: "plain", fullHeight: false },
});

export interface CardProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  as?: "div" | "article" | "section" | "li";
}

export function Card({ as: Tag = "div", variant, fullHeight, className, children, ...props }: CardProps) {
  return (
    <Tag className={cn(cardVariants({ variant, fullHeight }), className)} {...props}>
      {children}
    </Tag>
  );
}

const ratioClasses = {
  "4/3": "aspect-[4/3]",
  "16/10": "aspect-[16/10]",
  "16/9": "aspect-video",
  "1/1": "aspect-square",
};

export function CardMedia({
  ratio = "4/3",
  framed = false,
  className,
  children,
}: {
  ratio?: keyof typeof ratioClasses;
  framed?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-sunken [&_img]:object-cover",
        ratioClasses[ratio],
        framed ? "rounded-2xl" : "rounded-t-[inherit]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardMediaBadge({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("absolute left-2.5 top-2.5 z-10", className)}>{children}</div>;
}

const bodyInsets = {
  default: "gap-3 p-5",
  framed: "gap-3 px-2 pb-1.5 pt-3.5",
  compact: "gap-2 p-4",
};

export function CardBody({
  inset = "default",
  className,
  children,
}: {
  inset?: keyof typeof bodyInsets;
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("flex flex-1 flex-col", bodyInsets[inset], className)}>{children}</div>;
}

export function CardTitle({
  as: Tag = "h3",
  className,
  children,
}: {
  as?: "h2" | "h3" | "h4";
  className?: string;
  children: React.ReactNode;
}) {
  return <Tag className={cn("font-head text-h3 font-bold text-ink", className)}>{children}</Tag>;
}

export function CardText({ className, children }: { className?: string; children: React.ReactNode }) {
  return <p className={cn("text-base text-muted", className)}>{children}</p>;
}

export function CardFooter({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("mt-auto flex items-center justify-between gap-3 border-t-2 border-dotted border-line pt-3.5", className)}>
      {children}
    </div>
  );
}
