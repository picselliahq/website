import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import {
  Breadcrumb,
  ButtonLink,
  Chip,
  Container,
  CtaBand,
  FaqSection,
  ProductBadge,
  RuleSentence,
  Section,
  SectionHeader,
  ruleTags,
} from "@/components/v2";
import FloorPlan from "@/components/v2/pages/use-logistics/FloorPlan";
import DockWaitChart from "@/components/v2/pages/use-logistics/DockWaitChart";

const PAGE = "use-logistics";
const PAGE_LAST_UPDATED = "2026-12-01";
const RULES = ["r1", "r2", "r3", "r4"] as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_use_logistics.metadata" });
  const canonical = localizedUrl("/use/logistics", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/use/logistics") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

export default async function UseLogisticsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_use_logistics" });
  const faqs = t.raw("faq.items") as { question: string; answer: string }[];
  const diag = (section: string) => ({ event: "cta_book_diagnostic" as const, page: PAGE, section });

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: t("hero.bcUse"), url: "/use" },
            { name: t("hero.bcHere"), url: "/use/logistics" },
          ],
          locale,
        )}
      />
      <JsonLd data={webPageJsonLd("/use/logistics", PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-950 pt-nav text-white">
        <div className="relative min-h-[640px] lg:h-[760px]">
          <Image
            src="/v2/img/u_aisle.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="-scale-x-100 object-cover object-[center_60%] brightness-[0.8] contrast-[1.05] grayscale"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.7)_0%,rgba(10,10,10,0.9)_100%)] lg:bg-[linear-gradient(90deg,rgba(10,10,10,0.94)_0%,rgba(10,10,10,0.78)_40%,rgba(10,10,10,0)_54%)]"
          />
          <div aria-hidden="true" className="absolute left-[70%] top-[74%] z-[1] hidden h-[18%] w-[15%] border-2 border-dashed border-use bg-use/10 lg:block">
            <span className="absolute bottom-[calc(100%+6px)] left-[-2px]">
              <Chip color="use">{t("hero.zone")}</Chip>
            </span>
          </div>
          <div aria-hidden="true" className="absolute left-[52%] top-1/2 z-[1] hidden h-[46%] w-[12%] border-[1.5px] border-use lg:block">
            <span className="absolute -top-[34px] left-0">
              <Chip color="use" variant="dark">{t("hero.forklift")}</Chip>
            </span>
          </div>
          <div aria-hidden="true" className="absolute right-5 top-[32px] z-[2] hidden md:right-10 lg:flex">
            <Chip variant="dark" dot="live">{t("hero.live")}</Chip>
          </div>
          <Container className="relative z-[2] flex min-h-[640px] items-center py-16 lg:h-full lg:py-0">
            <div className="flex max-w-[560px] flex-col gap-6">
              <Breadcrumb tone="dark" items={[{ label: t("hero.bcUse"), href: "/use" }, { label: t("hero.bcHere") }]} />
              <ProductBadge product="use" label={t("hero.badge")} tone="dark" className="self-start" />
              <h1 className="pcs-in text-[44px] font-semibold leading-none tracking-[-0.04em] md:text-[64px] lg:text-[72px]">
                {t("hero.title")}
              </h1>
              <p className="pcs-in pcs-d1 text-lg leading-[1.55] text-grey-300">{t("hero.lede")}</p>
              <div className="pcs-in pcs-d2 flex flex-wrap gap-3">
                <ButtonLink href="/contact?topic=use" track={diag("hero")}>
                  {t("hero.cta")}
                </ButtonLink>
                <ButtonLink href="/use" variant="secondary" theme="dark">
                  {t("hero.secondary")}
                </ButtonLink>
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* Floor plan */}
      <Section tone="light" spacing="md" containerClassName="flex flex-col gap-12">
        <SectionHeader title={t("plan.title")} lede={t("plan.lede")} size="lg" />
        <div className="overflow-x-auto rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.18)]">
          <div className="min-w-[760px]">
            <FloorPlan
              labels={{
                aria: t("plan.aria"),
                docks: Array.from({ length: 8 }, (_, i) => t("plan.dock", { n: i + 1 })),
                dockAlert: t("plan.dockAlert"),
                staging: ["A", "B", "C", "D"].map((n) => t("plan.staging", { n })),
                over: t("plan.over"),
                aisles: t("plan.aisles"),
                pallet: t("plan.pallet"),
                exit: t("plan.exit"),
                nowTitle: t("plan.nowTitle"),
                now: t("plan.now"),
              }}
            />
          </div>
        </div>
      </Section>

      {/* Rules */}
      <Section tone="black" spacing="md" className="text-white" containerClassName="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <h2 className="text-[36px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[48px]">{t("rules.title")}</h2>
          <p className="text-base leading-[1.6] text-grey-300">{t("rules.lede")}</p>
          <div className="relative mt-2 aspect-[4/3] overflow-hidden rounded-[10px]">
            <Image
              src="/v2/img/u_forklift.webp"
              alt=""
              fill
              sizes="(min-width:1024px) 440px, 100vw"
              className="object-cover object-[center_40%] brightness-90 contrast-[1.05] grayscale"
            />
            <span aria-hidden="true" className="absolute left-[30%] top-[22%] z-[1] h-[70%] w-[40%] border-[1.5px] border-use" />
          </div>
        </div>
        <div className="grid content-start gap-4 sm:grid-cols-2">
          {RULES.map((r) => (
            <div key={r} className="flex flex-col gap-3 rounded-[10px] border border-ink-line bg-ink-850 p-7">
              <span className="text-lg font-semibold">{t(`rules.items.${r}.title`)}</span>
              <RuleSentence tone="dark" className="text-base text-grey-300">
                {t.rich(`rules.items.${r}.rule`, ruleTags())}
              </RuleSentence>
            </div>
          ))}
        </div>
      </Section>

      {/* Shift reports */}
      <Section tone="lightAlt" spacing="md" containerClassName="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <h2 className="text-[36px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[48px]">{t("report.title")}</h2>
          <p className="text-base leading-[1.6] text-grey-600">{t("report.lede")}</p>
          <div className="rounded-md border border-paper-line bg-paper px-5 py-4 text-[15px] font-medium leading-[1.5]">
            {t("report.question")}
          </div>
        </div>
        <div className="flex flex-col gap-5 rounded-xl bg-paper p-6 shadow-[0_24px_60px_rgba(0,0,0,0.08)] md:p-8">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[15px] font-semibold">{t("report.chartTitle")}</span>
            <span className="text-[13px] text-grey-400">{t("report.example")}</span>
          </div>
          <DockWaitChart
            aria={t("report.aria")}
            docks={Array.from({ length: 8 }, (_, i) => t("plan.dock", { n: i + 1 }))}
            formatValue={[22, 18, 41, 64, 15, 27, 12, 33].map((n) => t("report.minutes", { n }))}
          />
          <p className="text-sm leading-[1.6] text-grey-600">{t("report.answer")}</p>
        </div>
      </Section>

      {/* Privacy band */}
      <Section tone="use" spacing="xs" containerClassName="grid items-center gap-6 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <span className="text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[36px]">{t("privacy.title")}</span>
        <span className="text-base leading-[1.6]">{t("privacy.body")}</span>
      </Section>

      {/* Diagnostic */}
      <Section tone="lightAlt" spacing="md" containerClassName="flex flex-col gap-8">
        <h2 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[40px]">{t("start.title")}</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {[
            { title: t("start.diagTitle"), body: t("start.diagBody"), cta: t("start.diagCta"), section: "diagnostic" },
            { title: t("start.workTitle"), body: t("start.workBody"), cta: t("start.workCta"), section: "workshop" },
          ].map((c) => (
            <div key={c.section} className="flex flex-col gap-4 rounded-[10px] border border-paper-line bg-paper p-8">
              <span className="text-2xl font-semibold">{c.title}</span>
              <p className="text-base leading-[1.6] text-grey-600">{c.body}</p>
              <div>
                <ButtonLink href="/contact?topic=use" track={diag(c.section)}>
                  {c.cta}
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[15px] text-grey-600">{t("start.note")}</p>
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      <CtaBand
        layout="split"
        tone="darker"
        title={t("cta.title")}
        actions={
          <>
            <ButtonLink href="/contact?topic=use" size="lg" track={diag("closing")}>
              {t("cta.primary")}
            </ButtonLink>
            <ButtonLink href="/use" size="lg" variant="secondary" theme="dark">
              {t("cta.secondary")}
            </ButtonLink>
          </>
        }
      />
    </>
  );
}
