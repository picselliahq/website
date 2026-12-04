import type { ReactNode } from "react";
import { cx } from "./cx";

/**
 * Before / after results table of the case studies: label, struck-through
 * "before" value, green "after" value. Rows stack on mobile.
 * Optional bar mode (value 0-100 per row) draws a proportional bar instead.
 */
export default function StatBars({
  headers,
  rows,
  tone = "dark",
  className,
}: {
  /** Column headers, e.g. { label: "", before: "Before", after: "With Picsellia" }. */
  headers?: { label?: ReactNode; before: ReactNode; after: ReactNode };
  rows: { label: ReactNode; before?: ReactNode; after: ReactNode; bar?: number }[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  const line = dark ? "border-ink-line-2" : "border-grey-300";
  return (
    <div className={cx("flex flex-col", className)}>
      {headers && (
        <div className="hidden gap-6 pb-3 md:flex">
          <span className="flex-[1.2_1_240px] text-sm font-medium text-grey-400">{headers.label}</span>
          <span className="flex-[1_1_180px] text-sm font-medium text-grey-400">{headers.before}</span>
          <span className="flex-[1_1_180px] text-sm font-medium text-grey-400">{headers.after}</span>
        </div>
      )}
      <div className={cx("border-b", line)}>
        {rows.map((r, i) => (
          <div key={i} className={cx("flex flex-wrap items-baseline gap-x-6 gap-y-1.5 border-t py-5 md:py-6", line)}>
            <span className={cx("w-full text-[17px] md:w-auto md:flex-[1.2_1_240px] md:text-lg", dark ? "text-grey-300" : "text-grey-600")}>
              {r.label}
            </span>
            {r.bar !== undefined ? (
              <span className="flex flex-[2_1_360px] items-center gap-4">
                <span className={cx("relative h-2 flex-1 rounded-sm", dark ? "bg-ink-line" : "bg-paper-100")}>
                  <span className="absolute inset-y-0 left-0 rounded-sm bg-accent" style={{ width: `${r.bar}%` }} />
                </span>
                <span className={cx("text-2xl font-semibold", dark ? "text-accent" : "text-ink-800")}>{r.after}</span>
              </span>
            ) : (
              <>
                <span className="flex-[1_1_180px] text-lg text-grey-400 line-through decoration-1 md:text-[22px]">{r.before}</span>
                <span className="flex-[1_1_180px] text-2xl font-semibold text-accent md:text-[28px]">{r.after}</span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
