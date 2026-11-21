"use client";

import { Toaster } from "sonner";
import { useTheme } from "@/context/ThemeContext";

export function ThemedToaster() {
  const { theme } = useTheme();
  return (
    <Toaster
      theme={theme}
      position="bottom-right"
      closeButton
      toastOptions={{
        className: "font-sans",
        style: {
          background: "var(--surface)",
          color: "var(--ink)",
          border: "1px solid var(--line)",
          borderRadius: "16px",
        },
      }}
    />
  );
}
