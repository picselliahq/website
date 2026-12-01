import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ArrowIcon, ButtonLink, CtaBand, FaqSection, Section, SectionHeader, SmartLink } from "@/components/v2";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "aerospace";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "industry.aerospace.metadata" });
  const canonical = localizedUrl("/industry/aerospace", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/industry/aerospace") },
    openGraph: { title: t("ogTitle"), description: t("ogDescription"), url: canonical },
  };
}

const PINS = [
  { key: "nose", x: 12, y: 69 },
  { key: "fuselage", x: 33, y: 70 },
  { key: "engine", x: 73, y: 82 },
  { key: "gear", x: 48, y: 93, left: true },
  { key: "tail", x: 79, y: 63 },
] as const;

const CASES = [
  { key: "surface", src: "/v2/img/ae_wide.webp" },
  { key: "wear", src: "/v2/img/ae_engine.webp" },
  { key: "fod", src: "/v2/img/ae_story.webp" },
  { key: "assembly", src: "/v2/img/ae_apron.webp" },
] as const;

const TRACE = [
  { key: "image" },
  { key: "label" },
  { key: "dataset", hl: true },
  { key: "experiment" },
  { key: "model", hl: true },
  { key: "prediction" },
] as const;

const HOSTING = ["eu", "infra", "air"] as const;

export default async function AerospacePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_aerospace" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });
  const faqs = t.raw("faq.items") as Array<{ question: string; answer: string }>;

  const actions = (section: string) => (
    <div className="flex flex-wrap gap-3">
      <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section }}>
        {tc("cta.talk")}
      </ButtonLink>
      <ButtonLink href="/product-overview" variant="secondary" theme="dark">
        {t("hero.secondary")}
      </ButtonLink>
    </div>
  );

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Aerospace", url: "/industry/aerospace" }], locale)} />
      <JsonLd data={webPageJsonLd("/industry/aerospace", PAGE_LAST_UPDATED, locale)} />

      <section className="bg-ink-900 pt-nav text-white">
        <div className="relative h-[760px] overflow-hidden md:h-[820px]">
          <Image
            src="/v2/img/ae_plane.webp"
            alt={t("hero.imageAlt")}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_70%] max-md:object-[62%_100%] grayscale contrast-[1.05]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:48px_48px]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,14,14,0.85)_0%,rgba(14,14,14,0.2)_38%,rgba(14,14,14,0)_60%)] max-md:bg-[linear-gradient(180deg,rgba(14,14,14,0.9)_0%,rgba(14,14,14,0.5)_55%,rgba(14,14,14,0)_75%)]"
          />
          <div aria-hidden="true" className="absolute inset-0 hidden sm:block">
            {PINS.map((p) => (
              <span
                key={p.key}
                className="absolute -ml-[7px] -mt-[7px] h-3.5 w-3.5 rounded-full bg-accent shadow-[0_0_0_6px_rgba(26,222,132,0.25)]"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                <span
                  className={`absolute -top-3.5 whitespace-nowrap rounded border border-accent bg-ink-900/85 px-3 py-1.5 text-[13px] text-white ${"left" in p ? "right-5" : "left-5"}`}
                >
                  {t(`hero.pins.${p.key}`)}
                </span>
              </span>
            ))}
          </div>
          <div className="absolute inset-x-0 top-0 mx-auto flex max-w-site flex-wrap items-end gap-x-16 gap-y-6 px-5 pt-10 md:px-10 md:pt-14">
            <div className="flex min-w-0 flex-[1.3_1_560px] flex-col gap-[22px]">
              <p className="text-sm font-medium text-grey-300">{t("hero.crumb")}</p>
              <h1 className="text-[clamp(42px,6vw,88px)] font-semibold leading-[0.97] tracking-[-0.04em]">
                {t("hero.title")}
              </h1>
            </div>
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-[22px]">
              <p className="text-base leading-[1.6] text-grey-300 md:text-[19px]">{t("hero.lede")}</p>
              {actions("hero")}
            </div>
          </div>
        </div>
      </section>

      <Section tone="light" className="md:py-[136px]" containerClassName="flex flex-col gap-14">
        <SectionHeader title={t("cases.title")} lede={t("cases.lede")} size="xl" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CASES.map((c) => (
            <div key={c.key} className="flex flex-col gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                <Image
                  src={c.src}
                  alt={t(`cases.${c.key}.title`)}
                  fill
                  sizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 100vw"
                  className="object-cover grayscale contrast-[1.05]"
                />
                {c.key === "fod" && (
                  <>
                    <span aria-hidden="true" className="absolute left-1/2 top-[86%] -ml-[30px] -mt-[18px] h-9 w-[60px] border-2 border-accent" />
                    <span aria-hidden="true" className="absolute left-[calc(50%-30px)] top-[calc(86%-46px)] bg-accent px-2 py-[3px] text-xs font-semibold text-ink-900">
                      {t("cases.fod.tag")}
                    </span>
                  </>
                )}
              </div>
              <h3 className="text-2xl font-semibold leading-[1.2] tracking-[-0.015em]">{t(`cases.${c.key}.title`)}</h3>
              <p className="text-base leading-[1.6] text-grey-600">{t(`cases.${c.key}.body`)}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="darker" className="text-white" containerClassName="flex flex-col gap-12">
        <div className="flex max-w-[860px] flex-col gap-5">
          <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.025em] md:text-[56px]">{t("trace.title")}</h2>
          <p className="text-base leading-[1.6] text-grey-300 md:text-lg">{t("trace.lede")}</p>
        </div>
        <div className="overflow-x-auto">
          <ol className="flex min-w-[900px] items-center gap-2">
            {TRACE.map((s, i) => (
              <li key={s.key} className="flex flex-1 items-center gap-2">
                <div className={`flex min-h-[118px] flex-1 flex-col gap-1.5 rounded-md border bg-ink-850 p-4 ${"hl" in s ? "border-accent" : "border-ink-line"}`}>
                  <span className="text-xs text-grey-400">{t(`trace.${s.key}.k`)}</span>
                  <span className="text-base font-semibold">{t(`trace.${s.key}.v`)}</span>
                  <span className="text-[13px] leading-snug text-grey-300">{t(`trace.${s.key}.n`)}</span>
                </div>
                {i < TRACE.length - 1 && (
                  <span aria-hidden="true" className="text-grey-500"><ArrowIcon /></span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="lightAlt" spacing="lg" containerClassName="grid items-center gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[10px]">
          <Image src="/v2/img/ae_story.webp" alt={t("story.imageAlt")} fill sizes="(min-width:768px) 640px, 100vw" className="object-cover grayscale contrast-[1.05]" />
        </div>
        <div className="flex flex-col gap-6">
          <span className="text-sm font-medium text-grey-500">{t("story.kicker")}</span>
          <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.025em] md:text-[64px]">{t("story.title")}</h2>
          <p className="text-base leading-[1.6] text-grey-600 md:text-lg">{t("story.body")}</p>
        </div>
      </Section>

      <Section tone="light" containerClassName="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.025em] md:text-[44px]">{t("hosting.title")}</h2>
          <SmartLink href="/security" className="inline-flex items-center gap-2 border-b border-ink-800 pb-1 text-[15px] font-semibold">
            {t("hosting.link")} <ArrowIcon />
          </SmartLink>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {HOSTING.map((h) => (
            <div key={h} className="flex flex-col gap-3 border-t-2 border-ink-800 pt-5">
              <h3 className="text-xl font-semibold leading-[1.25]">{t(`hosting.${h}.title`)}</h3>
              <p className="text-[15px] leading-[1.6] text-grey-600">{t(`hosting.${h}.body`)}</p>
            </div>
          ))}
        </div>
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      <CtaBand layout="split" tone="darker" title={t("cta.title")} lede={t("cta.lede")} actions={actions("closing")} />
    </>
  );
}
