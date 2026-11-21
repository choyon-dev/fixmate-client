import React from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function AuthShell({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section aria-labelledby="auth-title" className="py-12 sm:py-16 lg:py-20">
      <Container>
        <div className={cn("mx-auto w-full max-w-[30rem] rounded-sheet border-2 border-line bg-surface p-6 sm:p-9", className)}>
          <div className="mb-7 flex flex-col gap-2">
            <h1 id="auth-title" className="font-head text-h1 font-extrabold text-ink">
              {title}
            </h1>
            {description && <p className="text-body text-muted">{description}</p>}
          </div>
          {children}
        </div>
      </Container>
    </section>
  );
}
