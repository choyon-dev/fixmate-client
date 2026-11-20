import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "h1", "h2", "h3", "body", "small", "caption"],
      color: [
        "ground",
        "sheet",
        "sunken",
        "line",
        "line-strong",
        "ink",
        "ink-muted",
        "action",
        "action-hover",
        "on-action",
        "action-soft",
        "deep",
        "on-deep",
        "on-deep-muted",
        "deep-line",
        "danger",
        "danger-soft",
        "danger-solid",
        "on-danger",
        "scrim",
        "status-requested",
        "status-requested-fill",
        "status-accepted",
        "status-accepted-fill",
        "status-progress",
        "status-progress-fill",
        "status-done",
        "status-done-fill",
        "status-rejected",
        "status-rejected-fill",
        "status-neutral",
        "status-neutral-fill",
      ],
      radius: ["control", "card", "sheet"],
      shadow: ["float"],
      font: ["display"],
      ease: ["settle"],
      container: ["page"],
      animate: ["fade-in", "rise-in", "slide-in-right"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}
