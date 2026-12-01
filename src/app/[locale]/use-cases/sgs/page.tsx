import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, caseStudyJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import {
  ArrowIcon,
  Breadcrumb,
  ButtonLink,
  Container,
  Logo,
  Section,
  SmartLink,
  type LogoName,
} from "@/components/v2";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "useCases.sgs.metadata" });
  const tv = await getTranslations({ locale, namespace: "v2_case_sgs.meta" });
  const canonical = localizedUrl("/use-cases/sgs", locale);
  return {
    title: t("title"),
    description: tv("description"),
    alternates: {
      canonical,
      languages: localizedAlternates("/use-cases/sgs"),
    },
    openGraph: {
      title: t("ogTitle"),
      description: tv("description"),
      url: canonical,
    },
  };
}

const PATH = "/use-cases/sgs";
const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "case-sgs";
const STEPS = [
  { key: "s1", img: "/v2/img/p_umap.webp" },
  { key: "s2", img: "/v2/img/p_studio.webp" },
  { key: "s3", img: "/v2/img/p_metrics.webp" },
  { key: "s4", img: "/v2/img/p_deploy.webp" },
] as const;
const MODULES = [
  { key: "m1", href: "/data-engine" },
  { key: "m2", href: "/ai-factory" },
  { key: "m3", href: "/reliability-engine" },
] as const;
const STORIES: { href: string; logo: LogoName; width: number }[] = [
  { href: "/use-cases/pellencst", logo: "pellenc-st", width: 133 },
  { href: "/use-cases/altaroad", logo: "altaroad", width: 133 },
  { href: "/use-cases/ficha", logo: "ficha", width: 84 },
];

export default async function SGSCaseStudyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_case_sgs" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });

  const h2 = "m-0 text-[34px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[44px]";
  const body = "m-0 text-[17px] leading-[1.6] text-grey-600 md:text-[18px]";
  const dayCell = "flex h-11 flex-[0_0_31%] items-center justify-center rounded text-[13px]";

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: "Customer Stories", url: "/use-cases" },
            { name: "SGS", url: "/use-cases/sgs" },
          ],
          locale,
        )}
      />
      <JsonLd
        data={caseStudyJsonLd(
          {
            url: PATH,
            headline: t("hero.title"),
            description: t("meta.description"),
            customer: "SGS",
            image: "/v2/img/lab_bench.webp",
            dateModified: PAGE_LAST_UPDATED,
          },
          locale,
        )}
      />
      <JsonLd data={webPageJsonLd(PATH, PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="bg-paper pt-nav text-ink-800">
        <Container className="grid items-end gap-12 pb-20 pt-12 md:pb-24 md:pt-[72px] lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-7">
            <Breadcrumb items={[{ label: t("bc.customers"), href: "/use-cases" }, { label: t("bc.current") }]} />
            <Logo name="sgs" width={110} />
            <h1 className="m-0 text-[40px] font-semibold leading-[1.02] tracking-[-0.035em] lg:text-[clamp(40px,4.6vw,68px)]">
              {t("hero.title")}
            </h1>
            <p className="m-0 text-[17px] leading-[1.6] text-grey-600 md:text-[19px]">{t("hero.lede")}</p>
          </div>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-4 rounded-[10px] bg-paper-100 p-5 sm:p-7">
              <span className="text-[14px] text-grey-500">{t("hero.chartLabel")}</span>
              <div className="grid grid-cols-[96px_1fr] items-center gap-x-4 gap-y-3.5 sm:grid-cols-[130px_1fr]">
                <span className="text-[15px] text-grey-500">{t("hero.before")}</span>
                <div className="flex gap-1.5">
                  {(["day1", "day2", "day3"] as const).map((d) => (
                    <span key={d} className={`${dayCell} bg-grey-300 text-grey-600`}>
                      {t(`hero.${d}`)}
                    </span>
                  ))}
                </div>
                <span className="text-[15px] font-semibold">{t("hero.after")}</span>
                <div className="flex gap-1.5">
                  <span className={`${dayCell} bg-accent font-semibold text-ink-900`}>{t("hero.day1")}</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 border-t border-grey-300 pt-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <span className="text-[13px] text-grey-500">{t("hero.industryLabel")}</span>
                <span className="text-[16px] font-medium">{t("hero.industry")}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[13px] text-grey-500">{t("hero.usesLabel")}</span>
                <span className="text-[16px] font-medium">{t("hero.uses")}</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Image band */}
      <section className="relative aspect-[3/2] bg-ink-900 sm:aspect-[21/7]">
        <Image
          src="/v2/img/lab_bench.webp"
          alt={t("hero.bandAlt")}
          fill
          priority
          sizes="100vw"
          className="object-cover grayscale contrast-[1.05]"
        />
      </section>

      {/* Challenge / What changed */}
      <Section tone="light" spacing="lg" containerClassName="grid items-start gap-14 md:grid-cols-2 md:gap-[72px]">
        <div className="flex flex-col gap-[22px]">
          <h2 className={h2}>{t("story.challengeTitle")}</h2>
          <p className={body}>{t("story.challenge1")}</p>
          <p className={body}>{t("story.challenge2")}</p>
        </div>
        <div className="flex flex-col gap-[22px]">
          <h2 className={h2}>{t("story.changedTitle")}</h2>
          <p className={body}>{t("story.changed1")}</p>
          <p className={body}>{t("story.changed2")}</p>
          <div className="relative mt-3 aspect-video overflow-hidden rounded-md">
            <Image
              src="/v2/img/lab_petri.webp"
              alt=""
              fill
              sizes="(min-width:768px) 600px, 100vw"
              className="object-cover grayscale contrast-[1.05]"
            />
          </div>
        </div>
      </Section>

      {/* How SGS works */}
      <Section tone="darker" spacing="lg" containerClassName="flex flex-col gap-12">
        <h2 className="m-0 max-w-[860px] text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] text-paper md:text-[52px]">
          {t("how.title")}
        </h2>
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s.key} className="flex flex-col gap-3">
              <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-[#2A2A2A]">
                <Image
                  src={s.img}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 100vw"
                  className="object-cover object-left-top"
                />
              </div>
              <span className="text-[13px] text-grey-400">{i + 1}</span>
              <span className="text-[20px] font-semibold text-paper">{t(`how.${s.key}.title`)}</span>
              <p className="m-0 text-[15px] leading-[1.6] text-grey-300">{t(`how.${s.key}.body`)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Quote */}
      <Section tone="lightAlt" spacing="lg" containerClassName="flex flex-col gap-8">
        <Logo name="sgs" width={88} />
        <p className="m-0 max-w-[1080px] text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] md:text-[clamp(30px,3.6vw,50px)]">
          {t("quote.text")}
        </p>
        <p className="m-0 text-[18px] text-grey-600">{t("quote.author")}</p>
      </Section>

      {/* What they use + more stories */}
      <Section tone="light" spacing="lg" containerClassName="flex flex-col gap-[72px]">
        <div className="flex flex-col gap-8">
          <h2 className={h2}>{t("use.title")}</h2>
          <div className="grid grid-cols-1 gap-x-8 md:grid-cols-3">
            {MODULES.map((m) => (
              <SmartLink
                key={m.key}
                href={m.href}
                className="flex flex-col gap-2.5 border-t-2 border-ink-800 py-7 text-ink-800 no-underline"
              >
                <span className="text-[24px] font-semibold">{t(`use.${m.key}.title`)}</span>
                <p className="m-0 text-[16px] leading-[1.6] text-grey-600">{t(`use.${m.key}.body`)}</p>
                <span className="inline-flex items-center gap-2 text-[15px] font-semibold">
                  {t("use.see")} <ArrowIcon />
                </span>
              </SmartLink>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <span className="text-[15px] text-grey-500">{t("more.title")}</span>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {STORIES.map((s) => (
              <SmartLink
                key={s.href}
                href={s.href}
                className="flex flex-col gap-[18px] rounded-[10px] border border-paper-line p-7 text-ink-800 no-underline transition-colors hover:border-grey-400"
              >
                <Logo name={s.logo} width={s.width} />
                <span className="inline-flex items-center gap-2 text-[15px] font-semibold">
                  {t("more.read")} <ArrowIcon />
                </span>
              </SmartLink>
            ))}
          </div>
        </div>
      </Section>

      {/* Closing CTA */}
      <section className="bg-ink-900 text-paper">
        <Container className="flex flex-wrap items-end justify-between gap-10 py-24 md:py-36">
          <h2 className="m-0 flex-[1_1_640px] text-[40px] font-semibold leading-none tracking-[-0.035em] lg:text-[clamp(40px,5vw,72px)]">
            {t("cta.title")}
          </h2>
          <ButtonLink
            href="/contact"
            track={{ event: "cta_talk_to_engineer", page: PAGE, section: "cta" }}
          >
            {tc("cta.talk")}
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
