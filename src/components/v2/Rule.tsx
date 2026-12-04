import type { ReactNode } from "react";
import { cx } from "./cx";

/** Underlined token inside a rule sentence (underline #1FC7FF, 2px, offset 5px). */
export function RuleToken({ children, tone = "dark" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={cx(
        "underline decoration-use decoration-2 underline-offset-[5px]",
        tone === "dark" ? "text-white" : "text-ink-800",
      )}
    >
      {children}
    </span>
  );
}

/**
 * Tag map for t.rich: write tokens as <u>...</u> in messages.
 *   t.rich("rules.capping", ruleTags())   // dark background
 *   t.rich("rules.capping", ruleTags("light"))
 */
export function ruleTags(tone: "light" | "dark" = "dark") {
  return {
    u: (chunks: ReactNode) => <RuleToken tone={tone}>{chunks}</RuleToken>,
  };
}

/** Rule sentence paragraph (18px, grey text, tokens in white/ink). Quotes are part of the copy. */
export function RuleSentence({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p className={cx("m-0 text-[17px] leading-[1.6] md:text-lg", tone === "dark" ? "text-grey-300" : "text-grey-600", className)}>
      {children}
    </p>
  );
}

/**
 * Rule card (Use pages): media on top (16:9, place ZoneBox inside via media),
 * title, small blue kicker, rule sentence. Dark by default (#141414, border #262626).
 */
export function RuleCard({
  media,
  title,
  kicker,
  sentence,
  footer,
  tone = "dark",
  className,
}: {
  /** Usually <div className="relative aspect-video overflow-hidden">image + ZoneBox</div> or an SVG. */
  media?: ReactNode;
  title: ReactNode;
  /** e.g. "Rule, written in one sentence" */
  kicker?: ReactNode;
  /** Pass t.rich(..., ruleTags(tone)). */
  sentence: ReactNode;
  footer?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cx(
        "flex flex-col overflow-hidden rounded-[10px] border",
        tone === "dark" ? "border-ink-line bg-[#141414]" : "border-paper-line bg-white",
        className,
      )}
    >
      {media && <div className="relative aspect-video overflow-hidden bg-ink-750">{media}</div>}
      <div className="flex flex-col gap-3.5 px-6 pt-6 pb-7 md:px-7 md:pb-[30px]">
        <span className={cx("text-xl font-semibold md:text-[22px]", tone === "dark" ? "text-white" : "text-ink-800")}>{title}</span>
        {kicker && <span className="text-[13px] text-use">{kicker}</span>}
        <RuleSentence tone={tone}>{sentence}</RuleSentence>
        {footer}
      </div>
    </div>
  );
}
