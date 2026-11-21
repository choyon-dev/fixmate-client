"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { IconButton } from "@/components/ui/Button";
import { usePrefersReducedMotion } from "@/lib/useMediaQuery";
import { cn } from "@/lib/utils";

export interface MosaicImage {
  src: string;
  alt: string;
}

export function MediaMosaic({
  videoSrc,
  posterSrc,
  images,
  className,
}: {
  videoSrc: string;
  posterSrc: string;
  images: [MosaicImage, MosaicImage];
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const isPaused = userPaused ?? prefersReducedMotion;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPaused) video.pause();
    else void video.play().catch(() => undefined);
  }, [isPaused]);

  const tile = "relative overflow-hidden rounded-[20px] bg-on-deep/10";

  return (
    <div className={cn("grid h-[clamp(300px,34vw,440px)] grid-cols-[1.4fr_1fr] grid-rows-2 gap-3", className)}>
      <div className={cn(tile, "row-span-2")}>
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          tabIndex={-1}
          className="size-full object-cover"
        />
        <IconButton
          label={isPaused ? "Play background video" : "Pause background video"}
          variant="inverse"
          onClick={() => setUserPaused(!isPaused)}
          className="absolute right-3 top-3"
          icon={isPaused ? <Play aria-hidden /> : <Pause aria-hidden />}
        />
      </div>
      {images.map((image) => (
        <div key={image.src} className={tile}>
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 220px, 40vw" className="object-cover" />
        </div>
      ))}
    </div>
  );
}
