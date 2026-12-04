import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { Breadcrumb, ButtonLink, Container, CtaBand, FaqSection, Section, cx } from "@/components/v2";
import EmbeddingMap from "@/components/v2/pages/free-tier/EmbeddingMap";

const PAGE = "free-tier";
const SIGNUP = "https://app.picsellia.com/signup";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_free_tier.meta" });
  const canonical = localizedUrl("/trial", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/trial") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

function Check({ label }: { label: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" role="img" aria-label={label}>
      <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Dash({ label }: { label: string }) {
  return <span role="img" aria-label={label} className="inline-block h-0.5 w-3.5 bg-grey-400" />;
}

const TILE_SHADES = ["bg-[#3F3F46]", "bg-[#52525B]", "bg-[#3F3F46]", "bg-[#71717A]", "bg-[#52525B]", "bg-[#3F3F46]", "bg-[#52525B]", "bg-[#71717A]"];

export default async function TrialPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("v2_free_tier");
  const tc = await getTranslations("v2_common");

  const yes = <Check label={t("included.yes")} />;
  const no = <Dash label={t("included.no")} />;
  const rows: { key: string; free: React.ReactNode; platform: React.ReactNode }[] = [
    { key: "images", free: t("included.images.free"), platform: t("included.images.platform") },
    { key: "seats", free: t("included.seats.free"), platform: t("included.seats.platform") },
    { key: "engine", free: yes, platform: yes },
    { key: "campaigns", free: no, platform: yes },
    { key: "training", free: no, platform: yes },
    { key: "deploy", free: no, platform: yes },
    { key: "hosting", free: t("included.hosting.free"), platform: t("included.hosting.platform") },
    { key: "support", free: t("included.support.free"), platform: t("included.support.platform") },
  ];

  const faqs = [1, 2, 3].map((i) => ({ question: t(`faq.q${i}`), answer: t(`faq.a${i}`) }));

  const versions = [
    { label: t("try.versions.v3"), n: t("try.versions.v3n"), current: true },
    { label: t("try.versions.v2"), n: t("try.versions.v2n") },
    { label: t("try.versions.v1"), n: t("try.versions.v1n") },
  ];

  const tryCard = "flex flex-col gap-5";
  const tryTitle = "m-0 text-[22px] md:text-[26px] font-semibold leading-[1.08] tracking-[-0.02em]";
  const tryBody = "m-0 text-base leading-[1.6] text-grey-600";

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: t("bc.current"), url: "/trial" }], locale)} />
      <JsonLd data={webPageJsonLd("/trial", "2026-12-01", locale)} />

      {/* Hero */}
      <section className="bg-paper-100 text-ink-800 pt-nav">
        <Container className="flex flex-col gap-12 pt-12 pb-20 md:pt-[72px] md:pb-[136px] lg:flex-row lg:items-center lg:gap-16">
          <div className="flex min-w-0 flex-col gap-[26px] lg:flex-[1.2]">
            <Breadcrumb items={[{ label: t("bc.developers"), href: "/developers" }, { label: t("bc.current") }]} />
            <h1 className="m-0 text-[44px] sm:text-[64px] lg:text-[clamp(48px,6vw,92px)] font-semibold leading-[0.96] tracking-[-0.045em]">
              {t("hero.title")}
            </h1>
            <p className="m-0 text-lg md:text-xl leading-[1.6] text-grey-600">{t("hero.lede")}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={SIGNUP} track={{ event: "free_tier_started", page: PAGE, section: "hero" }}>
                {t("hero.cta")}
              </ButtonLink>
              <ButtonLink href="#included" variant="secondary">{t("hero.secondary")}</ButtonLink>
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-7 rounded-xl bg-ink-800 p-8 text-white md:p-10 lg:flex-1">
            <span className="text-[15px] text-grey-400">{t("card.label")}</span>
            <div className="flex flex-col gap-1.5">
              <span className="text-[72px] md:text-[96px] font-semibold leading-[0.9] tracking-[-0.05em]">{t("card.number")}</span>
              <span className="text-lg text-grey-300">{t("card.unit")}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-[3px] bg-[#2A2A2A]">
              <div className="h-full w-[34%] bg-accent" />
            </div>
            <div className="flex flex-col gap-3 text-base text-paper-line">
              <span>{t("card.f1")}</span>
              <span>{t("card.f2")}</span>
              <span>{t("card.f3")}</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Three things to try */}
      <Section tone="light" spacing="none" containerClassName="flex flex-col gap-14 py-20 md:py-[136px]">
        <h2 className="m-0 max-w-[760px] text-[36px] md:text-[56px] font-semibold leading-[1.05] tracking-[-0.025em]">{t("try.title")}</h2>
        <div className="grid gap-10 md:grid-cols-3">
          <div className={tryCard}>
            <div className="flex flex-col gap-3.5 rounded-[10px] bg-ink-800 p-[18px]" aria-hidden="true">
              <div className="flex min-h-11 items-center gap-2.5 rounded-md border border-ink-line-2 px-3.5 text-[15px] text-paper-line">
                <span className="size-[22px] shrink-0 rounded-[3px] bg-accent" />
                {t("try.search.query")}
                <span className="ml-auto text-[13px] text-grey-400">{t("try.search.ranked")}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {TILE_SHADES.map((c, i) => (
                  <div key={i} className={cx("aspect-square rounded", c)} />
                ))}
              </div>
            </div>
            <h3 className={tryTitle}>{t("try.t1.title")}</h3>
            <p className={tryBody}>{t("try.t1.body")}</p>
          </div>
          <div className={tryCard}>
            <div className="rounded-[10px] bg-ink-800 p-[18px]">
              <EmbeddingMap label={t("try.mapLabel")} />
            </div>
            <h3 className={tryTitle}>{t("try.t2.title")}</h3>
            <p className={tryBody}>{t("try.t2.body")}</p>
          </div>
          <div className={tryCard}>
            <div className="overflow-hidden rounded-[10px] bg-ink-800">
              <div className="p-3.5 text-sm text-grey-400">{t("try.versions.title")}</div>
              {versions.map((v) => (
                <div
                  key={v.label}
                  className={cx(
                    "flex justify-between border-t border-[#2A2A2A] px-3.5 py-3 text-[15px]",
                    v.current ? "text-white" : "text-grey-400",
                  )}
                >
                  <span>{v.label}</span>
                  <span>{v.n}</span>
                </div>
              ))}
            </div>
            <h3 className={tryTitle}>{t("try.t3.title")}</h3>
            <p className={tryBody}>{t("try.t3.body")}</p>
          </div>
        </div>
      </Section>

      {/* What's included */}
      <Section id="included" tone="lightAlt" spacing="none" containerClassName="flex flex-col gap-10 py-20 md:py-32">
        <h2 className="m-0 text-[36px] md:text-[48px] font-semibold leading-[1.05] tracking-[-0.025em]">{t("included.title")}</h2>
        <div>
          <div>
            <div className="grid grid-cols-[1.3fr_1fr_1fr] gap-3 md:grid-cols-[2fr_1fr_1fr] md:gap-6 pb-3.5 text-xs md:text-sm font-medium">
              <span />
              <span>{t("included.colFree")}</span>
              <span>{t("included.colPlatform")}</span>
            </div>
            <div className="border-b border-grey-300">
              {rows.map((r) => (
                <div key={r.key} className="grid grid-cols-[1.3fr_1fr_1fr] gap-3 md:grid-cols-[2fr_1fr_1fr] md:gap-6 items-center border-t border-grey-300 py-5">
                  <span className="text-sm md:text-[17px]">{t(`included.${r.key}.label`)}</span>
                  <span className="flex text-sm md:text-base text-grey-700">{r.free}</span>
                  <span className="flex text-sm md:text-base text-grey-700">{r.platform}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} tone="light" />

      <CtaBand
        layout="split"
        tone="darker"
        title={t("cta.title")}
        lede={t("cta.lede")}
        actions={
          <>
            <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "cta" }}>
              {tc("cta.talk")}
            </ButtonLink>
            <ButtonLink href="/enterprise" variant="secondary" theme="dark">{t("cta.engage")}</ButtonLink>
          </>
        }
      />
    </>
  );
}
