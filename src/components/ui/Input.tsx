import React from "react";
import { cn } from "@/lib/utils";
import { FormField, controlBorder, controlStyles, useFieldIds } from "@/components/ui/FormField";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, helperText, error, leadingIcon, trailingIcon, id, required, ...props }, ref) => {
    const { fieldId, messageId } = useFieldIds(id, label);
    const hasMessage = Boolean(error || helperText);

    return (
      <FormField
        fieldId={fieldId}
        messageId={messageId}
        label={label}
        helperText={helperText}
        error={error}
        required={required}
      >
        <div className="relative flex items-center">
          {leadingIcon && (
            <span aria-hidden className="pointer-events-none absolute left-3.5 flex text-ink-muted">
              {leadingIcon}
            </span>
          )}
          <input
            ref={ref}
            id={fieldId}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={hasMessage ? messageId : undefined}
            className={cn(
              controlStyles,
              controlBorder(error),
              "h-12 px-3.5",
              leadingIcon && "pl-10",
              trailingIcon && "pr-10",
              className
            )}
            {...props}
          />
          {trailingIcon && <span className="absolute right-3.5 flex text-ink-muted">{trailingIcon}</span>}
        </div>
      </FormField>
    );
  }
);

Input.displayName = "Input";
