'use client';

import { useEffect, useState } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';
import { track } from '@vercel/analytics';
import { captureEvent } from '@/lib/posthog';
import { getAttribution } from '@/lib/attribution';
import { trackEvent } from '@/lib/track';

interface CalBookingProps {
  /** Cal.com event path, e.g. "picsellia/30min". */
  calLink: string;
  /** Distinguishes embeds for analytics (e.g. "demo", "trial"). */
  source: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  /** Embed colour scheme. Defaults to dark (thank-you pages). */
  theme?: 'dark' | 'light';
}

const NAMESPACE = 'meeting';

export default function CalBooking({ calLink, source, firstName, lastName, email, theme = 'dark' }: CalBookingProps) {
  useEffect(() => {
    let cancelled = false;

    (async () => {
      const cal = await getCalApi({ namespace: NAMESPACE });
      if (cancelled) return;

      cal('ui', {
        theme,
        hideEventTypeDetails: false,
        layout: 'month_view',
        cssVarsPerTheme: {
          light: { 'cal-brand': '#1ADE84' },
          dark: { 'cal-brand': '#1ADE84' },
        },
      });

      cal('on', {
        action: 'bookingSuccessfulV2',
        callback: () => {
          track('meeting_booked', { source });
          captureEvent('meeting_booked', { source });
          trackEvent('cal_booking_completed', { page: source, section: 'cal' });
        },
      });
    })();

    return () => {
      cancelled = true;
    };
  }, [source, theme]);

  const name = [firstName, lastName].filter(Boolean).join(' ');

  // Shown on the booking (utm_*) and in webhook payloads (metadata), per
  // Cal.com's embed docs: help/embedding/utm-tracking-embed and
  // help/embedding/prefill-booking-form-embed. Read once at mount; the
  // embed is client-only so this never runs on the server.
  const [tracking] = useState(() => {
    const { first, last, posthogDistinctId } = getAttribution();
    const touch = last ?? first;
    return {
      ...(touch?.source && { utm_source: touch.source }),
      ...(touch?.campaign && { utm_campaign: touch.campaign }),
      ...(posthogDistinctId && { 'metadata[posthogDistinctId]': posthogDistinctId }),
    };
  });

  return (
    <Cal
      namespace={NAMESPACE}
      calLink={calLink}
      style={{ width: '100%', height: '100%', overflow: 'auto' }}
      config={{
        layout: 'month_view',
        useSlotsViewOnSmallScreen: 'true',
        theme,
        ...(name && { name }),
        ...(email && { email }),
        ...tracking,
      }}
    />
  );
}
