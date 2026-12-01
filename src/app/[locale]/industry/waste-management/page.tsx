import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ArrowIcon, ButtonLink, Container, FaqSection, Logo, ProductBadge, Section, SmartLink, cx } from "@/components/v2";
import type { LogoName } from "@/components/v2";
import ConveyorOverlay from "@/components/v2/pages/recycling/ConveyorOverlay";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "recycling";

const CHECKPOINTS = [
  { key: "incoming", img: "/v2/img/r_truck.webp", product: "use" },
  { key: "tipping", img: "/v2/img/r_tip.webp", product: "use" },
  { key: "sorting", img: "/v2/img/r_belt.webp", product: "platform" },
  { key: "baling", img: "/v2/img/r_bale.webp", product: "platform" },
  { key: "outbound", img: "/v2/img/r_out.webp", product: "use" },
] as const;

const HARD = ["alike", "tail", "season", "dirt", "volume"] as const;

const LOGO_ROW: { name: LogoName; width: number }[] = [
  { name: "galloo", width: 150 },
  { name: "pellenc-st", width: 170 },
  { name: "valvan", width: 164 },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "industry.wasteManagement.metadata" });
  const canonical = localizedUrl("/industry/waste-management", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical,
      languages: localizedAlternates("/industry/waste-management"),
    },
    openGraph: {
      title: t("ogTitle"),
      description: t("ogDescription"),
      url: canonical,
    },
  };
}

export default async function WasteManagementPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_recycling" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });
  const faqs = t.raw("faq.items") as Array<{ question: string; answer: string }>;

  const rowLabel = "border-t border-grey-300 py-[22px] pr-6 text-[15px] text-grey-500";
  const rowCell = "flex border-t border-grey-300 px-6 py-[22px]";

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Waste Management", url: "/industry/waste-management" }], locale)} />
      <JsonLd data={webPageJsonLd("/industry/waste-management", PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="bg-ink-900 pt-nav text-white">
        <Container className="flex flex-col gap-16 pb-20 pt-12 md:pb-28 md:pt-20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-16">
            <div className="flex flex-col gap-6 lg:flex-[1.3_1_560px]">
              <p className="m-0 text-sm font-medium text-grey-400">{t("hero.crumb")}</p>
              <h1 className="m-0 text-[46px] font-semibold leading-[0.97] tracking-[-0.04em] md:text-[64px] xl:text-[86px]">
                {t("hero.title")}
              </h1>
            </div>
            <div className="flex flex-col gap-[22px] lg:flex-[1_1_380px]">
              <p className="m-0 text-[17px] leading-[1.6] text-grey-300 md:text-[19px]">{t("hero.lede")}</p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "hero" }}>
                  {tc("cta.talk")}
                </ButtonLink>
                <ButtonLink href="/product-overview" variant="secondary" theme="dark">
                  {t("hero.platform")}
                </ButtonLink>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[6px] bg-ink-750">
            <div className="relative aspect-[4/3] sm:aspect-[21/8]">
              <Image
                src="/v2/img/sorting-conveyor-in-a-recycling-plant.webp"
                alt={t("hero.imageAlt")}
                fill
                priority
                sizes="(min-width:1280px) 1200px, 100vw"
                className="object-cover grayscale contrast-[1.05] brightness-[0.55]"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 px-3 pb-3 md:px-8 md:pb-5">
              <ConveyorOverlay label={t("hero.svgLabel")} battery={t("hero.battery")} pet={t("hero.pet")} />
            </div>
          </div>
        </Container>
      </section>

      {/* Audience table */}
      <Section tone="light" spacing="none" containerClassName="flex flex-col gap-14 py-20 md:py-[136px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-16">
          <h2 className="m-0 text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[56px] lg:flex-[1.2_1_560px]">
            {t("audience.title")}
          </h2>
          <div className="lg:flex-[1_1_360px]">
            <p className="m-0 text-lg leading-[1.6] text-grey-600">{t("audience.lede")}</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <div className="grid min-w-[640px] grid-cols-[minmax(160px,0.7fr)_1fr_1fr] border-t-2 border-ink-800">
            <div className="py-5 pr-6" />
            <div className="px-6 py-5">
              <span className="text-[22px] font-semibold tracking-[-0.015em] md:text-[26px]">{t("audience.colBuild")}</span>
            </div>
            <div className="px-6 py-5">
              <span className="text-[22px] font-semibold tracking-[-0.015em] md:text-[26px]">{t("audience.colRun")}</span>
            </div>

            <div className={rowLabel}>{t("audience.need")}</div>
            <div className={rowCell}>
              <span className="text-xl font-semibold leading-[1.45] text-ink-800">{t("audience.needBuild")}</span>
            </div>
            <div className={rowCell}>
              <span className="text-xl font-semibold leading-[1.45] text-ink-800">{t("audience.needRun")}</span>
            </div>

            <div className={rowLabel}>{t("audience.product")}</div>
            <div className={rowCell}>
              <ProductBadge product="platform" label={t("products.platform")} />
            </div>
            <div className={rowCell}>
              <ProductBadge product="use" label={t("products.use")} />
            </div>

            {(["who", "where"] as const).map((k) => (
              <div key={k} className="contents">
                <div className={rowLabel}>{t(`audience.${k}`)}</div>
                <div className={rowCell}>
                  <span className="text-[17px] leading-[1.45] text-ink-800">{t(`audience.${k}Build`)}</span>
                </div>
                <div className={rowCell}>
                  <span className="text-[17px] leading-[1.45] text-ink-800">{t(`audience.${k}Run`)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Checkpoints */}
      <Section tone="darker" spacing="none" containerClassName="flex flex-col gap-14 py-20 md:py-[136px]">
        <div className="flex max-w-[820px] flex-col gap-[18px]">
          <h2 className="m-0 text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[56px]">
            {t("checkpoints.title")}
          </h2>
          <p className="m-0 text-[17px] leading-[1.6] text-grey-300 md:text-[19px]">{t("checkpoints.lede")}</p>
        </div>
        <div className="grid grid-cols-1 border-y border-r border-[#333333] sm:grid-cols-2 lg:grid-cols-5">
          {CHECKPOINTS.map((c, i) => (
            <div key={c.key} className="flex min-w-0 flex-col gap-4 border-l border-[#333333] px-6 pb-9 pt-8 max-lg:border-b max-lg:last:border-b-0">
              <div className="relative -mr-6 -mt-8 mb-1 aspect-[4/3]">
                <Image
                  src={c.img}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 260px, (min-width:640px) 50vw, 100vw"
                  className="object-cover grayscale contrast-[1.05]"
                />
              </div>
              <span className="text-[15px] text-grey-400">{i + 1}</span>
              <h3 className="m-0 text-[28px] font-semibold leading-[1.08] tracking-[-0.02em]">
                {t(`checkpoints.items.${c.key}.title`)}
              </h3>
              <p className="m-0 text-base leading-[1.6] text-grey-300">{t(`checkpoints.items.${c.key}.body`)}</p>
              <ProductBadge product={c.product} label={t(`products.${c.product}`)} tone="dark" className="mt-auto" />
            </div>
          ))}
        </div>
      </Section>

      {/* Why sorting is hard */}
      <Section tone="lightAlt" spacing="none" containerClassName="flex flex-col gap-14 py-20 md:py-[136px]">
        <h2 className="m-0 max-w-[820px] text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[56px]">
          {t("hard.title")}
        </h2>
        <div className="relative aspect-[16/9] overflow-hidden rounded-[6px] sm:aspect-[21/7]">
          <Image
            src="/v2/img/cs_bottles.webp"
            alt={t("hard.imageAlt")}
            fill
            sizes="(min-width:1280px) 1200px, 100vw"
            className="object-cover grayscale contrast-[1.05]"
          />
        </div>
        <div className="border-b border-grey-300">
          {HARD.map((k) => (
            <div key={k} className="flex flex-col gap-3 border-t border-grey-300 py-8 md:flex-row md:gap-12">
              <span className="text-[22px] font-semibold leading-[1.2] tracking-[-0.015em] md:flex-[1_1_320px] md:text-[26px]">
                {t(`hard.items.${k}.title`)}
              </span>
              <span className="text-[17px] leading-[1.6] text-grey-600 md:flex-[1.4_1_420px] md:text-lg">
                {t(`hard.items.${k}.body`)}
              </span>
            </div>
          ))}
        </div>
        <SmartLink
          href="/data-engine"
          className="inline-flex items-center gap-2 self-start border-b border-current pb-[3px] text-base font-semibold text-ink-800"
        >
          {t("hard.link")} <ArrowIcon />
        </SmartLink>
      </Section>

      {/* Customers */}
      <Section tone="light" spacing="none" containerClassName="flex flex-col gap-10 py-20 md:py-[120px] lg:flex-row lg:items-center lg:gap-20">
        <div className="flex flex-col gap-8 lg:flex-[1.4_1_600px]">
          <span className="text-sm font-medium text-grey-500">{t("customers.caption")}</span>
          <div className="flex flex-wrap items-center gap-x-14 gap-y-7">
            {LOGO_ROW.map((l) => (
              <Logo key={l.name} name={l.name} width={l.width} className="max-w-full opacity-[0.86]" />
            ))}
          </div>
        </div>
        <SmartLink
          href="/use-cases/pellencst"
          className={cx(
            "flex flex-col gap-2.5 border border-ink-800 bg-paper-100 p-7 text-ink-800 lg:flex-[1_1_340px]",
            "motion-safe:transition-colors hover:bg-paper-line",
          )}
        >
          <span className="text-sm text-grey-500">{t("customers.kicker")}</span>
          <span className="text-xl font-semibold leading-[1.35]">{t("customers.story")}</span>
          <span className="inline-flex items-center gap-2 text-[15px] font-semibold">
            {t("customers.read")} <ArrowIcon />
          </span>
        </SmartLink>
      </Section>

      {/* FAQ */}
      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      {/* Closing CTA */}
      <Section tone="darker" spacing="none" containerClassName="flex flex-col gap-14 py-24 md:py-36">
        <h2 className="m-0 max-w-[900px] text-[40px] font-semibold leading-none tracking-[-0.035em] md:text-[56px] lg:text-[72px]">
          {t("cta.title")}
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <SmartLink
            href="/contact"
            track={{ event: "cta_talk_to_engineer", page: PAGE, section: "closing_cta" }}
            className="flex flex-col gap-3 rounded-lg border border-accent p-7 text-white md:p-9 motion-safe:transition-colors hover:bg-accent/5"
          >
            <ProductBadge product="platform" label={t("products.platform")} tone="dark" />
            <span className="text-[22px] font-semibold md:text-[26px]">{t("cta.platform")}</span>
            <span className="inline-flex items-center gap-2 text-base font-semibold text-accent">
              {tc("cta.talk")} <ArrowIcon />
            </span>
          </SmartLink>
          <SmartLink
            href="/contact?topic=use"
            track={{ event: "cta_book_diagnostic", page: PAGE, section: "closing_cta" }}
            className="flex flex-col gap-3 rounded-lg border border-use p-7 text-white md:p-9 motion-safe:transition-colors hover:bg-use/5"
          >
            <ProductBadge product="use" label={t("products.use")} tone="dark" />
            <span className="text-[22px] font-semibold md:text-[26px]">{t("cta.use")}</span>
            <span className="inline-flex items-center gap-2 text-base font-semibold text-use">
              {tc("cta.diagnostic")} <ArrowIcon />
            </span>
          </SmartLink>
        </div>
      </Section>
    </>
  );
}
