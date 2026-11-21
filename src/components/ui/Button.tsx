import React from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "@/lib/variants";

export const buttonVariants = cva(
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap border-2 border-transparent font-sans font-semibold leading-none transition-[background-color,border-color,color,transform] duration-150 ease-settle active:translate-y-0 disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45",
  {
    variants: {
      variant: {
        primary: "bg-brand text-on-brand hover:-translate-y-px hover:bg-brand-hover",
        secondary: "border-brand bg-surface text-brand hover:-translate-y-px hover:bg-brand-soft",
        ghost: "bg-transparent text-ink hover:bg-sunken",
        danger: "bg-red text-on-red hover:-translate-y-px hover:brightness-95",
        dark: "bg-ink text-canvas hover:-translate-y-px hover:bg-deep hover:text-on-deep",
        inverse: "bg-on-deep text-deep hover:-translate-y-px hover:bg-yellow hover:text-on-yellow",
      },
      size: {
        sm: "h-9.5 rounded-[10px] px-3.5 text-small",
        md: "h-11.5 rounded-control px-5 text-base",
        lg: "h-13.5 rounded-control px-6.5 text-body",
      },
      shape: {
        default: "",
        pill: "rounded-full",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: { variant: "primary", size: "md", shape: "default", fullWidth: false },
  }
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;

interface ButtonContentProps {
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children?: React.ReactNode;
}

function ButtonContent({ isLoading, leftIcon, rightIcon, children }: ButtonContentProps) {
  return (
    <>
      {isLoading ? <Loader2 aria-hidden className="size-4 shrink-0 animate-spin" /> : leftIcon}
      {children}
      {!isLoading && rightIcon}
    </>
  );
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonVariantProps,
    Omit<ButtonContentProps, "children"> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, shape, fullWidth, isLoading = false, leftIcon, rightIcon, disabled, type = "button", children, ...props },
    ref
  ) => (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(buttonVariants({ variant, size, shape, fullWidth }), className)}
      {...props}
    >
      <ButtonContent isLoading={isLoading} leftIcon={leftIcon} rightIcon={rightIcon}>
        {children}
      </ButtonContent>
    </button>
  )
);

Button.displayName = "Button";

export interface ButtonLinkProps
  extends Omit<React.ComponentProps<typeof Link>, "className">,
    ButtonVariantProps,
    Omit<ButtonContentProps, "isLoading" | "children"> {
  className?: string;
  children?: React.ReactNode;
}

export function ButtonLink({ className, variant, size, shape, fullWidth, leftIcon, rightIcon, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={cn(buttonVariants({ variant, size, shape, fullWidth }), className)} {...props}>
      <ButtonContent leftIcon={leftIcon} rightIcon={rightIcon}>
        {children}
      </ButtonContent>
    </Link>
  );
}

export const iconButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full transition-colors duration-150 disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        ghost: "text-muted hover:bg-sunken hover:text-ink",
        outline: "border-2 border-line text-ink hover:border-line-strong hover:bg-sunken",
        solid: "bg-brand-soft text-brand hover:bg-brand hover:text-on-brand",
        inverse: "bg-on-deep text-deep hover:bg-yellow hover:text-on-yellow",
      },
      size: {
        sm: "size-9 [&_svg]:size-4",
        md: "size-11 [&_svg]:size-[18px]",
        lg: "size-12 [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "ghost", size: "md" },
  }
);

export interface IconButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">,
    VariantProps<typeof iconButtonVariants> {
  label: string;
  icon: React.ReactNode;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ label, icon, variant, size, className, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={cn(iconButtonVariants({ variant, size }), className)}
      {...props}
    >
      {icon}
    </button>
  )
);

IconButton.displayName = "IconButton";

type LegacyVariant = "primary" | "secondary" | "outline" | "ghost" | "danger" | "icon";

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: LegacyVariant;
  size?: "sm" | "md" | "lg";
  className?: string;
} = {}) {
  if (variant === "icon") {
    return cn(iconButtonVariants({ variant: "ghost", size }), className);
  }
  const mapped = variant === "outline" ? "secondary" : variant;
  return cn(buttonVariants({ variant: mapped, size }), className);
}
