"use client";

import CalBooking from "@/components/CalBooking";
import { useLeadPrefill } from "@/lib/lead-prefill";

/**
 * Cal.com booking embed on the thank-you page, prefilled with the name and
 * email the visitor just typed in the form (handed over via sessionStorage).
 */
export default function ThankYouBooking({ calLink }: { calLink: string }) {
  const { ready, prefill } = useLeadPrefill();
  return (
    <div id="book" className="h-[720px] scroll-mt-28 overflow-hidden rounded-[14px] border border-paper-line bg-paper">
      {ready && (
        <CalBooking
          calLink={calLink}
          source="thank-you"
          theme="light"
          firstName={prefill.firstName}
          lastName={prefill.lastName}
          email={prefill.email}
        />
      )}
    </div>
  );
}
