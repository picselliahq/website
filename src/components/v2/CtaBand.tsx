import type { ReactNode } from "react";
import Image from "next/image";
import Container from "./Container";
import { cx } from "./cx";

/**
 * Closing CTA band.
 * layout="center": centred title, lede, actions, optional image mosaic behind (home, use).
 * layout="split": title (+ lede) left, actions right (case studies, compare, industries).
 * children render under the actions (center) or replace the right column (split) e.g. a form.
 */
export default function CtaBand({
  title,
  lede,
  actions,
  layout = "center",
  tone = "dark",
  mosaic,
  children,
  className,
  id,
}: {
  title: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
  layout?: "center" | "split";
  /** dark = #171717, darker = #0E0E0E */
  tone?: "dark" | "darker";
  /** Background images (6-column mosaic at 40% opacity, slow drift). Decorative. */
  mosaic?: string[];
  children?: ReactNode;
  className?: string;
  id?: string;
}) {
  const bg = tone === "darker" ? "bg-ink-900" : "bg-ink-800";
  return (
    <section id={id} className={cx("relative overflow-hidden text-white", bg, className)}>
      {mosaic && mosaic.length > 0 && (
        <>
          <div aria-hidden="true" className="pcs-mosaic absolute -top-[60px] left-[-3%] grid w-[106%] grid-cols-3 gap-1.5 md:grid-cols-6">
            {mosaic.map((src, i) => (
              <div key={`${src}-${i}`} className="relative aspect-[4/3] overflow-hidden bg-[#0d0d0d]">
                <Image src={src} alt="" fill sizes="(min-width: 768px) 17vw, 34vw" className="object-cover opacity-40" />
              </div>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,23,23,0.55)_0%,rgba(23,23,23,0.7)_60%,rgba(23,23,23,0.95)_100%)]"
          />
        </>
      )}
      {layout === "center" ? (
        <Container className="relative z-[1] flex flex-col items-center gap-8 py-28 text-center md:py-[200px]">
          <h2 className="m-0 max-w-[900px] text-[36px] font-semibold leading-[1.04] tracking-[-0.03em] md:text-[clamp(40px,5vw,68px)]">
            {title}
          </h2>
          {lede && <p className="m-0 text-lg leading-[1.55] text-grey-300 md:text-xl">{lede}</p>}
          {actions && <div className="flex flex-wrap justify-center gap-3">{actions}</div>}
          {children}
        </Container>
      ) : (
        <Container className="relative z-[1] flex flex-col gap-10 py-24 md:py-36 lg:flex-row lg:items-end lg:justify-between lg:gap-20">
          <div className="flex min-w-0 flex-col gap-6 lg:flex-[1.4_1_0%]">
            <h2 className="m-0 text-[36px] font-semibold leading-none tracking-[-0.035em] md:text-[clamp(40px,5vw,72px)]">{title}</h2>
            {lede && <p className="m-0 text-[17px] leading-[1.6] text-grey-300 md:text-[19px]">{lede}</p>}
          </div>
          {children ?? (actions && <div className="flex flex-wrap gap-3 lg:flex-none lg:flex-nowrap lg:justify-start">{actions}</div>)}
        </Container>
      )}
    </section>
  );
}
