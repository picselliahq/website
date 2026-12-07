import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import LastUpdated from "@/components/ui/LastUpdated";
import { ButtonLink, Container, CtaBand, FaqSection, LogoWall, Section, cx } from "@/components/v2";

const PAGE_LAST_UPDATED = "2026-11-05";
const PAGE = "compare-cvat";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_compare_cvat.meta" });
  const canonical = localizedUrl("/compare/cvat", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/compare/cvat") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

type Cover = "full" | "partial" | "none";
const PICSELLIA_COVER: Cover[] = ["full", "full", "full", "full", "full", "full"];
const CVAT_COVER: Cover[] = ["partial", "full", "none", "none", "none", "none"];

function CoverBar({ status, label }: { status: Cover; label: string }) {
  return (
    <span
      aria-label={label}
      className={cx(
        "block h-3.5 rounded-[3px]",
        status === "full" && "bg-accent",
        status === "partial" && "border border-accent bg-[repeating-linear-gradient(90deg,#1ADE84_0_6px,transparent_6px_10px)]",
        status === "none" && "border border-dashed border-grey-600",
      )}
    />
  );
}

export default async function CompareCvatPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_compare_cvat" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });

  const shots = t.raw("shots.items") as { src: string; alt: string; label: string }[];
  const stages = t.raw("lifecycle.stages") as string[];
  const why = t.raw("why.items") as { title: string; text: string }[];
  const groups = t.raw("features.groups") as { name: string; rows: [string, string, string][] }[];
  const stay = t.raw("stay.items") as string[];
  const steps = t.raw("move.steps") as string[];
  const faqs = t.raw("faq.items") as { question: string; answer: string }[];

  const labelFor = (s: Cover) =>
    s === "full" ? t("lifecycle.covered") : s === "partial" ? t("lifecycle.partlyAria") : t("lifecycle.notAria");

  const actions = (section: string) => (
    <div className="flex flex-wrap gap-3">
      <ButtonLink href="/contact" theme={section === "cta" ? "dark" : "light"} track={{ event: "cta_talk_to_engineer", page: PAGE, section }}>
        {tc("cta.talk")}
      </ButtonLink>
      <ButtonLink href="/trial" variant="secondary" theme={section === "cta" ? "dark" : "light"}>
        {t("hero.free")}
      </ButtonLink>
    </div>
  );

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Compare", url: "/compare" },
          { name: "Picsellia vs CVAT", url: "/compare/cvat" },
        ])}
      />
      <JsonLd data={webPageJsonLd("/compare/cvat", PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="bg-paper pt-nav text-ink-800">
        <Container className="flex flex-wrap items-end gap-x-20 gap-y-10 pt-14 pb-20 md:pt-[88px] md:pb-[104px]">
          <div className="min-w-0 flex-[1_1_560px]">
            <p className="text-sm text-grey-500">{t("hero.crumb")}</p>
            <h1 className="mt-4 text-[44px] leading-[0.98] font-semibold tracking-[-0.04em] lg:text-[72px]">{t("hero.title")}</h1>
          </div>
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-6">
            <p className="text-lg leading-[1.55] text-grey-600">{t("hero.lede")}</p>
            {actions("hero")}
            <span className="text-sm text-grey-500">{t("hero.updated")}</span>
          </div>
        </Container>
      </section>

      {/* Screens + lifecycle */}
      <section className="bg-ink-900 text-paper">
        <Container className="flex flex-col gap-5 py-[72px]">
          <span className="text-sm text-grey-400">{t("shots.caption")}</span>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {shots.map((s) => (
              <figure key={s.src} className="m-0 flex flex-col gap-2.5">
                <Image
                  src={`/v2/img/${s.src}.webp`}
                  alt={s.alt}
                  width={640}
                  height={400}
                  sizes="(min-width:1024px) 300px, 50vw"
                  unoptimized
                  className="aspect-[16/10] w-full rounded-md border border-[#2A2A2A] object-cover object-left-top"
                />
                <figcaption className="text-sm text-paper">{s.label}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
        <Container className="flex flex-col gap-10 pt-20 pb-24 md:pb-[136px]">
          <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[44px]">{t("lifecycle.title")}</h2>
          <div className="overflow-x-auto pb-2">
            <div className="grid min-w-[880px] grid-cols-[160px_repeat(6,1fr)] items-center gap-x-2 gap-y-4">
              <span />
              {stages.map((s) => (
                <span key={s} className="text-sm leading-[1.3] text-grey-400">{s}</span>
              ))}
              <span className="text-base font-semibold">{t("lifecycle.picsellia")}</span>
              {PICSELLIA_COVER.map((s, i) => <CoverBar key={`p${i}`} status={s} label={labelFor(s)} />)}
              <span className="text-base font-semibold">{t("lifecycle.cvat")}</span>
              {CVAT_COVER.map((s, i) => <CoverBar key={`c${i}`} status={s} label={labelFor(s)} />)}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-grey-400">
            {(["full", "partial", "none"] as Cover[]).map((s) => (
              <span key={s} className="inline-flex items-center gap-2">
                <span className="w-7"><CoverBar status={s} label={labelFor(s)} /></span>
                {s === "full" ? t("lifecycle.covered") : s === "partial" ? t("lifecycle.partly") : t("lifecycle.another")}
              </span>
            ))}
            <span>{t("lifecycle.note")}</span>
          </div>
        </Container>
      </section>

      {/* Why */}
      <Section tone="lightAlt" spacing="lg" containerClassName="flex flex-col gap-14">
        <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.025em] text-ink-800 md:text-[44px]">{t("why.title")}</h2>
        <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {why.map((w, i) => (
            <div key={w.title} className="flex flex-col gap-3 border-t-2 border-ink-800 pt-7 pr-7 pb-8">
              <span className="text-[15px] text-grey-500">{i + 1}</span>
              <span className="text-2xl leading-[1.2] font-semibold tracking-[-0.015em] text-ink-800">{w.title}</span>
              <p className="m-0 text-base leading-[1.6] text-grey-600">{w.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Features */}
      <Section tone="light" spacing="lg" containerClassName="flex flex-col gap-10">
        <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.025em] text-ink-800 md:text-[44px]">{t("features.title")}</h2>
        <div className="overflow-x-auto">
          <div className="grid min-w-[760px] grid-cols-[minmax(160px,1fr)_1.4fr_1.4fr] border-t-2 border-ink-800">
            <span />
            <span className="px-5 py-[18px] text-lg font-semibold text-ink-800">{t("features.picsellia")}</span>
            <span className="px-5 py-[18px] text-lg font-semibold text-ink-800">{t("features.cvat")}</span>
            {groups.map((g) => (
              <div key={g.name} className="contents">
                <span className="col-span-full border-b border-ink-800 pt-7 pb-2.5 text-sm font-semibold text-ink-800">{g.name}</span>
                {g.rows.map(([f, p, c]) => (
                  <div key={f} className="contents">
                    <span className="border-b border-grey-300 py-[18px] pr-5 text-[15px] text-grey-600">{f}</span>
                    <span className="border-b border-grey-300 px-5 py-[18px] text-base leading-[1.5] text-ink-800">{p}</span>
                    <span className="border-b border-grey-300 px-5 py-[18px] text-base leading-[1.5] text-grey-600">{c}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <span className="text-sm text-grey-500">{t("features.note")}</span>
      </Section>

      {/* Stay / Move */}
      <section className="bg-ink-900 text-paper">
        <Container className="flex flex-wrap gap-x-24 gap-y-16 py-24 md:py-[136px]">
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-7">
            <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[44px]">{t("stay.title")}</h2>
            <ul className="m-0 list-none border-b border-[#333333] p-0">
              {stay.map((s) => (
                <li key={s} className="border-t border-[#333333] py-[18px] text-[19px] leading-[1.5]">{s}</li>
              ))}
            </ul>
          </div>
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-7">
            <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[44px]">{t("move.title")}</h2>
            <div className="border-b border-[#333333]">
              {steps.map((s, i) => (
                <div key={s} className="flex gap-5 border-t border-[#333333] py-[18px]">
                  <span className="flex-[0_0_28px] pt-[3px] text-[15px] text-grey-400">{i + 1}</span>
                  <span className="text-lg leading-[1.55] text-grey-300">{s}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full overflow-x-auto rounded-[10px] border border-[#333333] p-8">
            <svg viewBox="0 0 1144 190" className="block w-full min-w-[720px]" role="img" aria-label={t("move.diagramAria")}>
              <rect x="0" y="40" width="280" height="110" rx="8" className="fill-[#171717] stroke-[#333333]" />
              <text x="20" y="80" className="fill-paper text-[20px] font-semibold">{t("move.cvat")}</text>
              <text x="20" y="108" className="fill-grey-400 text-[14px]">{t("move.cvatSub")}</text>
              <path d="M296 95 H356 M346 87 L356 95 L346 103" className="fill-none stroke-grey-400" strokeWidth={1.5} />
              {[["COCO", 372], ["YOLO", 456], ["VOC", 540]].map(([l, x]) => (
                <g key={l}>
                  <rect x={x} y="76" width="74" height="38" rx="19" className="fill-none stroke-grey-400" />
                  <text x={Number(x) + 37} y="100" textAnchor="middle" className="fill-paper text-[14px]">{l}</text>
                </g>
              ))}
              <path d="M634 95 H694 M684 87 L694 95 L684 103" className="fill-none stroke-grey-400" strokeWidth={1.5} />
              <rect x="710" y="40" width="400" height="110" rx="8" className="fill-accent/10 stroke-accent" />
              <text x="730" y="80" className="fill-paper text-[20px] font-semibold">{t("move.picsellia")}</text>
              <text x="730" y="108" className="fill-grey-400 text-[14px]">{t("move.picselliaSub")}</text>
            </svg>
          </div>
        </Container>
      </section>

      {/* Logos */}
      <Section tone="light" spacing="sm">
        <LogoWall caption={t("logos")} logos={["unilever", "schaeffler", "rte", "pellenc-st", "valvan", "sgs"]} columns={6} />
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      <CtaBand layout="split" tone="darker" title={t("cta.title")} lede={t("cta.lede")} actions={actions("cta")} />

      <LastUpdated date={PAGE_LAST_UPDATED} locale={locale} />
    </>
  );
}
