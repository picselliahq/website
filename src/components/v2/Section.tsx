import type { ReactNode } from "react";
import Container from "./Container";
import { cx } from "./cx";

export type SectionTone =
  | "light" // #FFFFFF
  | "lightAlt" // #F3F4F6
  | "paper50" // #FAFAF9
  | "paper200" // #F7F7F5
  | "dark" // #171717
  | "darker" // #0E0E0E
  | "black" // #0A0A0A
  | "use"; // #1FC7FF band, dark text

export type SectionSpacing = "none" | "xs" | "sm" | "md" | "lg" | "xl";

export const sectionToneClass: Record<SectionTone, string> = {
  light: "bg-paper text-ink-800",
  lightAlt: "bg-paper-100 text-ink-800",
  paper50: "bg-paper-50 text-ink-800",
  paper200: "bg-paper-200 text-ink-800",
  dark: "bg-ink-800 text-white",
  darker: "bg-ink-900 text-white",
  black: "bg-ink-950 text-white",
  use: "bg-use text-ink-950",
};

const spacingClass: Record<SectionSpacing, string> = {
  none: "",
  xs: "py-10 md:py-14", // 40-56: thin bands (logo strip, use band)
  sm: "py-16 md:py-24", // 64-96
  md: "py-20 md:py-28", // 80-112: default
  lg: "py-20 md:py-32", // 80-128
  xl: "py-24 md:py-36", // 96-144: closing CTA bands
};

export function isDarkTone(tone: SectionTone) {
  return tone === "dark" || tone === "darker" || tone === "black";
}

/**
 * Page section. Renders <section> with the tone background and a Container.
 * Pass bare to skip the Container (full-bleed content).
 */
export default function Section({
  tone = "light",
  spacing = "md",
  bare = false,
  id,
  className,
  containerClassName,
  border,
  children,
  ariaLabel,
}: {
  tone?: SectionTone;
  spacing?: SectionSpacing;
  bare?: boolean;
  id?: string;
  className?: string;
  containerClassName?: string;
  /** Adds a 1px top border in the tone's line colour. */
  border?: boolean;
  children: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cx(
        sectionToneClass[tone],
        border && (isDarkTone(tone) ? "border-t border-ink-line" : "border-t border-paper-line"),
        className,
      )}
    >
      {bare ? (
        children
      ) : (
        <Container className={cx(spacingClass[spacing], containerClassName)}>{children}</Container>
      )}
    </section>
  );
}
