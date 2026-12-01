import type { CSSProperties } from "react";

/** Dashed green zone with a label chip above it. Positions are percentages. */
export function Zone({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) {
  const style: CSSProperties = { left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` };
  return (
    <div aria-hidden="true" className="absolute z-[1] border-2 border-dashed border-accent bg-accent/[0.08]" style={style}>
      <span className="absolute -left-0.5 bottom-[calc(100%+6px)] whitespace-nowrap rounded bg-accent px-2 py-1 text-[12px] font-medium text-ink-800">{label}</span>
    </div>
  );
}

/** Pulsing point with a callout label. */
export function Point({ x, y, label, flip }: { x: number; y: number; label: string; flip?: boolean }) {
  return (
    <span aria-hidden="true" className="absolute z-[1] -ml-1.5 -mt-1.5 size-3 rounded-full bg-accent shadow-[0_0_0_5px_rgba(26,222,132,0.25)]" style={{ left: `${x}%`, top: `${y}%` }}>
      <span className={`absolute -top-[13px] whitespace-nowrap rounded border border-accent bg-ink-950/85 px-2.5 py-[5px] text-[12px] text-white ${flip ? "right-[18px]" : "left-[18px]"}`}>{label}</span>
    </span>
  );
}
