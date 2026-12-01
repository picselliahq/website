import type { ReactNode } from "react";
import { cx } from "./cx";

export type EyebrowColor = "muted" | "mutedDark" | "use" | "accent";

const color: Record<EyebrowColor, string> = {
  muted: "text-grey-600",
  mutedDark: "text-grey-400",
  use: "text-use",
  accent: "text-accent",
};

/** Small Inter label (14px/500 by default, 13px with size="sm"). Never mono, never uppercase. */
export default function Eyebrow({
  children,
  color: c = "muted",
  size = "md",
  className,
}: {
  children: ReactNode;
  color?: EyebrowColor;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <p className={cx("m-0 font-medium", size === "sm" ? "text-[13px]" : "text-sm", color[c], className)}>{children}</p>
  );
}
