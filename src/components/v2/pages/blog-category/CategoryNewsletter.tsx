"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { identifyUser } from "@/lib/posthog";
import { getAttribution } from "@/lib/attribution";
import { trackEvent } from "@/lib/track";
import { useBotGuard } from "@/components/v2/forms/useBotGuard";

type Props = { title: string; label: string; placeholder: string; submit: string; slug: string };

export default function CategoryNewsletter({ title, label, placeholder, submit, slug }: Props) {
  const t = useTranslations("blog.newsletter");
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
      trackEvent("newsletter_subscribed", { page: "blog-category", section: "newsletter", category: slug });
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="bg-accent text-ink-900">
      <div className="mx-auto flex max-w-site flex-wrap items-center gap-x-20 gap-y-8 px-5 py-16 md:px-10 md:py-20">
        <div className="flex min-w-0 flex-[1.2_1_480px] flex-col gap-3 max-md:basis-full">
          <h2 className="text-[30px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[40px]">{title}</h2>
        </div>
        {status === "success" ? (
          <p className="flex-[1_1_420px] text-base font-medium" role="status">{t("success")}</p>
        ) : (
          <form onSubmit={onSubmit} className="relative flex min-w-0 flex-[1_1_420px] flex-wrap gap-2.5 max-md:basis-full">
            {honeypot}
            <label htmlFor="nlc" className="sr-only">{label}</label>
            <input
              id="nlc"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={placeholder}
              className="min-h-[52px] min-w-0 flex-[1_1_240px] rounded border border-ink-900 bg-paper px-[18px] text-base"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="min-h-[52px] cursor-pointer rounded bg-ink-900 px-[26px] text-base font-semibold text-paper disabled:opacity-60"
            >
              {status === "loading" ? t("subscribing") : submit}
            </button>
            {status === "error" && <p className="basis-full text-sm" role="alert">{t("error")}</p>}
          </form>
        )}
      </div>
    </section>
  );
}
