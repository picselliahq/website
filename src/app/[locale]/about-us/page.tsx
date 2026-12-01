import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd, breadcrumbJsonLd, aboutOrganizationJsonLd, founderPersonJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ButtonLink, Container, Eyebrow, Section } from "@/components/v2";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_company.meta" });
  const canonical = localizedUrl("/about-us", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/about-us") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

const FOUNDERS = [
  { key: "thibaut", src: "/v2/img/portrait-of-thibaut-lucas.webp" },
  { key: "pn", src: "/v2/img/portrait-of-pierre-nicolas-tiffreau.webp" },
] as const;
const YEARS = ["y2020", "y2023", "y2026"] as const;
const RULES = ["europe", "face", "models"] as const;

export default async function AboutUsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("v2_company");
  const founders = FOUNDERS.map((f) => ({
    id: f.key,
    name: t(`hero.founders.${f.key}.name`),
    jobTitle: t(`hero.founders.${f.key}.role`),
    image: f.src,
  }));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: t("breadcrumb"), url: "/about-us" }], locale)} />
      <JsonLd data={webPageJsonLd("/about-us", "2026-12-01", locale)} />
      <JsonLd data={aboutOrganizationJsonLd({ foundingDate: t("timeline.items.y2020.year"), founders }, locale)} />
      {founders.map((f) => (
        <JsonLd key={f.id} data={founderPersonJsonLd(f, locale)} />
      ))}

      <section className="bg-ink-900 pt-nav text-white">
        <Container className="flex flex-col gap-14 pb-24 pt-14 md:pb-[136px] md:pt-[88px] lg:flex-row lg:items-end lg:gap-24">
          <div className="flex flex-col gap-[26px] lg:flex-[1.2_1_0%]">
            <Eyebrow color="mutedDark">{t("hero.eyebrow")}</Eyebrow>
            <h1 className="text-[46px] font-semibold leading-[0.97] tracking-[-0.04em] lg:text-[clamp(46px,6vw,88px)]">
              {t("hero.title")}
            </h1>
            <p className="text-[17px] leading-[1.6] text-grey-300 md:text-[19px]">{t("hero.lede")}</p>
          </div>
          <div className="grid min-w-0 gap-5 sm:grid-cols-2 lg:flex-[1_1_0%]">
            {FOUNDERS.map((f) => (
              <figure key={f.key} className="flex min-w-0 flex-col gap-4">
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#2A2A2A]">
                  <Image
                    src={f.src}
                    alt={t(`hero.founders.${f.key}.alt`)}
                    fill
                    priority
                    sizes="(min-width:1024px) 290px, (min-width:640px) 50vw, 100vw"
                    className="object-cover grayscale"
                  />
                </div>
                <figcaption className="flex flex-col gap-1">
                  <span className="text-[22px] font-semibold">{t(`hero.founders.${f.key}.name`)}</span>
                  <span className="text-[15px] text-grey-400">{t(`hero.founders.${f.key}.role`)}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <Section tone="light" spacing="none" containerClassName="flex flex-col gap-16 py-24 md:py-[136px]">
        <h2 className="max-w-[860px] text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[56px]">
          {t("timeline.title")}
        </h2>
        <ol className="flex flex-col gap-10 border-t-2 border-ink-800 md:flex-row md:gap-0">
          {YEARS.map((y, i) => (
            <li key={y} className="flex min-w-0 flex-1 flex-col gap-3.5 pr-6">
              <span
                aria-hidden="true"
                className={`-mt-2 size-3.5 rounded-full border-2 border-ink-800 ${i === YEARS.length - 1 ? "bg-accent" : "bg-white"}`}
              />
              <span className="text-[44px] font-semibold leading-none tracking-[-0.03em]">{t(`timeline.items.${y}.year`)}</span>
              <span className="text-[17px] leading-[1.5] text-grey-700">{t(`timeline.items.${y}.text`)}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="darker" spacing="none" containerClassName="flex flex-col gap-12 py-24 md:py-[136px]">
        <h2 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] text-white md:text-[52px]">{t("rules.title")}</h2>
        <div className="border-b border-ink-line-2">
          {RULES.map((r) => (
            <div key={r} className="flex flex-col gap-2 border-t border-ink-line-2 py-9 md:flex-row md:gap-16">
              <h3 className="text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] text-white md:flex-[420_1_0%] md:text-[34px]">
                {t(`rules.items.${r}.title`)}
              </h3>
              <p className="text-[18px] leading-[1.6] text-grey-300 md:flex-[380_1_0%]">{t(`rules.items.${r}.text`)}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        tone="lightAlt"
        spacing="none"
        containerClassName="flex flex-col gap-10 py-24 md:py-32 lg:flex-row lg:items-end lg:gap-20"
      >
        <div className="flex flex-col gap-5 lg:flex-[1.3_1_0%]">
          <h2 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[52px]">{t("careers.title")}</h2>
          <p className="text-[18px] leading-[1.6] text-grey-600">{t("careers.lede")}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: "company", section: "careers" }}>
            {t("careers.write")}
          </ButtonLink>
          <ButtonLink href="https://documentation.picsellia.com" variant="secondary">
            {t("careers.docs")}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
