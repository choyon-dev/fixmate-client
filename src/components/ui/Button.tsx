import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger" | "icon";
export type ButtonSize = "sm" | "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans font-semibold select-none transition-colors duration-150 ease-settle disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-action text-on-action hover:bg-action-hover",
  secondary: "bg-sheet text-ink border border-line-strong hover:bg-sunken",
  outline: "bg-transparent text-ink border border-line-strong hover:bg-sunken",
  ghost: "bg-transparent text-ink-muted hover:text-ink hover:bg-sunken",
  danger: "bg-danger-solid text-on-danger hover:opacity-90",
  icon: "bg-transparent text-ink-muted hover:text-ink hover:bg-sunken",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-small rounded-control",
  md: "h-11 px-4 text-small rounded-control",
  lg: "h-12 px-6 text-body rounded-control",
};

const iconSizeStyles: Record<ButtonSize, string> = {
  sm: "size-9 rounded-control",
  md: "size-11 rounded-control",
  lg: "size-12 rounded-control",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    baseStyles,
    variantStyles[variant],
    variant === "icon" ? iconSizeStyles[size] : sizeStyles[size],
    className
  );
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      type = "button",
      children,
      ...props
    },
    ref
  ) => (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={buttonStyles({ variant, size, className })}
      {...props}
    >
      {isLoading && <Loader2 aria-hidden className="size-4 shrink-0 animate-spin" />}
      {children}
    </button>
  )
);

Button.displayName = "Button";
