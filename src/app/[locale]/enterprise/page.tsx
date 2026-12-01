import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ButtonLink, Container, FaqSection, Section, cx } from "@/components/v2";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "engage";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "enterprise.metadata" });
  const canonical = localizedUrl("/enterprise", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/enterprise") },
    openGraph: { title: t("ogTitle"), description: t("ogDescription"), url: canonical },
  };
}

type Step = { title: string; text: string };
type Person = { name: string; role: string; alt: string };

const KEEP_ICONS = [
  { src: "/v2/img/img-38.webp", w: 41, h: 44 },
  { src: "/v2/img/img-10.webp", w: 46, h: 44 },
  { src: "/v2/img/img-32.webp", w: 46, h: 44 },
  { src: "/v2/img/img-21.webp", w: 50, h: 44 },
];
const PORTRAITS = ["/v2/img/portrait-of-thibaut-lucas.webp", "/v2/img/portrait-of-pierre-nicolas-tiffreau.webp"];

function StepTrack({ label, steps, color }: { label: string; steps: Step[]; color: "accent" | "use" }) {
  return (
    <div className="flex flex-col gap-6 border-t border-paper-line py-10 md:flex-row md:gap-8">
      <div className="flex flex-col gap-2.5 md:w-[220px] md:flex-none">
        <span aria-hidden="true" className={cx("size-2.5", color === "accent" ? "bg-accent" : "bg-use")} />
        <span className="text-[22px] font-semibold">{label}</span>
      </div>
      <ol className="m-0 flex min-w-0 flex-1 list-none flex-wrap gap-3 p-0">
        {steps.map((s, i) => (
          <li
            key={s.title}
            className={cx(
              "flex min-w-0 flex-[1_1_180px] flex-col gap-1.5 border-t-2 pt-4 pr-4",
              color === "accent" ? "border-accent" : "border-use",
            )}
          >
            <span className="text-xs text-grey-600">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-xl font-semibold">{s.title}</span>
            <span className="text-[15px] leading-[1.55] text-grey-600">{s.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function CriteriaList({ label, items, yesNo, color }: { label: string; items: string[]; yesNo: string; color: "accent" | "use" }) {
  return (
    <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-2">
      <span className={cx("text-sm", color === "accent" ? "text-accent" : "text-use")}>{label}</span>
      <ul className="m-0 list-none border-b border-[#333333] p-0">
        {items.map((c) => (
          <li key={c} className="flex items-start gap-3.5 border-t border-[#333333] py-3.5 text-base text-paper">
            <span className="flex-none rounded-[3px] border border-ink-line-2 px-1.5 py-0.5 text-[11px] text-grey-400">{yesNo}</span>
            <span>{c}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SquareList({ items }: { items: string[] }) {
  return (
    <ul className="m-0 list-none border-b border-grey-300 p-0">
      {items.map((i) => (
        <li key={i} className="flex gap-4 border-t border-grey-300 py-[18px] text-[17px] leading-normal">
          <span aria-hidden="true" className="mt-2 size-2 flex-none border-[1.5px] border-ink-800" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function EnterprisePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_engage" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });

  const docItems = t.raw("doc.items") as string[];
  const keepItems = t.raw("keep.items") as string[];
  const people = t.raw("who.people") as Person[];
  const after = t.raw("after.items") as Step[];
  const security = t.raw("security.items") as string[];
  const faqs = t.raw("faq.items") as { question: string; answer: string }[];
  const h2 = "m-0 font-semibold leading-[1.05] tracking-[-0.025em]";

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "How we engage", url: "/enterprise" }], locale)} />
      <JsonLd data={webPageJsonLd("/enterprise", PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="bg-ink-800 pt-nav text-paper">
        <Container className="flex flex-col gap-10 pt-16 pb-14 md:pt-24 lg:flex-row lg:items-end lg:gap-16">
          <div className="flex min-w-0 flex-col gap-6 lg:flex-[1.4_1_600px]">
            <p className="m-0 text-sm text-accent">{t("hero.eyebrow")}</p>
            <h1 className="m-0 text-[48px] font-semibold leading-[0.95] tracking-[-0.04em] md:text-[72px] lg:text-[100px]">
              {t("hero.title")}
            </h1>
          </div>
          <div className="flex min-w-0 flex-col gap-6 lg:flex-[1_1_360px]">
            <p className="m-0 text-[17px] leading-[1.55] text-grey-300 md:text-[19px]">{t("hero.lede")}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "hero" }}>
                {tc("cta.talk")}
              </ButtonLink>
              <ButtonLink href="/pricing" variant="secondary" theme="dark">
                {t("hero.pricing")}
              </ButtonLink>
            </div>
          </div>
        </Container>
        <div aria-hidden="true" className="relative h-[260px] overflow-hidden border-t border-ink-line md:h-[420px]">
          <Image src="/v2/img/img-5.svg" alt="" fill unoptimized priority className="object-cover object-[center_52%]" sizes="100vw" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#171717_0%,rgba(23,23,23,0)_35%)]" />
        </div>
      </section>

      {/* How a project runs */}
      <Section spacing="lg" containerClassName="flex flex-col gap-12">
        <h2 className={cx(h2, "text-[34px] md:text-[48px]")}>{t("runs.title")}</h2>
        <div>
          <StepTrack label={t("runs.platform")} steps={t.raw("runs.platformSteps") as Step[]} color="accent" />
          <StepTrack label={t("runs.use")} steps={t.raw("runs.useSteps") as Step[]} color="use" />
        </div>
      </Section>

      {/* Pilot document */}
      <Section tone="dark" spacing="lg" containerClassName="flex flex-col gap-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          <div className="flex min-w-0 flex-col gap-5 lg:flex-[1_1_420px]">
            <h2 className={cx(h2, "text-[36px] md:text-[52px]")}>{t("doc.title")}</h2>
            <p className="m-0 text-[17px] leading-[1.6] text-grey-300 md:text-[19px]">{t("doc.lede")}</p>
          </div>
          <div className="min-w-0 bg-paper text-ink-800 shadow-[0_40px_100px_rgba(0,0,0,0.5)] lg:flex-[1_1_460px]">
            <div className="flex items-center justify-between gap-4 px-6 py-5">
              <span className="text-lg font-semibold">{t("doc.cardTitle")}</span>
              <span className="text-[11px] tracking-[0.08em] text-grey-600">{t("doc.cardTag")}</span>
            </div>
            <ol className="m-0 list-none p-0">
              {docItems.map((item, i) => {
                const key = i === 4 || i === 6;
                return (
                  <li key={item} className={cx("flex items-center gap-4 border-t border-paper-line px-6 py-4", i === 6 && "bg-paper-100")}>
                    <span className="text-xs text-grey-600">{String(i + 1).padStart(2, "0")}</span>
                    <span className={cx("flex-1 text-base", key ? "font-semibold" : "font-medium")}>{item}</span>
                    {key && <span aria-hidden="true" className="size-2.5 bg-accent" />}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <h3 className="m-0 text-[28px] font-semibold tracking-[-0.015em]">{t("doc.criteriaTitle")}</h3>
          <div className="flex flex-wrap gap-12">
            <CriteriaList label={t("runs.platform")} items={t.raw("doc.platformCriteria") as string[]} yesNo={t("doc.yesNo")} color="accent" />
            <CriteriaList label={t("runs.use")} items={t.raw("doc.useCriteria") as string[]} yesNo={t("doc.yesNo")} color="use" />
          </div>
          <p className="m-0 mt-2 flex items-start gap-3 text-[17px] leading-[1.6] text-grey-300">
            <span aria-hidden="true" className="mt-2 size-2.5 flex-none rounded-full bg-accent" />
            {t("doc.note")}
          </p>
        </div>
      </Section>

      {/* What you keep */}
      <Section spacing="lg" containerClassName="flex flex-col gap-12">
        <h2 className={cx(h2, "text-[34px] md:text-[48px]")}>{t("keep.title")}</h2>
        <div className="flex flex-wrap border-t border-l border-paper-line">
          <div className="flex flex-[2_1_520px] items-center gap-5 bg-ink-800 p-8 text-paper">
            <Image src="/v2/img/img-37.webp" alt="" width={58} height={56} className="h-14 w-[58px] flex-none object-contain" />
            <span className="text-[22px] font-semibold tracking-[-0.015em] md:text-[28px]">{t("keep.model")}</span>
          </div>
          {keepItems.map((item, i) => (
            <div key={item} className="flex flex-[1_1_260px] flex-col gap-4 border-r border-b border-paper-line p-8">
              <Image src={KEEP_ICONS[i].src} alt="" width={KEEP_ICONS[i].w} height={KEEP_ICONS[i].h} className="h-11 w-auto flex-none object-contain" />
              <span className="text-lg leading-[1.45] font-medium">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section tone="lightAlt" spacing="lg" containerClassName="flex flex-col gap-16 lg:flex-row">
        <div className="flex min-w-0 flex-col gap-6 lg:flex-1">
          <h2 className="m-0 text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[40px]">{t("ask.title")}</h2>
          <SquareList items={t.raw("ask.items") as string[]} />
        </div>
        <div className="flex min-w-0 flex-col gap-6 lg:flex-1">
          <h2 className="m-0 text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[40px]">{t("who.title")}</h2>
          <div className="flex gap-4">
            {people.map((p, i) => (
              <figure key={p.name} className="m-0 flex flex-1 flex-col gap-2">
                <Image src={PORTRAITS[i]} alt={p.alt} width={320} height={400} sizes="(min-width:1024px) 300px, 45vw" className="aspect-[4/5] w-full rounded-[6px] object-cover grayscale" />
                <figcaption className="text-sm text-grey-600">
                  <strong className="font-semibold text-ink-800">{p.name}</strong>
                  <br />
                  {p.role}
                </figcaption>
              </figure>
            ))}
          </div>
          <SquareList items={t.raw("who.items") as string[]} />
        </div>
      </Section>

      {/* After go-live */}
      <Section spacing="lg" containerClassName="flex flex-col gap-12">
        <h2 className={cx(h2, "text-[34px] md:text-[48px]")}>{t("after.title")}</h2>
        <ol className="m-0 flex list-none flex-wrap p-0">
          {after.map((s, i) => (
            <li key={s.title} className="relative flex min-w-0 flex-[1_1_260px] flex-col gap-2 border-t border-grey-300 pt-7 pr-8 pb-8">
              <span aria-hidden="true" className={cx("absolute top-[-6px] left-0 size-[11px] rounded-full", i === 2 ? "bg-accent" : "bg-ink-800")} />
              <span className="text-[22px] font-semibold">{s.title}</span>
              <span className="text-base leading-[1.55] text-grey-600">{s.text}</span>
            </li>
          ))}
        </ol>
      </Section>

      {/* Security and procurement */}
      <Section spacing="lg" containerClassName="flex flex-col gap-12 lg:flex-row lg:gap-20">
        <div className="flex min-w-0 flex-col gap-6 lg:flex-[1_1_380px]">
          <h2 className={cx(h2, "text-[34px] md:text-[48px]")}>{t("security.title")}</h2>
          <ButtonLink href="/pricing" variant="secondary" size="sm" arrow className="self-start">
            {t("security.pricing")}
          </ButtonLink>
        </div>
        <ul className="m-0 min-w-0 list-none border-b border-paper-line p-0 lg:flex-[1.3_1_480px]">
          {security.map((s) => (
            <li key={s} className="flex items-start gap-4 border-t border-paper-line py-[22px] text-[17px] leading-normal">
              <span className="inline-flex size-7 flex-none items-center justify-center rounded-full bg-ink-800 text-paper">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7.5l2.5 2.5L11 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ul>
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-ink-800 text-paper">
        <Image
          src="/v2/img/img-31.webp"
          alt=""
          width={1100}
          height={1100}
          sizes="680px"
          className="absolute top-1/2 left-1/2 h-auto w-[480px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-90 md:w-[680px]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,23,23,0.25)_0%,rgba(23,23,23,0.35)_60%,rgba(23,23,23,0.8)_100%)]" />
        <Container className="relative flex flex-col items-center gap-8 py-28 text-center md:py-[184px]">
          <h2 className="m-0 max-w-[900px] text-[40px] font-semibold leading-[1.02] tracking-[-0.03em] md:text-[68px]">{t("cta.title")}</h2>
          <ButtonLink href="/contact" size="lg" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "cta" }}>
            {tc("cta.talk")}
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
