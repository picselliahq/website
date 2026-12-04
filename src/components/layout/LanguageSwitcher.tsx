"use client";

import { useTransition } from "react";
import { useParams } from "next/navigation";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { locales, type Locale } from "@/i18n/config";
import { captureEvent } from "@/lib/posthog";
import { cx } from "@/components/v2/cx";

const LABELS: Record<Locale, { short: string; long: string }> = {
  en: { short: "EN", long: "English" },
  fr: { short: "FR", long: "Français" },
};

// Inline SVG flags: emoji flags do not render on Windows.
function Flag({ locale }: { locale: Locale }) {
  return (
    <svg viewBox="0 0 30 20" aria-hidden="true" className="h-[10px] w-[15px] shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10">
      {locale === "fr" ? (
        <>
          <rect width="10" height="20" fill="#002654" />
          <rect x="10" width="10" height="20" fill="#FFFFFF" />
          <rect x="20" width="10" height="20" fill="#CE1126" />
        </>
      ) : (
        <>
          <rect width="30" height="20" fill="#012169" />
          <path d="M0 0l30 20M30 0L0 20" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M0 0l30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.6" />
          <path d="M15 0v20M0 10h30" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M15 0v20M0 10h30" stroke="#C8102E" strokeWidth="3.4" />
        </>
      )}
    </svg>
  );
}

/**
 * EN | FR toggle. Keeps the current page (localized slug and dynamic params,
 * e.g. a blog post) when switching.
 */
export default function LanguageSwitcher({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const params = useParams();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function go(next: Locale) {
    if (next === locale) return;
    captureEvent("language_switched", { from_locale: locale, to_locale: next, page_path: pathname });
    startTransition(() => {
      router.replace(
        // @ts-expect-error -- pathname and params come from the current route
        { pathname, params },
        { locale: next },
      );
    });
  }

  return (
    <div
      role="group"
      aria-label="Language"
      className={cx(
        "inline-flex items-center rounded-full border p-0.5 text-[12px] font-semibold",
        tone === "dark" ? "border-white/20" : "border-ink-800/15",
        pending && "opacity-60",
        className,
      )}
    >
      {locales.map((l) => {
        const on = l === locale;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={on}
            aria-label={LABELS[l].long}
            onClick={() => go(l)}
            className={cx(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-colors motion-reduce:transition-none",
              on
                ? tone === "dark" ? "bg-white text-ink-900" : "bg-ink-800 text-white"
                : tone === "dark" ? "text-grey-300 hover:text-white" : "text-grey-600 hover:text-ink-800",
            )}
          >
            <Flag locale={l} />
            {LABELS[l].short}
          </button>
        );
      })}
    </div>
  );
}
