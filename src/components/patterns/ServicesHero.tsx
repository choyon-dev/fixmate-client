import React from "react";
import { ImageCarousel, type CarouselSlide } from "@/components/ui/ImageCarousel";
import { cn } from "@/lib/utils";

export function ServicesHero({
  title,
  description,
  slides,
  slidesLabel = "Recently added repairs",
  className,
}: {
  title: string;
  description?: string;
  slides: CarouselSlide[];
  slidesLabel?: string;
  className?: string;
}) {
  return (
    <div className={cn("grid items-center gap-8 md:grid-cols-[1.25fr_1fr] md:gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16", className)}>
      <div className="flex flex-col gap-4">
        <h1 className="max-w-[14ch] font-head text-display font-extrabold text-ink">{title}</h1>
        {description && <p className="max-w-[46ch] text-body text-muted">{description}</p>}
      </div>
      {slides.length > 0 && (
        <ImageCarousel
          slides={slides}
          label={slidesLabel}
          sizes="(min-width: 1024px) 460px, (min-width: 768px) 40vw, 92vw"
          frameClassName="aspect-[16/10]"
          className="w-full max-w-[30rem] md:justify-self-end"
        />
      )}
    </div>
  );
}
