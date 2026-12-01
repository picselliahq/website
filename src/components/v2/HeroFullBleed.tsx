import type { ReactNode } from "react";
import Image from "next/image";
import Container from "./Container";
import { cx } from "./cx";
import { heroTitleClass, HeroLede } from "./heroShared";

/**
 * Full-bleed dark hero: background image (or custom background node, e.g. an
 * animated mosaic) under a gradient, text anchored at the bottom left, an
 * optional aside at the bottom right. Pattern: home, labeling, reliability.
 * The nav (transparent, dark variant) sits on top of it.
 */
export default function HeroFullBleed({
  image,
  background,
  overlay = "bottom",
  title,
  lede,
  actions,
  aside,
  top,
  children,
  heightClassName = "min-h-[640px] md:min-h-[760px] lg:min-h-[880px]",
  className,
  titleClassName,
  bgClassName = "bg-ink-800",
  animateIn = true,
}: {
  image?: { src: string; alt: string; className?: string };
  /** Replaces image: any absolutely-positioned decorative node. */
  background?: ReactNode;
  /** "bottom": dark gradient toward the bottom; "full": uniform 55-90% shade; "none". */
  overlay?: "bottom" | "full" | "none";
  title: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
  /** Bottom-right small text, e.g. "European company · ISO 27001:2022". */
  aside?: ReactNode;
  /** Above the title (Breadcrumb, ProductBadge). */
  top?: ReactNode;
  /** Extra absolutely positioned layers (overlays, HUD). Rendered above the image, below text. */
  children?: ReactNode;
  heightClassName?: string;
  className?: string;
  titleClassName?: string;
  bgClassName?: string;
  /** pcsUp entrance animation on text (reduced-motion safe). */
  animateIn?: boolean;
}) {
  const a = animateIn ? "pcs-in" : "";
  return (
    <section className={cx("relative flex overflow-hidden text-white", bgClassName, heightClassName, className)}>
      {background ??
        (image && (
          <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className={cx("object-cover", image.className)} />
        ))}
      {overlay === "bottom" && (
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,23,23,0.35)_0%,rgba(23,23,23,0.2)_35%,rgba(23,23,23,0.92)_100%)]"
        />
      )}
      {overlay === "full" && (
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,23,23,0.55)_0%,rgba(23,23,23,0.7)_60%,rgba(23,23,23,0.95)_100%)]"
        />
      )}
      {children}
      <div className="relative z-[2] mt-auto w-full pt-nav">
        <Container className="flex flex-col gap-8 pb-12 md:flex-row md:flex-wrap md:items-end md:justify-between md:pb-16">
          <div className="flex max-w-[780px] flex-col gap-6 md:flex-[1_1_560px]">
            {top}
            <h1 className={cx(heroTitleClass, a, titleClassName)}>{title}</h1>
            {lede && (
              <HeroLede dark className={cx("max-w-[620px] md:text-xl md:leading-[1.5]", animateIn && "pcs-in pcs-d1")}>
                {lede}
              </HeroLede>
            )}
            {actions && <div className={cx("flex flex-wrap gap-3", animateIn && "pcs-in pcs-d2")}>{actions}</div>}
          </div>
          {aside && <div className="m-0 text-sm text-grey-400">{aside}</div>}
        </Container>
      </div>
    </section>
  );
}
