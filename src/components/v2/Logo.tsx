import Image from "next/image";
import { LOGOS, type LogoName } from "./logos";
import { cx } from "./cx";

/** One customer logo, monochrome (black on light, white on dark). */
export default function Logo({
  name,
  tone = "light",
  width,
  className,
}: {
  name: LogoName;
  tone?: "light" | "dark";
  /** Display width in px (defaults to the handoff width). */
  width?: number;
  className?: string;
}) {
  const l = LOGOS[name];
  const w = width ?? l.width;
  const h = Math.round(w / l.ratio);
  return (
    <Image
      src={l.src}
      alt={l.alt}
      width={w}
      height={h}
      className={cx(
        "block h-auto max-w-full",
        tone === "dark" ? "brightness-0 invert opacity-[0.88]" : "brightness-0 opacity-[0.86]",
        className,
      )}
      style={{ width: w }}
    />
  );
}
