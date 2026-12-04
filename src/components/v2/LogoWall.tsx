import Logo from "./Logo";
import { HOME_LOGOS, type LogoName } from "./logos";
import { cx } from "./cx";

/**
 * Grid of logos with cell borders (top/left on the grid, right/bottom on cells).
 * columns="auto": auto-fill 176px min cells (home). columns={6}: 2 / 3 / 6 columns (customers).
 */
export default function LogoWall({
  logos = HOME_LOGOS,
  tone = "light",
  columns = "auto",
  align = "start",
  cellClassName,
  className,
  caption,
}: {
  logos?: LogoName[];
  tone?: "light" | "dark";
  columns?: "auto" | 4 | 6;
  align?: "start" | "center";
  cellClassName?: string;
  className?: string;
  /** Small caption above the grid, e.g. "Teams building with Picsellia". */
  caption?: string;
}) {
  const line = tone === "dark" ? "border-ink-line" : "border-grey-300";
  const grid =
    columns === 6
      ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
      : columns === 4
        ? "grid-cols-2 lg:grid-cols-4"
        : "grid-cols-2 sm:grid-cols-[repeat(auto-fill,minmax(176px,1fr))]";
  return (
    <div className={cx("flex flex-col gap-2", className)}>
      {caption && <p className={cx("m-0 text-sm", tone === "dark" ? "text-grey-400" : "text-grey-600")}>{caption}</p>}
      <div className={cx("grid border-t border-l", line, grid)}>
        {logos.map((n) => (
          <div
            key={n}
            className={cx(
              "flex items-center border-r border-b p-5 md:p-6",
              columns === 6 ? "min-h-[104px] md:min-h-[128px]" : "min-h-[88px] md:min-h-[104px]",
              align === "center" && "justify-center",
              line,
              cellClassName,
            )}
          >
            <Logo name={n} tone={tone} />
          </div>
        ))}
      </div>
    </div>
  );
}
