import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd, breadcrumbJsonLd, pricingServiceJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import LastUpdated from "@/components/ui/LastUpdated";
import { ButtonLink, Container, Eyebrow, FaqSection, Section } from "@/components/v2";
import LeadForm from "@/components/v2/forms/LeadForm";
import { UseLinesDiagram, SaasDiagram, DedicatedDiagram } from "@/components/v2/pages/pricing/Diagrams";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "pricing";

type Pair = { label: string; value: string };
type Step = { kicker: string; title: string; body: string };
type Faq = { question: string; answer: string };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_pricing.meta" });
  const canonical = localizedUrl("/pricing", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/pricing") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_pricing" });
  const tMeta = await getTranslations({ locale, namespace: "v2_pricing.meta" });
  const modules = tMeta.raw("modules") as { name: string; description: string }[];
  const service = { name: tMeta("title"), description: tMeta("description"), url: "/pricing" };

  const factors = t.raw("hero.factors") as Pair[];
  const datasets = t.raw("quote.datasets") as string[];
  const steps = t.raw("use.steps") as Step[];
  const pilotRows = t.raw("pilot.rows") as Pair[];
  const procurement = t.raw("procurement.items") as string[];
  const faqs = t.raw("faq.items") as Faq[];
  // The lead message sent to the sales team stays in English, whatever the page language.
  const te = locale === "en" ? t : await getTranslations({ locale: "en", namespace: "v2_pricing" });
  const opts = (k: string) => {
    const en = te.raw(k) as string[];
    return (t.raw(k) as string[]).map((v, i) => ({ value: v, label: v, sendLabel: en[i] ?? v }));
  };

  const parts = [
    { key: "modules", img: "/v2/img/img-38.webp", w: 52, op: "+" },
    { key: "users", img: "/v2/img/img-10.webp", w: 58, op: "+" },
    { key: "volume", img: "/v2/img/img-8.webp", w: 43, op: "=" },
  ];
  const stepDot = ["bg-use", "bg-use", "bg-white"];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: t("breadcrumb"), url: "/pricing" }], locale)} />
      <JsonLd data={pricingServiceJsonLd(service, modules, locale)} />
      <JsonLd data={webPageJsonLd("/pricing", PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="bg-paper-100 pt-nav text-ink-800">
        <Container className="grid gap-12 pb-20 pt-12 md:pb-28 md:pt-20 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div className="flex flex-col gap-6">
            <Eyebrow>{t("hero.eyebrow")}</Eyebrow>
            <h1 className="max-w-[640px] text-[56px] font-semibold leading-[0.92] tracking-[-0.05em] md:text-[96px] lg:text-[120px]">
              {t("hero.title")}
            </h1>
            <p className="max-w-[520px] text-lg leading-relaxed text-grey-600">{t("hero.lede")}</p>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col">
              {factors.map((f) => (
                <div key={f.label} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-grey-300 py-5">
                  <span className="text-lg font-medium">{f.label}</span>
                  <span className="text-sm text-grey-600">{f.value}</span>
                </div>
              ))}
            </div>
            <div>
              <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "hero" }}>
                {t("hero.cta")}
              </ButtonLink>
            </div>
            <p className="text-sm text-grey-500">{t("hero.note")}</p>
          </div>
        </Container>
      </section>

      {/* What a quote is made of */}
      <Section tone="light" containerClassName="flex flex-col gap-12">
        <h2 className="text-[32px] font-semibold leading-tight tracking-[-0.03em] text-ink-800 md:text-[48px]">{t("quote.title")}</h2>
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_0.7fr]">
          {parts.map((p) => (
            <div key={p.key} className="contents">
              <div className="flex flex-col gap-4 border border-ink-800 p-8 text-ink-800">
                <Image src={p.img} alt="" aria-hidden width={p.w} height={56} className="h-14 w-auto self-start" />
                <h3 className="mt-6 text-xl font-semibold">{t(`quote.${p.key}.title`)}</h3>
                <p className="text-sm leading-relaxed text-grey-600">{t(`quote.${p.key}.body`)}</p>
              </div>
              <div aria-hidden="true" className="self-center justify-self-center text-2xl text-grey-500">{p.op}</div>
            </div>
          ))}
          <div className="flex flex-col justify-between gap-6 bg-ink-800 p-8 text-white">
            <span className="text-sm text-grey-400">{t("quote.resultLabel")}</span>
            <span className="text-2xl font-semibold leading-tight">{t("quote.result")}</span>
            <span aria-hidden="true" className="h-0.5 w-8 bg-accent" />
          </div>
        </div>
        <div className="grid items-center gap-10 rounded-[6px] bg-ink-800 p-8 text-white md:p-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-4">
            <p className="text-sm text-grey-400">{t("quote.countKicker")}</p>
            <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.02em] md:text-[32px]">{t("quote.countTitle")}</h3>
            <p className="text-base leading-relaxed text-grey-300">{t("quote.countBody")}</p>
          </div>
          <div aria-hidden="true" className="flex flex-wrap items-center gap-6">
            <div className="relative h-[100px] w-[136px] overflow-hidden rounded-[4px] border-2 border-accent">
              <Image src="/v2/img/img-18.webp" alt="" fill sizes="136px" className="object-cover" />
              <span className="absolute bottom-0 left-0 bg-accent px-1.5 py-0.5 text-[11px] text-ink-800">{t("quote.frame")}</span>
            </div>
            <div className="flex flex-col gap-3">
              {datasets.map((d) => (
                <div key={d} className="flex items-center gap-2 border border-ink-line-2 px-3 py-1.5 text-xs text-grey-300">
                  <span className="h-px w-4 bg-accent" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col items-center gap-1 border-l border-ink-line pl-6">
              <span className="text-xs text-grey-400">{t("quote.countedOnce")}</span>
              <span className="text-5xl font-semibold text-accent">1</span>
            </div>
          </div>
        </div>
      </Section>

      {/* Pricing by deployment */}
      <Section tone="lightAlt" containerClassName="flex flex-col gap-12">
        <h2 className="text-[32px] font-semibold leading-tight tracking-[-0.03em] text-ink-800 md:text-[48px]">{t("deploy.title")}</h2>
        <div className="grid md:grid-cols-2">
          <div className="flex flex-col gap-4 border border-grey-300 bg-white p-8 text-ink-800 md:p-10">
            <span className="text-sm text-grey-500">{t("deploy.saas.tag")}</span>
            <div className="max-w-[300px]">
              <SaasDiagram region={t("deploy.saas.region")} picsellia={t("deploy.saas.picsellia")} data={t("deploy.saas.data")} browser={t("deploy.saas.browser")} />
            </div>
            <h3 className="text-[28px] font-semibold tracking-[-0.02em]">{t("deploy.saas.title")}</h3>
            <p className="text-base leading-relaxed text-grey-600">{t("deploy.saas.body")}</p>
          </div>
          <div className="flex flex-col gap-4 bg-ink-800 p-8 text-white md:p-10">
            <span className="text-sm text-grey-400">{t("deploy.dedicated.tag")}</span>
            <div className="max-w-[300px]">
              <DedicatedDiagram site={t("deploy.dedicated.site")} picsellia={t("deploy.dedicated.picsellia")} storage={t("deploy.dedicated.storage")} gpus={t("deploy.dedicated.gpus")} data={t("deploy.dedicated.data")} />
            </div>
            <h3 className="text-[28px] font-semibold tracking-[-0.02em]">{t("deploy.dedicated.title")}</h3>
            <p className="text-base leading-relaxed text-grey-300">{t("deploy.dedicated.body")}</p>
          </div>
        </div>
      </Section>

      {/* How Picsellia Use is bought */}
      <Section tone="dark" containerClassName="flex flex-col gap-12 text-white">
        <h2 className="text-[32px] font-semibold leading-tight tracking-[-0.03em] md:text-[48px]">{t("use.title")}</h2>
        <div className="grid gap-10 border-t border-ink-line-2 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.kicker} className="relative flex flex-col gap-3 pt-6">
              <span aria-hidden="true" className={`absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full ${stepDot[i]}`} />
              <span className={`text-sm ${i < 2 ? "text-use" : "text-grey-300"}`}>{s.kicker}</span>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-grey-400">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="rounded-[6px] border border-ink-line bg-ink-900 p-6 md:p-8">
          <div className="overflow-x-auto">
            <div className="min-w-[640px]">
              <UseLinesDiagram ariaLabel={t("use.diagramLabel")} lineLabel={(n) => t("use.line", { n })} />
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 text-xs text-grey-300">
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 bg-use" />{t("use.legend.start")}</span>
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 bg-accent" />{t("use.legend.expand")}</span>
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 bg-ink-line-2" />{t("use.legend.later")}</span>
          </div>
        </div>
      </Section>

      {/* Pilot */}
      <Section tone="light" containerClassName="grid items-center gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-6 text-ink-800">
          <h2 className="text-[32px] font-semibold leading-tight tracking-[-0.03em] md:text-[44px]">{t("pilot.title")}</h2>
          <p className="text-base leading-relaxed text-grey-600">{t("pilot.lede")}</p>
        </div>
        <div className="overflow-hidden rounded-[6px] border border-paper-line bg-white shadow-[0_24px_48px_-24px_rgba(0,0,0,0.25)]">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-ink-800 px-6 py-4 text-white">
            <span className="text-sm font-semibold">{t("pilot.card")}</span>
            <span className="text-xs text-grey-400">{t("pilot.signed")}</span>
          </div>
          {pilotRows.map((r, i) => (
            <div key={r.label} className="flex items-center gap-4 border-t border-paper-line px-6 py-5 text-ink-800 first:border-t-0">
              <span className="text-xs text-grey-500">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 text-sm font-semibold">{r.label}</span>
              <span className="hidden text-xs text-grey-500 sm:inline">{r.value}</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink-800 text-white"><Check /></span>
            </div>
          ))}
        </div>
      </Section>

      {/* Procurement */}
      <Section tone="lightAlt" containerClassName="flex flex-col gap-12">
        <h2 className="text-[32px] font-semibold leading-tight tracking-[-0.03em] text-ink-800 md:text-[48px]">{t("procurement.title")}</h2>
        <div className="grid border-l border-t border-grey-300 sm:grid-cols-2 lg:grid-cols-4">
          {procurement.map((p) => (
            <div key={p} className="border-b border-r border-grey-300 bg-white p-8">
              <span className="text-lg font-medium leading-[1.45] text-ink-800">{p}</span>
            </div>
          ))}
        </div>
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      {/* Quote form */}
      <Section tone="dark" spacing="lg" id="quote" containerClassName="grid items-center gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-4 text-white">
          <h2 className="text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[56px]">{t("form.title")}</h2>
          <p className="text-sm text-grey-400">{t("form.lede")}</p>
        </div>
        <LeadForm
          variant="quote"
          page={PAGE}
          section="quote"
          tone="light"
          submitLabel={t("form.submit")}
          fields={[
            { name: "name", label: t("form.name"), required: true, autoComplete: "name" },
            { name: "email", label: t("form.email"), type: "email", placeholder: "you@company.com", required: true, autoComplete: "email" },
            { name: "company", label: t("form.company"), required: true, autoComplete: "organization" },
            { name: "product", label: t("form.product"), sendLabel: te("form.product"), type: "select", width: "half", options: opts("form.productOptions") },
            { name: "hosting", label: t("form.hosting"), sendLabel: te("form.hosting"), type: "select", width: "half", options: opts("form.hostingOptions") },
            { name: "volume", label: t("form.volume"), sendLabel: te("form.volume"), type: "select", options: opts("form.volumeOptions") },
          ]}
        />
      </Section>

      <LastUpdated date={PAGE_LAST_UPDATED} locale={locale} />
    </>
  );
}
