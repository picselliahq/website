import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, caseStudyJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import {
  ArrowIcon,
  Breadcrumb,
  ButtonLink,
  Container,
  CtaBand,
  Logo,
  Section,
  SmartLink,
  type LogoName,
} from "@/components/v2";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "useCases.ficha.metadata" });
  const tv = await getTranslations({ locale, namespace: "v2_case_ficha.meta" });
  const canonical = localizedUrl("/use-cases/ficha", locale);
  return {
    title: t("title"),
    description: tv("description"),
    alternates: {
      canonical,
      languages: localizedAlternates("/use-cases/ficha"),
    },
    openGraph: {
      title: t("ogTitle"),
      description: tv("description"),
      url: canonical,
    },
  };
}

const PATH = "/use-cases/ficha";
const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "case-ficha";

const STEPS = [
  { key: "s1", img: "/v2/img/p_umap.webp" },
  { key: "s2", img: "/v2/img/p_studio.webp" },
  { key: "s3", img: "/v2/img/p_metrics.webp" },
  { key: "s4", img: "/v2/img/p_ks.webp" },
] as const;

const MODULES = [
  { key: "m1", href: "/data-engine" },
  { key: "m2", href: "/ai-factory" },
  { key: "m3", href: "/reliability-engine" },
] as const;

const STORIES: { href: string; logo: LogoName; width: number }[] = [
  { href: "/use-cases/pellencst", logo: "pellenc-st", width: 133 },
  { href: "/use-cases/altaroad", logo: "altaroad", width: 133 },
  { href: "/use-cases/sgs", logo: "sgs", width: 77 },
];

const h2 = "text-[34px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[44px]";
const body = "text-[17px] leading-[1.6] text-grey-600 md:text-lg";

export default async function FichaCaseStudyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_case_ficha" });

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: "Customers", url: "/use-cases" },
            { name: "Ficha", url: "/use-cases/ficha" },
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
            customer: "Ficha",
            image: "/v2/img/r_tip.webp",
            dateModified: PAGE_LAST_UPDATED,
          },
          locale,
        )}
      />
      <JsonLd data={webPageJsonLd(PATH, PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="bg-paper pt-nav text-ink-800">
        <Container className="grid items-end gap-12 pt-12 pb-16 md:pt-[72px] md:pb-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-7">
            <Breadcrumb items={[{ label: t("bc.customers"), href: "/use-cases" }, { label: t("bc.current") }]} />
            <Logo name="ficha" width={120} />
            <h1 className="text-[40px] font-semibold leading-[1.02] tracking-[-0.035em] lg:text-[clamp(40px,4.6vw,68px)]">
              {t("hero.title")}
            </h1>
            <p className="text-[17px] leading-[1.6] text-grey-600 md:text-[19px]">{t("hero.lede")}</p>
          </div>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-4 rounded-[10px] bg-paper-100 p-6 md:p-7">
              <span className="text-sm text-grey-500">{t("hero.chartLabel")}</span>
              <div className="grid grid-cols-[100px_1fr] items-center gap-x-4 gap-y-3.5 sm:grid-cols-[130px_1fr]">
                <span className="text-[15px] text-grey-500">{t("hero.before")}</span>
                <div className="flex h-11 items-center gap-3">
                  <span className="h-full w-[24%] rounded bg-grey-300" />
                  <span className="text-base font-semibold">{t("hero.beforeValue")}</span>
                </div>
                <span className="text-[15px] font-semibold">{t("hero.after")}</span>
                <div className="flex h-11 items-center gap-3">
                  <span className="h-full w-[60%] rounded bg-accent sm:w-[72%]" />
                  <span className="whitespace-nowrap text-base font-semibold">{t("hero.afterValue")}</span>
                </div>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-4 border-t border-grey-300 pt-4">
              <div className="flex flex-col gap-1">
                <dt className="text-[13px] text-grey-500">{t("hero.industryLabel")}</dt>
                <dd className="text-base font-medium">{t("hero.industry")}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-[13px] text-grey-500">{t("hero.usesLabel")}</dt>
                <dd className="text-base font-medium">{t("hero.uses")}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      {/* Image band */}
      <section className="bg-ink-900">
        <div className="relative aspect-[16/9] w-full md:aspect-[21/7]">
          <Image
            src="/v2/img/r_tip.webp"
            alt={t("band.alt")}
            fill
            sizes="100vw"
            className="object-cover grayscale contrast-[1.05]"
          />
        </div>
      </section>

      {/* Challenge / what changed */}
      <section className="bg-paper text-ink-800">
        <Container className="grid items-start gap-14 py-20 md:grid-cols-2 md:gap-[72px] md:py-32">
          <div className="flex flex-col gap-[22px]">
            <h2 className={h2}>{t("challenge.title")}</h2>
            <p className={body}>{t("challenge.p1")}</p>
            <p className={body}>{t("challenge.p2")}</p>
          </div>
          <div className="flex flex-col gap-[22px]">
            <h2 className={h2}>{t("changed.title")}</h2>
            <p className={body}>{t("changed.p1")}</p>
            <p className={body}>{t("changed.p2")}</p>
            <div className="relative mt-3 aspect-video w-full overflow-hidden rounded-md">
              <Image
                src="/v2/img/cs_bottles.webp"
                alt=""
                fill
                sizes="(min-width:768px) 600px, 100vw"
                className="object-cover grayscale contrast-[1.05]"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* How Ficha works */}
      <Section tone="darker" spacing="lg" className="text-white" containerClassName="flex flex-col gap-12">
        <h2 className="max-w-[860px] text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[52px]">
          {t("how.title")}
        </h2>
        <ol className="grid gap-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.key} className="flex flex-col gap-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-[#2A2A2A]">
                <Image
                  src={s.img}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 100vw"
                  className="object-cover object-left-top"
                />
              </div>
              <span className="text-[13px] text-grey-400">{i + 1}</span>
              <span className="text-xl font-semibold">{t(`how.${s.key}.title`)}</span>
              <p className="text-[15px] leading-[1.6] text-grey-300">{t(`how.${s.key}.body`)}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Quote */}
      <section className="bg-paper-100 text-ink-800">
        <Container className="flex flex-col gap-8 py-24 md:py-[136px]">
          <Logo name="ficha" width={96} />
          <blockquote className="flex flex-col gap-8">
            <p className="max-w-[1080px] text-[26px] font-semibold leading-[1.12] tracking-[-0.025em] md:text-[clamp(30px,3.6vw,50px)]">
              {t("quote.text")}
            </p>
            <footer className="text-lg text-grey-600">{t("quote.author")}</footer>
          </blockquote>
        </Container>
      </section>

      {/* What they use + more stories */}
      <section className="bg-paper text-ink-800">
        <Container className="flex flex-col gap-[72px] py-20 md:py-[120px]">
          <div className="flex flex-col gap-8">
            <h2 className={h2}>{t("uses.title")}</h2>
            <div className="grid gap-x-8 md:grid-cols-3">
              {MODULES.map((m) => (
                <SmartLink
                  key={m.key}
                  href={m.href}
                  className="group flex flex-col gap-2.5 border-t-2 border-ink-800 py-7 text-ink-800"
                >
                  <span className="text-2xl font-semibold">{t(`uses.${m.key}.title`)}</span>
                  <p className="text-base leading-[1.6] text-grey-600">{t(`uses.${m.key}.body`)}</p>
                  <span className="inline-flex items-center gap-2 text-[15px] font-semibold">
                    {t("uses.cta")}
                    <ArrowIcon className="transition-transform motion-safe:group-hover:translate-x-0.5" />
                  </span>
                </SmartLink>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <span className="text-[15px] text-grey-500">{t("more.title")}</span>
            <div className="grid gap-4 md:grid-cols-3">
              {STORIES.map((s) => (
                <SmartLink
                  key={s.href}
                  href={s.href}
                  className="group flex flex-col gap-[18px] rounded-[10px] border border-paper-line p-7 text-ink-800 transition-colors hover:border-grey-300"
                >
                  <Logo name={s.logo} width={s.width} />
                  <span className="inline-flex items-center gap-2 text-[15px] font-semibold">
                    {t("more.cta")}
                    <ArrowIcon className="transition-transform motion-safe:group-hover:translate-x-0.5" />
                  </span>
                </SmartLink>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        layout="split"
        tone="darker"
        title={t("cta.title")}
        actions={
          <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "cta" }}>
            {t("cta.button")}
          </ButtonLink>
        }
      />
    </>
  );
}
