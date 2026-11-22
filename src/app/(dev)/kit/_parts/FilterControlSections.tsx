"use client";

import React, { useState } from "react";
import { FilterGroup } from "@/components/ui/FilterGroup";
import { ImageCarousel, type CarouselSlide } from "@/components/ui/ImageCarousel";
import { CheckboxList, RadioList } from "@/components/ui/OptionList";
import { RangeSlider, type RangeValue } from "@/components/ui/RangeSlider";
import type { ServiceFilterOptions } from "@/lib/serviceQuery";
import { formatPrice } from "@/lib/utils";
import { KitSection } from "./KitSection";

export function FilterControlSections({ slides, options }: { slides: CarouselSlide[]; options: ServiceFilterOptions }) {
  const [range, setRange] = useState<RangeValue>({ min: null, max: null });
  const [durations, setDurations] = useState<string[]>([]);
  const [rating, setRating] = useState("");

  return (
    <KitSection id="filter-controls" title="Carousel and filter controls">
      <div className="grid gap-10 lg:grid-cols-2">
        <ImageCarousel slides={slides} label="Kit carousel" />
        <div className="flex flex-col gap-5">
          <FilterGroup title="Range slider" onClear={range.min !== null || range.max !== null ? () => setRange({ min: null, max: null }) : undefined}>
            <RangeSlider label="Starting price" bounds={options.priceRange} value={range} onCommit={setRange} format={formatPrice} />
          </FilterGroup>
          <FilterGroup title="Checkbox list" onClear={durations.length ? () => setDurations([]) : undefined}>
            <CheckboxList
              values={durations}
              onChange={setDurations}
              items={options.durations.map(({ value, label, serviceCount }) => ({ value, label, count: serviceCount }))}
            />
          </FilterGroup>
          <FilterGroup title="Radio list">
            <RadioList
              name="kit-rating"
              value={rating}
              onChange={setRating}
              items={[{ value: "", label: "Any rating" }, ...options.ratings.map(({ value, label, serviceCount }) => ({ value, label, count: serviceCount }))]}
            />
          </FilterGroup>
        </div>
      </div>
    </KitSection>
  );
}
