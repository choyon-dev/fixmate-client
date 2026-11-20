import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "icon";
  size?: "sm" | "md" | "lg";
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
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-colors select-none focus-visible:outline-2 focus-visible:outline-[var(--primary)] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variantStyles = {
      primary:
        "bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] active:opacity-95 shadow-xs",
      secondary:
        "bg-[var(--secondary-surface)] text-[var(--text-primary)] hover:bg-[var(--border)] border border-[var(--border)]",
      outline:
        "border border-[var(--border)] bg-transparent text-[var(--text-primary)] hover:bg-[var(--secondary-surface)] hover:border-[var(--primary)]",
      ghost:
        "bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--secondary-surface)]",
      danger:
        "bg-[var(--danger)] text-white hover:opacity-90 active:opacity-95 shadow-xs",
      icon:
        "p-2 bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--secondary-surface)] rounded-[8px]",
    };

    const sizeStyles = {
      sm: "h-8 px-3 text-xs rounded-[8px] gap-1.5",
      md: "h-11 px-4 text-sm rounded-[8px] gap-2",
      lg: "h-12 px-6 text-base rounded-[8px] gap-2.5",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          baseStyles,
          variantStyles[variant],
          variant !== "icon" && sizeStyles[size],
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="w-4 h-4 animate-spin shrink-0" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
