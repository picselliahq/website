import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, organizationJsonLd, softwareApplicationJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { ALL_LOGOS, ButtonLink, CtaBand, HeroFullBleed, LogoWall, Section } from "@/components/v2";
import HomeMosaic from "@/components/v2/pages/home/HomeMosaic";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "home";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home.metadata" });
  const canonical = localizedUrl("/", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/") },
    openGraph: { title: t("ogTitle"), description: t("ogDescription"), url: canonical },
  };
}

const INDUSTRIES = [
  { key: "manufacturing", href: "/industry/manufacturing", img: "car-bodies-and-robots-on-an-assembly-lin" },
  { key: "energy", href: "/industry/energy", img: "solar-panels-and-wind-turbines" },
  { key: "aerospace", href: "/industry/aerospace", img: "aircraft-on-the-apron-during-an-inspecti" },
  { key: "agriculture", href: "/industry/agriculture", img: "combine-harvester-in-a-field" },
  { key: "recycling", href: "/industry/waste-management", img: "sorting-conveyor-in-a-recycling-plant" },
] as const;

const RESULTS = [
  { key: "r1", img: "transmission-tower-and-power-lines" },
  { key: "r2", img: "wind-turbine-blades-seen-from-below" },
  { key: "r3", img: "rows-of-crops-in-a-field" },
  { key: "r4", img: "aircraft-landing-gear-on-a-runway" },
] as const;

const DEPLOY = [
  { key: "eu", img: "img-11" },
  { key: "cloud", img: "img-8" },
  { key: "dc", img: "img-38" },
  { key: "offline", img: "img-32" },
] as const;

const CTA_MOSAIC = [20, 30, 26, 44, 25, 13, 4, 9, 6, 3, 40, 16, 39, 45, 29, 14, 33, 12].map((n) => `/v2/img/img-${n}.webp`);

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_home" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });
  const tAbout = await getTranslations({ locale, namespace: "home.about" });
  const aboutFaqs = ["q1", "q2", "q3"].map((key) => ({
    question: tAbout(`${key}.question`),
    answer: tAbout(`${key}.answer`),
  }));
  const labelKeys = ["bottle", "aircraft", "car_body", "blade_crack", "pet_bottle", "metal_can", "harvester", "tower"];
  const labels = Object.fromEntries(labelKeys.map((k) => [k, t(`hero.labels.${k}`)]));

  return (
    <>
      <JsonLd data={organizationJsonLd(locale)} />
      <JsonLd data={softwareApplicationJsonLd(locale)} />
      <JsonLd data={faqJsonLd(aboutFaqs, locale)} />
      <JsonLd data={webPageJsonLd("/", PAGE_LAST_UPDATED, locale)} />

      <HeroFullBleed
        background={<HomeMosaic labels={labels} />}
        overlay="bottom"
        title={t.rich("hero.title", { muted: (c) => <span className="text-grey-400">{c}</span> })}
        lede={t("hero.lede")}
        actions={
          <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "hero" }}>
            {tc("cta.talk")}
          </ButtonLink>
        }
        aside={t("hero.aside")}
      />

      <Section tone="light" spacing="md">
        <div className="border-t border-grey-400">
          {(["p1", "p2", "p3"] as const).map((k) => (
            <div key={k} className="grid gap-4 border-b border-grey-400 py-10 md:grid-cols-[1.4fr_1fr] md:gap-16 md:py-14">
              <h3 className="m-0 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] md:text-[40px]">{t(`pillars.${k}.title`)}</h3>
              <p className="m-0 self-center text-base leading-[1.6] text-grey-600">{t(`pillars.${k}.body`)}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="lightAlt" spacing="md" containerClassName="flex flex-col gap-8">
        <h2 className="m-0 text-[28px] font-medium tracking-[-0.02em] md:text-[32px]">{t("industries.title")}</h2>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-5">
          {INDUSTRIES.map((ind) => (
            <Link key={ind.key} href={ind.href} className="pcs-card group relative block aspect-[3/4] overflow-hidden rounded-sm text-white">
              <Image
                src={`/v2/img/${ind.img}.webp`}
                alt={t(`industries.${ind.key}.alt`)}
                fill
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(10,10,10,0.75)_100%)]" />
              <span className="absolute bottom-4 left-4 text-[15px] font-semibold">{t(`industries.${ind.key}.label`)}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="dark" spacing="md" containerClassName="flex flex-col gap-8 text-white">
        <h2 className="m-0 text-[32px] font-medium tracking-[-0.02em] md:text-[48px]">{t("results.title")}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {RESULTS.map((r, i) => (
            <div
              key={r.key}
              className={`pcs-card relative overflow-hidden rounded-sm ${i === 0 ? "aspect-[4/3] md:col-span-3 md:aspect-[1280/600]" : "aspect-[4/3]"}`}
            >
              <Image
                src={`/v2/img/${r.img}.webp`}
                alt={t(`results.${r.key}.alt`)}
                fill
                sizes={i === 0 ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(10,10,10,0.85)_100%)]" />
              <div className={`absolute inset-x-0 bottom-0 flex flex-col gap-1.5 ${i === 0 ? "p-6 md:p-8" : "p-6"}`}>
                <span className="text-[13px] font-medium text-accent">{t(`results.${r.key}.industry`)}</span>
                <h3 className={`m-0 font-medium tracking-[-0.01em] ${i === 0 ? "text-[22px] md:text-[32px]" : "text-[20px]"}`}>
                  {t(`results.${r.key}.title`)}
                </h3>
                <p className="m-0 text-sm leading-[1.5] text-grey-300">{t(`results.${r.key}.metric`)}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="lightAlt" spacing="md" containerClassName="flex flex-col gap-10">
        <h2 className="m-0 text-[32px] font-medium tracking-[-0.02em] md:text-[48px]">{t("deploy.title")}</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEPLOY.map((d) => (
            <div key={d.key} className="flex flex-col gap-2 border border-paper-line bg-paper p-8">
              <Image src={`/v2/img/${d.img}.webp`} alt="" width={44} height={44} className="mb-4" />
              <span className="text-lg font-medium">{t(`deploy.${d.key}.title`)}</span>
              <span className="text-sm leading-[1.5] text-grey-500">{t(`deploy.${d.key}.body`)}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="dark" spacing="lg">
        <h2 className="m-0 max-w-[1100px] text-[44px] font-medium leading-[1.05] tracking-[-0.035em] text-white md:text-[88px]">
          {t.rich("never", { mark: (c) => <span className="border-b-[6px] border-accent">{c}</span> })}
        </h2>
      </Section>

      <Section tone="lightAlt" spacing="md" containerClassName="flex flex-col gap-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-16">
          <h2 className="m-0 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] md:max-w-[620px] md:text-[40px]">{t("customers.title")}</h2>
          <p className="m-0 text-base leading-[1.6] text-grey-600 md:max-w-[520px]">{t("customers.lede")}</p>
        </div>
        <LogoWall logos={ALL_LOGOS} columns={6} caption={t("customers.caption")} />
      </Section>

      <Section tone="light" spacing="md">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col items-start gap-6">
            <h2 className="m-0 text-[36px] font-medium leading-[1.08] tracking-[-0.03em] md:text-[56px]">{t("team.title")}</h2>
            <p className="m-0 text-base leading-[1.6] text-grey-600">{t("team.lede")}</p>
            <ButtonLink href="/about-us" variant="secondary" size="sm" arrow>
              {t("team.cta")}
            </ButtonLink>
          </div>
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {(["ceo", "cto"] as const).map((p) => (
              <div key={p} className="flex flex-col gap-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                  <Image
                    src={`/v2/img/portrait-of-${p === "ceo" ? "thibaut-lucas" : "pierre-nicolas-tiffreau"}.webp`}
                    alt={t(`team.${p}.alt`)}
                    fill
                    sizes="(min-width: 1024px) 300px, 50vw"
                    className="object-cover"
                  />
                </div>
                <span className="flex flex-col gap-0.5">
                  <span className="text-[15px] font-medium">{t(`team.${p}.name`)}</span>
                  <span className="text-[13px] text-grey-500">{t(`team.${p}.role`)}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        title={t("cta.title")}
        lede={t("cta.lede")}
        mosaic={CTA_MOSAIC}
        actions={
          <ButtonLink size="lg" href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "cta" }}>
            {tc("cta.talk")}
          </ButtonLink>
        }
      />
    </>
  );
}
