"use client";

import React, { useId, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { IconButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useDismissableLayer } from "@/lib/useDismissableLayer";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl";
}

const maxWidthStyles = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

export function Modal({ isOpen, onClose, title, description, children, footer, maxWidth = "md" }: ModalProps) {
  const titleId = useId();
  const descriptionId = useId();
  const panelRef = useDismissableLayer<HTMLDivElement>({ isOpen, onClose, trapFocus: true, lockScroll: true });

  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  if (!isOpen || !isClient) return null;

  return createPortal(
    <div className="fixed inset-0 z-70 flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div aria-hidden onClick={onClose} className="fixed inset-0 animate-fade-in bg-scrim" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className={cn(
          "relative z-10 flex max-h-[90dvh] w-full animate-rise-in flex-col overflow-hidden rounded-t-sheet bg-surface shadow-lift sm:rounded-[24px]",
          maxWidthStyles[maxWidth]
        )}
      >
        <div className="flex items-start justify-between gap-4 px-6 pb-2 pt-6">
          <div className="flex flex-col gap-1">
            <h2 id={titleId} className="font-head text-h3 font-bold text-ink">
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className="text-small text-muted">
                {description}
              </p>
            )}
          </div>
          <IconButton label="Close" onClick={onClose} className="-mr-2 -mt-1" icon={<X aria-hidden />} />
        </div>
        <div className="flex-1 overflow-y-auto px-6 pb-6 text-base text-muted">{children}</div>
        {footer && (
          <div className="flex flex-col-reverse gap-3 px-6 pb-6 sm:flex-row sm:justify-end">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
