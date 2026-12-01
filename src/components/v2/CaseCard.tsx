import Image from "next/image";
import ArrowIcon from "./ArrowIcon";
import Logo from "./Logo";
import SmartLink, { type TrackSpec } from "./SmartLink";
import type { LogoName } from "./logos";
import { cx } from "./cx";

/**
 * Customer story card: 16:9 grayscale image, logo + industry, metric, "Read the story".
 * Pattern: customers page, home, industry pages.
 */
export default function CaseCard({
  href,
  image,
  logo,
  logoWidth,
  industry,
  metricLabel,
  metric,
  cta,
  track,
  grayscale = true,
  className,
}: {
  href: string;
  /** alt defaults to "" (decorative, as in the handoff). */
  image: { src: string; alt?: string };
  logo: LogoName;
  logoWidth?: number;
  industry?: string;
  metricLabel?: string;
  metric?: string;
  /** e.g. "Read the story" */
  cta: string;
  track?: TrackSpec;
  grayscale?: boolean;
  className?: string;
}) {
  return (
    <SmartLink
      href={href}
      track={track}
      className={cx(
        "pcs-card group flex flex-col overflow-hidden rounded-[10px] border border-paper-line bg-white text-ink-800",
        className,
      )}
    >
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt ?? ""}
          fill
          sizes="(min-width: 1024px) 620px, 100vw"
          className={cx("object-cover", grayscale && "grayscale contrast-[1.05]")}
        />
      </div>
      <div className="flex flex-col gap-4 p-6 md:p-7">
        <div className="flex items-center justify-between gap-4">
          <Logo name={logo} width={logoWidth} />
          {industry && <span className="text-right text-[13px] text-grey-500">{industry}</span>}
        </div>
        {(metricLabel || metric) && (
          <div className="flex flex-col gap-1">
            {metricLabel && <span className="text-sm text-grey-500">{metricLabel}</span>}
            {metric && <span className="text-[28px] font-semibold leading-[1.05] tracking-[-0.02em] md:text-[34px]">{metric}</span>}
          </div>
        )}
        <span className="inline-flex items-center gap-2 text-[15px] font-semibold">
          {cta} <ArrowIcon />
        </span>
      </div>
    </SmartLink>
  );
}
