"use client";

import { useRef, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { track } from "@vercel/analytics";
import { useRouter } from "@/i18n/navigation";
import { captureEvent, identifyUser } from "@/lib/posthog";
import { getAttribution } from "@/lib/attribution";
import { saveLeadPrefill } from "@/lib/lead-prefill";
import { trackEvent } from "@/lib/track";
import { Button, cx } from "@/components/v2";

/*
 * Contact form with radio groups and checkboxes (LeadForm only covers text
 * fields). Same /api/demo contract as LeadForm: honeypot, formLoadedAt,
 * attribution, identifyUser, then /thank-you.
 */

const inputCls =
  "min-h-12 w-full rounded-[6px] border border-paper-line bg-white px-3.5 text-[15px] text-ink-800 placeholder:text-grey-400 focus:border-ink-800 focus:outline-none";
const labelCls = "flex min-w-0 flex-1 flex-col gap-2 text-sm font-medium text-grey-700";
const choiceCls =
  "flex cursor-pointer items-center gap-2.5 rounded-[6px] border border-paper-line px-4 py-3 text-[15px] text-ink-800 has-[:checked]:border-ink-800 has-[:checked]:bg-paper-100";
const chipCls =
  "flex cursor-pointer items-center gap-2 rounded-full border border-paper-line px-3.5 py-2 text-sm text-ink-800 has-[:checked]:border-ink-800 has-[:checked]:bg-paper-100";

type Crm = {
  labels: { product: string; hosting: string; constraints: string };
  productOptions: string[];
  hostingOptions: string[];
  constraintOptions: string[];
};

export default function ContactForm({ defaultProduct = 0, crm }: { defaultProduct?: number; crm?: Crm }) {
  const t = useTranslations("v2_contact.form");
  const tc = useTranslations("v2_common");
  const router = useRouter();
  const productOptions = t.raw("productOptions") as string[];
  const hostingOptions = t.raw("hostingOptions") as string[];
  const constraintOptions = t.raw("constraintOptions") as string[];
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);
  const formLoadedAt = useRef(Date.now());

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const [first, ...rest] = get("name").split(/\s+/);
    // What the sales team receives is always the English text, whatever the page language.
    const toEn = (shown: string[], english: string[] | undefined, v: string) => {
      const i = shown.indexOf(v);
      return english && i >= 0 ? english[i] ?? v : v;
    };
    const product = toEn(productOptions, crm?.productOptions, get("product"));
    const hosting = toEn(hostingOptions, crm?.hostingOptions, get("hosting"));
    const constraints = fd.getAll("constraints").map((c) => toEn(constraintOptions, crm?.constraintOptions, String(c)));
    const company = get("company") || "-";
    const payload = {
      firstName: first ?? "",
      lastName: rest.join(" ") || "-",
      email: get("email"),
      company,
      jobTitle: get("role"),
      phone: "",
      message: [
        get("message"),
        `${crm?.labels.product ?? t("product")}: ${product}`,
        `${crm?.labels.hosting ?? t("hosting")}: ${hosting}`,
        constraints.length ? `${crm?.labels.constraints ?? t("constraints")}: ${constraints.join(", ")}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    };
    setSubmitting(true);
    setError(false);
    try {
      const attribution = getAttribution();
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          pageUri: window.location.href,
          website: get("website"),
          formLoadedAt: formLoadedAt.current,
          attribution,
        }),
      });
      if (!res.ok) {
        setError(true);
        return;
      }
      track("form_contact_submitted", { company });
      identifyUser(payload.email, { company, job_title: payload.jobTitle });
      trackEvent("form_contact_submitted", {
        page: "contact",
        section: "form",
        form: "contact",
        product,
        hosting,
        company,
        last_touch_channel: attribution.last?.channel,
      });
      captureEvent("demo_form_submitted", { company, form: "contact", last_touch_channel: attribution.last?.channel });
      saveLeadPrefill({ firstName: payload.firstName, lastName: payload.lastName, email: payload.email });
      router.push("/thank-you");
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const radios = (name: string, options: string[], def: number, grid: string) => (
    <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
      <legend className="mb-2.5 text-sm font-medium text-grey-700">{t(name)}</legend>
      <div className={cx("grid gap-2", grid)}>
        {options.map((o, i) => (
          <label key={o} className={choiceCls}>
            <input type="radio" name={name} value={o} defaultChecked={i === def} className="accent-ink-800" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <form
      onSubmit={onSubmit}
      className="relative flex min-w-0 flex-col gap-6 border border-ink-800 bg-white p-6 text-ink-800 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.12)] md:p-10"
    >
      <div className="flex flex-col gap-4 sm:flex-row">
        <label className={labelCls}>
          {t("name")}
          <input name="name" type="text" required autoComplete="name" className={inputCls} />
        </label>
        <label className={labelCls}>
          {t("email")}
          <input name="email" type="email" required autoComplete="email" placeholder={t("emailPlaceholder")} className={inputCls} />
        </label>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row">
        <label className={labelCls}>
          {t("company")}
          <input name="company" type="text" required autoComplete="organization" className={inputCls} />
        </label>
        <label className={labelCls}>
          {t("role")}
          <input name="role" type="text" autoComplete="organization-title" placeholder={t("rolePlaceholder")} className={inputCls} />
        </label>
      </div>
      {radios("product", productOptions, defaultProduct, "grid-cols-1 sm:grid-cols-[1.2fr_1fr_1fr]")}
      {radios("hosting", hostingOptions, 0, "grid-cols-1 sm:grid-cols-3 [&>*:last-child]:sm:col-span-3")}
      <fieldset className="m-0 border-0 p-0">
        <legend className="mb-2.5 text-sm font-medium text-grey-700">{t("constraints")}</legend>
        <div className="flex flex-wrap gap-2">
          {constraintOptions.map((o) => (
            <label key={o} className={chipCls}>
              <input type="checkbox" name="constraints" value={o} className="accent-ink-800" />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
      <label className={labelCls}>
        {t("message")}
        <textarea name="message" rows={4} placeholder={t("messagePlaceholder")} className={cx(inputCls, "py-3")} />
      </label>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? tc("form.submitting") : t("submit")}
        </Button>
        <span className="text-[13px] text-grey-500">{t("footnote")}</span>
      </div>
      {error && (
        <p role="alert" className="m-0 text-sm text-live">
          {tc("form.error")}
        </p>
      )}
    </form>
  );
}
