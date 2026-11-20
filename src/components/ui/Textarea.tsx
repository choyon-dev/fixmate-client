import React from "react";
import { cn } from "@/lib/utils";
import { FormField, controlBorder, controlStyles, useFieldIds } from "@/components/ui/FormField";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, helperText, error, id, required, rows = 4, ...props }, ref) => {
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
        <textarea
          ref={ref}
          id={fieldId}
          rows={rows}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          className={cn(controlStyles, controlBorder(error), "min-h-28 resize-y px-3.5 py-3", className)}
          {...props}
        />
      </FormField>
    );
  }
);

Textarea.displayName = "Textarea";
