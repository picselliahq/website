import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, caseStudyJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ArrowIcon, Breadcrumb, ButtonLink, CtaBand, Logo, Section, SmartLink, type LogoName } from "@/components/v2";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "useCases.altaroad.metadata" });
  const tv = await getTranslations({ locale, namespace: "v2_case_altaroad.meta" });
  const canonical = localizedUrl("/use-cases/altaroad", locale);
  return {
    title: t("title"),
    description: tv("description"),
    alternates: { canonical, languages: localizedAlternates("/use-cases/altaroad") },
    openGraph: { title: t("ogTitle"), description: tv("description"), url: canonical },
  };
}

const PATH = "/use-cases/altaroad";
const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "case-altaroad";
const STEPS = [
  { key: "s1", img: "p_umap" },
  { key: "s2", img: "p_metrics" },
  { key: "s3", img: "p_deploy" },
  { key: "s4", img: "p_ks" },
] as const;
const MODULES = [
  { key: "de", href: "/data-engine" },
  { key: "af", href: "/ai-factory" },
  { key: "re", href: "/reliability-engine" },
] as const;
const STORIES: { logo: LogoName; href: string; width: number }[] = [
  { logo: "pellenc-st", href: "/use-cases/pellencst", width: 133 },
  { logo: "ficha", href: "/use-cases/ficha", width: 90 },
  { logo: "sgs", href: "/use-cases/sgs", width: 64 },
];

const barSeg = "flex h-full items-center pl-2 text-xs font-semibold md:pl-3 md:text-sm whitespace-nowrap overflow-hidden";

export default async function AltaroadCaseStudyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("v2_case_altaroad");
  const tc = await getTranslations("v2_common");

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Customer Stories", url: "/use-cases" }, { name: "Altaroad", url: "/use-cases/altaroad" }], locale)} />
      <JsonLd
        data={caseStudyJsonLd(
          {
            url: PATH,
            headline: t("h1"),
            description: t("meta.description"),
            customer: "Altaroad",
            image: "/v2/img/r_truck.webp",
            dateModified: PAGE_LAST_UPDATED,
          },
          locale,
        )}
      />
      <JsonLd data={webPageJsonLd(PATH, PAGE_LAST_UPDATED, locale)} />

      <section className="bg-paper pt-nav text-ink-800">
        <div className="mx-auto grid max-w-site items-end gap-12 px-5 pt-12 pb-16 md:px-10 md:pt-[72px] md:pb-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-7">
            <Breadcrumb items={[{ label: t("bc.customers"), href: "/use-cases" }, { label: "Altaroad" }]} />
            <Logo name="altaroad" width={190} />
            <h1 className="text-[40px] leading-[1.02] font-semibold tracking-[-0.035em] lg:text-[clamp(40px,4.6vw,68px)]">{t("h1")}</h1>
            <p className="text-[17px] leading-[1.6] text-grey-600 md:text-[19px]">{t("lede")}</p>
          </div>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-3.5 rounded-[10px] bg-paper-100 p-5 md:p-7">
              <span className="text-sm text-grey-500">{t("chart.title")}</span>
              <div className="grid grid-cols-[90px_1fr] items-center gap-x-4 gap-y-3.5 md:grid-cols-[130px_1fr]">
                <span className="text-[15px]">{t("chart.before")}</span>
                <div className="flex h-12 overflow-hidden rounded">
                  <span className={`${barSeg} basis-1/2 bg-grey-400 text-ink-800`}>{t("chart.maint")}</span>
                  <span className={`${barSeg} basis-1/2 bg-paper-line text-grey-600`}>{t("chart.newModels")}</span>
                </div>
                <span className="text-[15px]">{t("chart.after")}</span>
                <div className="flex h-12 overflow-hidden rounded">
                  <span className={`${barSeg} basis-[10%] bg-grey-400`} />
                  <span className={`${barSeg} basis-[90%] bg-accent text-ink-900`}>{t("chart.new90")}</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-grey-300 pt-4">
              <div className="flex flex-col gap-1"><span className="text-[13px] text-grey-500">{t("facts.industryLabel")}</span><span className="font-medium">{t("facts.industry")}</span></div>
              <div className="flex flex-col gap-1"><span className="text-[13px] text-grey-500">{t("facts.usesLabel")}</span><span className="font-medium">{t("facts.uses")}</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative aspect-[16/9] bg-ink-900 md:aspect-[21/7]">
        <Image src="/v2/img/r_truck.webp" alt={t("bandAlt")} fill sizes="100vw" className="object-cover grayscale contrast-[1.05]" />
      </section>

      <Section tone="light" spacing="lg" containerClassName="grid items-start gap-14 md:grid-cols-2 md:gap-[72px]">
        <div className="flex flex-col gap-[22px]">
          <h2 className="text-[34px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[44px]">{t("challenge.title")}</h2>
          <p className="text-lg leading-[1.6] text-grey-600">{t("challenge.p1")}</p>
          <p className="text-lg leading-[1.6] text-grey-600">{t("challenge.p2")}</p>
        </div>
        <div className="flex flex-col gap-[22px]">
          <h2 className="text-[34px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[44px]">{t("changed.title")}</h2>
          <p className="text-lg leading-[1.6] text-grey-600">{t("changed.p1")}</p>
          <p className="text-lg leading-[1.6] text-grey-600">{t("changed.p2")}</p>
          <div className="relative mt-3 aspect-video overflow-hidden rounded-md">
            <Image src="/v2/img/r_bale.webp" alt="" fill sizes="(min-width:768px) 600px, 100vw" className="object-cover grayscale contrast-[1.05]" />
          </div>
        </div>
      </Section>

      <Section tone="darker" spacing="lg" containerClassName="flex flex-col gap-12 text-white">
        <h2 className="max-w-[860px] text-[36px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[52px]">{t("how.title")}</h2>
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s.key} className="flex flex-col gap-3">
              <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-[#2A2A2A]">
                <Image src={`/v2/img/${s.img}.webp`} alt="" fill sizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 100vw" className="object-cover object-left-top" />
              </div>
              <span className="text-[13px] text-grey-400">{i + 1}</span>
              <span className="text-xl font-semibold">{t(`how.${s.key}.t`)}</span>
              <p className="text-[15px] leading-[1.6] text-grey-300">{t(`how.${s.key}.d`)}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="lightAlt" spacing="lg" containerClassName="flex flex-col gap-8 text-ink-800">
        <Logo name="altaroad" width={152} />
        <p className="max-w-[1080px] text-[30px] leading-[1.12] font-semibold tracking-[-0.025em] lg:text-[clamp(30px,3.6vw,50px)]">{t("quote.text")}</p>
        <p className="text-lg text-grey-600">{t("quote.author")}</p>
      </Section>

      <Section tone="light" spacing="lg" containerClassName="flex flex-col gap-[72px] text-ink-800">
        <div className="flex flex-col gap-8">
          <h2 className="text-[34px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[44px]">{t("use.title")}</h2>
          <div className="grid gap-x-8 md:grid-cols-3">
            {MODULES.map((m) => (
              <SmartLink key={m.key} href={m.href} className="flex flex-col gap-2.5 border-t-2 border-ink-800 py-7">
                <span className="text-2xl font-semibold">{t(`use.${m.key}.t`)}</span>
                <p className="leading-[1.6] text-grey-600">{t(`use.${m.key}.d`)}</p>
                <span className="inline-flex items-center gap-2 text-[15px] font-semibold">{t("use.see")} <ArrowIcon /></span>
              </SmartLink>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <span className="text-sm text-grey-500">{t("more.title")}</span>
          <div className="grid gap-4 md:grid-cols-3">
            {STORIES.map((s) => (
              <SmartLink key={s.logo} href={s.href} className="pcs-card flex flex-col gap-5 rounded-md border border-paper-line p-7">
                <Logo name={s.logo} width={s.width} />
                <span className="inline-flex items-center gap-2 text-[15px] font-semibold">{t("more.read")} <ArrowIcon /></span>
              </SmartLink>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        layout="split"
        tone="darker"
        title={t("cta.title")}
        actions={<ButtonLink size="lg" href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "cta" }}>{tc("cta.talk")}</ButtonLink>}
      />
    </>
  );
}
