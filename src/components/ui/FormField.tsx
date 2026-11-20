import React from "react";
import { cn } from "@/lib/utils";

export interface FieldMessageProps {
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
}

export const controlStyles =
  "w-full rounded-control border bg-sheet text-body text-ink transition-colors duration-150 ease-settle focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-action disabled:cursor-not-allowed disabled:bg-sunken disabled:opacity-60";

export function controlBorder(error?: string) {
  return error ? "border-danger" : "border-line-strong hover:border-ink-muted";
}

export function useFieldIds(id: string | undefined, label: string | undefined) {
  const generatedId = React.useId();
  const fieldId = id ?? (label ? `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${generatedId}` : generatedId);
  return { fieldId, messageId: `${fieldId}-message` };
}

export function FormField({
  fieldId,
  messageId,
  label,
  helperText,
  error,
  required,
  className,
  children,
}: FieldMessageProps & {
  fieldId: string;
  messageId: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex w-full flex-col gap-1.5 text-left", className)}>
      {label && (
        <label htmlFor={fieldId} className="text-small font-semibold text-ink">
          {label}
          {required && (
            <span aria-hidden className="ml-0.5 text-danger">
              *
            </span>
          )}
        </label>
      )}
      {children}
      {error ? (
        <p id={messageId} role="alert" className="text-small font-medium text-danger">
          {error}
        </p>
      ) : helperText ? (
        <p id={messageId} className="text-small text-ink-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
