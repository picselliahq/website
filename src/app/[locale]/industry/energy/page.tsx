import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import {
  ArrowIcon,
  ButtonLink,
  Container,
  CtaBand,
  FaqSection,
  Logo,
  ProductBadge,
  Section,
  SectionHeader,
  SmartLink,
} from "@/components/v2";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "energy";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "industry.energy.metadata" });
  const canonical = localizedUrl("/industry/energy", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/industry/energy") },
    openGraph: { title: t("ogTitle"), description: t("ogDescription"), url: canonical },
  };
}

const GALLERY = [
  { key: "pylons", src: "/v2/img/e_pylons3.webp", cls: "col-span-2 row-span-2 md:col-span-1" },
  { key: "blade", src: "/v2/img/e_blade.webp", cls: "" },
  { key: "panels", src: "/v2/img/e_panels.webp", cls: "" },
  { key: "pylon", src: "/v2/img/e_pylon.webp", cls: "" },
  { key: "solarwind", src: "/v2/img/e_solarwind.webp", cls: "" },
] as const;

const ASSET_ICONS: Record<string, React.ReactNode> = {
  lines: (
    <>
      <path d="M14 54 L26 8 L38 54 M18 38 L34 38 M21 24 L31 24" />
      <path d="M2 14 Q20 26 38 12 M38 12 Q52 24 64 16" />
    </>
  ),
  vegetation: (
    <>
      <path d="M4 16 Q32 4 62 16" />
      <path d="M24 58 V34 M24 40 Q12 36 10 26 Q22 24 24 34 M24 36 Q34 24 44 26 Q42 36 24 40" />
    </>
  ),
  substations: (
    <>
      <rect x="6" y="20" width="22" height="30" />
      <rect x="36" y="28" width="24" height="22" />
      <path d="M17 20 V8 M48 28 V14 M10 8 H24 M42 14 H54" />
    </>
  ),
  wind: (
    <>
      <path d="M32 30 V58" />
      <circle cx="32" cy="26" r="4" />
      <path d="M32 22 L30 2 M35 28 L54 36 M29 28 L12 38" />
    </>
  ),
  solar: (
    <>
      <path d="M6 46 L18 20 H60 L48 46 Z" />
      <path d="M12 33 H54 M32 20 L26 46 M46 20 L38 46" />
    </>
  ),
  dams: (
    <>
      <path d="M6 12 H40 L54 54 H6 Z" />
      <path d="M22 24 l4 8 l-3 6 l5 8" />
    </>
  ),
};

const STEPS = [
  { key: "s1", href: null },
  { key: "s2", href: "/data-engine" },
  { key: "s3", href: "/labeling-tool" },
  { key: "s4", href: "/ai-factory" },
  { key: "s5", href: "/reliability-engine" },
] as const;

function GridSvg({ t }: { t: (k: string) => string }) {
  const tower = (x: number) =>
    `M${x} 370 L${x + 42} 60 L${x + 78} 60 L${x + 120} 370 M${x + 12} 280 L${x + 98} 200 M${x + 108} 280 L${x + 22} 200 M${x + 26} 170 L${x + 88} 120 M${x + 94} 170 L${x + 32} 120`;
  const insulators = [170, 430, 200, 400, 770, 1030, 800, 1000];
  const boxes = [
    { x: 150, y: 80, w: 40, h: 54, lw: 101, label: t("hero.insulator") },
    { x: 612, y: 206, w: 56, h: 40, lw: 74, label: t("hero.damper") },
    { x: 870, y: 40, w: 60, h: 40, lw: 101, label: t("hero.nest") },
  ];
  return (
    <svg viewBox="0 0 1200 380" width="100%" role="img" aria-label={t("hero.svgLabel")} className="block">
      <g className="fill-none stroke-grey-500 [stroke-width:2]">
        <path d={tower(240)} />
        <path d={tower(840)} />
        <path d="M170 90 H430 M200 150 H400 M770 90 H1030 M800 150 H1000" className="[stroke-width:3]" />
        <path d="M0 154 Q85 194 170 124 M430 124 Q600 214 770 124 M1030 124 Q1115 194 1200 154" />
        <path d="M0 214 Q85 254 170 184 M400 184 Q600 274 800 184 M1000 184 Q1115 254 1200 214" />
      </g>
      {insulators.map((x, i) => {
        const y = i % 4 < 2 ? 90 : 150;
        return <line key={i} x1={x} y1={y} x2={x} y2={y + 34} className="stroke-grey-400 [stroke-width:6] [stroke-dasharray:3_3]" />;
      })}
      <path d="M640 226 l-8 6 l16 0 z" className="fill-grey-400" />
      <path d="M882 70 q18 -14 36 0" className="fill-none stroke-grey-400 [stroke-width:3]" />
      {boxes.map((b) => (
        <g key={b.label}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} className="fill-none stroke-accent [stroke-width:2]" />
          <rect x={b.x} y={b.y - 28} width={b.lw} height={26} className="fill-accent" />
          <text x={b.x + 10} y={b.y - 10} className="fill-ink-900 text-[15px] font-semibold">
            {b.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default async function EnergyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_energy" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });
  const faqs = t.raw("faq.items") as Array<{ question: string; answer: string }>;
  const assetKeys = Object.keys(ASSET_ICONS);

  const talk = (section: string) => (
    <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section }}>
      {tc("cta.talk")}
    </ButtonLink>
  );
  const platform = (
    <ButtonLink href="/product-overview" variant="secondary" theme="dark">
      {t("hero.platform")}
    </ButtonLink>
  );

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Energy", url: "/industry/energy" }], locale)} />
      <JsonLd data={webPageJsonLd("/industry/energy", PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="bg-ink-900 pt-nav text-white">
        <Container className="flex flex-col gap-14 pb-24 pt-12 md:pt-20">
          <div className="flex flex-wrap items-end gap-x-16 gap-y-6">
            <div className="flex flex-[1.3_1_560px] flex-col gap-6 max-sm:basis-full">
              <p className="text-sm font-medium text-grey-400">{t("hero.kicker")}</p>
              <h1 className="text-[46px] font-semibold leading-[0.97] tracking-[-0.04em] md:text-[6vw] xl:text-[88px]">
                {t("hero.title")}
              </h1>
            </div>
            <div className="flex flex-[1_1_380px] flex-col gap-[22px] max-sm:basis-full">
              <p className="text-[17px] leading-[1.6] text-grey-300 md:text-[19px]">{t("hero.lede")}</p>
              <div className="flex flex-wrap gap-3">
                {talk("hero")}
                {platform}
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[640px]">
              <GridSvg t={t} />
            </div>
          </div>
        </Container>
      </section>

      {/* Assets */}
      <Section tone="light" spacing="xl" containerClassName="flex flex-col gap-14">
        <SectionHeader title={t("assets.title")} lede={t("assets.lede")} size="xl" />
        <div className="grid grid-cols-2 gap-3 [grid-auto-rows:140px] md:grid-cols-[2fr_1fr_1fr] md:[grid-auto-rows:200px]">
          {GALLERY.map((g) => (
            <div key={g.key} className={`relative overflow-hidden rounded-md ${g.cls} ${g.key === "pylons" ? "md:row-span-2" : ""}`}>
              <Image
                src={g.src}
                alt={t(`assets.img.${g.key}`)}
                fill
                sizes={g.key === "pylons" ? "(min-width:768px) 600px, 100vw" : "(min-width:768px) 300px, 50vw"}
                className="object-cover grayscale contrast-[1.05]"
              />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 border-l border-t border-grey-300 md:grid-cols-2 lg:grid-cols-3">
          {assetKeys.map((k) => (
            <div key={k} className="flex flex-col gap-3.5 border-b border-r border-grey-300 px-7 pb-9 pt-8">
              <svg viewBox="0 0 66 60" width="66" height="60" aria-hidden="true" className="fill-none stroke-ink-800 [stroke-width:2]">
                {ASSET_ICONS[k]}
              </svg>
              <h3 className="text-[26px] font-semibold leading-[1.08] tracking-[-0.02em] text-ink-800">{t(`assets.items.${k}.title`)}</h3>
              <p className="text-base leading-[1.6] text-grey-600">{t(`assets.items.${k}.text`)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Loop */}
      <Section tone="darker" spacing="xl" containerClassName="flex flex-col gap-14 text-white">
        <div className="flex max-w-[820px] flex-col gap-[18px]">
          <h2 className="text-[40px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[56px]">{t("loop.title")}</h2>
          <p className="text-[17px] leading-[1.6] text-grey-300 md:text-[19px]">{t("loop.lede")}</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-10">
          {STEPS.map((s, i) => (
            <div
              key={s.key}
              className={`flex min-w-0 flex-[1_1_170px] flex-col gap-3.5 border-t-2 pb-8 pr-5 pt-7 ${i === 0 ? "border-grey-500" : "border-accent"}`}
            >
              <span className="text-[15px] text-grey-400">{i + 1}</span>
              <span className="text-2xl font-semibold leading-[1.2] tracking-[-0.015em]">{t(`loop.steps.${s.key}.title`)}</span>
              <p className="text-base leading-[1.6] text-grey-300">{t(`loop.steps.${s.key}.text`)}</p>
              {s.href && (
                <SmartLink href={s.href} className="mt-1 inline-flex items-center gap-1.5 self-start text-[15px] font-semibold text-accent">
                  {t("loop.more")} <ArrowIcon />
                </SmartLink>
              )}
            </div>
          ))}
        </div>
        <div>
          <ProductBadge product="platform" label={t("loop.badge")} tone="dark" />
        </div>
      </Section>

      {/* Results */}
      <Section tone="lightAlt" spacing="xl" containerClassName="flex flex-col gap-12">
        <h2 className="text-[40px] font-semibold leading-[1.05] tracking-[-0.025em] text-ink-800 md:text-[56px]">{t("results.title")}</h2>
        <div className="flex flex-wrap gap-4">
          {(
            [
              { key: "grid", src: "/v2/img/e_pylons3.webp" },
              { key: "wind", src: "/v2/img/e_wind.webp" },
            ] as const
          ).map((r) => (
            <div key={r.key} className="flex min-w-0 flex-[1_1_460px] flex-col gap-4 border border-ink-800 bg-white max-sm:basis-full">
              <div className="relative mb-2 aspect-[16/8] w-full">
                <Image src={r.src} alt={t(`results.${r.key}.label`)} fill sizes="(min-width:1024px) 620px, 100vw" className="object-cover grayscale contrast-[1.05]" />
              </div>
              <div className="flex flex-col gap-4 px-6 pb-10 md:px-10">
                <span className="text-[15px] text-grey-500">{t(`results.${r.key}.label`)}</span>
                <span className="text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-ink-800 lg:text-[40px]">{t(`results.${r.key}.metric`)}</span>
                <p className="text-[17px] leading-[1.6] text-grey-600">{t(`results.${r.key}.text`)}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Trust */}
      <Section tone="light" spacing="none" containerClassName="flex flex-col gap-14 pb-24 pt-24 md:pt-[136px]">
        <h2 className="max-w-[900px] text-[40px] font-semibold leading-[1.05] tracking-[-0.025em] text-ink-800 md:text-[56px]">{t("trust.title")}</h2>
        <div className="flex flex-wrap gap-x-8 gap-y-10">
          {(["hosting", "iso", "own", "trace"] as const).map((k) => (
            <div key={k} className="flex min-w-0 flex-[1_1_220px] flex-col gap-2.5 border-t-2 border-ink-800 pr-7 pt-7">
              <span className="text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-ink-800">{t(`trust.items.${k}.title`)}</span>
              <span className="text-base leading-[1.6] text-grey-600">{t(`trust.items.${k}.text`)}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-10 gap-y-6 border-t border-grey-300 pt-12">
          <span className="text-sm font-medium text-grey-500">{t("trust.teams")}</span>
          <Logo name="rte" tone="light" width={48} />
          <SmartLink
            href="/security"
            className="inline-flex items-center gap-2 border-b border-current pb-[3px] text-base font-semibold text-ink-800 sm:ml-auto"
          >
            {t("trust.security")} <ArrowIcon />
          </SmartLink>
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
            {platform}
          </>
        }
      />
    </>
  );
}
