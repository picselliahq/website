import type { ButtonHTMLAttributes, ReactNode } from "react";
import ArrowIcon from "./ArrowIcon";
import SmartLink, { type TrackSpec } from "./SmartLink";
import { cx } from "./cx";

export type ButtonVariant = "primary" | "secondary" | "link" | "accentLink";
export type ButtonTheme = "light" | "dark";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[6px] whitespace-nowrap transition-[transform,filter,background-color,border-color] duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60 disabled:pointer-events-none";

const sizeClass: Record<ButtonSize, string> = {
  sm: "min-h-11 px-5 text-[15px]", // 44px, nav
  md: "min-h-12 px-6 text-base", // 48px, default in the handoff
  lg: "min-h-[52px] px-7 text-base", // 52px, closing CTAs
};

function variantClass(variant: ButtonVariant, theme: ButtonTheme) {
  switch (variant) {
    case "primary":
      return "bg-accent text-ink-800 font-semibold hover:brightness-[1.06] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0";
    case "secondary":
      return theme === "dark"
        ? "border border-white/40 text-white font-medium hover:border-white hover:bg-white/5"
        : "border border-ink-800 text-ink-800 font-medium hover:bg-ink-800/5";
    case "link":
      return theme === "dark"
        ? "!min-h-0 !px-0 !rounded-none text-white font-semibold border-b border-current pb-[3px]"
        : "!min-h-0 !px-0 !rounded-none text-ink-800 font-semibold border-b border-current pb-[3px]";
    case "accentLink":
      return "!min-h-0 !px-0 text-accent font-semibold hover:brightness-110";
  }
}

export function buttonClasses({
  variant = "primary",
  theme = "light",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  theme?: ButtonTheme;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cx(base, sizeClass[size], variantClass(variant, theme), className);
}

type CommonProps = {
  variant?: ButtonVariant;
  /** Background the button sits on (affects secondary and link variants). */
  theme?: ButtonTheme;
  size?: ButtonSize;
  /** Show the arrow icon. Defaults to true for primary, false otherwise. */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

/** Link styled as a button. Internal paths or external URLs; optional tracking. */
export function ButtonLink({
  href,
  track,
  newTab,
  variant = "primary",
  theme = "light",
  size = "md",
  arrow,
  className,
  children,
}: CommonProps & { href: string; track?: TrackSpec; newTab?: boolean }) {
  const showArrow = arrow ?? variant === "primary";
  return (
    <SmartLink href={href} track={track} newTab={newTab} className={buttonClasses({ variant, theme, size, className })}>
      {children}
      {showArrow && <ArrowIcon />}
    </SmartLink>
  );
}

/** Native button with the same styles (forms). */
export function Button({
  variant = "primary",
  theme = "light",
  size = "md",
  arrow,
  className,
  children,
  type = "button",
  ...rest
}: CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">) {
  const showArrow = arrow ?? variant === "primary";
  return (
    <button type={type} className={buttonClasses({ variant, theme, size, className })} {...rest}>
      {children}
      {showArrow && <ArrowIcon />}
    </button>
  );
}

export default ButtonLink;
