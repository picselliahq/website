"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { cx } from "@/components/v2/cx";

export type FeatureSlide = {
  key: string;
  label: string;
  caption: string;
  href: "/datalake" | "/dataset-management" | "/labeling-tool" | "/ai-factory" | "/reliability-engine";
  img: string;
  alt: string;
};

const INTERVAL = 5500;

/**
 * Platform hero: a coverflow of product captures. The active capture sits in
 * the middle with its neighbours peeking on each side; tabs above, a caption
 * card below. Auto-advances, pauses on hover/focus and when motion is reduced.
 */
export default function FeatureCarousel({ slides, exploreLabel }: { slides: FeatureSlide[]; exploreLabel: string }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const n = slides.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % n), INTERVAL);
    return () => window.clearTimeout(id);
  }, [active, paused, reduced, n]);

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);
  const slide = slides[active];

  return (
    <div
      ref={root}
      className="flex flex-col items-center gap-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => !root.current?.contains(e.relatedTarget as Node) && setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
    >
      {/* Tabs */}
      <div role="tablist" aria-label="Platform features" className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-ink-line-2 bg-ink-950/70 p-1 backdrop-blur">
        {slides.map((s, i) => (
          <button
            key={s.key}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="platform-carousel-stage"
            onClick={() => go(i)}
            className={cx(
              "relative shrink-0 overflow-hidden rounded-full px-4 py-2 text-[13px] font-medium transition-colors motion-reduce:transition-none md:text-[14px]",
              i === active ? "bg-white text-ink-900" : "text-grey-300 hover:text-white",
            )}
          >
            {s.label}
            {i === active && !reduced && (
              <span
                key={`${active}-${paused}`}
                aria-hidden="true"
                className={cx("absolute inset-x-3 bottom-1 h-[2px] origin-left rounded-full bg-accent", !paused && "pcs-carousel-progress")}
                style={{ animationDuration: `${INTERVAL}ms` }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Stage */}
      <div id="platform-carousel-stage" aria-live="polite" className="relative w-full">
        <div className="relative mx-auto aspect-[16/10] w-full max-w-[1000px]">
          {slides.map((s, i) => {
            let off = i - active;
            if (off > n / 2) off -= n;
            if (off < -n / 2) off += n;
            const visible = Math.abs(off) <= 1;
            return (
              <button
                key={s.key}
                type="button"
                tabIndex={off === 0 ? -1 : visible ? 0 : -1}
                aria-hidden={off !== 0}
                aria-label={off === 0 ? undefined : s.label}
                onClick={() => off !== 0 && go(i)}
                className={cx(
                  "absolute inset-0 overflow-hidden rounded-[12px] border border-ink-line-2 bg-ink-950 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  off === 0 ? "z-[3] cursor-default" : "z-[1] cursor-pointer",
                  !visible && "pointer-events-none",
                )}
                style={{
                  transform: `translateX(${off * 62}%) scale(${off === 0 ? 1 : 0.78})`,
                  opacity: visible ? 1 : 0,
                  filter: off === 0 ? "none" : "saturate(0.6)",
                }}
              >
                <Image
                  src={s.img}
                  alt={off === 0 ? s.alt : ""}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1024px) 1000px, 100vw"
                  // Product captures: serve the source file as is, the optimizer's
                  // q=75 re-encode blurs UI text.
                  unoptimized
                  className="object-cover object-top"
                />
                {/* Dim the neighbours with an opaque overlay, so the hero background never shows through */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-ink-950 transition-opacity duration-700 motion-reduce:transition-none"
                  style={{ opacity: off === 0 ? 0 : 0.7 }}
                />
              </button>
            );
          })}

          {/* Stage label, as in a product tour */}
          <span className="absolute -top-3 left-1/2 z-[4] -translate-x-1/2 rounded-full border border-ink-line-2 bg-ink-950 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-grey-300">
            {active + 1} / {n}
          </span>

        </div>
          {/* Caption card: below the capture on mobile, overlapping it from md */}
          <div className="relative z-[4] mx-auto mt-4 w-[min(100%,460px)] md:absolute md:-bottom-6 md:left-1/2 md:mt-0 md:w-[min(92%,460px)] md:-translate-x-1/2 rounded-[10px] border border-ink-line-2 bg-ink-950/95 px-5 py-4 text-center backdrop-blur">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">{slide.label}</p>
            <p className="mt-1 text-[15px] leading-snug text-white">{slide.caption}</p>
            <Link href={slide.href} className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-grey-300 hover:text-white">
              {exploreLabel} <span aria-hidden="true">→</span>
            </Link>
          </div>
      </div>
    </div>
  );
}
