import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import RelatedReading from "@/components/blog/RelatedReading";
import LastUpdated from "@/components/ui/LastUpdated";
import {
  ArrowIcon,
  ButtonLink,
  Chip,
  ChipRow,
  FaqSection,
  Logo,
  ProductBadge,
  Section,
  SmartLink,
  cx,
  type LogoName,
} from "@/components/v2";

const PAGE = "manufacturing";
const PAGE_LAST_UPDATED = "2026-12-01";

const relatedSlugs = [
  "anomaly-detection-manufacturing",
  "manufacturing-datasets",
  "computer-vision-in-production-lines-manufacturing",
  "industrie-4-0-revolutionizing-manufacturing-with-computer-vision",
  "synthetic-data-for-manufacturing-datasets",
  "how-scortex-is-shaping-automated-visual-inspection",
];

const STATION_META: { img: string; product: "platform" | "use" }[] = [
  { img: "/v2/img/a-carton-on-a-roller-conveyor.webp", product: "use" },
  { img: "/v2/img/robotic-cell-around-a-car-body.webp", product: "use" },
  { img: "/v2/img/car-bodies-seen-from-above-between-robot.webp", product: "platform" },
  { img: "/v2/img/bottles-on-a-production-line.webp", product: "use" },
  { img: "/v2/img/assembly-line-with-robotic-arms.webp", product: "platform" },
];

const PROOF_LOGOS: { name: LogoName; width: number }[] = [
  { name: "unilever", width: 177 },
  { name: "schaeffler", width: 210 },
  { name: "valvan", width: 168 },
  { name: "pellenc-st", width: 174 },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "industry.manufacturing.metadata" });
  const canonical = localizedUrl("/industry/manufacturing", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/industry/manufacturing") },
    openGraph: { title: t("ogTitle"), description: t("ogDescription"), url: canonical },
  };
}

function LineDiagram({ label, stations }: { label: string; stations: string[] }) {
  return (
    <div className="overflow-x-auto">
      <svg viewBox="0 0 1200 300" role="img" aria-label={label} className="block w-full min-w-[640px]">
        <line x1="40" y1="200" x2="1160" y2="200" className="stroke-ink-line-2" strokeWidth={10} strokeLinecap="round" />
        {stations.map((name, i) => {
          const cx0 = 120 + i * 240;
          const active = i === 2;
          const stroke = active ? "stroke-accent" : "stroke-grey-500";
          return (
            <g key={name}>
              <rect x={cx0 - 50} y="150" width="100" height="36" rx="4" className={cx("fill-ink-750", stroke)} strokeWidth={active ? 2 : 1} />
              <path d={`M${cx0 - 14} 60 h28 v18 h-28 z M${cx0 + 14} 64 l12 -6 v24 l-12 -6 z`} className={stroke} fill="none" strokeWidth={2} />
              <path d={`M${cx0} 82 L${cx0 - 46} 148 M${cx0} 82 L${cx0 + 46} 148`} className={stroke} strokeWidth={1} strokeDasharray="4 4" opacity={0.7} />
              <text x={cx0} y="250" textAnchor="middle" fontSize={17} className={active ? "fill-white" : "fill-grey-400"}>
                {name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default async function ManufacturingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_manufacturing" });
  const faqs = t.raw("faq.items") as { question: string; answer: string }[];
  const stations = t.raw("stations.items") as { step: string; title: string; body: string; alt: string; tag: string }[];
  const constraints = t.raw("constraints.items") as { title: string; body: string }[];
  const diagram = t.raw("hero.stations") as string[];
  const badge = (p: "platform" | "use", tone: "light" | "dark" = "dark") => (
    <ProductBadge product={p} label={t(`badge.${p}`)} tone={tone} />
  );
  const h2 = "text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[56px]";

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Manufacturing", url: "/industry/manufacturing" }], locale)} />
      <JsonLd data={webPageJsonLd("/industry/manufacturing", PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="bg-ink-900 pt-nav text-white">
        <div className="mx-auto flex max-w-site flex-col gap-[72px] px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-16">
            <div className="flex flex-col gap-6 lg:flex-[1.3]">
              <p className="text-sm font-medium text-grey-400">{t("hero.kicker")}</p>
              <h1 className="text-[46px] font-semibold leading-[0.97] tracking-[-0.04em] md:text-[6vw] xl:text-[88px]">{t("hero.title")}</h1>
            </div>
            <div className="flex flex-col gap-[22px] lg:flex-1">
              <p className="text-[17px] leading-relaxed text-grey-300 md:text-[19px]">{t("hero.lede")}</p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "hero" }}>{t("hero.cta")}</ButtonLink>
                <ButtonLink href="/contact?topic=use" variant="secondary" theme="dark" track={{ event: "cta_book_diagnostic", page: PAGE, section: "hero" }}>{t("hero.diagnostic")}</ButtonLink>
              </div>
            </div>
          </div>
          <LineDiagram label={t("hero.diagramLabel")} stations={diagram} />
        </div>
      </section>

      {/* Two jobs */}
      <Section tone="lightAlt" spacing="lg" containerClassName="flex flex-col gap-12">
        <h2 className={cx(h2, "max-w-[820px]")}>{t("jobs.title")}</h2>
        <div className="grid border border-ink-800 lg:grid-cols-2">
          {([
            { key: "quality", img: "/v2/img/m_carline.webp", product: "platform", href: "/product-overview", dark: false },
            { key: "process", img: "/v2/img/m_line.webp", product: "use", href: "/use", dark: true },
          ] as const).map((j) => (
            <div key={j.key} className={cx("flex min-w-0 flex-col gap-5", j.dark ? "bg-ink-800 text-white" : "bg-white text-ink-800")}>
              <div className="relative mb-2 aspect-[16/8] w-full">
                <Image src={j.img} alt="" fill sizes="(min-width:1024px) 640px, 100vw" className="object-cover grayscale contrast-[1.05]" />
              </div>
              <div className="flex flex-col gap-5 px-6 pb-11 md:px-12">
                {badge(j.product, j.dark ? "dark" : "light")}
                <h3 className="text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[40px]">{t(`jobs.${j.key}.title`)}</h3>
                <p className={cx("text-[18px] leading-relaxed", j.dark ? "text-grey-300" : "text-grey-600")}>{t(`jobs.${j.key}.body`)}</p>
                <SmartLink href={j.href} className="mt-2 inline-flex items-center gap-2 self-start border-b border-current pb-[3px] font-semibold">
                  {t(`jobs.${j.key}.link`)} <ArrowIcon />
                </SmartLink>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Stations */}
      <section className="bg-ink-900 text-white">
        <div className="mx-auto flex max-w-site flex-col gap-6 px-5 pb-[72px] pt-20 md:px-10 md:pt-[136px]">
          <div className="flex max-w-[820px] flex-col gap-[18px] pb-8">
            <h2 className={h2}>{t("stations.title")}</h2>
            <p className="text-[17px] leading-relaxed text-grey-300 md:text-[19px]">{t("stations.lede")}</p>
          </div>
          <div className="border-b border-[#333333]">
            {stations.map((s, i) => (
              <div key={s.title} className={cx("flex flex-col gap-10 border-t border-[#333333] py-16 lg:items-center lg:gap-20", i % 2 ? "lg:flex-row-reverse" : "lg:flex-row")}>
                <div className="flex min-w-0 flex-col gap-[18px] lg:flex-1">
                  <span className="text-[15px] text-grey-400">{s.step}</span>
                  <h3 className="text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[40px]">{s.title}</h3>
                  <p className="text-[18px] leading-relaxed text-grey-300">{s.body}</p>
                  {badge(STATION_META[i].product)}
                </div>
                <div className="min-w-0 lg:flex-[1.15]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-ink-750">
                    <Image src={STATION_META[i].img} alt={s.alt} fill sizes="(min-width:1024px) 620px, 100vw" className="object-cover grayscale contrast-[1.05]" />
                    <ChipRow position="top-left">
                      <Chip color="white" variant="dark" dot="live">{t("stations.live")}</Chip>
                      <Chip color="use">{s.tag}</Chip>
                    </ChipRow>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Constraints */}
      <Section tone="light" spacing="lg" containerClassName="flex flex-col gap-14">
        <h2 className={h2}>{t("constraints.title")}</h2>
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {constraints.map((c) => (
            <div key={c.title} className="flex flex-col gap-2.5 border-t-2 border-ink-800 pr-7 pt-7">
              <span className="text-2xl font-semibold leading-[1.2] tracking-[-0.015em]">{c.title}</span>
              <span className="leading-relaxed text-grey-600">{c.body}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Proof */}
      <Section tone="lightAlt" spacing="md" containerClassName="flex flex-col gap-10 lg:flex-row lg:items-end lg:gap-20">
        <div className="flex flex-col gap-[22px] lg:flex-[1.4]">
          <span className="text-sm font-medium text-grey-500">{t("proof.caption")}</span>
          <div className="flex flex-wrap items-center gap-x-14 gap-y-7 pt-2">
            {PROOF_LOGOS.map((l) => (
              <Logo key={l.name} name={l.name} width={l.width} className="max-w-full opacity-[0.86]" />
            ))}
          </div>
        </div>
        <SmartLink href="/use-cases/pellencst" className="flex flex-col gap-2.5 border border-ink-800 bg-white p-7 text-ink-800 lg:flex-1">
          <span className="text-sm text-grey-500">{t("proof.kicker")}</span>
          <span className="text-xl font-semibold leading-[1.35]">{t("proof.story")}</span>
          <span className="inline-flex items-center gap-2 text-[15px] font-semibold">{t("proof.read")} <ArrowIcon /></span>
        </SmartLink>
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      {/* Closing */}
      <section className="bg-ink-900 text-white">
        <div className="mx-auto flex max-w-site flex-col gap-14 px-5 py-24 md:px-10 md:py-36">
          <h2 className="max-w-[900px] text-[40px] font-semibold leading-none tracking-[-0.035em] md:text-[5vw] xl:text-[72px]">{t("cta.title")}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <SmartLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "closing" }} className="flex flex-col gap-3 rounded-lg border border-accent p-9 text-white">
              {badge("platform")}
              <span className="text-[26px] font-semibold">{t("cta.platform")}</span>
              <span className="inline-flex items-center gap-2 font-semibold text-accent">{t("cta.talk")} <ArrowIcon /></span>
            </SmartLink>
            <SmartLink href="/contact?topic=use" track={{ event: "cta_book_diagnostic", page: PAGE, section: "closing" }} className="flex flex-col gap-3 rounded-lg border border-use p-9 text-white">
              {badge("use")}
              <span className="text-[26px] font-semibold">{t("cta.use")}</span>
              <span className="inline-flex items-center gap-2 font-semibold text-use">{t("cta.diagnostic")} <ArrowIcon /></span>
            </SmartLink>
          </div>
        </div>
      </section>

      <RelatedReading slugs={relatedSlugs} locale={locale} />
      <LastUpdated date={PAGE_LAST_UPDATED} locale={locale} />
    </>
  );
}
