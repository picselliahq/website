import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ButtonLink, CtaBand, FaqSection, Logo, Section, cx, type LogoName } from "@/components/v2";

const PAGE_LAST_UPDATED = "2026-11-05";
const PAGE = "compare-roboflow";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_compare_roboflow.meta" });
  const canonical = localizedUrl("/compare/roboflow", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/compare/roboflow") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

type Cover = "full" | "partial" | "none";
const PICSELLIA_COVER: Cover[] = ["full", "full", "full", "full", "full", "full"];
const ROBOFLOW_COVER: Cover[] = ["partial", "full", "full", "partial", "full", "partial"];
const SCREENS = ["platform-carousel-datalake-umap", "labeling-studio-masks-attributes-hero", "platform-carousel-experiment-overview", "a-production-prediction-on-a-satellite-i"];
const LOGOS: { name: LogoName; width: number }[] = [
  { name: "unilever", width: 118 },
  { name: "schaeffler", width: 140 },
  { name: "rte", width: 40 },
  { name: "pellenc-st", width: 116 },
  { name: "valvan", width: 112 },
  { name: "sgs", width: 66 },
];

function Bar({ cover, label }: { cover: Cover; label: string }) {
  return (
    <span
      aria-label={label}
      role="img"
      className={cx(
        "block h-[14px] rounded-[3px] box-border",
        cover === "full" && "bg-accent",
        cover === "partial" &&
          "border border-accent bg-[repeating-linear-gradient(90deg,#1ADE84_0_6px,transparent_6px_10px)]",
        cover === "none" && "border border-dashed border-grey-600",
      )}
    />
  );
}

export default async function CompareRoboflowPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_compare_roboflow" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });

  const screens = t.raw("screens.items") as { caption: string; alt: string }[];
  const stages = t.raw("lifecycle.stages") as string[];
  const differ = t.raw("differ.items") as { title: string; body: string }[];
  const groups = t.raw("features.groups") as {
    name: string;
    rows: { label: string; picsellia: string; roboflow: string }[];
  }[];
  const choose = t.raw("choose.items") as string[];
  const steps = t.raw("move.steps") as string[];
  const faqs = t.raw("faq.items") as { question: string; answer: string }[];
  const coverLabel = (c: Cover) =>
    c === "full" ? t("lifecycle.covered") : c === "partial" ? t("lifecycle.partlyAria") : t("lifecycle.otherAria");

  const talk = (section: string) => (
    <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section }}>
      {tc("cta.talk")}
    </ButtonLink>
  );

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: "Compare", url: "/compare" },
            { name: "Picsellia vs Roboflow", url: "/compare/roboflow" },
          ],
          locale,
        )}
      />
      <JsonLd data={webPageJsonLd("/compare/roboflow", PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="bg-paper pt-nav text-ink-800">
        <div className="mx-auto flex max-w-site flex-col gap-10 px-5 pb-20 pt-14 md:px-10 md:pb-[104px] md:pt-[88px] lg:flex-row lg:items-end lg:gap-20">
          <div className="flex flex-col gap-6 lg:flex-[1.4]">
            <p className="text-sm font-medium text-grey-500">{t("hero.breadcrumb")}</p>
            <h1 className="text-[44px] font-semibold leading-[0.98] tracking-[-0.04em] lg:text-[clamp(44px,5.6vw,84px)]">
              {t("hero.title")}
            </h1>
          </div>
          <div className="flex flex-col gap-[22px] lg:flex-1">
            <p className="text-[17px] leading-[1.6] text-grey-600 md:text-[19px]">{t("hero.lede")}</p>
            <div className="flex flex-wrap gap-3">
              {talk("hero")}
              <ButtonLink href="/trial" variant="secondary">
                {t("hero.freeTier")}
              </ButtonLink>
            </div>
            <span className="text-sm text-grey-500">{t("hero.updated")}</span>
          </div>
        </div>
      </section>

      {/* Screens */}
      <section className="bg-ink-900 text-paper">
        <div className="mx-auto flex max-w-site flex-col gap-5 px-5 py-[72px] md:px-10">
          <span className="text-[15px] text-grey-400">{t("screens.title")}</span>
          <div className="grid grid-cols-2 gap-[14px] lg:grid-cols-4">
            {screens.map((s, i) => (
              <figure key={SCREENS[i]} className="m-0 flex flex-col gap-[10px]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-[#2A2A2A]">
                  <Image
                    src={`/v2/img/${SCREENS[i]}.webp`}
                    alt={s.alt}
                    fill
                    sizes="(min-width:1024px) 300px, 50vw"
                    className="object-cover object-left-top"
                    unoptimized
                  />
                </div>
                <figcaption className="text-[15px] text-grey-300">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Lifecycle */}
      <section className="bg-ink-900 text-paper">
        <div className="mx-auto flex max-w-site flex-col gap-12 px-5 py-20 md:px-10 md:py-[120px]">
          <h2 className="max-w-[820px] text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[48px]">
            {t("lifecycle.title")}
          </h2>
          <div className="overflow-x-auto pb-2">
            <div className="grid min-w-[760px] grid-cols-[150px_repeat(6,minmax(90px,1fr))] items-center gap-x-3 gap-y-[18px]">
              <span />
              {stages.map((s) => (
                <span key={s} className="text-sm leading-[1.3] text-grey-400">
                  {s}
                </span>
              ))}
              <span className="text-lg font-semibold">{t("lifecycle.picsellia")}</span>
              {PICSELLIA_COVER.map((c, i) => (
                <Bar key={`p${i}`} cover={c} label={coverLabel(c)} />
              ))}
              <span className="text-lg font-semibold">{t("lifecycle.roboflow")}</span>
              {ROBOFLOW_COVER.map((c, i) => (
                <Bar key={`r${i}`} cover={c} label={coverLabel(c)} />
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-grey-400">
            {(["full", "partial", "none"] as Cover[]).map((c) => (
              <span key={c} className="inline-flex items-center gap-2">
                <span className="w-7">
                  <Bar cover={c} label={coverLabel(c)} />
                </span>
                {c === "full" ? t("lifecycle.covered") : c === "partial" ? t("lifecycle.partly") : t("lifecycle.other")}
              </span>
            ))}
            <span>{t("lifecycle.note")}</span>
          </div>
        </div>
      </section>

      {/* Differences */}
      <Section tone="lightAlt" spacing="none" containerClassName="flex flex-col gap-14 py-20 md:py-[136px]">
        <h2 className="max-w-[860px] text-[40px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[56px]">
          {t("differ.title")}
        </h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(330px,100%),1fr))] gap-x-8 gap-y-10">
          {differ.map((d, i) => (
            <div key={d.title} className="flex flex-col gap-3 border-t-2 border-ink-800 pb-8 pr-7 pt-7">
              <span className="text-[15px] text-grey-500">{i + 1}</span>
              <h3 className="text-2xl font-semibold leading-[1.2] tracking-[-0.015em]">{d.title}</h3>
              <p className="text-base leading-[1.6] text-grey-600">{d.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Feature table */}
      <Section tone="light" spacing="none" containerClassName="flex flex-col gap-10 py-20 md:py-[136px]">
        <h2 className="text-[40px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[56px]">
          {t("features.title")}
        </h2>
        <div className="overflow-x-auto">
          <div role="table" className="grid min-w-[760px] grid-cols-[minmax(180px,0.8fr)_1fr_1fr] border-t-2 border-ink-800">
            <span className="py-[18px] pr-5" />
            <span className="px-5 py-[18px] text-lg font-semibold">{t("features.picsellia")}</span>
            <span className="px-5 py-[18px] text-lg font-semibold">{t("features.roboflow")}</span>
            {groups.map((g) => (
              <div key={g.name} className="contents">
                <span className="col-span-full border-b border-ink-800 pb-[10px] pt-7 text-sm font-semibold text-ink-800">
                  {g.name}
                </span>
                {g.rows.map((r) => (
                  <div key={r.label} className="contents">
                    <span className="border-b border-grey-300 py-[18px] pr-5 text-[15px] text-grey-600">{r.label}</span>
                    <span className="border-b border-grey-300 px-5 py-[18px] text-base leading-[1.5] text-ink-800">
                      {r.picsellia}
                    </span>
                    <span className="border-b border-grey-300 px-5 py-[18px] text-base leading-[1.5] text-grey-600">
                      {r.roboflow}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <span className="text-sm text-grey-500">{t("features.note")}</span>
      </Section>

      {/* Choose / move */}
      <section className="bg-ink-900 text-paper">
        <div className="mx-auto flex max-w-site flex-wrap gap-x-24 gap-y-16 px-5 py-20 md:px-10 md:py-[136px]">
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-7">
            <h2 className="text-[34px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[44px]">{t("choose.title")}</h2>
            <ul className="m-0 list-none border-b border-[#333333] p-0">
              {choose.map((c) => (
                <li key={c} className="border-t border-[#333333] py-[18px] text-[17px] leading-[1.5] md:text-[19px]">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-7">
            <h2 className="text-[34px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[44px]">{t("move.title")}</h2>
            <ol className="m-0 list-none border-b border-[#333333] p-0">
              {steps.map((s, i) => (
                <li key={s} className="flex gap-5 border-t border-[#333333] py-[18px]">
                  <span className="flex-[0_0_28px] pt-[3px] text-[15px] text-grey-400">{i + 1}</span>
                  <span className="text-[17px] leading-[1.55] text-grey-300 md:text-lg">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-2 basis-full overflow-x-auto rounded-[10px] border border-[#2A2A2A] p-8">
            <svg viewBox="0 0 1144 190" width="100%" role="img" aria-label={t("move.diagramAria")} className="block min-w-[900px]">
              <rect x="0" y="40" width="280" height="110" rx="8" fill="#171717" stroke="#3F3F46" strokeWidth="1.5" />
              <text x="20" y="80" fontSize="20" fontWeight="600" fill="#FFFFFF">{t("move.from")}</text>
              <text x="20" y="108" fontSize="14" fill="#9CA3AF">{t("move.fromSub")}</text>
              <path d="M296 95 H356 M346 87 L356 95 L346 103" fill="none" stroke="#9CA3AF" strokeWidth="1.5" />
              {["COCO", "YOLO", "VOC"].map((f, i) => (
                <g key={f}>
                  <rect x={372 + i * 84} y="76" width="74" height="38" rx="19" fill="none" stroke="#9CA3AF" />
                  <text x={409 + i * 84} y="100" textAnchor="middle" fontSize="14" fill="#FFFFFF">{f}</text>
                </g>
              ))}
              <path d="M634 95 H694 M684 87 L694 95 L684 103" fill="none" stroke="#9CA3AF" strokeWidth="1.5" />
              <rect x="710" y="40" width="400" height="110" rx="8" fill="rgba(26,222,132,0.1)" stroke="#1ADE84" strokeWidth="1.5" />
              <text x="730" y="80" fontSize="20" fontWeight="600" fill="#FFFFFF">{t("move.to")}</text>
              <text x="730" y="108" fontSize="14" fill="#9CA3AF">{t("move.toSub")}</text>
            </svg>
          </div>
        </div>
      </section>

      {/* Logos */}
      <Section tone="light" spacing="none" containerClassName="flex flex-col gap-9 py-20 md:py-[104px]">
        <span className="text-sm font-medium text-grey-500">{t("logos")}</span>
        <div className="flex flex-wrap items-center gap-x-16 gap-y-8">
          {LOGOS.map((l) => (
            <Logo key={l.name} name={l.name} width={l.width} className="opacity-[0.86]" />
          ))}
        </div>
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      <CtaBand
        layout="split"
        tone="darker"
        title={t("cta.title")}
        lede={t("cta.lede")}
        actions={
          <>
            {talk("cta")}
            <ButtonLink href="/trial" variant="secondary" theme="dark">
              {t("hero.freeTier")}
            </ButtonLink>
          </>
        }
      />
    </>
  );
}
