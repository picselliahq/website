import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  AlertCard,
  ButtonLink,
  CtaBand,
  DetectionBox,
  FaqSection,
  HeroSplit,
  LiveTag,
  ProductBadge,
  RuleSentence,
  Section,
  SmartLink,
  ZoneBox,
  ruleTags,
} from "@/components/v2";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedAlternates, localizedUrl } from "@/lib/seo";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "use";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_use.meta" });
  const canonical = localizedUrl("/use", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/use") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

const STEPS = [
  { key: "s1", icon: "/v2/img/img-32.webp", w: 54, n: "01" },
  { key: "s2", icon: "/v2/img/img-37.webp", w: 54, n: "02" },
  { key: "s3", icon: "/v2/img/img.webp", w: 53, n: "03" },
  { key: "s4", icon: "/v2/img/img-19.webp", w: 60, n: "04" },
] as const;

const OBJECTS = [
  { src: "/v2/img/bottles-on-a-production-line.webp", alt: "a1", label: "vial_cap", box: { x: 30, y: 20, w: 30, h: 40 } },
  { src: "/v2/img/car-bodies-seen-from-above-between-robot.webp", alt: "a2", label: "body_in_white", box: { x: 4, y: 25, w: 40, h: 50 } },
  { src: "/v2/img/a-carton-on-a-roller-conveyor.webp", alt: "a3", label: "carton_open", box: { x: 25, y: 25, w: 45, h: 55 } },
  { src: "/v2/img/robotic-cell-around-a-car-body.webp", alt: "a4", label: "fixture_empty", box: { x: 30, y: 45, w: 45, h: 45 } },
] as const;

const SECTORS = [
  { key: "manufacturing", href: "/industry/manufacturing", src: "/v2/img/assembly-line-with-robotic-arms.webp" },
  { key: "pharma", href: "/use/pharma", src: "/v2/img/u_fill.webp" },
  { key: "logistics", href: "/use/logistics", src: "/v2/img/a-loaded-truck-in-a-yard.webp" },
  { key: "automotive", href: "/use/automotive", src: "/v2/img/car-body-in-a-robotic-assembly-cell.webp" },
] as const;

export default async function UsePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_use" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });

  const diag = (section: string, size: "md" | "lg" = "md") => (
    <ButtonLink href="/contact?topic=use" size={size} track={{ event: "cta_book_diagnostic", page: PAGE, section }}>
      {tc("cta.diagnostic")}
    </ButtonLink>
  );

  const faqs = [1, 2, 3, 4, 5, 6].map((i) => ({ question: t(`faq.q${i}`), answer: t(`faq.a${i}`) }));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Picsellia Use", url: "/use" }], locale)} />
      <JsonLd data={webPageJsonLd("/use", PAGE_LAST_UPDATED, locale)} />

      <HeroSplit
        tone="light"
        top={<ProductBadge product="use" label={t("hero.badge")} />}
        title={t("hero.title")}
        lede={t("hero.lede")}
        actions={
          <>
            {diag("hero")}
            <ButtonLink href="#how" variant="secondary">{t("hero.secondary")}</ButtonLink>
          </>
        }
        footer={<p className="text-[13px] text-grey-500">{t("hero.footer")}</p>}
        media={
          <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-ink-900">
            <Image
              src="/v2/img/car-bodies-on-an-assembly-line-seen-from.webp"
              alt={t("hero.imgAlt")}
              fill
              priority
              sizes="(min-width:1024px) 680px, 100vw"
              className="object-cover -scale-x-100 opacity-90"
            />
            <LiveTag>
              {t("hero.live")} <span className="ml-2 text-grey-400">{t("hero.time")}</span>
            </LiveTag>
            <ZoneBox box={{ x: 30, y: 30, w: 45, h: 40 }} label={t("hero.zone")} />
            <DetectionBox box={{ x: 36, y: 38, w: 30, h: 26 }} labels={[t("hero.det")]} />
            <AlertCard
              status="warn"
              statusLabel={t("hero.warn")}
              reference="OBS-2291"
              message={t("hero.alert")}
              progress={50}
              note={t("hero.clip")}
              position="bottom-left"
            />
          </div>
        }
      />

      <Section id="how" containerClassName="flex flex-col gap-14">
        <h2 className="text-[32px] font-medium leading-tight tracking-tight md:text-[40px]">{t("how.title")}</h2>
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.key} className="flex flex-col gap-3 border-t border-paper-line pt-6">
              <span className="flex items-end gap-3">
                <Image src={s.icon} alt="" width={s.w} height={52} className="h-[52px] w-auto" />
                <span className="text-[13px] text-grey-500">{s.n}</span>
              </span>
              <h3 className="text-[18px] font-medium">{t(`how.${s.key}.title`)}</h3>
              <p className="text-[15px] leading-relaxed text-grey-600">{t(`how.${s.key}.body`)}</p>
            </li>
          ))}
        </ol>
        <div className="rounded-[10px] bg-ink-800 p-6 text-white md:p-10">
          <p className="mb-4 text-[13px] text-grey-400">{t("how.ruleKicker")}</p>
          <RuleSentence className="text-[22px] leading-snug md:text-[28px]">{t.rich("how.rule", ruleTags())}</RuleSentence>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-[12px] text-grey-500">
            <span>{t("how.legend.zone")}</span>
            <span>{t("how.legend.object")}</span>
            <span>{t("how.legend.duration")}</span>
            <span>{t("how.legend.action")}</span>
          </div>
        </div>
      </Section>

      <Section tone="dark" spacing="lg" containerClassName="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col gap-5 text-white">
          <h2 className="text-[32px] font-medium leading-tight tracking-tight md:text-[48px]">{t("objects.title")}</h2>
          <p className="max-w-md text-[16px] leading-relaxed text-grey-300">{t("objects.lede")}</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {OBJECTS.map((o) => (
            <div key={o.label} className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
              <Image src={o.src} alt={t(`objects.${o.alt}`)} fill sizes="(min-width:1024px) 340px, 100vw" className="object-cover" />
              <ZoneBox box={o.box} label={o.label} dashed={false} decorative />
            </div>
          ))}
        </div>
      </Section>

      <Section containerClassName="flex flex-col gap-12">
        <h2 className="text-[32px] font-medium leading-tight tracking-tight md:text-[40px]">{t("sectors.title")}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SECTORS.map((s) => (
            <div key={s.key} className="pcs-card group relative aspect-[4/3] sm:aspect-[3/4] overflow-hidden rounded-[6px] bg-ink-900">
              <Image src={s.src} alt={t(`sectors.${s.key}.alt`)} fill sizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 100vw" className="object-cover" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 text-white">
                <h3 className="text-[20px] font-medium">{t(`sectors.${s.key}.title`)}</h3>
                <p className="text-[14px] leading-relaxed text-grey-300">{t(`sectors.${s.key}.body`)}</p>
              </div>
              <SmartLink href={s.href} ariaLabel={t(`sectors.${s.key}.title`)} className="absolute inset-0 z-10">
                <span className="sr-only">{t(`sectors.${s.key}.title`)}</span>
              </SmartLink>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="lightAlt" containerClassName="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col gap-5">
          <h2 className="text-[32px] font-medium leading-tight tracking-tight md:text-[40px]">{t("ask.title")}</h2>
          <p className="max-w-md text-[16px] leading-relaxed text-grey-600">{t("ask.lede")}</p>
        </div>
        <div className="rounded-[10px] bg-ink-800 p-5 text-white md:p-6">
          <div className="flex items-center justify-between border-b border-ink-line pb-3 text-[12px] text-grey-400">
            <span>{t("ask.line")}</span>
            <span className="rounded border border-ink-line-2 px-2 py-0.5">{t("ask.example")}</span>
          </div>
          <div className="flex flex-col gap-4 pt-5">
            <div className="self-end rounded-[8px] bg-ink-750 px-4 py-3 text-[14px]">{t("ask.q")}</div>
            <div className="flex flex-col gap-3">
              <p className="text-[15px] leading-relaxed">{t("ask.a")}</p>
              <div className="flex flex-wrap gap-2">
                {["OBS-2287 · 23:41", "OBS-2291 · 02:14", "OBS-2296 · 04:52"].map((r) => (
                  <span key={r} className="inline-flex items-center gap-2 rounded border border-ink-line-2 px-2.5 py-1 text-[12px] text-grey-300">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section spacing="xl" containerClassName="flex flex-col gap-14">
        <h2 className="max-w-[1150px] text-[44px] font-semibold leading-[0.95] tracking-tight md:text-[72px] lg:text-[clamp(72px,7.5vw,120px)]">
          {t.rich("privacy.title", { accent: (c) => <span className="text-accent">{c}</span> })}
        </h2>
        <div className="grid gap-6 border-t border-grey-400 pt-6 text-[15px] text-grey-600 md:grid-cols-3">
          <span>{t("privacy.p1")}</span>
          <span>{t("privacy.p2")}</span>
          <span className="font-medium text-ink-800">{t("privacy.p3")}</span>
        </div>
      </Section>

      <Section spacing="sm" containerClassName="flex flex-col gap-10">
        <h2 className="text-[32px] font-medium leading-tight tracking-tight md:text-[40px]">{t("offer.title")}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col items-start gap-4 rounded-[6px] border-2 border-ink-800 p-8">
            <h3 className="text-[24px] font-medium">{t("offer.diag.title")}</h3>
            <p className="text-[15px] leading-relaxed text-grey-600">{t("offer.diag.body")}</p>
            <ButtonLink href="/contact?topic=use" className="!bg-ink-800 !text-white" track={{ event: "cta_book_diagnostic", page: PAGE, section: "offer_diagnostic" }}>
              {tc("cta.diagnostic")}
            </ButtonLink>
          </div>
          <div className="flex flex-col items-start gap-4 rounded-[6px] border border-paper-line p-8">
            <h3 className="text-[24px] font-medium">{t("offer.work.title")}</h3>
            <p className="text-[15px] leading-relaxed text-grey-600">{t("offer.work.body")}</p>
            <ButtonLink href="/contact?topic=use" variant="secondary" arrow track={{ event: "cta_book_diagnostic", page: PAGE, section: "offer_workshop" }}>
              {tc("cta.workshop")}
            </ButtonLink>
          </div>
        </div>
        <p className="flex items-center gap-3 text-[14px] text-grey-600">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />
          {t("offer.pilot")}
        </p>
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} tone="lightAlt" />

      <CtaBand title={t("cta.title")} actions={diag("final_cta", "lg")} />
    </>
  );
}
