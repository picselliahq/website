import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ButtonLink, Container, Section, SmartLink } from "@/components/v2";
import LineageDiagram, { type LineageDiagramProps } from "@/components/v2/pages/data-model/LineageDiagram";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "data-model";
const PATH = "/data-model";

type Step = { kicker: string; title: string; body: string; id: boolean; accent: boolean };
type Query = { q: string; path: string[] };
type Item = { title: string; body: string };
type Row = { label: string; value: string };
type Faq = { question: string; answer: string };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_data_model.meta" });
  const canonical = localizedUrl(PATH, locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates(PATH) },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

const gridBg =
  "bg-paper-100 bg-[linear-gradient(#E5E7EB_1px,transparent_1px),linear-gradient(90deg,#E5E7EB_1px,transparent_1px)] bg-[size:40px_40px]";

export default async function DataModelPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_data_model" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });

  const diagram = t.raw("diagram") as LineageDiagramProps;
  const steps = t.raw("steps.items") as Step[];
  const queries = t.raw("query.items") as Query[];
  const changes = t.raw("changes.items") as Item[];
  const fields = t.raw("fields.rows") as Row[];
  const faqs = t.raw("faq.items") as Faq[];
  const url = locale === "en" ? PATH : `/${locale}${PATH}`;

  return (
    <>
      <JsonLd data={webPageJsonLd(url, PAGE_LAST_UPDATED, locale)} />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: t("hero.bcPlatform"), url: locale === "en" ? "/product-overview" : `/${locale}/product-overview` },
            { name: t("hero.bcCurrent"), url },
          ],
          locale,
        )}
      />
      <JsonLd data={faqJsonLd(faqs, locale)} />

      {/* Hero */}
      <section className={`${gridBg} border-b border-grey-300 pt-nav text-ink-800`}>
        <Container className="flex flex-col items-center gap-7 pb-20 pt-14 text-center md:pb-28">
          <p className="text-sm text-grey-600">
            <SmartLink href="/product-overview" className="text-grey-600 hover:text-ink-800">
              {t("hero.bcPlatform")}
            </SmartLink>{" "}
            / {t("hero.bcCurrent")}
          </p>
          <p className="mt-2 inline-flex items-center gap-2.5 bg-ink-800 px-3.5 py-2 text-sm text-white">
            <span aria-hidden="true" className="size-2 bg-accent" />
            {t("hero.id")}
          </p>
          <h1 className="max-w-[1080px] text-[44px] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-[64px] lg:text-[88px]">
            {t("hero.title")}
          </h1>
          <p className="max-w-[720px] text-lg leading-[1.55] text-grey-700 md:text-xl">{t("hero.lede")}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "hero" }}>
              {tc("cta.talk")}
            </ButtonLink>
            <ButtonLink href="https://documentation.picsellia.com/docs/glossary" variant="secondary">
              {t("hero.glossary")}
            </ButtonLink>
          </div>
          <div className="mt-12 w-full overflow-x-auto border border-grey-300 bg-white/70 p-5 text-left md:p-8">
            <LineageDiagram {...diagram} />
          </div>
        </Container>
      </section>

      {/* Six steps */}
      <Section tone="dark" spacing="lg">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-20">
          <div className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.03em] text-white md:text-[48px]">
              {t("steps.title")}
            </h2>
            <p className="text-base leading-relaxed text-grey-400">{t("steps.lede")}</p>
          </div>
          <ol className="flex flex-col">
            {steps.map((s, i) => (
              <li key={s.kicker} className="grid grid-cols-[24px_1fr] gap-5">
                <div className="flex flex-col items-center" aria-hidden="true">
                  <span className={`mt-1.5 size-3 shrink-0 ${s.accent ? "bg-accent" : "border-2 border-white bg-ink-800"}`} />
                  {i < steps.length - 1 && <span className="w-px flex-1 bg-ink-line-2" />}
                </div>
                <div className="grid gap-3 pb-12 md:grid-cols-[260px_1fr] md:gap-8">
                  <div className="flex flex-col gap-1">
                    <span className="text-[13px] text-grey-500">{s.kicker}</span>
                    <span className="text-2xl font-medium tracking-[-0.02em] text-white">{s.title}</span>
                    {s.id && <span className="mt-2 text-[13px] text-accent">{t("steps.id")}</span>}
                  </div>
                  <p className="text-base leading-relaxed text-grey-300">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Query */}
      <Section tone="light" spacing="lg" containerClassName="flex flex-col gap-12">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <h2 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[40px]">{t("query.title")}</h2>
          <p className="text-base leading-relaxed text-grey-600">{t("query.lede")}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {queries.map((q) => (
            <div key={q.q} className="overflow-hidden rounded-[6px] border border-ink-line bg-ink-800 text-white">
              <div className="flex gap-1.5 border-b border-ink-line px-4 py-3">
                {[0, 1, 2].map((d) => (
                  <span key={d} aria-hidden="true" className="size-2 rounded-full bg-ink-line-2" />
                ))}
              </div>
              <div className="flex flex-col gap-5 p-6">
                <p className="text-lg leading-snug">
                  <span className="text-accent">&gt; </span>
                  {q.q}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-grey-300">
                  {q.path.map((p, i) => (
                    <span key={p} className="contents">
                      {i > 0 && <span aria-hidden="true" className="text-grey-500">→</span>}
                      <span className="border border-ink-line-2 px-2 py-1">{p}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Changes */}
      <Section tone="light" spacing="lg" border containerClassName="flex flex-col gap-12">
        <h2 className="max-w-[640px] text-[36px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[48px]">
          {t("changes.title")}
        </h2>
        <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {changes.map((c, i) => (
            <div key={c.title} className="flex gap-4 border-t border-ink-800 pt-6">
              <span className="text-[40px] font-medium leading-none text-grey-300">{i + 1}</span>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-medium tracking-[-0.01em]">{c.title}</h3>
                <p className="text-[15px] leading-relaxed text-grey-600">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Fields */}
      <section className={`${gridBg} py-20 md:py-28`}>
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="flex flex-col gap-4">
            <h2 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[40px]">{t("fields.title")}</h2>
            <p className="text-base leading-relaxed text-grey-600">{t("fields.lede")}</p>
          </div>
          <dl className="border border-ink-800 bg-white px-6 py-2">
            {fields.map((f) => (
              <div
                key={f.label}
                className="flex flex-col gap-1 border-b border-paper-line py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <dt className="text-[15px] font-medium">{f.label}</dt>
                <dd className="text-sm text-grey-500 sm:text-right">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* FAQ */}
      <Section tone="light" spacing="lg" containerClassName="flex flex-col gap-12">
        <h2 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[40px]">{t("faq.title")}</h2>
        <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {faqs.map((f) => (
            <div key={f.question} className="flex flex-col gap-3 border-t border-ink-800 pt-6">
              <h3 className="text-[17px] font-semibold leading-snug">{f.question}</h3>
              <p className="text-[15px] leading-relaxed text-grey-600">{f.answer}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section tone="dark" spacing="lg">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-[920px] text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-white md:text-[64px]">
            {t("cta.title")}
          </h2>
          <ButtonLink
            href="/contact"
            size="lg"
            className="self-start md:self-auto"
            track={{ event: "cta_talk_to_engineer", page: PAGE, section: "cta" }}
          >
            {tc("cta.talk")}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
