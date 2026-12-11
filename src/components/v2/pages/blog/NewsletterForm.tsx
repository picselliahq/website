"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { identifyUser } from "@/lib/posthog";
import { getAttribution } from "@/lib/attribution";
import { trackEvent } from "@/lib/track";
import { useBotGuard } from "@/components/v2/forms/useBotGuard";

export default function NewsletterForm() {
  const t = useTranslations("v2_blog.newsletter");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const { honeypot, guard } = useBotGuard();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const attribution = getAttribution();
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, pageUri: window.location.href, attribution, ...guard() }),
      });
      if (!res.ok) throw new Error("newsletter");
      identifyUser(email);
      trackEvent("newsletter_subscribed", { page: "blog", section: "newsletter", form: "Blog Newsletter", last_touch_channel: attribution.last?.channel });
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") return <p className="text-[16px] font-medium text-ink-800" role="status">{t("success")}</p>;

  return (
    <form onSubmit={onSubmit} className="relative flex w-full flex-col gap-2">
      {honeypot}
      <div className="flex w-full flex-col gap-2 sm:flex-row">
        <label htmlFor="nl" className="sr-only">{t("label")}</label>
        <input
          id="nl"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("placeholder")}
          className="h-[52px] min-w-0 flex-1 rounded-[6px] border border-ink-800/30 bg-white px-4 text-[15px] text-ink-800 placeholder:text-grey-500 focus:outline-none focus:ring-2 focus:ring-ink-800"
        />
        <button type="submit" disabled={status === "loading"} className="h-[52px] rounded-[6px] bg-ink-800 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-ink-950 disabled:opacity-60">
          {status === "loading" ? t("submitting") : t("submit")}
        </button>
      </div>
      {status === "error" && <p className="text-[14px] text-ink-800" role="alert">{t("error")}</p>}
    </form>
  );
}
