import type { ReactNode, ElementType } from "react";
import { cx } from "./cx";

export type HeaderSize = "md" | "lg" | "xl";

const titleSize: Record<HeaderSize, string> = {
  md: "text-[30px] md:text-[40px] leading-[1.1] tracking-[-0.02em]", // 40px
  lg: "text-[34px] md:text-[48px] leading-[1.05] tracking-[-0.025em]", // 44-48px
  xl: "text-[38px] md:text-[56px] leading-[1.05] tracking-[-0.025em]", // 56px
};

/**
 * h2 on the left, lede on the right (stacked on mobile). Children render
 * under the lede (e.g. a button). Use align="end" to bottom-align columns.
 */
export default function SectionHeader({
  title,
  lede,
  tone = "light",
  size = "lg",
  as: Tag = "h2",
  align = "end",
  className,
  titleClassName,
  ledeClassName,
  children,
}: {
  title: ReactNode;
  lede?: ReactNode;
  tone?: "light" | "dark";
  size?: HeaderSize;
  as?: ElementType;
  align?: "end" | "start" | "baseline";
  className?: string;
  titleClassName?: string;
  ledeClassName?: string;
  children?: ReactNode;
}) {
  const alignClass = align === "end" ? "md:items-end" : align === "baseline" ? "md:items-baseline" : "md:items-start";
  return (
    <div className={cx("flex flex-col gap-5 md:flex-row md:justify-between md:gap-16", alignClass, className)}>
      <Tag className={cx("m-0 font-semibold md:flex-[1.2_1_0%] max-w-[760px]", titleSize[size], titleClassName)}>{title}</Tag>
      {(lede || children) && (
        <div className="flex flex-col gap-6 md:flex-[1_1_0%] md:max-w-[520px]">
          {lede && (
            <p
              className={cx(
                "m-0 text-[17px] md:text-lg leading-[1.6]",
                tone === "dark" ? "text-grey-300" : "text-grey-700",
                ledeClassName,
              )}
            >
              {lede}
            </p>
          )}
          {children}
        </div>
      )}
    </div>
  );
}
