import type { ElementType, ReactNode } from "react";
import { cx } from "./cx";

/** 1280px max width, 20px side padding on mobile, 40px from md. */
export default function Container({
  as: Tag = "div",
  className,
  children,
  id,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <Tag id={id} className={cx("mx-auto w-full max-w-site px-5 md:px-10", className)}>
      {children}
    </Tag>
  );
}
