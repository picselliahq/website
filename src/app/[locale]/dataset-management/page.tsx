import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import {
  ArrowIcon,
  Breadcrumb,
  ButtonLink,
  Container,
  FaqSection,
  Section,
  SmartLink,
} from "@/components/v2";
import { OP_ICONS } from "@/components/v2/pages/datasets/OpIcons";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "datasets";

type Item = { title: string; body: string };
type Row = { label: string; value: string };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "datasetManagement.metadata" });
  const canonical = localizedUrl("/dataset-management", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical,
      languages: localizedAlternates("/dataset-management"),
    },
    openGraph: {
      title: t("ogTitle"),
      description: t("ogDescription"),
      url: canonical,
    },
  };
}

const h2 = "text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[52px] lg:text-[64px]";

export default async function DatasetManagementPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_datasets" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });

  const layers = t.raw("holds.layers") as Item[];
  const holdRows = t.raw("holds.attrRows") as Row[];
  const ops = t.raw("ops.items") as Item[];
  const finds = t.raw("find.items") as Item[];
  const ruleRows = t.raw("rules.rows") as Row[];
  const procs = t.raw("proc.items") as Item[];
  const related = t.raw("related") as { kicker: string; title: string }[];
  const faqs = t.raw("faq.items") as { question: string; answer: string }[];
  const relatedHrefs = ["/datalake", "/labeling-tool", "/ai-factory"];

  const versions = [
    { key: "initial", img: "/v2/img/img-22.webp", left: 20, top: 150, w: 250 },
    { key: "v2", img: "/v2/img/img-42.webp", left: 340, top: 150, w: 250, tag: true },
    { key: "v3", img: "/v2/img/img-43.webp", left: 660, top: 150, w: 250, tag: true, locked: true },
    { key: "boxes", img: "/v2/img/img-36.webp", left: 980, top: 262, w: 220 },
  ] as const;

  const labels = [
    { name: "car_body", cls: "border-accent text-white" },
    { name: "robot", cls: "border-use text-white" },
    { name: "fixture", cls: "border-ink-line-2 text-grey-300" },
    { name: "gripper", cls: "border-ink-line-2 text-grey-300" },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: "Platform", url: "/product-overview" },
            { name: "Dataset Management", url: "/dataset-management" },
          ],
          locale,
        )}
      />
      <JsonLd data={webPageJsonLd("/dataset-management", PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="bg-paper-50 pt-nav text-ink-800">
        <Container className="flex flex-col items-center gap-6 pb-10 pt-12 text-center md:pt-16">
          <Breadcrumb
            items={[
              { label: t("bc.platform"), href: "/product-overview" },
              { label: t("bc.dataEngine"), href: "/data-engine" },
              { label: t("bc.current") },
            ]}
          />
          <h1 className="max-w-[900px] text-[44px] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[64px] lg:text-[88px]">
            {t("hero.title")}
          </h1>
          <p className="max-w-[640px] text-[17px] leading-[1.6] text-grey-600 md:text-[19px]">{t("hero.lede")}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "hero" }}>
              {tc("cta.talk")}
            </ButtonLink>
            <ButtonLink
              href="https://documentation.picsellia.com/docs/dataset-dataset-versioning-system"
              variant="secondary"
            >
              {t("hero.docs")}
            </ButtonLink>
          </div>
        </Container>
        <div className="overflow-x-auto pb-20 md:pb-28">
          <div className="relative mx-auto h-[620px] w-[1200px]">
            <svg viewBox="0 0 1200 620" width="1200" height="620" aria-hidden="true" className="absolute inset-0">
              <line x1="60" y1="120" x2="820" y2="120" stroke="#171717" strokeWidth="2" />
              <circle cx="130" cy="120" r="9" fill="#FFFFFF" stroke="#171717" strokeWidth="2" />
              <circle cx="450" cy="120" r="9" fill="#FFFFFF" stroke="#171717" strokeWidth="2" />
              <circle cx="770" cy="120" r="9" fill="#171717" stroke="#171717" strokeWidth="2" />
              <path d="M778 120 H 1010 C 1070 120 1090 160 1090 232" fill="none" stroke="#171717" strokeWidth="2" strokeDasharray="6 6" />
              <circle cx="1090" cy="236" r="9" fill="#1ADE84" stroke="#171717" strokeWidth="2" />
              <text x="900" y="108" fontSize="14" fill="#57534E">fork</text>
            </svg>
            {versions.map((v) => (
              <div
                key={v.key}
                className="absolute flex flex-col gap-2.5 text-left"
                style={{ left: v.left, top: v.top, width: v.w }}
              >
                <Image src={v.img} alt="" width={v.w} height={Math.round((v.w * 300) / 360)} className="block h-auto w-full" sizes={`${v.w}px`} />
                <div className="flex items-center gap-2.5">
                  <span className="text-[22px] font-semibold tracking-[-0.01em]">{t(`hero.versions.${v.key}.name`)}</span>
                  {"locked" in v && v.locked && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-800 px-2.5 py-1 text-[12px] text-white">
                      <svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true">
                        <rect x="1" y="5" width="9" height="7" rx="1" fill="#FFFFFF" />
                        <path d="M3 5 V3.5 a2.5 2.5 0 0 1 5 0 V5" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
                      </svg>
                      {t("hero.locked")}
                    </span>
                  )}
                </div>
                <span className="text-[15px] text-grey-600">{t(`hero.versions.${v.key}.desc`)}</span>
                {"tag" in v && v.tag && (
                  <span className="inline-flex items-center gap-1.5 rounded border border-accent bg-white px-2.5 py-[5px] text-[13px] text-ink-800">
                    <span className="size-[7px] rounded-full bg-accent" />
                    {t(`hero.versions.${v.key}.tag`)}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What a version holds */}
      <section className="overflow-hidden bg-ink-900 text-white">
        <Container className="grid items-center gap-12 py-20 md:py-[136px] lg:grid-cols-[1fr_1.25fr]">
          <div className="flex flex-col gap-7">
            <h2 className={h2}>{t("holds.title")}</h2>
            <p className="text-[18px] leading-[1.6] text-grey-300">{t("holds.lede")}</p>
            <div className="border-b border-[#333333]">
              {layers.map((l, i) => (
                <div key={l.title} className="grid grid-cols-[40px_1fr] gap-4 border-t border-[#333333] py-5">
                  <span className="text-[15px] text-accent">{i + 1}</span>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[20px] font-semibold">{l.title}</span>
                    <p className="text-[15px] leading-[1.6] text-grey-300">{l.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[400px] overflow-hidden perspective-[1800px] sm:h-[640px] sm:overflow-visible" aria-hidden="true">
            <div className="absolute left-1/2 top-[52%] -ml-[240px] -mt-[180px] h-[360px] w-[480px] scale-[0.6] sm:scale-100">
              <div className="h-full w-full rotate-x-[58deg] rotate-z-[-36deg] transform-3d">
                <div className="absolute inset-0 translate-z-0">
                  <Image
                    src="/v2/img/img-27.webp"
                    alt=""
                    width={480}
                    height={360}
                    className="block h-[360px] w-[480px] rounded-md object-cover shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
                    sizes="480px"
                  />
                </div>
                <div className="absolute inset-0 translate-z-[110px]">
                  <svg viewBox="0 0 480 360" width="480" height="360" className="block rounded-md border border-dashed border-[#52525B] bg-[rgba(14,14,14,0.15)]">
                    {[
                      { x: 6, y: 168, w: 204, h: 120, lw: 88, c: "#1ADE84", l: "car_body" },
                      { x: 320, y: 168, w: 160, h: 120, lw: 88, c: "#1ADE84", l: "car_body" },
                      { x: 158, y: 64, w: 58, h: 108, lw: 61, c: "#1FC7FF", l: "robot" },
                      { x: 352, y: 8, w: 56, h: 104, lw: 61, c: "#1FC7FF", l: "robot" },
                    ].map((b, i) => (
                      <g key={i}>
                        <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="rgba(26,222,132,0.12)" stroke={b.c} strokeWidth="3" />
                        <rect x={b.x} y={b.y - 24} width={b.lw} height="22" fill={b.c} />
                        <text x={b.x + 8} y={b.y - 8} fontSize="14" fontWeight="600" fill="#0E0E0E">{b.l}</text>
                      </g>
                    ))}
                  </svg>
                </div>
                <div className="absolute inset-0 translate-z-[220px]">
                  <div className="flex h-[360px] w-[480px] flex-col gap-3.5 rounded-md border border-ink-line-2 bg-[rgba(23,23,23,0.92)] p-7">
                    <span className="text-[16px] text-grey-400">{t("holds.labelmap")}</span>
                    <div className="flex flex-wrap gap-2.5">
                      {labels.map((l) => (
                        <span key={l.name} className={`inline-flex items-center rounded-full border px-2.5 py-[5px] text-[13px] ${l.cls}`}>
                          {l.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 translate-z-[330px]">
                  <div className="flex h-[360px] w-[480px] flex-col gap-1.5 rounded-md border border-ink-line-2 bg-[rgba(23,23,23,0.92)] p-7">
                    <span className="text-[16px] text-grey-400">{t("holds.attributes")}</span>
                    {holdRows.map((r) => (
                      <div key={r.label} className="flex justify-between gap-4 border-t border-[#2A2A2A] py-[9px] text-[14px]">
                        <span className="text-grey-400">{r.label}</span>
                        <span className="text-right text-white">{r.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Six operations */}
      <section className="bg-[#F5F5F4] text-ink-800">
        <Container className="flex flex-col gap-14 py-20 md:py-[136px]">
          <div className="flex flex-wrap items-end gap-x-16 gap-y-6">
            <h2 className={`${h2} max-w-[720px]`}>{t("ops.title")}</h2>
            <div className="flex-[1_1_320px]">
              <p className="text-[17px] leading-[1.6] text-grey-600">{t("ops.lede")}</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ops.map((op, i) => (
              <div key={op.title} className="flex flex-col gap-3.5 rounded-[10px] border border-[#E7E5E4] bg-white p-7">
                <div className="rounded-md bg-paper-50">{OP_ICONS[i]}</div>
                <span className="text-[22px] font-semibold tracking-[-0.01em]">{op.title}</span>
                <p className="text-[16px] leading-[1.6] text-grey-600">{op.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Find the one box */}
      <section className="bg-ink-900 text-white">
        <Container className="flex flex-col gap-12 py-20 md:py-[136px]">
          <div className="grid items-end gap-10 lg:grid-cols-2 lg:gap-16">
            <h2 className={h2}>{t("find.title")}</h2>
            <div className="grid gap-6 sm:grid-cols-3">
              {finds.map((f) => (
                <div key={f.title} className="flex flex-col gap-2.5 border-t-2 border-accent pt-5">
                  <span className="text-[24px] font-semibold">{f.title}</span>
                  <p className="text-[16px] leading-[1.6] text-grey-300">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
          <Image
            src="/v2/img/shapes-view-of-the-label-crack-eleven-co.webp"
            alt={t("find.alt")}
            width={1260}
            height={412}
            className="block h-auto w-full rounded-lg"
            sizes="(min-width:1280px) 1200px, 100vw"
          />
        </Container>
      </section>

      {/* A labelmap with rules */}
      <section className="bg-white text-ink-800">
        <Container className="grid items-center gap-12 pb-28 pt-20 md:pb-[176px] md:pt-[136px] lg:grid-cols-[1fr_1.2fr] lg:gap-[72px]">
          <div className="flex flex-col gap-6">
            <h2 className={h2}>{t("rules.title")}</h2>
            <p className="text-[18px] leading-[1.6] text-grey-600">{t("rules.p1")}</p>
            <p className="text-[18px] leading-[1.6] text-grey-600">{t("rules.p2")}</p>
          </div>
          <div className="relative">
            <div className="relative overflow-hidden rounded-lg">
              <Image
                src="/v2/img/img-27.webp"
                alt={t("rules.alt")}
                width={680}
                height={510}
                className="block h-auto w-full"
                sizes="(min-width:1024px) 680px, 100vw"
              />
              <svg viewBox="0 0 480 360" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <rect x="6" y="168" width="204" height="120" fill="rgba(26,222,132,0.12)" stroke="#1ADE84" strokeWidth="3" />
                <rect x="320" y="168" width="160" height="120" fill="none" stroke="#1ADE84" strokeWidth="2" strokeDasharray="6 4" />
              </svg>
            </div>
            <div className="relative -mt-10 ml-auto flex w-full max-w-[360px] flex-col gap-3 rounded-lg border border-ink-800 bg-white p-[22px] shadow-[0_24px_48px_rgba(0,0,0,0.18)] lg:absolute lg:-bottom-10 lg:-right-6 lg:mt-0">
              <div className="flex items-center gap-2.5">
                <span className="size-3 rounded-[2px] bg-accent" />
                <span className="text-[16px] font-semibold">{t("rules.label")}</span>
                <span className="text-[13px] text-[#78716C]">{t("rules.shape")}</span>
              </div>
              <div>
                {ruleRows.map((r, i) => (
                  <div key={r.label} className="flex justify-between gap-4 border-t border-paper-line py-[9px] text-[14px]">
                    <span className="text-grey-500">{r.label}</span>
                    <span className={i === ruleRows.length - 1 ? "font-semibold text-[#B91C1C]" : "text-right text-ink-800"}>{r.value}</span>
                  </div>
                ))}
              </div>
              <span className="rounded border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-[9px] text-[13px] text-[#991B1B]">{t("rules.error")}</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Processings */}
      <section className="bg-[#F5F5F4] text-ink-800">
        <Container className="grid gap-12 py-20 md:py-[120px] lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-5">
            <h3 className="text-[32px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[40px]">{t("proc.title")}</h3>
            <p className="text-[17px] leading-[1.6] text-grey-600">{t("proc.lede")}</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {procs.map((p, i) => (
              <div key={p.title} className="flex flex-col gap-2.5 border-t border-ink-800 py-7">
                <span className="text-[15px] text-[#78716C]">{i + 1}</span>
                <span className="text-[24px] font-semibold">{p.title}</span>
                <p className="text-[16px] leading-[1.6] text-grey-600">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Related */}
      <section className="bg-white text-ink-800">
        <Container className="grid gap-4 py-[72px] md:grid-cols-3">
          {related.map((r, i) => (
            <SmartLink
              key={r.title}
              href={relatedHrefs[i]}
              className="group flex flex-col gap-2 rounded-[10px] border border-[#E7E5E4] p-7 transition-colors hover:border-ink-800"
            >
              <span className="text-[14px] text-[#78716C]">{r.kicker}</span>
              <span className="inline-flex items-center gap-2 text-[20px] font-semibold">
                {r.title}
                <ArrowIcon className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
              </span>
            </SmartLink>
          ))}
        </Container>
      </section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      {/* Closing CTA */}
      <Section tone="paper50" spacing="lg" border containerClassName="flex flex-col items-center gap-6 text-center">
        <h2 className="max-w-[900px] text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] text-ink-800 sm:text-[56px] lg:text-[72px]">
          {t("cta.title")}
        </h2>
        <p className="max-w-[560px] text-[18px] leading-[1.6] text-grey-600">{t("cta.lede")}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="/contact" size="lg" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "cta" }}>
            {tc("cta.talk")}
          </ButtonLink>
          <ButtonLink href="/trial" size="lg" variant="secondary" track={{ event: "free_tier_started", page: PAGE, section: "cta" }}>
            {t("cta.free")}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
