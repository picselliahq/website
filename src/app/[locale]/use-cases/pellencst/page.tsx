import Image from "next/image";
import { Breadcrumb, ButtonLink, CtaBand, Logo, Section, SmartLink, ArrowIcon } from "@/components/v2";
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { JsonLd, breadcrumbJsonLd, caseStudyJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'useCases.pellencst.metadata' });
  const tv = await getTranslations({ locale, namespace: "v2_case_pellenc_st.meta" });
  const canonical = localizedUrl("/use-cases/pellencst", locale);
  return {
    title: t('title'),
    description: tv("description"),
    alternates: {
      canonical,
      languages: localizedAlternates("/use-cases/pellencst"),
    },
    openGraph: {
      title: t('ogTitle'),
      description: tv("description"),
      url: canonical,
    },
  };
}

const PATH = "/use-cases/pellencst";
const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "case-pellenc-st";
const ROWS = ["time", "annotation", "acquisition", "deployment"] as const;
const MODULES = [
  { key: "dataEngine", href: "/data-engine", img: "/v2/img/p_umap.webp" },
  { key: "aiFactory", href: "/ai-factory", img: "/v2/img/p_metrics.webp" },
  { key: "reliability", href: "/reliability-engine", img: "/v2/img/p_deploy.webp" },
] as const;

export default async function PellencSTCaseStudyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_case_pellenc_st" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Customer Stories', url: '/use-cases' }, { name: 'PellencST', url: '/use-cases/pellencst' }], locale)} />
      <JsonLd
        data={caseStudyJsonLd(
          {
            url: PATH,
            headline: t("h1"),
            description: t("meta.description"),
            customer: "Pellenc ST",
            image: "/v2/img/cs_band.webp",
            dateModified: PAGE_LAST_UPDATED,
          },
          locale,
        )}
      />
      <JsonLd data={webPageJsonLd(PATH, PAGE_LAST_UPDATED, locale)} />

      <section className="bg-paper pt-nav text-ink-800">
        <div className="mx-auto flex max-w-site flex-col gap-10 px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-[88px]">
          <Breadcrumb items={[{ label: t("bc.customers"), href: "/use-cases" }, { label: t("bc.current") }]} />
          <h1 className="m-0 max-w-[1100px] text-[clamp(40px,6vw,92px)] font-semibold leading-[0.96] tracking-[-0.045em]">{t("h1")}</h1>
          <div className="flex flex-wrap gap-x-12 gap-y-3 border-t border-ink-800 pt-7">
            {(["industry", "fleet", "uses"] as const).map((k) => (
              <div key={k} className="flex flex-[1_1_200px] flex-col gap-1">
                <span className="text-sm text-grey-500">{t(`facts.${k}Label`)}</span>
                <span className="text-lg font-semibold">{t(`facts.${k}`)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-900">
        <div className="relative mx-auto aspect-[4/3] max-w-[1440px] sm:aspect-[21/8]">
          <Image src="/v2/img/cs_band.webp" alt={t("band.alt")} fill priority sizes="100vw" className="object-cover contrast-[1.05] grayscale" />
          <span className="absolute bottom-5 left-5 right-5 w-fit rounded bg-ink-900/80 px-3.5 py-2 text-sm text-paper md:bottom-8 md:left-10">{t("band.caption")}</span>
        </div>
      </section>

      <section className="bg-ink-900 text-paper">
        <div className="mx-auto flex max-w-site flex-col gap-10 px-5 py-20 md:px-10 md:py-32">
          <h2 className="m-0 text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[52px]">{t("results.title")}</h2>
          <div className="flex flex-col gap-[18px] rounded-[10px] border border-ink-line-2 p-5 md:p-8">
            <span className="text-[15px] text-grey-400">{t("results.chartLabel")}</span>
            <div className="grid grid-cols-[90px_1fr] items-center gap-x-5 gap-y-3.5 md:grid-cols-[140px_1fr]">
              <span className="text-base text-grey-300">{t("results.before")}</span>
              <div className="relative h-10">
                <span className="absolute inset-y-0 left-0 w-[66%] rounded bg-ink-line-2" />
                <span className="absolute inset-y-0 left-[66%] w-[34%] rounded-r bg-[repeating-linear-gradient(90deg,#3F3F46_0_6px,transparent_6px_12px)]" />
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[15px] text-paper">{t("results.beforeValue")}</span>
              </div>
              <span className="text-base font-semibold text-paper">{t("results.with")}</span>
              <div className="relative h-10">
                <span className="absolute inset-y-0 left-0 w-[11%] rounded bg-accent" />
                <span className="absolute left-[calc(11%+14px)] top-1/2 -translate-y-1/2 whitespace-nowrap text-[15px] font-semibold text-paper">{t("results.withValue")}</span>
              </div>
            </div>
          </div>
          <div>
            <div className="hidden gap-x-6 pb-3.5 sm:flex">
              <span className="flex-[1.2_1_240px]" />
              <span className="flex-[1_1_180px] text-sm font-medium text-grey-400">{t("results.before")}</span>
              <span className="flex-[1_1_180px] text-sm font-medium text-grey-400">{t("results.with")}</span>
            </div>
            <div className="border-b border-ink-line-2">
              {ROWS.map((r) => (
                <div key={r} className="flex flex-wrap items-baseline gap-x-6 gap-y-1.5 border-t border-ink-line-2 py-6">
                  <span className="flex-[1.2_1_240px] text-lg text-grey-300">{t(`results.rows.${r}.label`)}</span>
                  <span className="flex-[1_1_120px] text-[22px] text-grey-400 line-through decoration-1">{t(`results.rows.${r}.before`)}</span>
                  <span className="flex-[1_1_120px] text-[28px] font-semibold text-accent">{t(`results.rows.${r}.after`)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper text-ink-800">
        <div className="mx-auto flex max-w-site flex-col gap-24 px-5 py-20 md:px-10 md:py-[136px]">
          <div className="flex flex-wrap gap-x-20 gap-y-6">
            <div className="flex-[1_1_300px]">
              <h2 className="m-0 text-[32px] font-semibold leading-[1.08] tracking-[-0.02em]">{t("challenge.title")}</h2>
              <Image src="/v2/img/cs_bottles.webp" alt={t("challenge.imgAlt")} width={1200} height={900} sizes="(min-width:1024px) 380px, 100vw" className="mt-6 h-auto w-full rounded-md grayscale" />
            </div>
            <div className="flex flex-[2_1_600px] flex-col gap-[18px]">
              <p className="m-0 text-[17px] leading-[1.6] text-grey-600 md:text-[19px]">{t("challenge.p1")}</p>
              <p className="m-0 text-[17px] leading-[1.6] text-grey-600 md:text-[19px]">{t("challenge.p2")}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-20 gap-y-6">
            <div className="flex-[1_1_300px]">
              <h2 className="m-0 text-[32px] font-semibold leading-[1.08] tracking-[-0.02em]">{t("changed.title")}</h2>
            </div>
            <div className="flex flex-[2_1_600px] flex-col gap-[18px]">
              <p className="m-0 text-[17px] leading-[1.6] text-grey-600 md:text-[19px]">{t("changed.p1")}</p>
              <p className="m-0 text-[17px] leading-[1.6] text-grey-600 md:text-[19px]">{t("changed.p2")}</p>
            </div>
          </div>
        </div>
      </section>

      <Section tone="lightAlt" spacing="lg" containerClassName="flex flex-col gap-8 text-ink-800">
        <Logo name="pellenc-st" width={170} className="opacity-[0.86]" />
        <blockquote className="m-0 max-w-[1080px] text-[clamp(30px,4.2vw,60px)] font-semibold leading-[1.1] tracking-[-0.03em]">{t("quote.text")}</blockquote>
        <p className="m-0 text-lg text-grey-600">{t("quote.author")}</p>
      </Section>

      <Section tone="light" spacing="md" containerClassName="flex flex-col gap-10 text-ink-800">
        <h2 className="m-0 text-[34px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[44px]">{t("uses.title")}</h2>
        <div className="grid gap-x-8 md:grid-cols-3">
          {MODULES.map((m) => (
            <SmartLink key={m.key} href={m.href} className="group flex min-w-0 flex-col gap-2.5 border-t-2 border-ink-800 py-7 text-ink-800 no-underline">
              <span className="relative mb-2 block aspect-[16/10] overflow-hidden rounded-md border border-paper-line">
                <Image src={m.img} alt={t(`uses.${m.key}.alt`)} fill sizes="(min-width:768px) 400px, 100vw" className="object-cover object-left-top" />
              </span>
              <span className="text-2xl font-semibold">{t(`uses.${m.key}.name`)}</span>
              <span className="text-base leading-[1.55] text-grey-600">{t(`uses.${m.key}.desc`)}</span>
              <span className="inline-flex items-center gap-2 text-[15px] font-semibold">{t("uses.cta")} <ArrowIcon /></span>
            </SmartLink>
          ))}
        </div>
      </Section>

      <CtaBand
        layout="split"
        title={t("cta.title")}
        actions={<ButtonLink size="lg" href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "cta" }}>{tc("cta.talk")}</ButtonLink>}
      />
    </>
  );
}
