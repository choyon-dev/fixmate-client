import React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { FormField, controlVariants, useFieldIds, type ControlSize } from "@/components/ui/FormField";

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label?: string;
  helperText?: string;
  error?: string;
  options?: { value: string; label: string }[];
  size?: ControlSize;
  fieldClassName?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, fieldClassName, label, helperText, error, options, size, children, id, required, ...props }, ref) => {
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
          <select
            ref={ref}
            id={fieldId}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={hasMessage ? messageId : undefined}
            className={cn(controlVariants({ invalid: Boolean(error), size }), "cursor-pointer appearance-none pr-11", className)}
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
          <ChevronDown aria-hidden className="pointer-events-none absolute right-4 size-5 text-muted" />
        </div>
      </FormField>
    );
  }
);

Select.displayName = "Select";
