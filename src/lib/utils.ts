import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "h1", "h2", "h3", "body", "small", "caption"],
      color: [
        "canvas",
        "surface",
        "sunken",
        "line",
        "line-strong",
        "ink",
        "muted",
        "brand",
        "brand-hover",
        "on-brand",
        "brand-soft",
        "red",
        "red-soft",
        "on-red",
        "yellow",
        "yellow-soft",
        "on-yellow",
        "yellow-ink",
        "deep",
        "on-deep",
        "on-deep-muted",
        "deep-line",
        "scrim",
        "overlay",
        "on-overlay",
        "focus",
        "danger",
        "danger-soft",
        "on-danger",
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
      radius: ["control", "card", "tile", "sheet"],
      shadow: ["lift"],
      font: ["head"],
      ease: ["settle"],
      container: ["page"],
      animate: ["fade-in", "rise-in", "slide-in-right", "shimmer", "strike"],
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

export function formatDate(dateString: string | Date) {
  const date = typeof dateString === "string" ? new Date(dateString) : dateString;
  if (isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
