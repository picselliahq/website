import { Fragment } from "react";
import SmartLink from "./SmartLink";
import { cx } from "./cx";

/**
 * "Customers / Pellenc ST" label above a hero title. Items with href are links.
 */
export default function Breadcrumb({
  items,
  tone = "light",
  className,
}: {
  items: { label: string; href?: string }[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const c = tone === "dark" ? "text-grey-400" : "text-grey-600";
  return (
    <nav aria-label="Breadcrumb" className={cx("m-0 text-sm font-medium", c, className)}>
      {items.map((it, i) => (
        <Fragment key={`${it.label}-${i}`}>
          {i > 0 && " / "}
          {it.href ? (
            <SmartLink href={it.href} className="hover:underline underline-offset-4">
              {it.label}
            </SmartLink>
          ) : (
            <span aria-current={i === items.length - 1 ? "page" : undefined}>{it.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
