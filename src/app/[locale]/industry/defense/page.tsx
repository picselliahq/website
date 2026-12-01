import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ButtonLink, Container, CtaBand, FaqSection, HeroTitleBand, Section, SectionHeader, cx } from "@/components/v2";
import LoopDiagram from "@/components/v2/pages/defense/LoopDiagram";
import { Point, Zone } from "@/components/v2/pages/defense/Overlays";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "defense";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "industry.defense.metadata" });
  const canonical = localizedUrl("/industry/defense", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/industry/defense") },
    openGraph: { title: t("ogTitle"), description: t("ogDescription"), url: canonical },
  };
}

const IMG_CLASS = "object-cover grayscale contrast-[1.08] brightness-[0.85] transition-transform duration-500 motion-safe:group-hover:scale-[1.03]";

function Tile({ src, alt, title, text, className, children, sizes }: { src: string; alt: string; title: string; text: string; className?: string; children?: React.ReactNode; sizes: string }) {
  return (
    <div className={cx("group relative min-h-[320px] overflow-hidden rounded-[10px] bg-ink-850", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} className={IMG_CLASS} />
      {children}
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/30 to-transparent" />
      <div className="absolute inset-x-7 bottom-[26px] z-[2] flex flex-col gap-2">
        <span className="text-[20px] font-semibold leading-tight text-white">{title}</span>
        <span className="text-[14px] leading-[1.5] text-grey-300">{text}</span>
      </div>
    </div>
  );
}

export default async function DefensePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_defense" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });
  const faqs = t.raw("faq.items") as { question: string; answer: string }[];
  const rows = t.raw("record.rows") as { label: string; value: string }[];
  const principles = t.raw("principles.items") as { title: string; text: string }[];
  const diagram = t.raw("loop.d") as Record<string, string>;

  const actions = (section: string) => (
    <div className="flex flex-wrap gap-3">
      <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section }}>{tc("cta.talk")}</ButtonLink>
      <ButtonLink href="/security" variant="secondary" theme="dark">{t("hero.security")}</ButtonLink>
    </div>
  );

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Defense", url: "/industry/defense" }], locale)} />
      <JsonLd data={webPageJsonLd("/industry/defense", PAGE_LAST_UPDATED, locale)} />

      <HeroTitleBand
        top={<p className="text-[14px] text-grey-400">{t("hero.crumb")}</p>}
        title={t("hero.title")}
        lede={t("hero.lede")}
        actions={actions("hero")}
        image={{ src: "/v2/img/d_drone.webp", alt: t("hero.imgAlt"), className: "grayscale-[0.6] contrast-110 brightness-90" }}
      >
        <svg viewBox="0 0 1440 640" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-0 hidden size-full md:block">
          {[[80, 560, 3, 0.25], [150, 520, 3, 0.35], [220, 486, 3.5, 0.45], [290, 458, 3.5, 0.55], [355, 438, 4, 0.7]].map(([cx2, cy, r, o]) => (
            <circle key={cx2} cx={cx2} cy={cy} r={r} fill="#1ADE84" opacity={o} />
          ))}
          <path d="M 1050 300 C 1150 250, 1240 230, 1340 236" fill="none" stroke="#1ADE84" strokeWidth="2" strokeDasharray="6 8" opacity="0.9" />
          <circle cx="1340" cy="236" r="6" fill="none" stroke="#1ADE84" strokeWidth="2" />
        </svg>
        <div aria-hidden="true" className="absolute left-1/4 top-1/3 h-1/3 w-[55%] border border-accent/55">
          <span className="absolute -left-0.5 -top-0.5 size-[18px] border-l-2 border-t-2 border-accent" />
          <span className="absolute -right-0.5 -top-0.5 size-[18px] border-r-2 border-t-2 border-accent" />
          <span className="absolute -bottom-0.5 -left-0.5 size-[18px] border-b-2 border-l-2 border-accent" />
          <span className="absolute -bottom-0.5 -right-0.5 size-[18px] border-b-2 border-r-2 border-accent" />
          <div className="absolute -left-0.5 bottom-[calc(100%+10px)] flex flex-wrap gap-2 text-[11px] sm:text-[12px]">
            <span className="flex items-center gap-1.5 rounded bg-accent px-2 py-1 font-medium text-ink-800"><span className="size-1.5 rounded-full bg-ink-800" />{t("hero.det")}</span>
            <span className="hidden rounded border border-ink-line-2 bg-ink-950/85 px-2 py-1 text-white sm:inline">{t("hero.conf")}</span>
            <span className="hidden rounded border border-ink-line-2 bg-ink-950/85 px-2 py-1 text-white sm:inline">{t("hero.track")}</span>
          </div>
        </div>
        <div aria-hidden="true" className="absolute bottom-5 right-5 hidden flex-col items-end gap-2 text-[12px] sm:flex">
          <span className="rounded border border-ink-line-2 bg-ink-950/85 px-2.5 py-1 text-white">{t("hero.model")}</span>
          <span className="rounded border border-ink-line-2 bg-ink-950/85 px-2.5 py-1 text-grey-300">{t("hero.running")}</span>
        </div>
      </HeroTitleBand>

      <section className="border-t border-ink-line bg-ink-950 text-white">
        <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:gap-10">
          <Image src="/v2/img/cdds.svg" alt="CDDS" width={110} height={28} className="h-7 w-auto invert" />
          <p className="text-[15px] text-grey-300">{t("cdds")}</p>
        </Container>
      </section>

      <Section tone="black" spacing="md" containerClassName="flex flex-col gap-14">
        <SectionHeader tone="dark" title={t("build.title")} lede={t("build.lede")} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[320px_320px_auto]">
          <Tile src="/v2/img/d_aerial.webp" alt={t("build.aerial.alt")} title={t("build.aerial.title")} text={t("build.aerial.text")} className="md:col-span-2 lg:row-span-2" sizes="(min-width:1024px) 620px, 100vw">
            <Zone x={55} y={40} w={40} h={36} label={t("build.aerial.z1")} />
            <Zone x={30} y={8} w={40} h={22} label={t("build.aerial.z2")} />
          </Tile>
          <Tile src="/v2/img/d_port.webp" alt={t("build.port.alt")} title={t("build.port.title")} text={t("build.port.text")} sizes="(min-width:1024px) 300px, 100vw">
            <Zone x={26} y={24} w={38} h={22} label={t("build.port.z1")} />
          </Tile>
          <Tile src="/v2/img/d_fence.webp" alt={t("build.fence.alt")} title={t("build.fence.title")} text={t("build.fence.text")} sizes="(min-width:1024px) 300px, 100vw">
            <Zone x={4} y={12} w={50} h={24} label={t("build.fence.z1")} />
          </Tile>
          <Tile src="/v2/img/d_vehicle.webp" alt={t("build.vehicle.alt")} title={t("build.vehicle.title")} text={t("build.vehicle.text")} className="md:col-span-2" sizes="(min-width:1024px) 620px, 100vw">
            <Point x={53} y={50} label={t("build.vehicle.p1")} />
            <Point x={70} y={18} label={t("build.vehicle.p2")} flip />
            <Point x={30} y={44} label={t("build.vehicle.p3")} flip />
          </Tile>
          <div className="flex flex-col gap-2 rounded-[10px] bg-accent px-7 py-6 text-ink-800 md:col-span-2 md:flex-row md:items-center md:gap-10 lg:col-span-4">
            <span className="shrink-0 text-[20px] font-semibold">{t("build.drone.title")}</span>
            <span className="text-[15px]">{t("build.drone.text")}</span>
          </div>
        </div>
      </Section>

      <Section tone="darker" spacing="md" border containerClassName="flex flex-col gap-14">
        <SectionHeader tone="dark" title={t("loop.title")} lede={t("loop.lede")} />
        <div className="overflow-x-auto rounded-[12px] border border-ink-line bg-ink-900 p-6 md:p-10">
          <LoopDiagram l={diagram} aria={t("loop.aria")} />
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {(["f1", "f2", "f3"] as const).map((k) => (
            <div key={k} className="flex flex-col gap-2.5 border-t border-[#333333] pt-5">
              <span className="text-[17px] font-semibold text-white">{t(`loop.${k}.title`)}</span>
              <p className="text-[15px] leading-[1.6] text-grey-400">{t(`loop.${k}.text`)}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="light" spacing="none" containerClassName="grid grid-cols-1 items-center gap-12 py-20 md:py-32 lg:grid-cols-[1fr_1.35fr] lg:gap-[72px]">
        <div className="flex flex-col gap-6">
          <h2 className="text-[36px] font-semibold leading-[1.1] tracking-tight text-ink-800 md:text-[48px]">{t("rare.title")}</h2>
          <p className="text-[17px] leading-[1.6] text-grey-600">{t("rare.lede")}</p>
          <div className="mt-4 flex flex-col gap-7">
            {(["s1", "s2", "s3"] as const).map((k, i) => (
              <div key={k} className="flex gap-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-paper-line text-[13px] font-medium text-ink-800">{i + 1}</span>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[17px] font-semibold text-ink-800">{t(`rare.${k}.title`)}</span>
                  <p className="text-[15px] leading-[1.6] text-grey-600">{t(`rare.${k}.text`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col">
          <Image src="/v2/img/p_umap.webp" alt={t("rare.umapAlt")} width={1400} height={875} sizes="(min-width:1024px) 700px, 100vw" className="h-auto w-full rounded-[8px] border border-paper-line" />
          <Image src="/v2/img/p_studio.webp" alt={t("rare.studioAlt")} width={1400} height={875} sizes="(min-width:1024px) 500px, 72vw" className="-mt-16 h-auto w-[72%] self-end rounded-[8px] border border-paper-line shadow-[0_24px_60px_rgba(0,0,0,0.18)] md:-mt-[120px]" />
        </div>
      </Section>

      <Section tone="lightAlt" spacing="none" containerClassName="grid grid-cols-1 items-center gap-12 py-20 md:py-32 lg:grid-cols-[1.2fr_1fr] lg:gap-[72px]">
        <div className="rounded-[12px] border border-paper-line bg-white p-6 shadow-[0_24px_60px_rgba(0,0,0,0.08)] md:p-8">
          <div className="mb-4 flex items-center justify-between gap-4">
            <span className="text-[16px] font-semibold text-ink-800">{t("record.head")}</span>
            <span className="rounded border border-accent/50 bg-accent/10 px-2.5 py-1 text-[12px] font-medium text-[#0b7a47]">{t("record.status")}</span>
          </div>
          {rows.map((r) => (
            <div key={r.label} className="grid grid-cols-1 gap-1 border-t border-paper-line py-4 sm:grid-cols-[150px_1fr] sm:gap-4">
              <span className="text-[14px] text-grey-500">{r.label}</span>
              <span className="text-[15px] font-medium text-ink-800">{r.value}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-6">
          <h2 className="text-[36px] font-semibold leading-[1.1] tracking-tight text-ink-800 md:text-[48px]">{t("record.title")}</h2>
          <p className="text-[17px] leading-[1.6] text-grey-600">{t("record.lede")}</p>
        </div>
      </Section>

      <Section tone="dark" spacing="md" containerClassName="flex flex-col gap-12">
        <h2 className="text-[36px] font-semibold leading-[1.1] tracking-tight text-white md:text-[48px]">{t("principles.title")}</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title} className="flex flex-col gap-3 rounded-[10px] border border-ink-line bg-ink-900 p-7">
              <span className="text-[20px] font-semibold text-white">{p.title}</span>
              <p className="text-[15px] leading-[1.6] text-grey-400">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      <CtaBand layout="split" title={t("cta.title")} lede={t("cta.lede")} actions={actions("closing_cta")} />
    </>
  );
}
