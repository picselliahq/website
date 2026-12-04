import { track as vercelTrack } from "@vercel/analytics";
import { captureEvent } from "@/lib/posthog";

/** Primary-action events of website v2 (north star: qualified meetings booked). */
export type CtaEvent =
  | "cta_talk_to_engineer"
  | "cta_book_diagnostic"
  | "cal_booking_opened"
  | "cal_booking_completed"
  | "form_contact_submitted"
  | "form_quote_submitted"
  | "free_tier_started"
  | "newsletter_subscribed"
  | "cta_audience_choice";

export type TrackProps = {
  /** Page identifier, e.g. "home", "use-pharma". */
  page: string;
  /** Section identifier, e.g. "hero", "cta-band", "nav". */
  section: string;
} & Record<string, string | number | boolean | undefined>;

/** Sends one event to PostHog and Vercel Analytics. Client side only. */
export function trackEvent(event: CtaEvent, props: TrackProps) {
  if (typeof window === "undefined") return;
  captureEvent(event, props);
  const clean: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(props)) if (v !== undefined) clean[k] = v;
  try {
    vercelTrack(event, clean);
  } catch {
    // analytics must never break navigation
  }
}
