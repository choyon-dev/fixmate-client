"use client";

import React, { useEffect, useId, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { IconButton } from "@/components/ui/Button";
import { usePrefersReducedMotion } from "@/lib/useMediaQuery";
import { cn } from "@/lib/utils";

export interface CarouselSlide {
  src: string;
  alt: string;
}

export function ImageCarousel({
  slides,
  label,
  interval = 4500,
  sizes = "(min-width: 1024px) 560px, 92vw",
  frameClassName = "aspect-[4/3]",
  className,
}: {
  slides: CarouselSlide[];
  label: string;
  interval?: number;
  sizes?: string;
  frameClassName?: string;
  className?: string;
}) {
  const id = useId();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const count = slides.length;
  const isPlaying = count > 1 && !prefersReducedMotion && !userPaused && !isHovered && !hasFocus && !isHidden;

  useEffect(() => {
    const onVisibility = () => setIsHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % count), interval);
    return () => window.clearInterval(timer);
  }, [isPlaying, count, interval]);

  if (count === 0) return null;
  const active = index % count;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("flex flex-col gap-3", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setHasFocus(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHasFocus(false);
      }}
    >
      <div id={`${id}-slides`} aria-live={isPlaying ? "off" : "polite"} className={cn("relative overflow-hidden rounded-sheet bg-sunken", frameClassName)}>
        {slides.map((slide, slideIndex) => {
          const isActive = slideIndex === active;
          return (
            <div
              key={slide.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slideIndex + 1} of ${count}`}
              aria-hidden={!isActive}
              className={cn(
                "absolute inset-0 transition-opacity duration-700 ease-settle",
                isActive ? "opacity-100" : "opacity-0"
              )}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes={sizes}
                priority={slideIndex === 0}
                className={cn(
                  "object-cover transition-transform ease-linear",
                  isActive && isPlaying ? "scale-[1.06]" : "scale-100"
                )}
                style={{ transitionDuration: isActive && isPlaying ? `${interval + 700}ms` : "0ms" }}
              />
            </div>
          );
        })}
      </div>
      {count > 1 && (
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1" role="group" aria-label="Choose a photo">
            {slides.map((slide, slideIndex) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Show photo ${slideIndex + 1} of ${count}: ${slide.alt}`}
                aria-controls={`${id}-slides`}
                aria-current={slideIndex === active ? "true" : undefined}
                onClick={() => setIndex(slideIndex)}
                className="group grid size-7 place-items-center rounded-full"
              >
                <span
                  className={cn(
                    "block h-2 rounded-full transition-all duration-300",
                    slideIndex === active ? "w-6 bg-brand" : "w-2 bg-line-strong group-hover:bg-ink"
                  )}
                />
              </button>
            ))}
          </div>
          {!prefersReducedMotion && (
            <IconButton
              label={userPaused ? "Play slideshow" : "Pause slideshow"}
              size="sm"
              variant="outline"
              onClick={() => setUserPaused((paused) => !paused)}
              icon={userPaused ? <Play aria-hidden /> : <Pause aria-hidden />}
            />
          )}
        </div>
      )}
    </section>
  );
}
