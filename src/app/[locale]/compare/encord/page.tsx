import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ButtonLink, Container, CtaBand, FaqSection, Logo, Section, cx, type LogoName } from "@/components/v2";

const PAGE_LAST_UPDATED = "2026-11-05";
const PAGE = "compare-encord";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_compare_encord.meta" });
  const canonical = localizedUrl("/compare/encord", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/compare/encord") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

type Cov = "full" | "part" | "none";
const PICSELLIA_COV: Cov[] = ["full", "full", "full", "full", "full", "full"];
const ENCORD_COV: Cov[] = ["full", "full", "none", "none", "none", "part"];
const LOGO_ROW: { name: LogoName; width: number }[] = [
  { name: "unilever", width: 118 },
  { name: "schaeffler", width: 140 },
  { name: "rte", width: 40 },
  { name: "pellenc-st", width: 116 },
  { name: "valvan", width: 112 },
  { name: "sgs", width: 66 },
];

function Bar({ cov, label, className }: { cov: Cov; label: string; className?: string }) {
  return (
    <span
      role="img"
      aria-label={label}
      className={cx(
        "block h-3 rounded-[3px]",
        cov === "full" && "bg-accent",
        cov === "part" && "border border-accent bg-[repeating-linear-gradient(90deg,#1ADE84_0_3px,transparent_3px_6px)]",
        cov === "none" && "border border-ink-line-2",
        className,
      )}
    />
  );
}

export default async function CompareEncordPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_compare_encord" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });

  const shots = t.raw("shots.items") as { src: string; alt: string; label: string }[];
  const stages = t.raw("life.stages") as string[];
  const diffs = t.raw("diff.items") as { title: string; body: string }[];
  const groups = t.raw("table.groups") as { name: string; rows: [string, string, string][] }[];
  const chooseItems = t.raw("choose.items") as string[];
  const steps = t.raw("move.steps") as string[];
  const faqs = t.raw("faq.items") as { question: string; answer: string }[];
  const covLabel = (c: Cov) => t(c === "full" ? "life.coveredAria" : c === "part" ? "life.partlyAria" : "life.noneAria");

  const actions = (section: string) => (
    <div className="flex flex-wrap gap-3">
      <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section }}>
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
        data={breadcrumbJsonLd(
          [
            { name: "Compare", url: "/compare" },
            { name: "Picsellia vs Encord", url: "/compare/encord" },
          ],
          locale,
        )}
      />
      <JsonLd data={webPageJsonLd("/compare/encord", PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="bg-paper pt-nav text-ink-800">
        <Container className="grid gap-10 pt-16 pb-20 md:pt-24 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-20 lg:pb-24">
          <div>
            <p className="mb-6 text-[13px] text-grey-500">{t("hero.crumb")}</p>
            <h1 className="text-[40px] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-[56px] lg:text-[80px]">
              {t("hero.title")}
            </h1>
          </div>
          <div className="flex flex-col gap-7">
            <p className="text-[17px] leading-[1.6] text-grey-600">{t("hero.lede")}</p>
            {actions("hero")}
            <span className="text-[13px] text-grey-500">{t("hero.updated")}</span>
          </div>
        </Container>
      </section>

      {/* Screens + lifecycle */}
      <Section tone="darker" spacing="sm" containerClassName="flex flex-col gap-6">
        <span className="text-[14px] font-medium text-grey-400">{t("shots.caption")}</span>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {shots.map((s) => (
            <figure key={s.src} className="m-0 flex flex-col gap-3">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[6px] border border-ink-line">
                <Image src={s.src} alt={s.alt} fill sizes="(min-width:1024px) 300px, 50vw" unoptimized className="object-cover object-left-top" />
              </div>
              <figcaption className="text-[14px] text-grey-300">{s.label}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
      <Section tone="darker" spacing="none" className="pb-20 md:pb-28" containerClassName="flex flex-col gap-10">
        <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.025em] text-white md:text-[48px]">
          {t("life.title")}
        </h2>
        <div className="overflow-x-auto">
          <div className="grid min-w-[760px] grid-cols-[140px_repeat(6,1fr)] items-center gap-x-3 gap-y-4">
            <span />
            {stages.map((s) => (
              <span key={s} className="text-[13px] text-grey-400">{s}</span>
            ))}
            <span className="text-[15px] font-semibold text-white">{t("life.picsellia")}</span>
            {PICSELLIA_COV.map((c, i) => (
              <Bar key={`p${i}`} cov={c} label={covLabel(c)} />
            ))}
            <span className="text-[15px] font-semibold text-white">{t("life.encord")}</span>
            {ENCORD_COV.map((c, i) => (
              <Bar key={`e${i}`} cov={c} label={covLabel(c)} />
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[13px] text-grey-400">
          {(["full", "part", "none"] as Cov[]).map((c) => (
            <span key={c} className="flex items-center gap-2">
              <Bar cov={c} label={covLabel(c)} className="w-7" />
              {t(c === "full" ? "life.covered" : c === "part" ? "life.partly" : "life.none")}
            </span>
          ))}
          <span>{t("life.note")}</span>
        </div>
      </Section>

      {/* Differences */}
      <Section tone="lightAlt" spacing="lg" containerClassName="flex flex-col gap-14">
        <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[48px]">{t("diff.title")}</h2>
        <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {diffs.map((d, i) => (
            <div key={d.title} className="flex flex-col gap-3 border-t border-ink-800 pt-6">
              <span className="text-[14px] text-grey-500">{i + 1}</span>
              <span className="text-[22px] leading-[1.25] font-semibold tracking-[-0.01em]">{d.title}</span>
              <p className="text-[15px] leading-[1.6] text-grey-600">{d.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Feature table */}
      <Section tone="light" spacing="lg" containerClassName="flex flex-col gap-10">
        <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[48px]">{t("table.title")}</h2>
        <div className="overflow-x-auto">
          <div className="min-w-[720px] border-t-2 border-ink-800">
            <div className="grid grid-cols-[1fr_1.2fr_1.2fr] gap-6 border-b border-ink-800 py-5 text-[16px] font-semibold">
              <span />
              <span>{t("table.picsellia")}</span>
              <span>{t("table.encord")}</span>
            </div>
            {groups.map((g) => (
              <div key={g.name}>
                <div className="pt-8 pb-3 text-[13px] font-semibold">{g.name}</div>
                {g.rows.map(([label, p, e]) => (
                  <div key={label} className="grid grid-cols-[1fr_1.2fr_1.2fr] gap-6 border-t border-paper-line py-5 text-[15px] leading-[1.55]">
                    <span className="text-grey-500">{label}</span>
                    <span className="text-ink-800">{p}</span>
                    <span className="text-grey-600">{e}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <span className="text-[13px] text-grey-500">{t("table.note")}</span>
      </Section>

      {/* Choose / Move */}
      <Section tone="darker" spacing="lg" containerClassName="flex flex-col gap-16">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-8">
            <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.025em] text-white md:text-[40px]">{t("choose.title")}</h2>
            <ul className="m-0 flex list-none flex-col border-b border-[#333333] p-0">
              {chooseItems.map((c) => (
                <li key={c} className="border-t border-[#333333] py-5 text-[18px] leading-[1.55] font-medium text-white">{c}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-8">
            <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.025em] text-white md:text-[40px]">{t("move.title")}</h2>
            <div className="border-b border-[#333333]">
              {steps.map((s, i) => (
                <div key={s} className="flex gap-5 border-t border-[#333333] py-[18px]">
                  <span className="flex-[0_0_28px] pt-[3px] text-[15px] text-grey-400">{i + 1}</span>
                  <span className="text-[18px] leading-[1.55] text-grey-300">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="overflow-x-auto rounded-[10px] border border-ink-line p-6 md:p-10">
          <svg viewBox="0 0 976 190" width="100%" role="img" aria-label={t("move.diagramAria")} className="block min-w-[900px]">
            <rect x="0" y="40" width="280" height="110" rx="8" fill="#171717" stroke="#3F3F46" strokeWidth="1.5" />
            <text x="20" y="80" fontSize="20" fontWeight="600" fill="#FFFFFF">{t("move.from")}</text>
            <text x="20" y="108" fontSize="14" fill="#9CA3AF">{t("move.fromSub")}</text>
            <path d="M296 95 H356 M346 87 L356 95 L346 103" fill="none" stroke="#9CA3AF" strokeWidth="1.5" />
            <rect x="372" y="76" width="74" height="38" rx="19" fill="none" stroke="#9CA3AF" />
            <text x="409" y="100" textAnchor="middle" fontSize="14" fill="#FFFFFF">{t("move.format")}</text>
            <path d="M466 95 H526 M516 87 L526 95 L516 103" fill="none" stroke="#9CA3AF" strokeWidth="1.5" />
            <rect x="542" y="40" width="400" height="110" rx="8" fill="rgba(26,222,132,0.1)" stroke="#1ADE84" strokeWidth="1.5" />
            <text x="562" y="80" fontSize="20" fontWeight="600" fill="#FFFFFF">{t("move.to")}</text>
            <text x="562" y="108" fontSize="14" fill="#9CA3AF">{t("move.toSub")}</text>
          </svg>
        </div>
      </Section>

      {/* Logos */}
      <Section tone="light" spacing="none" className="py-20 md:py-[104px]" containerClassName="flex flex-col gap-9">
        <span className="text-[14px] font-medium text-grey-500">{t("logos")}</span>
        <div className="flex flex-wrap items-center gap-x-16 gap-y-8">
          {LOGO_ROW.map((l) => (
            <Logo key={l.name} name={l.name} width={l.width} className="opacity-[0.86]" />
          ))}
        </div>
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      <CtaBand layout="split" tone="darker" title={t("cta.title")} lede={t("cta.lede")} actions={actions("cta")} />
    </>
  );
}
