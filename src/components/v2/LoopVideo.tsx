"use client";

import { useEffect, useRef } from "react";

type Props = {
  /** Sources in order of preference, e.g. webm first, mp4 as fallback. */
  sources: { src: string; type: string }[];
  poster: string;
  width: number;
  height: number;
  /** Describes the video for screen readers (it is a picture, not a player). */
  label: string;
  className?: string;
};

/**
 * Muted, looping clip used like an animated screenshot.
 * It only plays while on screen and stays on its poster frame for visitors
 * who prefer reduced motion, so it costs no CPU or battery off screen.
 */
export default function LoopVideo({ sources, poster, width, height, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      className={className}
    >
      {sources.map((s) => (
        <source key={s.src} src={s.src} type={s.type} />
      ))}
    </video>
  );
}
