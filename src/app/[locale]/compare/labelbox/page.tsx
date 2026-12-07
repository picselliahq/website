import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import {
  ButtonLink,
  Container,
  CtaBand,
  FaqSection,
  LogoWall,
  Section,
  cx,
  type LogoName,
} from "@/components/v2";

const PAGE_LAST_UPDATED = "2026-11-05";
const PAGE = "compare-labelbox";
const SCREENS = ["platform-carousel-datalake-umap", "labeling-studio-masks-attributes-hero", "platform-carousel-experiment-overview", "a-production-prediction-on-a-satellite-i"];
const PICSELLIA_COVERAGE = ["full", "full", "full", "full", "full", "full"] as const;
const COMPETITOR_COVERAGE = ["full", "full", "none", "none", "none", "none"] as const;
const LOGOS: LogoName[] = ["unilever", "schaeffler", "rte", "pellenc-st", "valvan", "sgs"];

type Coverage = "full" | "partial" | "none";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_compare_labelbox.meta" });
  const canonical = localizedUrl("/compare/labelbox", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/compare/labelbox") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

function CoverageBar({ status, label }: { status: Coverage; label: string }) {
  return (
    <span
      aria-label={label}
      className={cx(
        "block h-3.5 rounded-[3px]",
        status === "full" && "bg-accent",
        status === "partial" &&
          "border border-accent bg-[repeating-linear-gradient(90deg,#1ADE84_0_6px,transparent_6px_10px)]",
        status === "none" && "border border-dashed border-grey-600",
      )}
    />
  );
}

export default async function CompareLabelboxPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_compare_labelbox" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });

  const screens = t.raw("screens.items") as { alt: string; label: string }[];
  const stages = t.raw("lifecycle.stages") as string[];
  const differ = t.raw("differ.items") as { title: string; body: string }[];
  const groups = t.raw("features.groups") as {
    name: string;
    rows: { label: string; picsellia: string; competitor: string }[];
  }[];
  const chooseItems = t.raw("choose.items") as string[];
  const steps = t.raw("move.steps") as string[];
  const faqs = t.raw("faq.items") as { question: string; answer: string }[];

  const coverageLabel = (s: Coverage) =>
    s === "full" ? t("lifecycle.covered") : s === "partial" ? t("lifecycle.partlyAria") : t("lifecycle.notCovered");

  const ctas = (section: string, theme: "light" | "dark", size: "md" | "lg" = "md") => (
    <div className="flex flex-wrap gap-3">
      <ButtonLink
        href="/contact"
        size={size}
        theme={theme}
        track={{ event: "cta_talk_to_engineer", page: PAGE, section }}
      >
        {tc("cta.talk")}
      </ButtonLink>
      <ButtonLink href="/trial" variant="secondary" size={size} theme={theme}>
        {t("hero.freeTier")}
      </ButtonLink>
    </div>
  );

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: "Compare", url: "/compare" },
            { name: "Picsellia vs Labelbox", url: "/compare/labelbox" },
          ],
          locale,
        )}
      />
      <JsonLd data={webPageJsonLd("/compare/labelbox", PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="bg-paper pt-nav text-ink-800">
        <Container className="grid gap-10 pb-20 pt-12 md:pt-20 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="mb-6 text-[13px] text-grey-500">{t("hero.breadcrumb")}</p>
            <h1 className="text-[40px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[56px] lg:text-[72px]">
              {t("hero.title")}
            </h1>
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-[17px] leading-[1.6] text-grey-600">{t("hero.lede")}</p>
            {ctas("hero", "light")}
            <span className="text-[13px] text-grey-500">{t("hero.updated")}</span>
          </div>
        </Container>
      </section>

      {/* Screens + lifecycle */}
      <Section tone="black" spacing="md" containerClassName="flex flex-col gap-24 md:gap-32">
        <div>
          <span className="mb-5 block text-[13px] text-grey-400">{t("screens.caption")}</span>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {screens.map((s, i) => (
              <figure key={s.label}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-ink-line">
                  <Image
                    src={`/v2/img/${SCREENS[i]}.webp`}
                    alt={s.alt}
                    fill
                    sizes="(min-width:1024px) 300px, 50vw"
                    unoptimized
                    className="object-cover object-left-top"
                  />
                </div>
                <figcaption className="mt-3 text-[13px] text-grey-300">{s.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-12 text-[32px] font-medium tracking-[-0.02em] text-paper md:text-[48px]">
            {t("lifecycle.title")}
          </h2>
          <div className="overflow-x-auto">
            <div className="grid min-w-[760px] grid-cols-[140px_repeat(6,1fr)] items-center gap-x-2 gap-y-4">
              <span />
              {stages.map((s) => (
                <span key={s} className="text-[12px] text-grey-400">{s}</span>
              ))}
              <span className="text-[14px] font-medium text-paper">{t("lifecycle.picsellia")}</span>
              {PICSELLIA_COVERAGE.map((s, i) => (
                <CoverageBar key={`p${i}`} status={s} label={coverageLabel(s)} />
              ))}
              <span className="text-[14px] font-medium text-paper">{t("lifecycle.competitor")}</span>
              {COMPETITOR_COVERAGE.map((s, i) => (
                <CoverageBar key={`c${i}`} status={s} label={coverageLabel(s)} />
              ))}
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-[12px] text-grey-400">
            {(["full", "partial", "none"] as const).map((s) => (
              <span key={s} className="flex items-center gap-2">
                <span className="w-7">
                  <CoverageBar status={s} label={coverageLabel(s)} />
                </span>
                {s === "full" ? t("lifecycle.covered") : s === "partial" ? t("lifecycle.partly") : t("lifecycle.other")}
              </span>
            ))}
            <span>{t("lifecycle.note")}</span>
          </div>
        </div>
      </Section>

      {/* Differences */}
      <Section tone="lightAlt" spacing="lg">
        <h2 className="mb-14 text-[32px] font-medium tracking-[-0.02em] text-ink-800 md:text-[48px]">
          {t("differ.title")}
        </h2>
        <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {differ.map((d, i) => (
            <div key={d.title} className="border-t-2 border-ink-800 pt-5">
              <span className="text-[13px] text-grey-500">{i + 1}</span>
              <span className="mt-2 block text-[20px] font-medium leading-snug text-ink-800">{d.title}</span>
              <p className="mt-3 text-[15px] leading-[1.6] text-grey-600">{d.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Feature table */}
      <Section tone="light" spacing="lg">
        <h2 className="mb-10 text-[32px] font-medium tracking-[-0.02em] text-ink-800 md:text-[48px]">
          {t("features.title")}
        </h2>
        <div className="overflow-x-auto">
          <div className="min-w-[680px] text-[14px]">
            <div className="grid grid-cols-[1fr_1.2fr_1.2fr] gap-6 border-b-2 border-ink-800 py-4 font-semibold text-ink-800">
              <span />
              <span>{t("features.picsellia")}</span>
              <span>{t("features.competitor")}</span>
            </div>
            {groups.map((g) => (
              <div key={g.name}>
                <div className="border-b-2 border-grey-300 pb-3 pt-8 text-[13px] font-semibold text-ink-800">{g.name}</div>
                {g.rows.map((r) => (
                  <div key={r.label} className="grid grid-cols-[1fr_1.2fr_1.2fr] gap-6 border-b border-paper-line py-5 leading-[1.55]">
                    <span className="text-grey-500">{r.label}</span>
                    <span className="text-ink-800">{r.picsellia}</span>
                    <span className="text-grey-500">{r.competitor}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <span className="mt-8 block text-[13px] text-grey-500">{t("features.note")}</span>
      </Section>

      {/* Choose / migrate */}
      <Section tone="black" spacing="lg" containerClassName="flex flex-col gap-16">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="mb-8 text-[28px] font-medium tracking-[-0.02em] text-paper md:text-[40px]">{t("choose.title")}</h2>
            <ul>
              {chooseItems.map((c) => (
                <li key={c} className="border-b border-ink-line py-5 text-[16px] leading-[1.55] text-grey-300">{c}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-8 text-[28px] font-medium tracking-[-0.02em] text-paper md:text-[40px]">{t("move.title")}</h2>
            <ol>
              {steps.map((s, i) => (
                <li key={s} className="grid grid-cols-[40px_1fr] border-b border-ink-line py-5 text-[15px] leading-[1.55] text-grey-300">
                  <span className="text-[13px] text-grey-500">{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="overflow-x-auto rounded-[10px] border border-ink-line p-6 md:p-8">
          <svg viewBox="0 0 976 190" className="min-w-[640px] w-full" role="img" aria-label={t("move.diagramAria")}>
            <rect x="0" y="40" width="280" height="110" rx="8" fill="#171717" stroke="#3F3F46" />
            <text x="20" y="80" fill="#FFFFFF" fontSize="18" fontWeight="500">{t("move.from")}</text>
            <text x="20" y="108" fill="#9CA3AF" fontSize="13">{t("move.fromSub")}</text>
            <path d="M296 95 H356 M346 87 L356 95 L346 103" stroke="#9CA3AF" strokeWidth="1.5" fill="none" />
            <rect x="372" y="76" width="74" height="38" rx="19" fill="none" stroke="#9CA3AF" />
            <text x="409" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="500">{t("move.format")}</text>
            <path d="M466 95 H526 M516 87 L526 95 L516 103" stroke="#9CA3AF" strokeWidth="1.5" fill="none" />
            <rect x="542" y="40" width="400" height="110" rx="8" fill="rgba(26,222,132,0.08)" stroke="#1ADE84" />
            <text x="562" y="80" fill="#FFFFFF" fontSize="18" fontWeight="500">{t("move.to")}</text>
            <text x="562" y="108" fill="#9CA3AF" fontSize="13">{t("move.toSub")}</text>
          </svg>
        </div>
      </Section>

      {/* Logos */}
      <Section tone="light" spacing="sm">
        <LogoWall logos={LOGOS} columns={6} caption={t("logos")} />
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      <CtaBand
        layout="split"
        tone="darker"
        title={t("cta.title")}
        lede={t("cta.lede")}
        actions={ctas("cta", "dark", "lg")}
      />
    </>
  );
}
