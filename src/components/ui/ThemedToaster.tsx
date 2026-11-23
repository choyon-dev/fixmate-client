"use client";

import React, { useEffect, useState } from "react";
import { Toaster } from "sonner";
import { useTheme } from "@/context/ThemeContext";

export function ThemedToaster() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Toaster
      theme={mounted ? theme : "light"}
      position="bottom-right"
      closeButton
      toastOptions={{
        unstyled: false,
        classNames: {
          toast: "!rounded-2xl !border-0 !bg-deep !text-on-deep !font-sans !text-base !shadow-lift",
          description: "!text-on-deep-muted",
          icon: "!text-yellow",
          closeButton: "!bg-deep !text-on-deep !border-deep-line",
          actionButton: "!bg-yellow !text-on-yellow !font-semibold",
        },
      }}
    />
  );
}
