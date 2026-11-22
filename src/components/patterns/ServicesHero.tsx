import React from "react";
import { ImageCarousel, type CarouselSlide } from "@/components/ui/ImageCarousel";
import { SearchPill } from "@/components/patterns/SearchPill";
import { cn } from "@/lib/utils";

export function ServicesHero({
  title,
  slides,
  search,
  maxSearchLength,
  onSearch,
  className,
}: {
  title: string;
  slides: CarouselSlide[];
  search: string;
  maxSearchLength: number;
  onSearch: (value: string) => void;
  className?: string;
}) {
  return (
    <div className={cn("grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14", className)}>
      <div className="flex flex-col gap-7">
        <h1 className="max-w-[14ch] font-head text-display font-extrabold text-ink">{title}</h1>
        <SearchPill defaultValue={search} maxLength={maxSearchLength} onSearch={onSearch} className="max-w-xl" />
      </div>
      {slides.length > 0 && <ImageCarousel slides={slides} label="Recently added repairs" frameClassName="aspect-[16/9] lg:aspect-[4/3]" />}
    </div>
  );
}
