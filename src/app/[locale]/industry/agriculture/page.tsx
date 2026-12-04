import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ButtonLink, Container, CtaBand, FaqSection, cx } from "@/components/v2";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "agriculture";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_agriculture.meta" });
  const canonical = localizedUrl("/industry/agriculture", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical,
      languages: localizedAlternates("/industry/agriculture"),
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: canonical,
    },
  };
}

const HERO_BOXES = [
  { key: "stressed", x: 14, y: 20, w: 18, h: 14, color: "accent" },
  { key: "weed", x: 60, y: 48, w: 16, h: 14, color: "warn" },
  { key: "irrigation", x: 34, y: 66, w: 12, h: 11, color: "accent" },
] as const;

const FLOW_STEPS = [
  { key: "fly", src: "/v2/img/ag_story.webp" },
  { key: "index", src: "/v2/img/f_tile.webp" },
  { key: "label", src: "/v2/img/agriculture-label-strawberries.webp" },
  { key: "season", src: "/v2/img/meta.webp" },
] as const;

const CASES = [
  { key: "crop", src: "/v2/img/ag_crops.webp" },
  { key: "disease", src: "/v2/img/ag_grapes.webp" },
  { key: "yield", src: "/v2/img/ag_sun.webp" },
  { key: "harvest", src: "/v2/img/ag_tractor.webp" },
] as const;

const SEASONS = [
  { month: "april", version: "v1", filter: "saturate-150 brightness-105" },
  { month: "june", version: "v2", filter: "saturate-110 sepia-[0.2]" },
  { month: "august", version: "v3", filter: "sepia-[0.65] saturate-[1.2] brightness-105" },
  { month: "october", version: "v4", filter: "sepia-[0.9] brightness-[0.85]" },
] as const;

const h2 = "text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[48px] lg:text-[56px]";

export default async function AgriculturePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_agriculture" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });
  const faqs = t.raw("faq.items") as Array<{ question: string; answer: string }>;

  const ctas = (section: string) => (
    <>
      <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section }}>
        {tc("cta.talk")}
      </ButtonLink>
      <ButtonLink
        href="/trial"
        variant="secondary"
        theme={section === "cta" ? "dark" : "light"}
        track={{ event: "free_tier_started", page: PAGE, section }}
      >
        {t("hero.freeTier")}
      </ButtonLink>
    </>
  );

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Agriculture", url: "/industry/agriculture" }], locale)} />
      <JsonLd data={webPageJsonLd("/industry/agriculture", PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="bg-[#F4F1E8] pt-nav text-ink-800">
        <Container className="grid items-center gap-12 pb-20 pt-10 md:pb-28 md:pt-14 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <p className="text-sm font-medium text-[#57534E]">{t("hero.breadcrumb")}</p>
            <h1 className="text-[46px] font-semibold leading-[0.97] tracking-[-0.04em] md:text-[64px] xl:text-[80px]">
              {t("hero.title")}
            </h1>
            <p className="text-[17px] leading-[1.6] text-grey-600 md:text-[19px]">{t("hero.lede")}</p>
            <div className="flex flex-wrap gap-3">{ctas("hero")}</div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="/v2/img/meta.webp"
              alt={t("hero.imageAlt")}
              fill
              priority
              sizes="(min-width:1024px) 680px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] bg-[length:12.5%_16.66%]"
            />
            <div aria-hidden="true" className="absolute inset-0">
              {HERO_BOXES.map((b) => (
                <span key={b.key}>
                  <span
                    className={cx("absolute border-2", b.color === "warn" ? "border-warn" : "border-accent")}
                    style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` }}
                  />
                  <span
                    className={cx(
                      "absolute -translate-y-[26px] whitespace-nowrap px-2 py-[3px] text-xs font-semibold text-ink-900",
                      b.color === "warn" ? "bg-warn" : "bg-accent",
                    )}
                    style={{ left: `${b.x}%`, top: `${b.y}%` }}
                  >
                    {t(`hero.${b.key}`)}
                  </span>
                </span>
              ))}
              <span className="absolute left-[4%] top-[88%] rounded-[3px] bg-white/90 px-2 py-[3px] text-[11px] text-ink-800 sm:top-[92%]">
                {t("hero.coords")}
              </span>
              <span className="absolute right-[4%] top-[88%] rounded-[3px] bg-white/90 px-2 py-[3px] text-[11px] text-ink-800 sm:top-[92%]">
                {t("hero.altitude")}
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Flow */}
      <section className="bg-[#1C1A15] text-white">
        <Container className="flex flex-col gap-12 py-20 md:py-32">
          <h2 className={cx(h2, "max-w-[860px]")}>{t("flow.title")}</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {FLOW_STEPS.map((s, i) => (
              <div key={s.key} className="flex flex-col gap-3.5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                  <Image
                    src={s.src}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 100vw"
                    className={cx("object-cover object-left-top", i === 0 && "grayscale contrast-[1.05]")}
                  />
                  <span className="absolute left-3 top-3 flex size-[30px] items-center justify-center rounded-full bg-accent text-sm font-semibold text-ink-900">
                    {i + 1}
                  </span>
                </div>
                <span className="text-[22px] font-semibold">{t(`flow.steps.${s.key}.title`)}</span>
                <p className="text-[15px] leading-[1.6] text-grey-300">{t(`flow.steps.${s.key}.body`)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Use cases */}
      <section className="bg-[#F4F1E8] text-ink-800">
        <Container className="grid items-start gap-12 py-20 md:py-[136px] lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="flex flex-col gap-5 lg:sticky lg:top-10">
            <h2 className={h2}>{t("cases.title")}</h2>
            <p className="text-lg leading-[1.6] text-grey-600">{t("cases.lede")}</p>
          </div>
          <div className="border-b border-[#D6D3C4]">
            {CASES.map((c) => (
              <div
                key={c.key}
                className="grid items-center gap-4 border-t border-[#D6D3C4] py-5 sm:grid-cols-[220px_1fr] sm:gap-6"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md sm:w-[220px]">
                  <Image
                    src={c.src}
                    alt={t(`cases.items.${c.key}.title`)}
                    fill
                    sizes="(min-width:640px) 220px, 100vw"
                    className="object-cover grayscale contrast-[1.05]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-2xl font-semibold tracking-[-0.015em]">{t(`cases.items.${c.key}.title`)}</span>
                  <p className="text-base leading-[1.6] text-grey-600">{t(`cases.items.${c.key}.body`)}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Season */}
      <section className="bg-white text-ink-800">
        <Container className="flex flex-col gap-12 py-20 md:py-[136px]">
          <div className="flex flex-wrap items-end gap-x-16 gap-y-6">
            <h2 className={cx(h2, "flex-[1.2_1_560px]")}>{t("season.title")}</h2>
            <div className="flex-[1_1_360px]">
              <p className="text-lg leading-[1.6] text-grey-600">{t("season.lede")}</p>
            </div>
          </div>
          <div className="relative mt-5">
            <div aria-hidden="true" className="absolute inset-x-0 -top-5 h-0.5 bg-ink-800" />
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
              {SEASONS.map((s) => (
                <div key={s.month} className="flex flex-col gap-3">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                    <Image
                      src="/v2/img/meta.webp"
                      alt=""
                      fill
                      sizes="(min-width:1024px) 300px, 50vw"
                      className={cx("object-cover", s.filter)}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-lg font-semibold">{t(`season.${s.month}`)}</span>
                    <span className="rounded-full border border-accent px-2.5 py-1 text-[13px]">
                      {t(`season.${s.version}`)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Multispectral */}
      <section className="bg-[#1C1A15] text-white">
        <Container className="grid items-center gap-12 py-20 md:py-32 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div className="relative overflow-hidden rounded-lg">
            <Image
              src="/v2/img/f_proj.webp"
              alt={t("multi.imageAlt")}
              width={640}
              height={470}
              sizes="(min-width:1024px) 680px, 100vw"
              className="block h-auto w-full"
            />
            <span className="absolute left-3.5 top-3.5 rounded bg-ink-900/80 px-2.5 py-[5px] text-[13px]">
              {t("multi.nir")}
            </span>
            <span className="absolute right-3.5 top-3.5 rounded bg-ink-900/80 px-2.5 py-[5px] text-[13px]">
              {t("multi.rgb")}
            </span>
          </div>
          <div className="flex flex-col gap-[22px]">
            <h3 className="text-[32px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[44px]">{t("multi.title")}</h3>
            <p className="text-lg leading-[1.6] text-grey-300">{t("multi.body")}</p>
            <ButtonLink href="/datalake" variant="accentLink" theme="dark" arrow className="self-start">
              {t("multi.link")}
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Proof */}
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <Image
          src="/v2/img/ag_story.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover opacity-45 grayscale contrast-[1.05]"
        />
        <Container className="relative flex flex-col gap-6 py-28 md:py-[168px]">
          <span className="text-[15px] text-grey-300">{t("proof.kicker")}</span>
          <span className="max-w-[820px] text-[44px] font-semibold leading-[0.98] tracking-[-0.04em] md:text-[64px] xl:text-[80px]">
            {t("proof.title")}
          </span>
          <div className="max-w-[560px]">
            <p className="text-lg leading-[1.6] text-grey-300">{t("proof.body")}</p>
          </div>
        </Container>
      </section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      <CtaBand
        layout="split"
        tone="darker"
        title={t("cta.title")}
        lede={t("cta.lede")}
        actions={<div className="flex flex-wrap gap-3">{ctas("cta")}</div>}
      />
    </>
  );
}
