"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { track } from "@vercel/analytics";
import { useRouter } from "@/i18n/navigation";
import { captureEvent, identifyUser } from "@/lib/posthog";
import { getAttribution } from "@/lib/attribution";
import { saveLeadPrefill } from "@/lib/lead-prefill";
import { trackEvent } from "@/lib/track";
import { Button } from "../Button";
import { cx } from "../cx";

/*
 * Lead form posting to /api/demo, same contract as the current demo form
 * (honeypot "website", formLoadedAt, attribution, identifyUser).
 *
 * Field names map to the API: firstName, lastName, email, company, jobTitle,
 * phone, message. Special names:
 *  - "name": full name, split into firstName (first word) and lastName (rest).
 *  - any other name (e.g. "product", "volume", "topic"): appended to message
 *    as "Label: value" lines, so nothing typed is lost.
 */

export type LeadField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  placeholder?: string;
  required?: boolean;
  /** For type="select". */
  options?: { value: string; label: string; sendLabel?: string }[];
  /** English label and option text sent to the CRM when the page is shown in another language. */
  sendLabel?: string;
  defaultValue?: string;
  /** "half" puts two fields on one row from sm up. */
  width?: "full" | "half";
  autoComplete?: string;
};

const API_FIELDS = new Set(["firstName", "lastName", "email", "company", "jobTitle", "phone", "message"]);

export default function LeadForm({
  variant,
  fields,
  submitLabel,
  page,
  section = "form",
  source,
  footnote,
  tone = "light",
  className,
  errorMessage,
  submittingLabel,
}: {
  /** contact fires form_contact_submitted, quote fires form_quote_submitted. */
  variant: "contact" | "quote";
  fields: LeadField[];
  submitLabel: string;
  /** Page identifier for tracking, e.g. "contact", "pricing". */
  page: string;
  section?: string;
  /** Free label sent to PostHog as "form". Defaults to the variant. */
  source?: string;
  /** Small print under the button. */
  footnote?: ReactNode;
  /** Card surface: light = white card, dark inputs never used in the design. */
  tone?: "light" | "plain";
  className?: string;
  errorMessage?: string;
  submittingLabel?: string;
}) {
  const t = useTranslations("v2_common");
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((f) => [f.name, f.defaultValue ?? ""])),
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const formLoadedAt = useRef(Date.now());

  const set = (name: string, v: string) => setValues((s) => ({ ...s, [name]: v }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(false);

    const payload: Record<string, string> = { firstName: "", lastName: "", email: "", company: "", jobTitle: "", phone: "", message: "" };
    const extra: string[] = [];
    for (const f of fields) {
      const v = (values[f.name] ?? "").trim();
      if (!v) continue;
      if (f.name === "name") {
        const [first, ...rest] = v.split(/\s+/);
        payload.firstName = first;
        payload.lastName = rest.join(" ") || "-";
      } else if (API_FIELDS.has(f.name)) {
        payload[f.name] = v;
      } else {
        const option = f.type === "select" ? f.options?.find((o) => o.value === v) : undefined;
        const label = option ? option.sendLabel ?? option.label : v;
        extra.push(`${f.sendLabel ?? f.label}: ${label}`);
      }
    }
    // The API requires a first and last name: never send them empty, whatever the field set.
    if (!payload.firstName) payload.firstName = payload.email.split("@")[0] || "-";
    if (!payload.lastName) payload.lastName = "-";
    if (!payload.company) payload.company = "-";
    if (extra.length) payload.message = [payload.message, ...extra].filter(Boolean).join("\n");

    try {
      const attribution = getAttribution();
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          pageUri: window.location.href,
          website: honeypot,
          formLoadedAt: formLoadedAt.current,
          form: variant,
          attribution,
        }),
      });
      if (!res.ok) {
        setError(true);
        return;
      }
      const event = variant === "quote" ? "form_quote_submitted" : "form_contact_submitted";
      track(event, { company: payload.company });
      identifyUser(payload.email, { company: payload.company, job_title: payload.jobTitle });
      trackEvent(event, {
        page,
        section,
        form: source ?? variant,
        company: payload.company,
        last_touch_channel: attribution.last?.channel,
      });
      captureEvent("demo_form_submitted", { company: payload.company, form: source ?? variant, last_touch_channel: attribution.last?.channel });
      saveLeadPrefill({ firstName: payload.firstName, lastName: payload.lastName, email: payload.email });
      router.push("/thank-you");
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "min-h-11 w-full rounded-[6px] border border-grey-300 bg-white px-3.5 text-[15px] text-ink-800 placeholder:text-grey-400 focus:border-ink-800 focus:outline-none";
  const labelCls = "flex flex-col gap-2 text-sm font-medium text-grey-700";

  // Group consecutive half-width fields in pairs.
  const rows: LeadField[][] = [];
  for (const f of fields) {
    const last = rows[rows.length - 1];
    if (f.width === "half" && last && last.length === 1 && last[0].width === "half") last.push(f);
    else rows.push([f]);
  }

  const renderField = (f: LeadField) => {
    const id = `lead-${f.name}`;
    const common = {
      id,
      name: f.name,
      required: f.required,
      value: values[f.name] ?? "",
      autoComplete: f.autoComplete,
    };
    return (
      <label key={f.name} htmlFor={id} className={cx(labelCls, "min-w-0 flex-1")}>
        {f.label}
        {f.type === "textarea" ? (
          <textarea {...common} placeholder={f.placeholder} rows={4} className={cx(inputCls, "py-3")} onChange={(e) => set(f.name, e.target.value)} />
        ) : f.type === "select" ? (
          <select {...common} className={inputCls} onChange={(e) => set(f.name, e.target.value)}>
            {f.options?.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        ) : (
          <input {...common} type={f.type ?? "text"} placeholder={f.placeholder} className={inputCls} onChange={(e) => set(f.name, e.target.value)} />
        )}
      </label>
    );
  };

  return (
    <form
      onSubmit={onSubmit}
      className={cx(
        "flex min-w-0 flex-col gap-[18px] text-ink-800",
        tone === "light" && "rounded-[6px] bg-white p-6 md:p-9",
        className,
      )}
    >
      {rows.map((r, i) =>
        r.length === 1 ? (
          renderField(r[0])
        ) : (
          <div key={i} className="flex flex-col gap-[18px] sm:flex-row">
            {r.map(renderField)}
          </div>
        ),
      )}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>
      <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto sm:self-start">
        {submitting ? submittingLabel ?? t("form.submitting") : submitLabel}
      </Button>
      {error && (
        <p role="alert" className="m-0 text-sm text-live">
          {errorMessage ?? t("form.error")}
        </p>
      )}
      {footnote && <div className="text-[13px] text-grey-500">{footnote}</div>}
    </form>
  );
}
