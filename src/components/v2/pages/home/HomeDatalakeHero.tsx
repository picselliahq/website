import Image from "next/image";
import { cx } from "@/components/v2/cx";

/**
 * Home hero background: one pre-rendered data lake image grouped by
 * similarity, with HTML labels on top (decorative, aria-hidden) and two
 * gradients that keep the hero text readable. Positions are percentages of
 * the hero, as in the handoff. Below md only the search pill and the green
 * chip stay, moved to the free space above the text.
 */
const GREY_CHIPS = [
  { key: "assembly", pos: "left-[68%] top-[8%]" },
  { key: "power", pos: "left-[92%] top-[37%]" },
  { key: "surface", pos: "left-[43%] top-[27%]" },
  { key: "crops", pos: "left-[65%] top-[72%]" },
] as const;

export type HomeDatalakeLabels = Record<(typeof GREY_CHIPS)[number]["key"] | "search" | "aircraft", string>;

export default function HomeDatalakeHero({ labels }: { labels: HomeDatalakeLabels }) {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {/* Drift stays inside the 2% overhang so no edge ever shows (Firefox made it obvious) */}
      <div className="pcs-hero-drift absolute -left-[2%] -top-[2%] h-[104%] w-[104%]">
        <Image
          src="/v2/img/home_hero_datalake.webp"
          alt=""
          fill
          priority
          sizes="104vw"
          className="object-cover object-right"
        />
      </div>

      {GREY_CHIPS.map((c) => (
        <span
          key={c.key}
          className={cx(
            "absolute z-[2] hidden -translate-x-1/2 items-center whitespace-nowrap rounded-[4px] border border-ink-line-2 bg-ink-950/80 px-3 py-1.5 text-[13px] font-medium text-grey-300 md:inline-flex",
            c.pos,
          )}
        >
          {labels[c.key]}
        </span>
      ))}

      <span className="absolute left-5 top-[20%] z-[2] inline-flex items-center gap-2.5 whitespace-nowrap rounded-[6px] border border-accent bg-ink-950/90 px-3.5 py-2 text-[14px] text-white md:left-[62%] md:top-[41%]">
        <span className="size-2 rounded-full bg-accent" />
        {labels.search}
      </span>

      <span className="absolute right-5 top-[29%] z-[2] inline-flex items-center whitespace-nowrap rounded-[4px] bg-accent px-3 py-1.5 text-[13px] font-medium text-ink-900 md:right-auto md:left-[81%] md:top-[77%] md:-translate-x-1/2">
        {labels.aircraft}
      </span>

      <span className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(10,10,10,0.92)_0%,rgba(10,10,10,0.55)_34%,rgba(10,10,10,0)_52%)] max-md:bg-[linear-gradient(180deg,rgba(10,10,10,0)_35%,rgba(10,10,10,0.9)_62%)]" />
      <span className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(10,10,10,0.75)_0%,rgba(10,10,10,0)_13%,rgba(10,10,10,0)_82%,#0A0A0A_100%)]" />
    </div>
  );
}
