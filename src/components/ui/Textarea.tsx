import React from "react";
import { cn } from "@/lib/utils";
import { FormField, controlVariants, useFieldIds } from "@/components/ui/FormField";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  fieldClassName?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, fieldClassName, label, helperText, error, id, required, rows = 4, ...props }, ref) => {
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
        <textarea
          ref={ref}
          id={fieldId}
          rows={rows}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          className={cn(controlVariants({ invalid: Boolean(error) }), "h-auto min-h-28 resize-y py-3", className)}
          {...props}
        />
      </FormField>
    );
  }
);

Textarea.displayName = "Textarea";
