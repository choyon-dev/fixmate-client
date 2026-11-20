import React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  error?: string;
  options?: { value: string; label: string }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      className,
      label,
      helperText,
      error,
      options,
      children,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full flex flex-col gap-1.5 text-left">
        {label && (
          <label
            htmlFor={selectId}
            className="text-xs font-semibold text-[var(--text-primary)] tracking-tight flex items-center justify-between"
          >
            <span>{label}</span>
            {props.required && <span className="text-[var(--danger)] text-xs">*</span>}
          </label>
        )}
        <div className="relative flex items-center">
          <select
            ref={ref}
            id={selectId}
            disabled={disabled}
            className={cn(
              "w-full h-11 pl-3.5 pr-10 rounded-[8px] border bg-[var(--surface)] text-sm text-[var(--text-primary)] appearance-none cursor-pointer transition-colors focus:outline-none focus:ring-1 focus:ring-[var(--primary)] disabled:opacity-50 disabled:bg-[var(--secondary-surface)] disabled:cursor-not-allowed",
              error
                ? "border-[var(--danger)] focus:border-[var(--danger)] focus:ring-[var(--danger)]"
                : "border-[var(--border)] focus:border-[var(--primary)]",
              className
            )}
            {...props}
          >
            {options
              ? options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))
              : children}
          </select>
          <ChevronDown className="absolute right-3.5 w-4 h-4 pointer-events-none text-[var(--text-secondary)]" />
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

Select.displayName = "Select";
