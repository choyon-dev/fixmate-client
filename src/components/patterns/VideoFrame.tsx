"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { IconButton } from "@/components/ui/Button";
import { usePrefersReducedMotion } from "@/lib/useMediaQuery";
import { cn } from "@/lib/utils";

export function VideoFrame({
  src,
  poster,
  className,
}: {
  src: string;
  poster: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isPaused = userPaused ?? (mounted ? prefersReducedMotion : false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPaused) video.pause();
    else void video.play().catch(() => undefined);
  }, [isPaused]);

  return (
    <div className={cn("relative aspect-[4/3] overflow-hidden rounded-sheet bg-sunken", className)}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
        className="size-full object-cover"
      />
      <IconButton
        label={isPaused ? "Play background video" : "Pause background video"}
        variant="inverse"
        onClick={() => setUserPaused(!isPaused)}
        className="absolute right-4 top-4"
        icon={isPaused ? <Play aria-hidden /> : <Pause aria-hidden />}
      />
    </div>
  );
}
