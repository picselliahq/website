import type { ReactNode } from "react";
import { cx } from "./cx";

/*
 * Overlays drawn on top of camera / aerial imagery. Place them inside a
 * `relative overflow-hidden` media box. Positions are percentages of that box
 * (dynamic values, hence inline style). All are aria-hidden by default since
 * they illustrate the image; pass decorative={false} to expose them.
 */

export type OverlayColor = "use" | "accent" | "warn" | "white";

const solidBg: Record<OverlayColor, string> = {
  use: "bg-use border-use text-ink-950",
  accent: "bg-accent border-accent text-ink-950",
  warn: "bg-warn border-warn text-ink-950",
  white: "bg-white border-white text-ink-950",
};
const borderC: Record<OverlayColor, string> = {
  use: "border-use",
  accent: "border-accent",
  warn: "border-warn",
  white: "border-white/60",
};
const dotC = { live: "bg-live", use: "bg-use", accent: "bg-accent", warn: "bg-warn" } as const;

export type Box = { x: number; y: number; w: number; h: number };
const boxStyle = (b: Box) => ({ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` });

/** Label chip: solid (coloured bg) or dark (rgba(14,14,14,0.82) with coloured border). 13px/500. */
export function Chip({
  children,
  color = "use",
  variant = "dark",
  dot,
  className,
}: {
  children: ReactNode;
  color?: OverlayColor;
  variant?: "solid" | "dark";
  dot?: keyof typeof dotC;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 whitespace-nowrap rounded-[4px] border px-3 py-1.5 text-[12px] font-medium sm:text-[13px]",
        variant === "solid" ? solidBg[color] : cx("bg-[rgba(14,14,14,0.82)] text-white", borderC[color]),
        className,
      )}
    >
      {dot && <span aria-hidden="true" className={cx("size-[7px] rounded-full", dotC[dot])} />}
      {children}
    </span>
  );
}

/** Row of chips pinned to a corner of the media box. */
export function ChipRow({
  children,
  position = "top-left",
  className,
}: {
  children: ReactNode;
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  const pos = {
    "top-left": "left-4 top-4",
    "top-right": "right-4 top-4 justify-end",
    "bottom-left": "left-4 bottom-4",
    "bottom-right": "right-4 bottom-4 md:right-10 md:bottom-8 flex-col items-end",
  }[position];
  return (
    <div aria-hidden="true" className={cx("absolute z-[2] flex flex-wrap gap-2", pos, className)}>
      {children}
    </div>
  );
}

/** Dashed zone (Picsellia Use): 2px dashed border, 10% fill, solid label chip above. */
export function ZoneBox({
  box,
  label,
  color = "use",
  dashed = true,
  fill = true,
  className,
  children,
  decorative = true,
}: {
  box: Box;
  label?: ReactNode;
  color?: OverlayColor;
  dashed?: boolean;
  fill?: boolean;
  className?: string;
  children?: ReactNode;
  decorative?: boolean;
}) {
  const fillC = { use: "bg-use/10", accent: "bg-accent/10", warn: "bg-warn/10", white: "bg-white/5" }[color];
  return (
    <div
      aria-hidden={decorative || undefined}
      className={cx("absolute z-[1] border-2", dashed ? "border-dashed" : "border-solid", borderC[color], fill && fillC, className)}
      style={boxStyle(box)}
    >
      {label && (
        <span className="absolute -left-0.5 bottom-[calc(100%+6px)]">
          <Chip color={color} variant="solid">
            {label}
          </Chip>
        </span>
      )}
      {children}
    </div>
  );
}

/** Detection box with corner brackets (defense, industries). labels: first is solid, the rest dark chips. */
export function DetectionBox({
  box,
  labels = [],
  color = "accent",
  className,
  decorative = true,
}: {
  box: Box;
  labels?: ReactNode[];
  color?: OverlayColor;
  className?: string;
  decorative?: boolean;
}) {
  const corner = cx("absolute size-[18px]", borderC[color]);
  const faint = { use: "border-use/55", accent: "border-accent/55", warn: "border-warn/55", white: "border-white/55" }[color];
  return (
    <div aria-hidden={decorative || undefined} className={cx("absolute z-[1] border", faint, className)} style={boxStyle(box)}>
      <span className={cx(corner, "-left-0.5 -top-0.5 border-t-2 border-l-2")} />
      <span className={cx(corner, "-right-0.5 -top-0.5 border-t-2 border-r-2")} />
      <span className={cx(corner, "-bottom-0.5 -left-0.5 border-b-2 border-l-2")} />
      <span className={cx(corner, "-bottom-0.5 -right-0.5 border-b-2 border-r-2")} />
      {labels.length > 0 && (
        <div className="absolute -left-0.5 bottom-[calc(100%+10px)] flex flex-wrap gap-2">
          {labels.map((l, i) => (
            <Chip key={i} color={color} variant={i === 0 ? "solid" : "dark"}>
              {l}
            </Chip>
          ))}
        </div>
      )}
    </div>
  );
}

/** Round pin at (x%, y%), with optional label chip to its right. */
export function Pin({
  x,
  y,
  label,
  color = "accent",
  pulse = false,
  className,
  decorative = true,
}: {
  x: number;
  y: number;
  label?: ReactNode;
  color?: OverlayColor;
  pulse?: boolean;
  className?: string;
  decorative?: boolean;
}) {
  const bg = { use: "bg-use", accent: "bg-accent", warn: "bg-warn", white: "bg-white" }[color];
  return (
    <span
      aria-hidden={decorative || undefined}
      className={cx("absolute z-[2] flex -translate-x-1/2 -translate-y-1/2 items-center gap-2", className)}
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <span className={cx("relative block size-3 rounded-full ring-4 ring-black/30", bg)}>
        {pulse && <span className={cx("absolute inset-0 rounded-full opacity-60 motion-safe:animate-ping", bg)} />}
      </span>
      {label && (
        <Chip color={color} variant="dark">
          {label}
        </Chip>
      )}
    </span>
  );
}

/** Live camera tag: red blinking dot + text (top-left of a feed). */
export function LiveTag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={cx("absolute left-4 top-4 z-[2] flex items-center gap-3 text-xs text-[#E5E7EB] md:left-6 md:top-6", className)}>
      <span className="pcs-blink size-2 rounded-full bg-live" />
      {children}
    </div>
  );
}

/**
 * Alert card over a feed (bottom-left by default): status header, message,
 * optional progress, footer note. Render as a plain block with position="static".
 */
export function AlertCard({
  status = "warn",
  statusLabel,
  reference,
  message,
  progress,
  note,
  rows,
  position = "bottom-left",
  className,
}: {
  status?: "warn" | "live" | "accent" | "use";
  /** e.g. "Warning" */
  statusLabel: ReactNode;
  /** e.g. "OBS-2291" */
  reference?: ReactNode;
  message: ReactNode;
  /** 0-100, draws a thin progress bar. */
  progress?: number;
  note?: ReactNode;
  /** Key/value rows under the message. */
  rows?: { label: ReactNode; value: ReactNode }[];
  position?: "bottom-left" | "bottom-right" | "top-right" | "static";
  className?: string;
}) {
  const pos = {
    "bottom-left": "absolute left-4 bottom-4 md:left-6 md:bottom-6 z-[3] w-[300px] max-w-[calc(100%-32px)]",
    "bottom-right": "absolute right-4 bottom-4 md:right-6 md:bottom-6 z-[3] w-[300px] max-w-[calc(100%-32px)]",
    "top-right": "absolute right-4 top-4 md:right-6 md:top-6 z-[3] w-[300px] max-w-[calc(100%-32px)]",
    static: "relative w-full",
  }[position];
  const c = { warn: "text-warn", live: "text-live", accent: "text-accent", use: "text-use" }[status];
  const sq = { warn: "bg-warn", live: "bg-live", accent: "bg-accent", use: "bg-use" }[status];
  return (
    <div className={cx(pos, "overflow-hidden rounded-[6px] border border-ink-line-2 bg-[rgba(23,23,23,0.94)] text-white", className)}>
      <div className="flex items-center justify-between border-b border-[#2A2A2A] px-3.5 py-3">
        <span className={cx("flex items-center gap-2 text-xs font-medium", c)}>
          <span aria-hidden="true" className={cx("size-2", sq)} />
          {statusLabel}
        </span>
        {reference && <span className="text-xs text-grey-400">{reference}</span>}
      </div>
      <div className="flex flex-col gap-2.5 p-3.5">
        <span className="text-sm leading-[1.45]">{message}</span>
        {progress !== undefined && (
          <div aria-hidden="true" className="relative h-1 rounded-sm bg-[#2A2A2A]">
            <span className="absolute inset-y-0 left-0 rounded-sm bg-accent" style={{ width: `${progress}%` }} />
          </div>
        )}
        {rows?.map((r, i) => (
          <div key={i} className="flex justify-between gap-4 border-t border-ink-line pt-2 text-[13px]">
            <span className="text-grey-400">{r.label}</span>
            <span className="font-medium">{r.value}</span>
          </div>
        ))}
        {note && <span className="text-xs text-grey-400">{note}</span>}
      </div>
    </div>
  );
}
