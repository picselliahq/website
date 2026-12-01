import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import {
  ArrowIcon,
  ButtonLink,
  CaseCard,
  CtaBand,
  LogoWall,
  ALL_LOGOS,
  Section,
  SectionHeader,
  SmartLink,
} from "@/components/v2";
import type { LogoName } from "@/components/v2";

const PAGE = "customers";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_customers.meta" });
  const canonical = localizedUrl("/use-cases", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/use-cases") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

const STORIES: { key: string; href: string; img: string; logo: LogoName; logoWidth: number }[] = [
  { key: "pellenc", href: "/use-cases/pellencst", img: "/v2/img/cs_band.webp", logo: "pellenc-st", logoWidth: 133 },
  { key: "altaroad", href: "/use-cases/altaroad", img: "/v2/img/r_truck.webp", logo: "altaroad", logoWidth: 133 },
  { key: "sgs", href: "/use-cases/sgs", img: "/v2/img/lab_colonies.webp", logo: "sgs", logoWidth: 77 },
  { key: "ficha", href: "/use-cases/ficha", img: "/v2/img/r_tip.webp", logo: "ficha", logoWidth: 84 },
];

const ANON = [
  { key: "grid", img: "/v2/img/e_pylons3.webp" },
  { key: "wind", img: "/v2/img/e_wind.webp" },
  { key: "crop", img: "/v2/img/ag_story.webp" },
  { key: "aero", img: "/v2/img/ae_story.webp" },
];

const INDUSTRIES = [
  { key: "manufacturing", href: "/industry/manufacturing", img: "/v2/img/m_carline.webp" },
  { key: "recycling", href: "/industry/waste-management", img: "/v2/img/r_belt.webp" },
  { key: "energy", href: "/industry/energy", img: "/v2/img/e_pylon.webp" },
  { key: "aerospace", href: "/industry/aerospace", img: "/v2/img/ae_plane.webp" },
  { key: "agriculture", href: "/industry/agriculture", img: "/v2/img/ag_sun.webp" },
];

export default async function CustomersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("v2_customers");
  const tc = await getTranslations("v2_common");

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Customer Stories", url: "/use-cases" }], locale)} />
      <JsonLd data={webPageJsonLd("/use-cases", "2026-12-01", locale)} />

      <section className="bg-ink-900 pt-nav text-white">
        <div className="mx-auto flex max-w-site flex-col gap-14 px-5 pb-20 pt-12 md:px-10 md:pb-28 md:pt-[72px]">
          <div className="flex flex-wrap items-end gap-x-16 gap-y-6">
            <h1 className="m-0 flex-[1.2_1_560px] text-[56px] font-semibold leading-[0.92] tracking-[-0.05em] md:text-[clamp(56px,7vw,112px)]">
              {t("hero.title")}
            </h1>
            <div className="flex-[1_1_380px]">
              <p className="m-0 text-lg leading-[1.6] text-grey-300">{t("hero.lede")}</p>
            </div>
          </div>
          <LogoWall logos={ALL_LOGOS} tone="dark" columns={6} align="center" />
        </div>
      </section>

      <Section tone="lightAlt" spacing="lg" containerClassName="flex flex-col gap-12">
        <h2 className="m-0 text-[40px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[56px]">{t("stories.title")}</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {STORIES.map((s) => (
            <CaseCard
              key={s.key}
              href={s.href}
              image={{ src: s.img }}
              logo={s.logo}
              logoWidth={s.logoWidth}
              industry={t(`stories.${s.key}.industry`)}
              metricLabel={t(`stories.${s.key}.label`)}
              metric={t(`stories.${s.key}.metric`)}
              cta={t("stories.read")}
            />
          ))}
        </div>
      </Section>

      <Section tone="darker" spacing="lg" containerClassName="flex flex-col gap-12">
        <SectionHeader
          tone="dark"
          size="xl"
          title={t("anon.title")}
          lede={t("anon.lede")}
          titleClassName="max-w-[560px]"
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ANON.map((a) => (
            <div key={a.key} className="flex flex-col gap-3.5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
                <Image
                  src={a.img}
                  alt={t(`anon.${a.key}.alt`)}
                  fill
                  sizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 100vw"
                  className="object-cover grayscale contrast-[1.05]"
                />
              </div>
              <span className="text-[13px] text-grey-400">{t(`anon.${a.key}.tag`)}</span>
              <span className="text-[22px] font-semibold leading-[1.2]">{t(`anon.${a.key}.result`)}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="light" spacing="lg" containerClassName="flex flex-col gap-10">
        <h2 className="m-0 text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[44px]">{t("industries.title")}</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {INDUSTRIES.map((i) => (
            <SmartLink
              key={i.key}
              href={i.href}
              className="pcs-card group relative block aspect-[3/4] overflow-hidden rounded-[6px] text-white"
            >
              <Image src={i.img} alt="" fill sizes="(min-width:1024px) 240px, 50vw" className="object-cover grayscale contrast-[1.05]" />
              <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,14,14,0)_45%,rgba(14,14,14,0.85)_100%)]" />
              <span className="absolute inset-x-[18px] bottom-[18px] inline-flex items-center gap-2 text-base font-semibold md:text-lg">
                {t(`industries.${i.key}`)} <ArrowIcon />
              </span>
            </SmartLink>
          ))}
        </div>
      </Section>

      <CtaBand
        layout="split"
        tone="darker"
        title={t("cta.title")}
        actions={
          <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "cta" }}>
            {tc("cta.talk")}
          </ButtonLink>
        }
      />
    </>
  );
}
