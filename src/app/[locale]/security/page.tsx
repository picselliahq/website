import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ButtonLink, Container, CtaBand, Eyebrow, FaqSection, Section, cx } from "@/components/v2";

const PAGE = "security";
const DOCS = "https://documentation.picsellia.com";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_security.meta" });
  const canonical = localizedUrl("/security", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/security") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

type Item = { title: string; body: string };
type Deploy = { title: string; sub: string; tag: string; points: string[]; best: string };
type Level = { title: string; roles: { name: string; body: string }[] };

function Check({ dark = false }: { dark?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className={cx("mt-[3px] shrink-0", dark ? "text-accent" : "text-ink-800")}>
      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Heading({ eyebrow, title, lede, dark = false, center = false }: { eyebrow: string; title: string; lede?: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={cx("flex max-w-[820px] flex-col gap-4", center && "mx-auto items-center text-center")}>
      <Eyebrow size="sm" color={dark ? "mutedDark" : "muted"}>{eyebrow}</Eyebrow>
      <h2 className="text-[36px] font-medium leading-[1.08] tracking-[-0.02em] md:text-[52px]">{title}</h2>
      {lede && <p className={cx("text-[17px] leading-[1.6]", dark ? "text-grey-300" : "text-grey-600")}>{lede}</p>}
    </div>
  );
}

export default async function SecurityPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("v2_security");
  const facts = t.raw("hero.facts") as Item[];
  const deploys = t.raw("deploy.items") as Deploy[];
  const hybrid = t.raw("hybrid.items") as Item[];
  const dg = t.raw("hybrid.diagram") as { label: string; infra: string; infraItems: string[]; control: string; controlItems: string[]; note: string };
  const chips = t.raw("onprem.chips") as string[];
  const controlPoints = t.raw("onprem.control.points") as string[];
  const support = t.raw("onprem.support") as Item[];
  const main = t.raw("compliance.main") as Item[];
  const controls = t.raw("compliance.controls") as Item[];
  const levels = t.raw("rbac.levels") as Level[];
  const faqs = t.raw("faq.items") as { question: string; answer: string }[];

  const talk = (section: string, size?: "lg") => (
    <ButtonLink size={size} href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section }}>
      {t("hero.cta")}
    </ButtonLink>
  );

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: t("breadcrumb"), url: "/security" }], locale)} />
      <JsonLd data={webPageJsonLd("/security", "2026-12-04", locale)} />

      {/* Hero */}
      <section className="bg-paper-100 pt-nav text-ink-800">
        <Container className="pb-16 pt-12 md:pb-20 md:pt-20">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
            <div>
              <Eyebrow size="sm">{t("hero.eyebrow")}</Eyebrow>
              <h1 className="mt-4 text-[40px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[56px] lg:text-[76px]">{t("hero.title")}</h1>
            </div>
            <div>
              <p className="text-[17px] leading-[1.6] text-grey-600">{t("hero.lede")}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {talk("hero")}
                <ButtonLink href={DOCS} variant="secondary">{t("hero.docs")}</ButtonLink>
              </div>
            </div>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 border-t-2 border-ink-800 pt-8 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.title} className="flex flex-col gap-2">
                <span className="text-[26px] font-medium tracking-[-0.02em] md:text-[30px]">{f.title}</span>
                <span className="text-[13px] text-grey-600">{f.body}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Deployment options */}
      <Section tone="light" containerClassName="flex flex-col gap-12 text-ink-800">
        <Heading eyebrow={t("deploy.eyebrow")} title={t("deploy.title")} lede={t("deploy.lede")} />
        <div className="grid gap-4 lg:grid-cols-3">
          {deploys.map((d, i) => (
            <div key={d.title} className={cx("flex flex-col rounded-[10px] border p-7", i === 1 ? "border-ink-800 bg-ink-900 text-white" : "border-paper-line bg-paper-50")}>
              <span className={cx("text-[13px] font-medium", i === 1 ? "text-accent" : "text-grey-500")}>{d.tag}</span>
              <span className="mt-3 text-[30px] font-medium tracking-[-0.02em]">{d.title}</span>
              <span className={cx("text-[15px]", i === 1 ? "text-grey-300" : "text-grey-600")}>{d.sub}</span>
              <ul className={cx("mt-6 flex flex-col gap-3 border-t pt-6", i === 1 ? "border-ink-line-2" : "border-paper-line")}>
                {d.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] leading-[1.45]">
                    <Check dark={i === 1} />
                    {p}
                  </li>
                ))}
              </ul>
              <p className={cx("mt-auto pt-8 text-[13px] leading-[1.5]", i === 1 ? "text-grey-400" : "text-grey-500")}>
                <span className={cx("font-semibold", i === 1 ? "text-white" : "text-ink-800")}>{t("deploy.bestFor")}:</span> {d.best}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Hybrid architecture */}
      <Section tone="darker" containerClassName="grid gap-12 text-white lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-8">
          <Heading dark eyebrow={t("hybrid.eyebrow")} title={t("hybrid.title")} lede={t("hybrid.lede")} />
          <ul className="flex flex-col border-t border-ink-line-2">
            {hybrid.map((h) => (
              <li key={h.title} className="grid gap-1 border-b border-ink-line-2 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                <span className="text-[15px] font-semibold">{h.title}</span>
                <span className="text-[15px] text-grey-400">{h.body}</span>
              </li>
            ))}
          </ul>
        </div>
        <figure className="m-0 rounded-[12px] border border-ink-line-2 bg-ink-950 p-6 md:p-8">
          <figcaption className="text-[12px] font-medium uppercase tracking-[0.08em] text-grey-500">{dg.label}</figcaption>
          <div className="mt-5 rounded-[8px] border border-dashed border-grey-500 p-4">
            <p className="text-[13px] font-medium text-grey-300">{dg.infra}</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {dg.infraItems.map((x) => (
                <span key={x} className="rounded-[6px] border border-ink-line-2 bg-ink-850 px-3 py-3 text-center text-[14px]">{x}</span>
              ))}
            </div>
          </div>
          <div aria-hidden="true" className="mx-auto my-3 h-8 w-px bg-[repeating-linear-gradient(180deg,#1ADE84_0_4px,transparent_4px_8px)]" />
          <div className="rounded-[8px] border border-accent bg-accent/5 p-4">
            <p className="text-[13px] font-medium text-accent">{dg.control}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {dg.controlItems.map((x) => (
                <span key={x} className="rounded-[6px] border border-ink-line-2 bg-ink-850 px-3 py-3 text-center text-[14px]">{x}</span>
              ))}
            </div>
          </div>
          <p className="mt-5 flex items-center gap-2 text-[13px] text-grey-400">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            {dg.note}
          </p>
        </figure>
      </Section>

      {/* On-prem */}
      <Section tone="lightAlt" containerClassName="flex flex-col gap-14 text-ink-800">
        <div className="flex flex-col items-center gap-6 text-center">
          <Heading center eyebrow={t("onprem.eyebrow")} title={t("onprem.title")} lede={t("onprem.lede")} />
          <ul className="flex flex-wrap justify-center gap-2">
            {chips.map((c) => (
              <li key={c} className="rounded-full border border-paper-line bg-paper px-4 py-1.5 text-[13px] font-medium">{c}</li>
            ))}
          </ul>
          <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "onprem" }}>{t("onprem.cta")}</ButtonLink>
        </div>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="grid gap-4 sm:grid-cols-2">
            {(["k8s", "compose"] as const).map((k) => (
              <div key={k} className="flex flex-col gap-2 rounded-[10px] border border-paper-line bg-paper p-6">
                <span className="text-[18px] font-semibold">{t(`onprem.${k}.title`)}</span>
                <span className="text-[14px] text-grey-600">{t(`onprem.${k}.body`)}</span>
                <code className="mt-3 rounded-[6px] bg-ink-900 px-3 py-2.5 font-mono text-[13px] text-grey-300">
                  <span className="text-grey-500">$ </span>
                  {t(`onprem.${k}.code`)}
                </code>
              </div>
            ))}
            <div className="flex flex-col gap-2 rounded-[10px] border border-dashed border-ink-800 p-6 sm:col-span-2">
              <span className="text-[18px] font-semibold">{t("onprem.airgap.title")}</span>
              <span className="text-[14px] leading-[1.55] text-grey-600">{t("onprem.airgap.body")}</span>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <h3 className="text-[28px] font-medium tracking-[-0.02em] md:text-[34px]">{t("onprem.control.title")}</h3>
            <p className="text-[16px] leading-[1.6] text-grey-600">{t("onprem.control.lede")}</p>
            <ul className="flex flex-col gap-3">
              {controlPoints.map((p) => (
                <li key={p} className="flex gap-3 text-[15px]">
                  <Check />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="grid gap-8 border-t border-paper-line pt-10 md:grid-cols-3">
          {support.map((s) => (
            <div key={s.title} className="flex flex-col gap-2">
              <span className="text-[18px] font-semibold">{s.title}</span>
              <span className="text-[15px] leading-[1.55] text-grey-600">{s.body}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Compliance */}
      <Section tone="light" containerClassName="flex flex-col gap-12 text-ink-800">
        <Heading eyebrow={t("compliance.eyebrow")} title={t("compliance.title")} lede={t("compliance.lede")} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {main.map((m) => (
            <div key={m.title} className="flex flex-col gap-2 rounded-[10px] border-t-2 border-ink-800 bg-paper-50 p-6">
              <span className="text-[22px] font-medium tracking-[-0.01em]">{m.title}</span>
              <span className="text-[14px] leading-[1.5] text-grey-600">{m.body}</span>
            </div>
          ))}
        </div>
        <dl className="grid border-t border-paper-line sm:grid-cols-2 lg:grid-cols-3">
          {controls.map((c) => (
            <div key={c.title} className="flex flex-col gap-1 border-b border-paper-line py-5 sm:pr-8">
              <dt className="text-[15px] font-semibold">{c.title}</dt>
              <dd className="m-0 text-[14px] text-grey-600">{c.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* RBAC */}
      <Section tone="darker" containerClassName="flex flex-col gap-12 text-white">
        <Heading dark eyebrow={t("rbac.eyebrow")} title={t("rbac.title")} lede={t("rbac.lede")} />
        <div className="grid gap-4 lg:grid-cols-3">
          {levels.map((l, i) => (
            <div key={l.title} className={cx("flex flex-col rounded-[10px] border p-6", i === 2 ? "border-accent bg-accent/5" : "border-ink-line-2 bg-ink-850")}>
              <span className="flex items-center gap-2 text-[15px] font-semibold">
                <span aria-hidden="true" className={cx("size-2 rounded-full", i === 2 ? "bg-accent" : "bg-grey-400")} />
                {l.title}
              </span>
              <dl className="mt-5 flex flex-col gap-4 border-t border-ink-line-2 pt-5">
                {l.roles.map((r) => (
                  <div key={r.name}>
                    <dt className="text-[15px] font-medium">{r.name}</dt>
                    <dd className="m-0 mt-0.5 text-[13px] leading-[1.5] text-grey-400">{r.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-between gap-4 rounded-[10px] border border-ink-line-2 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[17px] font-semibold">{t("rbac.custom.title")}</p>
            <p className="mt-1 text-[14px] text-grey-400">{t("rbac.custom.body")}</p>
          </div>
          <ButtonLink href="/contact" variant="secondary" theme="dark">{t("rbac.custom.cta")}</ButtonLink>
        </div>
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      <CtaBand
        layout="split"
        tone="darker"
        title={t("cta.title")}
        lede={t("cta.lede")}
        actions={
          <div className="flex flex-wrap gap-3">
            {talk("cta", "lg")}
            <ButtonLink size="lg" href="/pricing" variant="secondary" theme="dark">{t("cta.pricing")}</ButtonLink>
          </div>
        }
      />
    </>
  );
}
