import React from "react";
import { cn } from "@/lib/utils";
import { FormField, controlVariants, useFieldIds, type ControlSize } from "@/components/ui/FormField";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  helperText?: string;
  error?: string;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  size?: ControlSize;
  fieldClassName?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, fieldClassName, label, helperText, error, leadingIcon, trailingIcon, size, id, required, "aria-describedby": describedBy, ...props }, ref) => {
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
        className={fieldClassName}
      >
        <div className="relative flex items-center">
          {leadingIcon && (
            <span aria-hidden className="pointer-events-none absolute left-4 flex text-muted [&_svg]:size-5">
              {leadingIcon}
            </span>
          )}
          <input
            ref={ref}
            id={fieldId}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={[hasMessage ? messageId : null, describedBy].filter(Boolean).join(" ") || undefined}
            className={cn(
              controlVariants({ invalid: Boolean(error), size }),
              leadingIcon && "pl-11.5",
              trailingIcon && "pr-11.5",
              className
            )}
            {...props}
          />
          {trailingIcon && <span className="absolute right-4 flex text-muted [&_svg]:size-5">{trailingIcon}</span>}
        </div>
      </FormField>
    );
  }
);

Input.displayName = "Input";
