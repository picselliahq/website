import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  AlertCard, Breadcrumb, ButtonLink, Chip, ChipRow, CtaBand, FaqSection, HeroTitleBand,
  ProductBadge, RuleCard, Section, SectionHeader, ZoneBox, ruleTags,
} from "@/components/v2";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import CycleDriftChart from "@/components/v2/pages/use-automotive/CycleDriftChart";

const PAGE = "use-automotive";
const PATH = "/use/automotive";
const PAGE_LAST_UPDATED = "2026-12-01";
const DIAG = "/contact?topic=use";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_use_automotive.meta" });
  const canonical = localizedUrl(PATH, locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates(PATH) },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

const STATIONS = [
  { n: 5, v: "62 s", w: 58 },
  { n: 6, v: "60 s", w: 56 },
  { n: 7, v: "71 s", w: 72, hot: true },
  { n: 8, v: "61 s", w: 57 },
  { n: 9, v: "63 s", w: 59 },
];

export default async function UseAutomotivePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_use_automotive" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });
  const faqs = ["q1", "q2", "q3", "q4", "q5"].map((k) => ({ question: t(`faq.${k}.q`), answer: t(`faq.${k}.a`) }));
  const diag = (section: string, label = tc("cta.diagnostic"), size: "md" | "lg" = "md") => (
    <ButtonLink href={DIAG} size={size} track={{ event: "cta_book_diagnostic", page: PAGE, section }}>{label}</ButtonLink>
  );
  const imgCls = "object-cover grayscale contrast-[1.05] brightness-90";
  const sizes = "(min-width:1024px) 620px, 100vw";

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Picsellia Use", url: "/use" }, { name: "Automotive", url: PATH }], locale)} />
      <JsonLd data={webPageJsonLd(PATH, PAGE_LAST_UPDATED, locale)} />

      <HeroTitleBand
        tone="darker"
        top={
          <div className="flex flex-col items-start gap-4">
            <Breadcrumb tone="dark" items={[{ label: t("bc.use"), href: "/use" }, { label: t("bc.current") }]} />
            <ProductBadge product="use" label={t("badge")} tone="dark" />
          </div>
        }
        title={t("hero.title")}
        lede={t("hero.lede")}
        actions={
          <div className="flex flex-col items-start gap-3">
            {diag("hero")}
            <ButtonLink href="/use" variant="secondary" theme="dark">{t("hero.how")}</ButtonLink>
          </div>
        }
        image={{ src: "/v2/img/u_robots.webp", alt: "", className: "grayscale contrast-[1.05] brightness-90" }}
      >
        <ZoneBox box={{ x: 28, y: 18, w: 46, h: 70 }} label={t("hero.zone")} />
        <ChipRow position="top-right">
          <Chip dot="live">{t("hero.live")}</Chip>
          <Chip>{t("hero.cycle")}</Chip>
        </ChipRow>
        <AlertCard className="hidden sm:block" position="bottom-right" statusLabel={t("hero.warn")} reference="OBS-7702" message={t("hero.alert")} note={t("hero.clip")} />
      </HeroTitleBand>

      <Section tone="light" containerClassName="flex flex-col gap-12">
        <SectionHeader title={t("drift.title")} lede={t("drift.lede")} size="lg" />
        <div className="overflow-x-auto rounded-[10px] border border-paper-line p-6 md:p-10">
          <CycleDriftChart aria={t("drift.aria")} band={t("drift.band")} raised={t("drift.raised")} />
        </div>
      </Section>

      <Section tone="black" containerClassName="flex flex-col gap-12">
        <SectionHeader title={t("checks.title")} lede={t("checks.lede")} size="lg" tone="dark" />
        <div className="grid gap-4 md:grid-cols-2">
          <RuleCard
            media={<Image src="/v2/img/m_carline.webp" alt="" fill className={imgCls} sizes={sizes} />}
            title={t("checks.r1.title")} kicker={t("checks.kicker")} sentence={t.rich("checks.r1.rule", ruleTags())}
          />
          <RuleCard
            media={<Image src="/v2/img/m_line.webp" alt="" fill className={imgCls} sizes={sizes} />}
            title={t("checks.r2.title")} kicker={t("checks.kicker")} sentence={t.rich("checks.r2.rule", ruleTags())}
          />
          <RuleCard
            media={<><Image src="/v2/img/u_robots.webp" alt="" fill className={imgCls} sizes={sizes} /><ZoneBox box={{ x: 40, y: 20, w: 40, h: 64 }} label={t("checks.r3.zone")} /></>}
            title={t("checks.r3.title")} kicker={t("checks.kicker")} sentence={t.rich("checks.r3.rule", ruleTags())}
          />
          <RuleCard
            media={
              <div className="absolute inset-0 flex flex-col justify-center gap-3 bg-ink-850 px-6 text-[12px] text-grey-400 md:px-10" aria-hidden="true">
                {STATIONS.map((s) => (
                  <div key={s.n} className="grid grid-cols-[72px_1fr_40px] items-center gap-4">
                    <span>{t("checks.r4.station", { n: s.n })}</span>
                    <span className="h-1.5 rounded-full bg-ink-line">
                      <span className={`block h-full rounded-full ${s.hot ? "bg-warn" : "bg-grey-600"}`} style={{ width: `${s.w}%` }} />
                    </span>
                    <span className={`text-right ${s.hot ? "text-warn" : ""}`}>{s.v}</span>
                  </div>
                ))}
              </div>
            }
            title={t("checks.r4.title")} kicker={t("checks.kicker")} sentence={t.rich("checks.r4.rule", ruleTags())}
          />
        </div>
      </Section>

      <Section tone="lightAlt" spacing="sm" containerClassName="grid gap-6 md:grid-cols-[1fr_1.4fr] md:gap-16 md:items-center">
        <h2 className="m-0 text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[36px]">{t("safety.title")}</h2>
        <p className="m-0 text-[16px] leading-[1.6] text-grey-600">{t("safety.body")}</p>
      </Section>

      <Section tone="use" spacing="xs" containerClassName="grid gap-4 md:grid-cols-[1.2fr_1fr] md:gap-16 md:items-center">
        <span className="text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] md:text-[32px]">{t("privacy.title")}</span>
        <span className="text-[15px] leading-[1.6]">{t("privacy.body")}</span>
      </Section>

      <Section tone="lightAlt" containerClassName="flex flex-col gap-10">
        <h2 className="m-0 text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[40px]">{t("diag.title")}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {([["d", "diagnostic", tc("cta.diagnostic")], ["w", "workshop", tc("cta.workshop")]] as const).map(([k, sec, label]) => (
            <div key={k} className="flex flex-col items-start gap-4 rounded-[10px] border border-paper-line bg-paper p-8">
              <span className="text-[22px] font-semibold">{t(`diag.${k}_title`)}</span>
              <p className="m-0 text-[15px] leading-[1.6] text-grey-600">{t(`diag.${k}_body`)}</p>
              {diag(sec, label)}
            </div>
          ))}
        </div>
        <p className="m-0 text-[15px] text-grey-600">{t("diag.note")}</p>
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      <CtaBand
        layout="split"
        tone="darker"
        title={t("cta.title")}
        actions={
          <div className="flex flex-wrap gap-3">
            {diag("closing", tc("cta.diagnostic"), "lg")}
            <ButtonLink href="/use" variant="secondary" theme="dark" size="lg">{t("hero.how")}</ButtonLink>
          </div>
        }
      />
    </>
  );
}
