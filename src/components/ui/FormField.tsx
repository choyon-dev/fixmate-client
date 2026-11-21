import React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "@/lib/variants";

export interface FieldMessageProps {
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
}

export const controlVariants = cva(
  "w-full rounded-control border-2 bg-surface text-body text-ink transition-[border-color,box-shadow] duration-150 ease-settle placeholder:text-muted focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:bg-sunken disabled:opacity-60",
  {
    variants: {
      invalid: {
        true: "border-red focus:border-red focus:ring-red-soft",
        false: "border-line-strong hover:border-ink focus:border-brand focus:ring-brand-soft",
      },
      size: {
        md: "h-12.5 px-4",
        lg: "h-14 px-4.5",
      },
    },
    defaultVariants: { invalid: false, size: "md" },
  }
);

export type ControlSize = NonNullable<VariantProps<typeof controlVariants>["size"]>;

export function useFieldIds(id: string | undefined, label: string | undefined) {
  const generatedId = React.useId();
  const fieldId = id ?? (label ? `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${generatedId}` : generatedId);
  return { fieldId, messageId: `${fieldId}-message` };
}

export function FieldLabel({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="text-small font-semibold text-ink">
      {children}
      {required && (
        <span aria-hidden className="ml-0.5 text-red">
          *
        </span>
      )}
    </label>
  );
}

export function FieldMessage({ id, error, helperText }: { id: string; error?: string; helperText?: string }) {
  if (error) {
    return (
      <p id={id} role="alert" className="text-small font-semibold text-red">
        {error}
      </p>
    );
  }
  if (helperText) {
    return (
      <p id={id} className="text-small text-muted">
        {helperText}
      </p>
    );
  }
  return null;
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
        <FieldLabel htmlFor={fieldId} required={required}>
          {label}
        </FieldLabel>
      )}
      {children}
      <FieldMessage id={messageId} error={error} helperText={helperText} />
    </div>
  );
}
