import type { ReactNode } from "react";
import { cx } from "./cx";

export type HeroTone = "light" | "lightAlt" | "paper50" | "paper200" | "dark" | "darker" | "black";

export const heroToneClass: Record<HeroTone, string> = {
  light: "bg-paper text-ink-800",
  lightAlt: "bg-paper-100 text-ink-800",
  paper50: "bg-paper-50 text-ink-800",
  paper200: "bg-paper-200 text-ink-800",
  dark: "bg-ink-800 text-white",
  darker: "bg-ink-900 text-white",
  black: "bg-ink-950 text-white",
};

export function isDarkHero(tone: HeroTone) {
  return tone === "dark" || tone === "darker" || tone === "black";
}

/** Hero h1: clamp(44px, 6vw, 88px) style scale, responsive. */
export const heroTitleClass =
  "m-0 font-semibold text-[40px] leading-[1.02] tracking-[-0.035em] sm:text-[52px] lg:text-[clamp(52px,6vw,88px)] lg:leading-[0.98]";

export function HeroLede({ children, dark, className }: { children: ReactNode; dark: boolean; className?: string }) {
  return (
    <p className={cx("m-0 text-[17px] md:text-[19px] leading-[1.6]", dark ? "text-grey-300" : "text-grey-600", className)}>
      {children}
    </p>
  );
}
