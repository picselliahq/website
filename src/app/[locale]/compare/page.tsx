import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, itemListJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ButtonLink, Container, CtaBand, LogoWall, Section, SmartLink, cx } from "@/components/v2";
import LastUpdated from "@/components/ui/LastUpdated";

const PAGE = "compare";
const PAGE_LAST_UPDATED = "2026-12-04";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_compare_hub.meta" });
  const canonical = localizedUrl("/compare", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/compare") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

type Cover = "full" | "partial" | "none";

// Coverage mirrors the lifecycle section of each comparison page
// (src/app/[locale]/compare/<name>/page.tsx). Update both together.
const ROWS: { key: "picsellia" | "roboflow" | "labelbox" | "encord" | "cvat"; cover: Cover[] }[] = [
  { key: "picsellia", cover: ["full", "full", "full", "full", "full", "full"] },
  { key: "roboflow", cover: ["partial", "full", "full", "partial", "full", "partial"] },
  { key: "labelbox", cover: ["full", "full", "none", "none", "none", "none"] },
  { key: "encord", cover: ["full", "full", "none", "none", "none", "partial"] },
  { key: "cvat", cover: ["partial", "full", "none", "none", "none", "none"] },
];

const COMPETITORS = [
  { key: "roboflow", href: "/compare/roboflow", logo: "/images/compare/roboflow.svg" },
  { key: "labelbox", href: "/compare/labelbox", logo: "/images/compare/labelbox.svg" },
  { key: "encord", href: "/compare/encord", logo: "/images/compare/encord.png" },
  { key: "cvat", href: "/compare/cvat", logo: null },
] as const;

function CoverBar({ status, label }: { status: Cover; label: string }) {
  return (
    <span
      role="img"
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

export default async function CompareHubPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_compare_hub" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });

  const stages = t.raw("matrix.stages") as string[];
  const ariaFor = (s: Cover) =>
    s === "full" ? t("matrix.coveredAria") : s === "partial" ? t("matrix.partlyAria") : t("matrix.otherAria");
  const nameFor = (k: (typeof ROWS)[number]["key"]) => (k === "picsellia" ? "Picsellia" : t(`cards.${k}.name`));

  const actions = (section: string, dark = false) => (
    <div className="flex flex-wrap gap-3">
      <ButtonLink href="/contact" theme={dark ? "dark" : "light"} track={{ event: "cta_talk_to_engineer", page: PAGE, section }}>
        {tc("cta.talk")}
      </ButtonLink>
      <ButtonLink href="/trial" variant="secondary" theme={dark ? "dark" : "light"}>
        {t("hero.free")}
      </ButtonLink>
    </div>
  );

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Compare", url: "/compare" }], locale)} />
      <JsonLd
        data={itemListJsonLd(
          COMPETITORS.map((c) => ({
            name: `Picsellia vs ${t(`cards.${c.key}.name`)}`,
            description: t(`cards.${c.key}.summary`),
            url: c.href,
          })),
          locale,
        )}
      />
      <JsonLd data={webPageJsonLd("/compare", PAGE_LAST_UPDATED, locale)} />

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

      {/* Lifecycle matrix */}
      <section className="bg-ink-900 text-paper">
        <Container className="flex flex-col gap-10 py-20 md:py-[120px]">
          <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[44px]">{t("matrix.title")}</h2>
          <div className="overflow-x-auto pb-2">
            <div className="grid min-w-[880px] grid-cols-[160px_repeat(6,1fr)] items-center gap-x-2 gap-y-5">
              <span />
              {stages.map((s) => (
                <span key={s} className="text-sm leading-[1.3] text-grey-400">{s}</span>
              ))}
              {ROWS.map((r) => (
                <div key={r.key} className="contents">
                  <span className={cx("text-base", r.key === "picsellia" ? "font-semibold text-paper" : "font-medium text-grey-300")}>
                    {nameFor(r.key)}
                  </span>
                  {r.cover.map((c, i) => (
                    <CoverBar key={i} status={c} label={`${nameFor(r.key)}, ${stages[i]}: ${ariaFor(c)}`} />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-grey-400">
            {(["full", "partial", "none"] as const).map((s) => (
              <span key={s} className="inline-flex items-center gap-2">
                <span className="w-7"><CoverBar status={s} label={ariaFor(s)} /></span>
                {s === "full" ? t("matrix.covered") : s === "partial" ? t("matrix.partly") : t("matrix.other")}
              </span>
            ))}
            <span className="basis-full text-grey-500 md:ml-auto md:basis-auto">{t("matrix.note")}</span>
          </div>
        </Container>
      </section>

      {/* Comparison cards */}
      <Section tone="light" spacing="md" containerClassName="flex flex-col gap-10">
        <h2 className="m-0 text-[32px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[44px]">{t("cards.title")}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COMPETITORS.map((c) => (
            <SmartLink
              key={c.key}
              href={c.href}
              className="pcs-card group flex flex-col gap-5 rounded-[10px] border border-paper-line bg-paper-50 p-7 transition-colors hover:border-ink-800"
            >
              <span className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-[8px] border border-paper-line bg-paper p-2">
                  {c.logo ? (
                    <Image src={c.logo} alt="" width={28} height={28} className="size-full object-contain" />
                  ) : (
                    <span aria-hidden="true" className="text-[11px] font-semibold tracking-tight text-ink-800">{t(`cards.${c.key}.name`)}</span>
                  )}
                </span>
                <span className="text-[13px] font-medium text-grey-500">Picsellia vs</span>
              </span>
              <span className="text-[28px] font-semibold leading-none tracking-[-0.02em] text-ink-800">{t(`cards.${c.key}.name`)}</span>
              <span className="text-[15px] leading-[1.55] text-grey-600">{t(`cards.${c.key}.summary`)}</span>
              <span className="mt-auto inline-flex items-center gap-2 pt-2 text-[15px] font-semibold text-ink-800">
                {t("cards.read")}
                <span aria-hidden="true" className="transition-transform motion-reduce:transition-none group-hover:translate-x-1">→</span>
              </span>
            </SmartLink>
          ))}
        </div>
        <p className="m-0 text-[15px] text-grey-600">
          {t("roundup.lead")}{" "}
          <SmartLink
            href="/blog/roboflow-alternatives-for-enterprise-computer-vision-teams"
            className="font-semibold text-ink-800 underline decoration-accent decoration-2 underline-offset-4 hover:decoration-ink-800"
          >
            {t("roundup.link")}
          </SmartLink>
        </p>
      </Section>

      <Section tone="lightAlt" spacing="sm">
        <LogoWall caption={t("logos")} logos={["unilever", "schaeffler", "rte", "pellenc-st", "valvan", "sgs"]} columns={6} />
      </Section>

      <CtaBand layout="split" tone="darker" title={t("cta.title")} lede={t("cta.lede")} actions={actions("cta", true)} />

      <LastUpdated date={PAGE_LAST_UPDATED} locale={locale} />
    </>
  );
}
