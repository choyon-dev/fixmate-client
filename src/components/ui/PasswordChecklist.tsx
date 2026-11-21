import React from "react";
import { Check, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

export const passwordRules = [
  { id: "length", label: "At least 6 characters", test: (value: string) => value.length >= 6 },
  { id: "upper", label: "One uppercase letter", test: (value: string) => /[A-Z]/.test(value) },
  { id: "lower", label: "One lowercase letter", test: (value: string) => /[a-z]/.test(value) },
];

export function isPasswordValid(value: string) {
  return passwordRules.every((rule) => rule.test(value));
}

export function PasswordChecklist({ value, id, className }: { value: string; id?: string; className?: string }) {
  return (
    <ul id={id} aria-label="Password rules" className={cn("flex flex-col gap-1.5", className)}>
      {passwordRules.map((rule) => {
        const met = rule.test(value);
        return (
          <li key={rule.id} className={cn("flex items-center gap-2 text-small transition-colors", met ? "text-status-done" : "text-muted")}>
            {met ? <Check aria-hidden className="size-4" strokeWidth={3} /> : <Circle aria-hidden className="size-4" />}
            <span>{rule.label}</span>
            <span className="sr-only">{met ? "met" : "not met yet"}</span>
          </li>
        );
      })}
    </ul>
  );
}
