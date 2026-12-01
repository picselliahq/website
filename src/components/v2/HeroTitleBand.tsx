import type { ReactNode } from "react";
import Image from "next/image";
import Container from "./Container";
import { cx } from "./cx";
import { heroToneClass, heroTitleClass, HeroLede, isDarkHero, type HeroTone } from "./heroShared";

/**
 * Title row (h1 left, lede + actions right) followed by a full-width image
 * band. Pattern: defense, industries, customers, case studies.
 * Pass band={...} for a custom band (image + overlays); children render
 * inside the band container above the image (absolute overlays).
 */
export default function HeroTitleBand({
  tone = "black",
  top,
  title,
  lede,
  actions,
  below,
  image,
  band,
  children,
  bandClassName = "h-[320px] sm:h-[440px] lg:h-[640px]",
  bandFade = true,
  className,
  titleClassName,
}: {
  tone?: HeroTone;
  top?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
  /** Full-width row under the title row (e.g. case study facts). */
  below?: ReactNode;
  image?: { src: string; alt: string; className?: string };
  band?: ReactNode;
  children?: ReactNode;
  bandClassName?: string;
  /** Gradient into the next section at the band bottom (dark tones). */
  bandFade?: boolean;
  className?: string;
  titleClassName?: string;
}) {
  const dark = isDarkHero(tone);
  const hasRight = Boolean(lede || actions);
  return (
    <section className={cx(heroToneClass[tone], "pt-nav", className)}>
      <Container className="flex flex-col gap-10 pt-10 pb-10 md:pt-16 md:pb-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:gap-[72px]">
          <div className="flex min-w-0 flex-col gap-5 lg:flex-[1.4_1_0%]">
            {top}
            <h1 className={cx(heroTitleClass, "lg:text-[clamp(48px,6.2vw,92px)] lg:leading-[0.96] tracking-[-0.045em]", titleClassName)}>
              {title}
            </h1>
          </div>
          {hasRight && (
            <div className="flex min-w-0 flex-col gap-7 lg:flex-[1_1_0%]">
              {lede && <HeroLede dark={dark}>{lede}</HeroLede>}
              {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
            </div>
          )}
        </div>
        {below}
      </Container>
      {(band || image) && (
        <div className={cx("relative overflow-hidden", bandClassName)}>
          {band ??
            (image && (
              <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className={cx("object-cover", image.className)} />
            ))}
          {children}
          {dark && bandFade && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[120px] bg-[linear-gradient(180deg,rgba(10,10,10,0)_0%,rgba(10,10,10,0.7)_100%)]"
            />
          )}
        </div>
      )}
    </section>
  );
}
