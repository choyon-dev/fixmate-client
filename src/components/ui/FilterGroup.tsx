import React from "react";
import { cn } from "@/lib/utils";

export function FilterGroup({
  title,
  onClear,
  children,
  className,
}: {
  title: string;
  onClear?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <fieldset className={cn("flex flex-col gap-2 border-t-2 border-line pt-5 first:border-t-0 first:pt-0", className)}>
      <div className="flex items-center justify-between gap-3">
        <legend className="float-left font-head text-[1.0625rem] font-bold text-ink">{title}</legend>
        {onClear && (
          <button
            type="button"
            onClick={onClear}
            className="rounded-full px-2 py-1 text-small font-semibold text-brand transition-colors hover:bg-brand-soft"
          >
            Clear
          </button>
        )}
      </div>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}
