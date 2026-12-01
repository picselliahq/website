import Link from "next/link";
import { Link as LocaleLink } from "@/i18n/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { JsonLd, breadcrumbJsonLd, itemListJsonLd } from "@/lib/json-ld";
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { localizedUrl, localizedAlternates } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'compare.hub.metadata' });
  const canonical = localizedUrl("/compare", locale);
  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical,
      languages: localizedAlternates("/compare"),
    },
    openGraph: {
      title: t('ogTitle'),
      description: t('ogDescription'),
      url: canonical,
    },
  };
}

const competitorKeys = ["roboflow", "labelbox", "encord", "cvat"] as const;
// null = no official logo asset available: render a text label instead.
const competitorLogos: Record<(typeof competitorKeys)[number], string | null> = {
  roboflow: "/images/compare/roboflow.svg",
  labelbox: "/images/compare/labelbox.svg",
  encord: "/images/compare/encord.png",
  cvat: null,
};
const competitorHrefs: Record<(typeof competitorKeys)[number], string> = {
  roboflow: "/compare/roboflow",
  labelbox: "/compare/labelbox",
  encord: "/compare/encord",
  cvat: "/compare/cvat",
};

function CompetitorLogo({ logo, name, contain = false }: { logo: string | null; name: string; contain?: boolean }) {
  if (!logo) {
    return (
      <span className="w-full h-full flex items-center justify-center text-[7px] font-semibold tracking-tight text-ink-800 bg-paper-100">
        {name}
      </span>
    );
  }
  return <Image src={logo} alt={name} width={24} height={24} className={`w-full h-full${contain ? " object-contain" : ""}`} />;
}

export default async function CompareHubPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'compare.hub' });
  const tNav = await getTranslations({ locale, namespace: 'nav.compareItems' });

  const competitors = competitorKeys.map((key) => ({
    key,
    label: tNav(`${key}.label`),
    description: tNav(`${key}.description`),
    tagline: t(`competitors.${key}.tagline`),
    stages: t(`competitors.${key}.stages`),
    logo: competitorLogos[key],
    href: competitorHrefs[key],
  }));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Compare", url: "/compare" }], locale)}
      />
      <JsonLd
        data={itemListJsonLd(
          competitors.map((c) => ({
            name: c.label,
            description: c.description,
            url: c.href,
          })),
          locale,
        )}
      />

      {/* Hero */}
      <section className="pt-[156px] lg:pt-[164px] pb-20 border-b border-paper-line relative overflow-hidden">
        <div className="mx-auto max-w-site px-5 md:px-10 relative">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8">
              <span className="text-sm font-medium text-ink-800">
                {t('badge')}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-6 tracking-tight">
              {t('heroTitle')}
              <span className="text-ink-800">{t('heroHighlight')}</span>
            </h1>

            <p className="text-lg text-grey-600 mb-4 max-w-2xl mx-auto">
              {t('heroDescription')}
            </p>
          </div>
        </div>
      </section>

      {/* Criteria table */}
      <section className="py-20 border-b border-paper-line">
        <div className="max-w-5xl mx-auto px-5 md:px-10">
          <div className="text-center mb-12">
            <span className="text-ink-800 text-sm font-medium mb-3 block">
              {t('criteriaLabel')}
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">
              {t('criteriaTitle')}
            </h2>
            <p className="text-grey-600 max-w-xl mx-auto">
              {t('criteriaDescription')}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-paper-line">
                  <th className="text-left py-4 px-4 text-xs font-medium text-grey-500">
                    {t('criteriaHeader')}
                  </th>
                  <th className="text-left py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded overflow-hidden">
                        <Image src="/images/Icon_white.svg" alt="Picsellia" width={24} height={24} className="w-full h-full" />
                      </div>
                      <span className="text-sm font-semibold text-ink-800">Picsellia</span>
                    </div>
                  </th>
                  {competitors.map((c) => (
                    <th key={c.key} className="text-left py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded overflow-hidden">
                          <CompetitorLogo logo={c.logo} name={c.label.replace('Picsellia vs ', '')} />
                        </div>
                        <span className="text-sm font-semibold text-ink-800">
                          {c.label.replace('Picsellia vs ', '')}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-paper-line">
                  <td className="py-4 px-4 text-sm font-medium text-ink-800">
                    {t('platformTypeLabel')}
                  </td>
                  <td className="py-4 px-4 text-sm text-ink-800 font-medium">
                    {t('picselliaTagline')}
                  </td>
                  {competitors.map((c) => (
                    <td key={c.key} className="py-4 px-4 text-sm text-grey-600">
                      {c.tagline}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-paper-line">
                  <td className="py-4 px-4 text-sm font-medium text-ink-800">
                    {t('pipelineCoverageLabel')}
                  </td>
                  <td className="py-4 px-4 text-sm text-ink-800 font-medium">
                    {t('picselliaStages')}
                  </td>
                  {competitors.map((c) => (
                    <td key={c.key} className="py-4 px-4 text-sm text-grey-600">
                      {c.stages}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 px-4 text-sm font-medium text-ink-800 align-top">
                    {t('bestForLabel')}
                  </td>
                  <td className="py-4 px-4 align-top" />
                  {competitors.map((c) => (
                    <td key={c.key} className="py-4 px-4 text-sm text-grey-600 align-top">
                      {c.description}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Comparison cards */}
      <section className="py-20 border-b border-paper-line">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {competitors.map((c) => (
              <Link
                key={c.key}
                href={c.href}
                className="rounded-[10px] border border-paper-line bg-paper p-6 group hover:border-accent/30 transition-all flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl overflow-hidden bg-paper-100 flex items-center justify-center p-2">
                    <CompetitorLogo logo={c.logo} name={c.label.replace('Picsellia vs ', '')} contain />
                  </div>
                  <h3 className="text-base font-semibold text-ink-800">
                    {c.label}
                  </h3>
                </div>
                <p className="text-sm text-grey-600 mb-6 flex-1">
                  {c.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-800">
                  {t('readComparison')}
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>

          <p className="text-center mt-10 text-sm text-grey-500">
            {t('alternativesLead')}{" "}
            <Link href="/post/roboflow-alternatives-for-enterprise-computer-vision-teams" className="text-ink-800 hover:underline font-medium">
              {t('alternativesLink')}
            </Link>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <div className="relative rounded-2xl overflow-hidden">
            <div className="rounded-[10px] border border-paper-line bg-paper p-0 relative">
              <div className="relative z-10 p-12 md:p-16 text-center">
                <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                  {t('ctaTitle')}
                </h2>
                <p className="text-grey-600 max-w-xl mx-auto mb-10 text-lg">
                  {t('ctaDescription')}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <LocaleLink href="/demo" className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-accent px-6 font-semibold text-ink-800 transition hover:brightness-95">
                    {t('bookDemo')}
                    <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </LocaleLink>
                  <LocaleLink href="/trial" className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border border-ink-800 px-6 font-medium text-ink-800 transition hover:bg-paper-100">
                    {t('startFreeTrial')}
                  </LocaleLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
