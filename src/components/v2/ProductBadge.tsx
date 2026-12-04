import { cx } from "./cx";

/** Pill with a coloured dot: Platform = green #1ADE84, Use = blue #1FC7FF. */
export default function ProductBadge({
  product,
  label,
  tone = "light",
  className,
}: {
  product: "platform" | "use";
  /** Visible text, e.g. "Picsellia Use" (from messages). */
  label: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const ring = product === "use" ? "border-use" : "border-accent";
  const dot = product === "use" ? "bg-use" : "bg-accent";
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 self-start rounded-full border px-3 py-1.5 text-[13px] font-medium",
        ring,
        tone === "dark" ? "text-white" : "text-ink-800",
        className,
      )}
    >
      <span aria-hidden="true" className={cx("size-[7px] rounded-full", dot)} />
      {label}
    </span>
  );
}
