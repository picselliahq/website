"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { identifyUser } from "@/lib/posthog";
import { getAttribution } from "@/lib/attribution";
import { trackEvent } from "@/lib/track";
import { useBotGuard } from "@/components/v2/forms/useBotGuard";

export default function PostNewsletter({ slug }: { slug: string }) {
  const t = useTranslations("v2_blog_post.newsletter");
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
      trackEvent("newsletter_subscribed", {
        page: "blog-post",
        section: "newsletter",
        form: "Blog Newsletter",
        blog_slug: slug,
        last_touch_channel: attribution.last?.channel,
      });
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return <p className="flex-[1_1_420px] text-[16px] font-medium text-accent" role="status">{t("success")}</p>;
  }

  return (
    <form onSubmit={onSubmit} className="relative flex w-full flex-[1_1_420px] flex-wrap gap-2.5">
      {honeypot}
      <label htmlFor="nl-email" className="sr-only">{t("label")}</label>
      <input
        id="nl-email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t("placeholder")}
        className="min-h-[52px] min-w-0 flex-[1_1_240px] rounded-[4px] border border-ink-line-2 bg-ink-800 px-[18px] text-[16px] text-white placeholder:text-grey-500 focus:outline-none focus:ring-2 focus:ring-accent"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="min-h-[52px] rounded-[4px] bg-accent px-[26px] text-[16px] font-semibold text-ink-900 transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "loading" ? t("submitting") : t("submit")}
      </button>
      {status === "error" && <p className="w-full text-[14px] text-grey-300" role="alert">{t("error")}</p>}
    </form>
  );
}
