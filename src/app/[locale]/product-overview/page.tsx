import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd, breadcrumbJsonLd, softwareApplicationJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ArrowIcon, ButtonLink, Container, Section, SmartLink, cx } from "@/components/v2";
import FeatureCarousel from "@/components/v2/pages/platform/FeatureCarousel";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "platform";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_platform.meta" });
  const canonical = localizedUrl("/product-overview", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/product-overview") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

const linkRow =
  "flex items-center justify-between border-b border-paper-line py-3.5 text-[15px] font-medium text-ink-800 transition-colors hover:text-grey-600";

function EngineBlock({
  icon,
  iconW,
  href,
  title,
  lede,
  extra,
  links,
  img,
  reverse,
}: {
  icon: string;
  iconW: number;
  href: string;
  title: string;
  lede: string;
  extra?: React.ReactNode;
  links: { href: string; label: string }[];
  img: { src: string; alt: string };
  reverse?: boolean;
}) {
  return (
    <div className="grid items-center gap-10 border-b border-grey-300 py-14 lg:grid-cols-2 lg:gap-20 lg:py-20">
      <div className={cx("flex flex-col gap-5", reverse && "lg:order-2")}>
        <Image src={icon} alt="" aria-hidden width={iconW} height={52} className="h-[52px] w-auto self-start" />
        <SmartLink href={href} className="hover:text-grey-600">
          <h3 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[44px]">{title}</h3>
        </SmartLink>
        <p className="text-[18px] leading-[1.6] text-grey-600">{lede}</p>
        {extra}
        <div className="mt-2 flex flex-col border-t border-paper-line">
          {links.map((l) => (
            <SmartLink key={l.label} href={l.href} className={linkRow}>
              {l.label}
              <ArrowIcon />
            </SmartLink>
          ))}
        </div>
      </div>
      <div className={cx("overflow-hidden rounded-[10px]", reverse && "lg:order-1")}>
        <Image src={img.src} alt={img.alt} width={846} height={556} className="h-auto w-full" sizes="(min-width:1024px) 600px, 100vw" />
      </div>
    </div>
  );
}

const CAROUSEL = [
  { key: "datalake", href: "/datalake", img: "/v2/img/platform-carousel-datalake-umap.webp" },
  { key: "datasets", href: "/dataset-management", img: "/v2/img/a-dataset-version-of-700-urban-traffic-i.webp" },
  { key: "labeling", href: "/labeling-tool", img: "/v2/img/platform-carousel-labeling-traffic.webp" },
  { key: "aiFactory", href: "/ai-factory", img: "/v2/img/platform-carousel-experiment-overview.webp" },
  { key: "reliability", href: "/reliability-engine", img: "/v2/img/a-production-prediction-on-a-satellite-i.webp" },
] as const;

export default async function ProductOverviewPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_platform" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });

  const flow = [
    { icon: "/v2/img/img-8.webp", w: 37, href: "/datalake", label: t("flow.data") },
    { icon: "/v2/img/img-38.webp", w: 44, href: "/dataset-management", label: t("flow.dataset") },
    { icon: "/v2/img/img-37.webp", w: 50, href: "/ai-factory", label: t("flow.model") },
    { icon: "/v2/img/img-11.webp", w: 48, href: "/reliability-engine", label: t("flow.deployment") },
    { icon: "/v2/img/img-19.webp", w: 55, href: "/reliability-engine", label: t("flow.monitoring") },
  ];

  const cases = [
    { href: "/use-cases/pellencst", k: "pellenc" },
    { href: "/use-cases/sgs", k: "sgs" },
  ] as const;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Platform", url: "/product-overview" }], locale)} />
      <JsonLd data={softwareApplicationJsonLd(locale)} />
      <JsonLd data={webPageJsonLd("/product-overview", PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="relative overflow-clip bg-ink-900 pt-nav text-paper">
        <Image src="/v2/img/img-24.svg" alt="" aria-hidden fill className="pointer-events-none object-cover opacity-60" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-900/80" />
        <Container className="relative z-[1] flex flex-col gap-8 pb-0 pt-16 md:pt-24">
          <p className="pcs-in text-[14px] font-medium text-grey-400">{t("hero.eyebrow")}</p>
          <h1 className="pcs-in pcs-d1 max-w-[1040px] text-[44px] font-semibold leading-[0.96] tracking-[-0.045em] sm:text-[64px] lg:text-[96px]">
            {t("hero.title")}
          </h1>
          <div className="pcs-in pcs-d2 flex flex-wrap items-end justify-between gap-8">
            <p className="max-w-[620px] text-[18px] leading-[1.55] text-grey-300 md:text-[20px]">{t("hero.lede")}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "hero" }}>
                {tc("cta.talk")}
              </ButtonLink>
              <ButtonLink href="https://documentation.picsellia.com" variant="secondary" theme="dark">
                {tc("cta.docs")}
              </ButtonLink>
            </div>
          </div>
          <div className="mt-6 pb-20 md:mt-10 md:pb-28">
            <FeatureCarousel
              exploreLabel={t("carousel.explore")}
              slides={CAROUSEL.map((c) => ({
                key: c.key,
                href: c.href,
                img: c.img,
                label: tc(`nav.devMenu.${c.key}`),
                caption: tc(`nav.devMenu.${c.key}Desc`),
                alt: t(`carousel.alt.${c.key}`),
              }))}
            />
          </div>
        </Container>
      </section>

      {/* Flow */}
      <Section tone="black" containerClassName="flex flex-col items-center gap-14 text-center text-paper">
        <div className="flex max-w-[820px] flex-col gap-6">
          <h2 className="text-[38px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[60px]">{t("flow.title")}</h2>
          <p className="text-[17px] leading-[1.6] text-grey-400 md:text-[19px]">{t("flow.lede")}</p>
        </div>
        <div className="w-full overflow-x-auto">
          <div className="mx-auto flex w-max lg:w-full max-w-[1000px] items-center justify-between gap-6 rounded-full border border-ink-line-2 px-10 py-10 md:px-16">
            {flow.map((s, i) => (
              <div key={s.label} className="flex items-center gap-6">
                {i > 0 && (
                  <span aria-hidden className="text-grey-500">
                    <ArrowIcon />
                  </span>
                )}
                <SmartLink href={s.href} className="group flex flex-col items-center gap-3">
                  <span className="flex size-16 items-center justify-center rounded-[10px] bg-paper ring-accent ring-offset-2 ring-offset-ink-950 transition-transform motion-reduce:transition-none group-hover:-translate-y-0.5 group-hover:ring-2 group-focus-visible:ring-2">
                    <Image src={s.icon} alt="" aria-hidden width={s.w} height={48} className="h-10 w-auto" />
                  </span>
                  <span className="text-[17px] font-semibold underline-offset-4 group-hover:underline group-hover:decoration-accent group-hover:decoration-2">{s.label}</span>
                </SmartLink>
              </div>
            ))}
          </div>
        </div>
        <p className="text-[16px] text-grey-400">{t("flow.note")}</p>
      </Section>

      {/* Engines */}
      <Section tone="lightAlt">
        <div className="flex flex-col justify-between gap-6 border-b border-grey-300 pb-10 md:flex-row md:items-end">
          <h2 className="max-w-[760px] text-[38px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[60px]">{t("engines.title")}</h2>
          <SmartLink href="/data-model" className="inline-flex items-center gap-2 border-b border-ink-800 pb-1 text-[15px] font-medium">
            {t("engines.link")}
            <ArrowIcon />
          </SmartLink>
        </div>
        <EngineBlock
          icon="/v2/img/img-8.webp"
          iconW={40}
          href="/data-engine"
          title={t("engines.data.title")}
          lede={t("engines.data.lede")}
          extra={
            <SmartLink
              href="/trial"
              className="inline-flex w-fit items-center gap-2 rounded-[4px] bg-ink-800 px-3 py-1.5 text-[13px] font-medium text-paper"
            >
              <span aria-hidden className="h-1.5 w-1.5 bg-accent" />
              {t("engines.data.free")}
            </SmartLink>
          }
          links={[
            { href: "/datalake", label: t("engines.data.l1") },
            { href: "/dataset-management", label: t("engines.data.l2") },
            { href: "/labeling-tool", label: t("engines.data.l3") },
            { href: "/data-engine#review", label: t("engines.data.l4") },
          ]}
          img={{ src: "/v2/img/embeddings-viewer-grouping-similar-image.webp", alt: t("engines.data.imgAlt") }}
        />
        <EngineBlock
          reverse
          icon="/v2/img/img-37.webp"
          iconW={54}
          href="/ai-factory"
          title={t("engines.ai.title")}
          lede={t("engines.ai.lede")}
          links={[
            { href: "/ai-factory#train", label: t("engines.ai.l1") },
            { href: "/ai-factory#track", label: t("engines.ai.l2") },
            { href: "/ai-factory#automate", label: t("engines.ai.l3") },
          ]}
          img={{ src: "/v2/img/model-evaluation-comparing-predictions-w.webp", alt: t("engines.ai.imgAlt") }}
        />
        <EngineBlock
          icon="/v2/img/img-19.webp"
          iconW={60}
          href="/reliability-engine"
          title={t("engines.rel.title")}
          lede={t("engines.rel.lede")}
          links={[
            { href: "/reliability-engine", label: t("engines.rel.l1") },
            { href: "/reliability-engine", label: t("engines.rel.l2") },
          ]}
          img={{ src: "/v2/img/deployment-monitoring-chart-of-outlier-s.webp", alt: t("engines.rel.imgAlt") }}
        />
      </Section>

      {/* Cases */}
      <Section tone="darker" containerClassName="flex flex-col gap-14 text-paper">
        <h2 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[56px]">{t("cases.title")}</h2>
        <div className="grid gap-12 md:grid-cols-2">
          {cases.map((c) => (
            <SmartLink key={c.k} href={c.href} className="group flex flex-col gap-4 border-t border-ink-line pt-8">
              <span className="text-[15px] text-grey-400">{t(`cases.${c.k}.industry`)}</span>
              <span className="text-[40px] font-semibold leading-none tracking-[-0.035em] md:text-[56px]">{t(`cases.${c.k}.name`)}</span>
              <span className="max-w-[520px] text-[19px] leading-[1.4] text-paper-line md:text-[22px]">{t(`cases.${c.k}.metric`)}</span>
              <span className="inline-flex items-center gap-2 text-[16px] font-semibold text-accent">
                {t("cases.read")}
                <ArrowIcon className="motion-safe:transition-transform group-hover:translate-x-1" />
              </span>
            </SmartLink>
          ))}
        </div>
      </Section>

      {/* Deploy */}
      <Section tone="light" containerClassName="grid gap-12 lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-col gap-6">
          <h2 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[52px]">{t("deploy.title")}</h2>
          <SmartLink href="/security" className="inline-flex items-center gap-2 text-[15px] font-semibold">
            {t("deploy.link")}
            <ArrowIcon />
          </SmartLink>
        </div>
        <div className="grid gap-10 sm:grid-cols-2">
          {(["saas", "cloud", "onprem"] as const).map((k) => (
            <div key={k} className="flex flex-col gap-2 border-l-2 border-ink-800 pl-6">
              <span className="text-[24px] font-semibold tracking-[-0.02em] md:text-[28px]">{t(`deploy.${k}.name`)}</span>
              <span className="text-[16px] leading-[1.55] text-grey-600">{t(`deploy.${k}.desc`)}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Build vs buy */}
      <Section tone="lightAlt" containerClassName="flex flex-col gap-12">
        <h2 className="max-w-[1100px] text-[40px] font-semibold leading-[1.02] tracking-[-0.035em] md:text-[56px] lg:text-[72px]">{t("build.title")}</h2>
        <div className="flex flex-wrap gap-12">
          <p className="flex-[1_1_420px] text-[17px] leading-[1.6] text-grey-700 md:text-[19px]">{t("build.lede")}</p>
          <div className="flex flex-[1_1_420px] flex-col gap-3">
            <span className="text-[14px] font-medium text-grey-500">{t("build.stackLabel")}</span>
            <p className="text-[17px] leading-[1.7] text-ink-800">{t("build.stack")}</p>
            <SmartLink href="/developers" className="inline-flex items-center gap-2 text-[15px] font-semibold">
              {t("build.link")}
              <ArrowIcon />
            </SmartLink>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section tone="darker" spacing="lg" containerClassName="flex flex-col justify-between gap-10 text-paper lg:flex-row lg:items-end">
        <div className="flex max-w-[820px] flex-col gap-6">
          <h2 className="text-[44px] font-semibold leading-[0.98] tracking-[-0.04em] md:text-[64px] lg:text-[84px]">{t("cta.title")}</h2>
          <p className="text-[17px] leading-[1.6] text-grey-300 md:text-[19px]">{t("cta.lede")}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink size="lg" href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "closing" }}>
            {tc("cta.talk")}
          </ButtonLink>
          <ButtonLink size="lg" href="/enterprise" variant="secondary" theme="dark">
            {t("cta.engage")}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
