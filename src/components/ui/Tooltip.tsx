import React, { useId } from "react";
import { cn } from "@/lib/utils";

export function Tooltip({
  content,
  children,
  className,
}: {
  content: string;
  children: React.ReactElement<{ "aria-describedby"?: string }>;
  className?: string;
}) {
  const id = useId();
  return (
    <span className={cn("group/tooltip relative inline-flex", className)}>
      {React.cloneElement(children, { "aria-describedby": id })}
      <span
        role="tooltip"
        id={id}
        className="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-[10px] bg-deep px-3 py-2 text-small font-medium text-on-deep opacity-0 transition-opacity duration-150 after:absolute after:left-1/2 after:top-full after:-ml-1.5 after:border-6 after:border-transparent after:border-t-deep group-focus-within/tooltip:opacity-100 group-hover/tooltip:opacity-100"
      >
        {content}
      </span>
    </span>
  );
}
