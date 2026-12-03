import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ArrowIcon, Breadcrumb, ButtonLink, Container, FaqSection, SmartLink } from "@/components/v2";
import StepNav from "@/components/v2/pages/data-engine/StepNav";

const PAGE = "data-engine";
const PATH = "/data-engine";
const PAGE_LAST_UPDATED = "2026-12-01";

type StepKey = "connect" | "find" | "version" | "label" | "review";
const STEPS: {
  key: StepKey;
  link?: string;
  img?: { src: string; w: number; h: number; narrow?: boolean };
  code?: boolean;
}[] = [
  { key: "connect", link: "/datalake", code: true, img: { src: "/v2/img/a-satellite-image-in-the-data-lake-with-.webp", w: 1568, h: 649 } },
  { key: "find", img: { src: "/v2/img/data-lake-of-satellite-images-next-to-th.webp", w: 1456, h: 816 } },
  { key: "version", link: "/dataset-management", img: { src: "/v2/img/a-dataset-version-of-700-urban-traffic-i.webp", w: 1446, h: 840 } },
  { key: "label", link: "/labeling-tool" },
  { key: "review", img: { src: "/v2/img/campaign-workflow-with-an-annotation-ste.webp", w: 860, h: 1131, narrow: true } },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_data_engine.metadata" });
  const canonical = localizedUrl(PATH, locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates(PATH) },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

export default async function DataEnginePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_data_engine" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });
  const faqs = t.raw("faq.items") as { question: string; answer: string }[];
  const rows = t.raw("compare.rows") as { label: string; us: string; them: string }[];
  const talk = (section: string) => ({ event: "cta_talk_to_engineer" as const, page: PAGE, section });

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: t("hero.bcPlatform"), url: "/product-overview" },
            { name: t("hero.bcHere"), url: PATH },
          ],
          locale,
        )}
      />
      <JsonLd data={webPageJsonLd(PATH, PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="bg-paper-100 pt-nav text-ink-800">
        <Container className="flex flex-col gap-16 pt-14 pb-20 md:pt-20 md:pb-32">
          <div className="flex flex-col gap-x-16 gap-y-6 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-6 lg:flex-[1.3]">
              <Breadcrumb items={[{ label: t("hero.bcPlatform"), href: "/product-overview" }, { label: t("hero.bcHere") }]} />
              <h1 className="text-[44px] leading-[0.98] font-semibold tracking-[-0.035em] md:text-[64px] xl:text-[80px]">
                {t("hero.title")}
              </h1>
            </div>
            <div className="flex min-w-0 flex-col gap-[22px] lg:flex-1">
              <p className="text-[17px] leading-relaxed text-grey-600 md:text-[19px]">{t("hero.lede")}</p>
              <div className="flex flex-wrap items-center gap-3">
                <ButtonLink href="/contact" track={talk("hero")}>
                  {tc("cta.talk")}
                </ButtonLink>
                <ButtonLink href="/trial" variant="secondary">
                  {t("hero.ctaTry")}
                </ButtonLink>
              </div>
              <p className="text-sm text-grey-500">{t("hero.note")}</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-[10px] bg-ink-800 shadow-[0_40px_100px_rgba(0,0,0,0.18)]">
            <div className="m-3 flex min-h-[52px] items-center gap-3 rounded-lg border border-ink-line-2 px-4 text-sm text-paper-line md:m-[18px] md:text-base">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0">
                <circle cx="9" cy="9" r="6" stroke="#9CA3AF" strokeWidth="1.6" />
                <path d="M13.5 13.5L17 17" stroke="#9CA3AF" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <span className="min-w-0 truncate">{t("hero.search")}</span>
              <span className="ml-auto shrink-0 rounded bg-accent px-2.5 py-1 text-[13px] font-semibold text-ink-800">
                {t("hero.found")}
              </span>
            </div>
            <Image
              src="/v2/img/similarity-search-results-cracks-in-conc.webp"
              alt={t("hero.imgAlt")}
              width={1540}
              height={344}
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="block h-auto w-full"
            />
          </div>
        </Container>
      </section>

      {/* Steps */}
      <section className="bg-ink-900 text-white">
        <Container className="flex flex-col gap-14 pt-24 pb-4 md:gap-24 md:pt-[136px]">
          <h2 className="max-w-[820px] text-[36px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[56px]">
            {t("steps.title")}
          </h2>
          <div className="flex gap-24">
            <div className="hidden w-[200px] shrink-0 lg:block">
              <StepNav label={t("steps.navLabel")} steps={STEPS.map((s) => ({ id: s.key, label: t(`steps.${s.key}.nav`) }))} />
            </div>
            <div className="min-w-0 flex-1">
              {STEPS.map((s, i) => (
                <div key={s.key} id={s.key} className="flex scroll-mt-8 flex-col gap-[22px] pb-20 md:pb-[120px]">
                  <span className="inline-flex size-10 items-center justify-center rounded-full border-[1.5px] border-accent text-base font-semibold">
                    {i + 1}
                  </span>
                  <h3 className="text-[30px] leading-[1.08] font-semibold tracking-[-0.02em] md:text-[40px]">
                    {t(`steps.${s.key}.title`)}
                  </h3>
                  <p className="text-[17px] leading-relaxed text-grey-300 md:text-lg">{t(`steps.${s.key}.body`)}</p>
                  {s.link && (
                    <SmartLink
                      href={s.link}
                      className="inline-flex items-center gap-2 self-start text-[17px] font-semibold text-accent no-underline"
                    >
                      {t(`steps.${s.key}.link`)} <ArrowIcon />
                    </SmartLink>
                  )}
                  {s.code && (
                    <pre className="overflow-x-auto rounded-lg border border-[#2A2A2A] bg-ink-800 px-5 py-[18px] font-mono text-sm leading-[1.7] text-paper-line">
                      <code>
                        {"datalake = client.get_datalake()\nedge_cases = datalake.list_data(tags=["}
                        <span className="text-accent">&quot;edge-case&quot;</span>
                        {"], limit=500)"}
                      </code>
                    </pre>
                  )}
                  {s.img && (
                    <div className={s.img.narrow ? "max-w-[460px]" : undefined}>
                      <Image
                        src={s.img.src}
                        alt={t(`steps.${s.key}.imgAlt`)}
                        width={s.img.w}
                        height={s.img.h}
                        sizes={s.img.narrow ? "460px" : "(min-width: 1024px) 860px, 100vw"}
                        className="block h-auto w-full rounded-md border border-[#2A2A2A]"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Comparison */}
      <section className="bg-paper-100 text-ink-800">
        <Container className="flex flex-col gap-10 py-20 md:py-32">
          <h2 className="text-[34px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[44px]">{t("compare.title")}</h2>
          <div role="table" aria-label={t("compare.title")}>
            <div role="row" className="hidden gap-6 pb-3.5 md:flex">
              <span role="columnheader" className="flex-1" />
              <span role="columnheader" className="flex-[1.3] text-sm font-medium">
                {t("compare.colUs")}
              </span>
              <span role="columnheader" className="flex-[1.3] text-sm font-medium text-grey-500">
                {t("compare.colThem")}
              </span>
            </div>
            <div className="border-b border-grey-300">
              {rows.map((r) => (
                <div role="row" key={r.label} className="flex flex-col gap-2 border-t border-grey-300 py-5 md:flex-row md:gap-6">
                  <span role="rowheader" className="text-base font-semibold md:flex-1">
                    {r.label}
                  </span>
                  <span role="cell" className="text-base md:flex-[1.3]">
                    <span className="mr-2 text-sm font-medium md:hidden">{t("compare.colUs")}:</span>
                    {r.us}
                  </span>
                  <span role="cell" className="text-base text-grey-500 md:flex-[1.3]">
                    <span className="mr-2 text-sm font-medium md:hidden">{t("compare.colThem")}:</span>
                    {r.them}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      {/* Closing CTA */}
      <section className="bg-ink-900 text-white">
        <Container className="flex flex-col items-center gap-9 py-24 text-center md:py-36">
          <h2 className="max-w-[900px] text-[40px] leading-[1.02] font-semibold tracking-[-0.03em] md:text-[56px] lg:text-[68px]">
            {t("cta.title")}
          </h2>
          <div className="flex w-full max-w-[720px] flex-wrap justify-center gap-2.5">
            <div className="flex min-h-14 min-w-0 flex-[1_1_300px] items-center rounded-md border border-ink-line-2 px-[18px] text-left font-mono text-[15px] text-grey-400 md:text-[17px]">
              {t("cta.bucket")}
            </div>
            <ButtonLink href="/contact" track={talk("cta")} className="self-center">
              {tc("cta.talk")}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
