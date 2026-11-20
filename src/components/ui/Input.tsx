import React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      helperText,
      error,
      leadingIcon,
      trailingIcon,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full flex flex-col gap-1.5 text-left">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-semibold text-[var(--text-primary)] tracking-tight flex items-center justify-between"
          >
            <span>{label}</span>
            {props.required && <span className="text-[var(--danger)] text-xs">*</span>}
          </label>
        )}
        <div className="relative flex items-center">
          {leadingIcon && (
            <div className="absolute left-3.5 flex items-center pointer-events-none text-[var(--text-secondary)]">
              {leadingIcon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            className={cn(
              "w-full h-11 px-3.5 rounded-[8px] border bg-[var(--surface)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 transition-colors focus:outline-none focus:ring-1 focus:ring-[var(--primary)] disabled:opacity-50 disabled:bg-[var(--secondary-surface)] disabled:cursor-not-allowed",
              error
                ? "border-[var(--danger)] focus:border-[var(--danger)] focus:ring-[var(--danger)]"
                : "border-[var(--border)] focus:border-[var(--primary)]",
              leadingIcon && "pl-10",
              trailingIcon && "pr-10",
              className
            )}
            {...props}
          />
          {trailingIcon && (
            <div className="absolute right-3.5 flex items-center text-[var(--text-secondary)]">
              {trailingIcon}
            </div>
          )}
        </div>
        {error ? (
          <span className="text-xs text-[var(--danger)] font-medium">{error}</span>
        ) : helperText ? (
          <span className="text-xs text-[var(--text-secondary)]">{helperText}</span>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
