import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import {
  Section,
  SectionHeader,
  Breadcrumb,
  ProductBadge,
  HeroSplit,
  ButtonLink,
  Chip,
  ChipRow,
  ZoneBox,
  AlertCard,
  RuleCard,
  ruleTags,
  CtaBand,
  FaqSection,
} from "@/components/v2";

const PAGE = "use-pharma";
const PAGE_LAST_UPDATED = "2026-12-01";
const FRAME_KEYS = [0, 1, 2, 3, 4] as const;
const ROW_KEYS = ["ref", "station", "time", "rule", "model"] as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_use_pharma.meta" });
  const canonical = localizedUrl("/use/pharma", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/use/pharma") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

function LineClearanceSvg({ batch, conveyor, left }: { batch: string; conveyor: string; left: string }) {
  const xs = [120, 190, 260, 330, 400, 470, 540, 610, 680];
  return (
    <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
      <rect width="800" height="450" fill="#111111" />
      <rect x="60" y="110" width="680" height="80" rx="6" fill="#1A1A1A" stroke="#333333" />
      {xs.map((x) => (
        <circle key={x} cx={x} cy="150" r="20" fill="none" stroke="#4B5563" strokeWidth="2" strokeDasharray="4 4" />
      ))}
      <rect x="60" y="260" width="680" height="80" rx="6" fill="#1A1A1A" stroke="#333333" />
      <circle cx="470" cy="300" r="20" fill="#E5E7EB" />
      <rect x="438" y="268" width="64" height="64" fill="none" stroke="#1FC7FF" strokeWidth="2" />
      <text x="60" y="90" fontSize="16" fill="#9CA3AF">{batch}</text>
      <text x="60" y="240" fontSize="16" fill="#9CA3AF">{conveyor}</text>
      <rect x="520" y="370" width="220" height="40" rx="4" fill="#1FC7FF" />
      <text x="630" y="396" textAnchor="middle" fontSize="15" fontWeight="600" fill="#0A0A0A">{left}</text>
    </svg>
  );
}

function AirlockSvg({ gradeC, gradeB, open }: { gradeC: string; gradeB: string; open: string }) {
  return (
    <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
      <rect width="800" height="450" fill="#111111" />
      <rect x="120" y="80" width="560" height="290" fill="none" stroke="#4B5563" strokeWidth="3" />
      <line x1="400" y1="80" x2="400" y2="370" stroke="#4B5563" strokeWidth="3" />
      <text x="260" y="230" textAnchor="middle" fontSize="18" fill="#6B7280">{gradeC}</text>
      <text x="540" y="230" textAnchor="middle" fontSize="18" fill="#6B7280">{gradeB}</text>
      <rect x="392" y="190" width="16" height="70" fill="#111111" />
      <path d="M 400 190 A 70 70 0 0 1 470 260" fill="none" stroke="#1FC7FF" strokeWidth="2" strokeDasharray="6 5" />
      <line x1="400" y1="190" x2="460" y2="150" stroke="#1FC7FF" strokeWidth="4" />
      <rect x="470" y="110" width="190" height="40" rx="4" fill="#1FC7FF" />
      <text x="565" y="136" textAnchor="middle" fontSize="15" fontWeight="600" fill="#0A0A0A">{open}</text>
    </svg>
  );
}

export default async function UsePharmaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_use_pharma" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });

  const diag = (section: string) => ({ event: "cta_book_diagnostic" as const, page: PAGE, section });
  const faqs = (t.raw("faq.items") as { q: string; a: string }[]).map((f) => ({ question: f.q, answer: f.a }));
  const imgCls = "object-cover grayscale contrast-[1.05] brightness-90";

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: "Picsellia Use", url: "/use" },
            { name: "Pharma", url: "/use/pharma" },
          ],
          locale,
        )}
      />
      <JsonLd data={webPageJsonLd("/use/pharma", PAGE_LAST_UPDATED, locale)} />

      <HeroSplit
        tone="light"
        top={
          <>
            <Breadcrumb items={[{ label: t("bc.use"), href: "/use" }, { label: t("bc.pharma") }]} />
            <ProductBadge product="use" label={t("badge")} />
          </>
        }
        title={t("hero.title")}
        lede={t("hero.lede")}
        actions={
          <>
            <ButtonLink href="/contact?topic=use" track={diag("hero")}>{tc("cta.diagnostic")}</ButtonLink>
            <ButtonLink href="/use" variant="secondary">{t("hero.secondary")}</ButtonLink>
          </>
        }
        media={
          <div className="relative aspect-[4/3] overflow-hidden rounded-[10px]">
            <Image src="/v2/img/u_fill.webp" alt="" fill priority sizes="(min-width:1024px) 620px, 100vw" className={imgCls} />
            <ChipRow position="top-left">
              <Chip dot="live" variant="dark">{t("hero.cam")}</Chip>
              <Chip variant="dark" color="white">{t("hero.station")}</Chip>
            </ChipRow>
            <ZoneBox box={{ x: 30, y: 16, w: 30, h: 58 }} label={t("hero.zone")} />
            <AlertCard
              status="warn"
              statusLabel={t("hero.warn")}
              reference="OBS-3104"
              message={t("hero.alert")}
              note={t("hero.clip")}
              position="bottom-right"
            />
          </div>
        }
      />

      <Section tone="black" containerClassName="flex flex-col gap-10 md:gap-14">
        <SectionHeader tone="dark" size="lg" title={t("checks.title")} lede={t("checks.lede")} />
        <div className="grid gap-5 md:grid-cols-2">
          <RuleCard
            media={
              <>
                <Image src="/v2/img/u_fill.webp" alt="" fill sizes="(min-width:768px) 620px, 100vw" className={imgCls} />
                <ZoneBox box={{ x: 30, y: 10, w: 30, h: 70 }} label={t("checks.r1.zone")} />
              </>
            }
            title={t("checks.r1.title")}
            kicker={t("checks.kicker")}
            sentence={t.rich("checks.r1.rule", ruleTags())}
          />
          <RuleCard
            media={
              <>
                <Image src="/v2/img/u_pills.webp" alt="" fill sizes="(min-width:768px) 620px, 100vw" className={imgCls} />
                <ZoneBox box={{ x: 18, y: 18, w: 64, h: 62 }} label={t("checks.r2.zone")} />
              </>
            }
            title={t("checks.r2.title")}
            kicker={t("checks.kicker")}
            sentence={t.rich("checks.r2.rule", ruleTags())}
          />
          <RuleCard
            media={<LineClearanceSvg batch={t("checks.r3.batch")} conveyor={t("checks.r3.conveyor")} left={t("checks.r3.left")} />}
            title={t("checks.r3.title")}
            kicker={t("checks.kicker")}
            sentence={t.rich("checks.r3.rule", ruleTags())}
          />
          <RuleCard
            media={<AirlockSvg gradeC={t("checks.r4.gradeC")} gradeB={t("checks.r4.gradeB")} open={t("checks.r4.open")} />}
            title={t("checks.r4.title")}
            kicker={t("checks.kicker")}
            sentence={t.rich("checks.r4.rule", ruleTags())}
          />
        </div>
      </Section>

      <Section tone="darker" containerClassName="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="flex flex-col gap-5">
          <h2 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-white md:text-[48px]">{t("evidence.title")}</h2>
          <p className="max-w-[460px] text-base leading-relaxed text-grey-300">{t("evidence.lede")}</p>
        </div>
        <div className="rounded-[10px] border border-ink-line bg-ink-950 p-5 md:p-7">
          <div className="grid grid-cols-5 gap-2 md:gap-3">
            {FRAME_KEYS.map((i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <div className={`relative aspect-[4/3] overflow-hidden rounded ${i === 2 ? "ring-2 ring-use" : ""}`}>
                  <Image src="/v2/img/u_fill.webp" alt="" fill sizes="120px" className={imgCls} />
                </div>
                <span className={`text-xs ${i === 2 ? "text-use" : "text-grey-500"}`}>{t(`evidence.frames.${i}`)}</span>
              </div>
            ))}
          </div>
          <dl className="mt-6 flex flex-col">
            {ROW_KEYS.map((k) => (
              <div key={k} className="flex justify-between gap-4 border-t border-ink-line py-3 text-sm">
                <dt className="text-grey-500">{t(`evidence.rows.${k}.label`)}</dt>
                <dd className="text-right font-medium text-white">{t(`evidence.rows.${k}.value`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="use" spacing="xs" containerClassName="grid items-center gap-4 md:grid-cols-2 md:gap-10">
        <h2 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.01em] text-ink-950 md:text-[36px]">{t("privacy.title")}</h2>
        <p className="text-base leading-relaxed text-ink-850">{t("privacy.body")}</p>
      </Section>

      <Section tone="lightAlt" containerClassName="flex flex-col gap-10">
        <h2 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink-800 md:text-[40px]">{t("diag.title")}</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {(["d", "w"] as const).map((k) => (
            <div key={k} className="flex flex-col gap-4 rounded-[10px] border border-paper-line bg-white p-7 md:p-9">
              <h3 className="text-2xl font-semibold text-ink-800">{t(`diag.${k}.title`)}</h3>
              <p className="text-base leading-relaxed text-grey-600">{t(`diag.${k}.body`)}</p>
              <div>
                <ButtonLink href="/contact?topic=use" track={diag(k === "d" ? "diagnostic" : "workshop")}>
                  {k === "d" ? tc("cta.diagnostic") : tc("cta.workshop")}
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
        <p className="text-base text-grey-600">{t("diag.pilot")}</p>
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      <CtaBand
        layout="split"
        title={t("cta.title")}
        actions={
          <>
            <ButtonLink size="lg" href="/contact?topic=use" track={diag("cta")}>{tc("cta.diagnostic")}</ButtonLink>
            <ButtonLink size="lg" href="/use" variant="secondary" theme="dark">{t("hero.secondary")}</ButtonLink>
          </>
        }
      />
    </>
  );
}
