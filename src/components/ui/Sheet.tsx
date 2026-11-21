"use client";

import React, { useId } from "react";
import { X } from "lucide-react";
import { IconButton } from "@/components/ui/Button";
import { useDismissableLayer } from "@/lib/useDismissableLayer";
import { cn } from "@/lib/utils";

export interface SheetProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function Sheet({ isOpen, onClose, title, children, footer, className }: SheetProps) {
  const titleId = useId();
  const panelRef = useDismissableLayer<HTMLDivElement>({ isOpen, onClose, trapFocus: true, lockScroll: true });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-70 flex items-end justify-center">
      <div aria-hidden onClick={onClose} className="fixed inset-0 animate-fade-in bg-scrim" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          "relative z-10 flex max-h-[85dvh] w-full max-w-lg animate-rise-in flex-col rounded-t-sheet bg-surface shadow-lift",
          className
        )}
      >
        <div aria-hidden className="mx-auto mt-2.5 h-1.5 w-12 rounded-full bg-line" />
        <div className="flex items-center justify-between gap-4 px-6 pb-2 pt-3">
          <h2 id={titleId} className="font-head text-h3 font-bold text-ink">
            {title}
          </h2>
          <IconButton label="Close" onClick={onClose} className="-mr-2" icon={<X aria-hidden />} />
        </div>
        <div className="flex-1 overflow-y-auto px-6 pb-6">{children}</div>
        {footer && <div className="border-t-2 border-line px-6 py-4">{footer}</div>}
      </div>
    </div>
  );
}
