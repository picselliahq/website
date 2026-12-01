import type { ReactNode } from "react";
import Image from "next/image";
import Container from "./Container";
import { cx } from "./cx";
import { heroToneClass, heroTitleClass, HeroLede, isDarkHero, type HeroTone } from "./heroShared";

/**
 * Hero with text on the left and an image (or any media) on the right.
 * Reserves the nav height (pt-nav). Pattern: use-pharma, use, platform pages.
 * Stacks on mobile, text first.
 */
export default function HeroSplit({
  tone = "light",
  top,
  title,
  lede,
  actions,
  footer,
  image,
  media,
  mediaClassName,
  ratio = "1fr_1.15fr",
  bordered,
  className,
  titleClassName,
}: {
  tone?: HeroTone;
  /** Above the title: Breadcrumb, ProductBadge, Eyebrow... */
  top?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  /** Buttons row. */
  actions?: ReactNode;
  /** Under the actions (small print, stats). */
  footer?: ReactNode;
  /** Simple image (4:3, rounded 10px, cover). Ignored when media is set. */
  image?: { src: string; alt: string; className?: string; priority?: boolean };
  /** Custom media node: overlays, SVG, video mock. Wrap it yourself. */
  media?: ReactNode;
  mediaClassName?: string;
  /** Column ratio at lg: "1fr_1.15fr" (default), "1fr_1fr", "1.2fr_1fr". */
  ratio?: "1fr_1.15fr" | "1fr_1fr" | "1.2fr_1fr";
  /** Bottom 1px border (#E5E7EB). */
  bordered?: boolean;
  className?: string;
  titleClassName?: string;
}) {
  const dark = isDarkHero(tone);
  const cols =
    ratio === "1fr_1fr" ? "lg:grid-cols-2" : ratio === "1.2fr_1fr" ? "lg:grid-cols-[1.2fr_1fr]" : "lg:grid-cols-[1fr_1.15fr]";
  return (
    <section
      className={cx(
        heroToneClass[tone],
        "pt-nav",
        bordered && (dark ? "border-b border-ink-line" : "border-b border-paper-line"),
        className,
      )}
    >
      <Container className={cx("grid grid-cols-1 items-center gap-10 py-10 md:py-16 lg:gap-16 lg:pb-24", cols)}>
        <div className="flex min-w-0 flex-col gap-6">
          {top}
          <h1 className={cx(heroTitleClass, "lg:text-[clamp(44px,5vw,76px)] lg:leading-none tracking-[-0.04em]", titleClassName)}>
            {title}
          </h1>
          {lede && <HeroLede dark={dark}>{lede}</HeroLede>}
          {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
          {footer}
        </div>
        <div className={cx("min-w-0", mediaClassName)}>
          {media ??
            (image && (
              <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-ink-750">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={image.priority ?? true}
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className={cx("object-cover", image.className)}
                />
              </div>
            ))}
        </div>
      </Container>
    </section>
  );
}
