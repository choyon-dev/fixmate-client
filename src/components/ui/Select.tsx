import React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { FormField, controlBorder, controlStyles, useFieldIds } from "@/components/ui/FormField";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  error?: string;
  options?: { value: string; label: string }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, helperText, error, options, children, id, required, ...props }, ref) => {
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
          <select
            ref={ref}
            id={fieldId}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={hasMessage ? messageId : undefined}
            className={cn(controlStyles, controlBorder(error), "h-12 cursor-pointer appearance-none pl-3.5 pr-10", className)}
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
          <ChevronDown aria-hidden className="pointer-events-none absolute right-3.5 size-4 text-ink-muted" />
        </div>
      </FormField>
    );
  }
);

Select.displayName = "Select";
