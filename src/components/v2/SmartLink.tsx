"use client";

import type { ReactNode, MouseEvent } from "react";
import { Link } from "@/i18n/navigation";
import { trackEvent, type CtaEvent } from "@/lib/track";
import { isExternalHref, toAppHref } from "./href";

export type TrackSpec = {
  event: CtaEvent;
  page: string;
  section: string;
} & Record<string, string | number | boolean | undefined>;

export type SmartLinkProps = {
  /** Internal path ("/contact?topic=use") or external URL. */
  href: string;
  className?: string;
  children: ReactNode;
  /** Fires trackEvent on click. */
  track?: TrackSpec;
  /** Force a new tab for external links (default: true for http links). */
  newTab?: boolean;
  ariaLabel?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
};

/**
 * Link that handles internal (locale-aware, typed via next-intl) and
 * external URLs, with optional declarative tracking. Usable from server
 * components since every prop is serialisable except onClick.
 */
export default function SmartLink({ href, className, children, track, newTab, ariaLabel, onClick }: SmartLinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    if (track) {
      const { event, ...props } = track;
      trackEvent(event, props);
    }
    onClick?.(e);
  };

  if (isExternalHref(href)) {
    const blank = newTab ?? href.startsWith("http");
    return (
      <a
        href={href}
        className={className}
        onClick={handle}
        aria-label={ariaLabel}
        {...(blank ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={toAppHref(href)} className={className} onClick={handle} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
