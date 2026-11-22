import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChoiceProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: React.ReactNode;
  description?: React.ReactNode;
  meta?: React.ReactNode;
}

function ChoiceText({ label, description, meta }: { label: React.ReactNode; description?: React.ReactNode; meta?: React.ReactNode }) {
  return (
    <span className="flex min-w-0 flex-1 items-start justify-between gap-3 pt-px">
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-base font-medium text-ink">{label}</span>
        {description && <span className="text-small text-muted">{description}</span>}
      </span>
      {meta !== undefined && <span className="shrink-0 text-small text-muted tabular-nums">{meta}</span>}
    </span>
  );
}

const choiceLabelStyles = "inline-flex min-h-11 cursor-pointer items-start gap-3 py-2 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-55";

export const Checkbox = React.forwardRef<HTMLInputElement, ChoiceProps>(({ label, description, meta, className, ...props }, ref) => (
  <label className={cn(choiceLabelStyles, className)}>
    <span className="relative mt-0.5 grid size-5.5 shrink-0 place-items-center">
      <input
        ref={ref}
        type="checkbox"
        className="peer size-5.5 cursor-pointer appearance-none rounded-[7px] border-2 border-line-strong bg-surface transition-colors checked:border-brand checked:bg-brand hover:border-ink checked:hover:border-brand-hover checked:hover:bg-brand-hover disabled:cursor-not-allowed"
        {...props}
      />
      <Check aria-hidden strokeWidth={3} className="pointer-events-none absolute size-3.5 text-on-brand opacity-0 peer-checked:opacity-100" />
    </span>
    <ChoiceText label={label} description={description} meta={meta} />
  </label>
));

Checkbox.displayName = "Checkbox";

export const Radio = React.forwardRef<HTMLInputElement, ChoiceProps>(({ label, description, meta, className, ...props }, ref) => (
  <label className={cn(choiceLabelStyles, className)}>
    <span className="relative mt-0.5 grid size-5.5 shrink-0 place-items-center">
      <input
        ref={ref}
        type="radio"
        className="peer size-5.5 cursor-pointer appearance-none rounded-full border-2 border-line-strong bg-surface transition-colors checked:border-brand hover:border-ink checked:hover:border-brand-hover disabled:cursor-not-allowed"
        {...props}
      />
      <span aria-hidden className="pointer-events-none absolute size-2.5 rounded-full bg-brand opacity-0 peer-checked:opacity-100" />
    </span>
    <ChoiceText label={label} description={description} meta={meta} />
  </label>
));

Radio.displayName = "Radio";

export const Switch = React.forwardRef<HTMLInputElement, ChoiceProps>(({ label, description, meta, className, ...props }, ref) => (
  <label className={cn(choiceLabelStyles, "items-center", className)}>
    <span className="relative inline-flex shrink-0">
      <input ref={ref} type="checkbox" role="switch" className="peer sr-only" {...props} />
      <span
        aria-hidden
        className="h-7 w-11.5 rounded-full bg-line-strong transition-colors duration-150 peer-checked:bg-brand peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute left-1 top-1 size-5 rounded-full bg-white shadow-sm transition-transform duration-200 ease-settle peer-checked:translate-x-4.5"
      />
    </span>
    <ChoiceText label={label} description={description} meta={meta} />
  </label>
));

Switch.displayName = "Switch";
