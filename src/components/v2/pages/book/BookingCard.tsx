"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import CalBooking from "@/components/CalBooking";
import { ArrowIcon, buttonClasses, cx } from "@/components/v2";
import { trackEvent } from "@/lib/track";

type CellState = "out" | "free" | "busy" | "selected";

// Static preview of the December 2026 month grid from the design. The real
// availability lives in the Cal.com embed opened by any slot or the main CTA.
const CELLS: { n: number; s: CellState }[] = [
  { n: 30, s: "out" },
  ...[1, 2, 3].map((n) => ({ n, s: "free" as const })),
  ...[4, 5, 6, 7].map((n) => ({ n, s: "busy" as const })),
  { n: 8, s: "free" },
  { n: 9, s: "selected" },
  { n: 10, s: "free" },
  ...[11, 12, 13].map((n) => ({ n, s: "busy" as const })),
  ...[14, 15, 16, 17].map((n) => ({ n, s: "free" as const })),
  ...[18, 19, 20].map((n) => ({ n, s: "busy" as const })),
  ...[21, 22].map((n) => ({ n, s: "free" as const })),
  ...[23, 24, 25, 26, 27, 28, 29, 30, 31].map((n) => ({ n, s: "busy" as const })),
  ...[1, 2, 3].map((n) => ({ n, s: "out" as const })),
];

const CELL_CLASS: Record<CellState, string> = {
  out: "text-grey-300",
  busy: "text-grey-400",
  free: "bg-[#E8FBF2] font-semibold text-[#0A6B42]",
  selected: "bg-ink-800 font-semibold text-paper",
};

export type BookingCardCopy = {
  altThibaut: string;
  altPierre: string;
  title: string;
  meta: string;
  month: string;
  days: string[];
  day: string;
  slots: string[];
  tz: string;
  pick: string;
};

export default function BookingCard({ copy, calLink }: { copy: BookingCardCopy; calLink: string }) {
  const [open, setOpen] = useState(false);
  const embedRef = useRef<HTMLDivElement>(null);

  const openCal = (section: string, slot?: string) => {
    trackEvent("cal_booking_opened", { page: "book", section, ...(slot && { slot }) });
    if (open) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      embedRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    embedRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [open]);

  return (
    <>
      <div className="flex min-w-0 flex-col gap-6 rounded-[14px] border border-paper-line bg-paper p-5 shadow-[0_30px_80px_rgba(0,0,0,0.10)] sm:p-8">
        <div className="flex items-center gap-3.5">
          <div className="flex">
            <Image src="/v2/img/portrait-of-thibaut-lucas.webp" alt={copy.altThibaut} width={40} height={40} className="size-10 rounded-full border-2 border-paper object-cover" />
            <Image src="/v2/img/portrait-of-pierre-nicolas-tiffreau.webp" alt={copy.altPierre} width={40} height={40} className="-ml-2.5 size-10 rounded-full border-2 border-paper object-cover" />
          </div>
          <div className="flex flex-col">
            <span className="text-[17px] font-semibold">{copy.title}</span>
            <span className="text-sm text-grey-500">{copy.meta}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-base font-semibold">{copy.month}</span>
              <span className="text-lg text-grey-400" aria-hidden="true">‹ ›</span>
            </div>
            <div className="grid grid-cols-7 gap-1" aria-hidden="true">
              {copy.days.map((d) => (
                <span key={d} className="text-center text-xs text-grey-500">{d}</span>
              ))}
              {CELLS.map((c, i) => (
                <span key={i} className={cx("flex h-10 items-center justify-center rounded-md text-sm", CELL_CLASS[c.s])}>{c.n}</span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="text-base font-semibold">{copy.day}</span>
            {copy.slots.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => openCal("slots", slot)}
                className="flex min-h-11 items-center justify-center rounded-md border border-accent text-[15px] font-semibold text-ink-800 transition-colors hover:bg-accent/10 motion-reduce:transition-none"
              >
                {slot}
              </button>
            ))}
            <span className="text-[13px] text-grey-500">{copy.tz}</span>
          </div>
        </div>

        <button type="button" onClick={() => openCal("card")} className={buttonClasses({ variant: "primary", size: "lg", className: "w-full justify-center" })}>
          {copy.pick}
          <ArrowIcon />
        </button>
      </div>

      <div ref={embedRef} id="book-embed" className={cx("col-span-full scroll-mt-28", !open && "hidden")}>
        {open && (
          <div className="h-[720px] overflow-hidden rounded-[14px] border border-paper-line bg-paper">
            <CalBooking calLink={calLink} source="book" theme="light" />
          </div>
        )}
      </div>
    </>
  );
}
