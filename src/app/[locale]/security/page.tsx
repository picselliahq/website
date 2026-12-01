import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ButtonLink, Container, CtaBand, Eyebrow, FaqSection, Section, cx } from "@/components/v2";
import DeployDiagram from "@/components/v2/pages/security/DeployDiagram";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_security.meta" });
  const canonical = localizedUrl("/security", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/security") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

type Row = { label: string; value: string };
type Item = { title: string; body: string };

export default async function SecurityPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("v2_security");
  const tc = await getTranslations("v2_common");
  const facts = t.raw("hero.facts") as Item[];
  const groups = t.raw("groups") as { title: string; rows: Row[] }[];
  const deploys = t.raw("deploy.items") as Item[];
  const d = t.raw("deploy.d") as Parameters<typeof DeployDiagram>[0]["l"];
  const faqs = t.raw("faq.items") as { question: string; answer: string }[];
  const r = (k: string) => t(`roles.${k}`);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: t("breadcrumb"), url: "/security" }], locale)} />
      <JsonLd data={webPageJsonLd("/security", "2026-12-01", locale)} />

      <section className="bg-paper-100 pt-nav text-ink-800">
        <Container className="pb-16 pt-12 md:pb-20 md:pt-20">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start lg:gap-16">
            <div>
              <Eyebrow size="sm">{t("hero.eyebrow")}</Eyebrow>
              <h1 className="mt-4 text-[40px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[56px] lg:text-[80px]">
                {t("hero.title")}
              </h1>
            </div>
            <div className="lg:pt-8">
              <p className="text-[17px] leading-[1.6] text-grey-600">{t("hero.lede")}</p>
              <div className="mt-6">
                <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: "security", section: "hero" }}>
                  {t("hero.cta")}
                </ButtonLink>
              </div>
            </div>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 border-t-2 border-ink-800 pt-8 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.title} className="flex flex-col gap-2">
                <span className="text-[26px] font-medium tracking-[-0.02em] md:text-[30px]">{f.title}</span>
                <span className="text-[13px] text-grey-600">{f.body}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Section tone="light" containerClassName="flex flex-col gap-20 text-ink-800">
        {groups.map((g) => (
          <div key={g.title} className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-12">
            <h2 className="text-[26px] font-medium tracking-[-0.01em] md:text-[30px]">{g.title}</h2>
            <dl className="border-t border-paper-line">
              {g.rows.map((row) => (
                <div key={row.label} className="grid gap-2 border-b border-paper-line py-4 sm:grid-cols-[1fr_2fr] sm:gap-6">
                  <dt className="text-[15px] font-medium">{row.label}</dt>
                  <dd className="text-[15px] leading-[1.6] text-grey-600">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </Section>

      <Section tone="darker" containerClassName="flex flex-col gap-12 text-white">
        <div className="max-w-[780px]">
          <h2 className="text-[36px] font-medium tracking-[-0.02em] md:text-[56px]">{r("title")}</h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-grey-300">{r("lede")}</p>
        </div>
        <div className="overflow-x-auto">
          <svg viewBox="0 0 1200 300" width="100%" role="img" aria-label={r("aria")} className="block min-w-[900px]">
            <rect x={2} y={2} width={1196} height={296} rx={10} className="fill-none stroke-ink-line-2" />
            <text x={28} y={40} className="fill-grey-400 text-[15px]">{r("org")}</text>
            <text x={28} y={66} className="fill-white text-[18px] font-semibold">{r("orgRoles")}</text>
            <rect x={330} y={30} width={840} height={240} rx={8} className="fill-ink-850 stroke-ink-line-2" />
            <text x={356} y={66} className="fill-grey-400 text-[15px]">{r("ws")}</text>
            <text x={356} y={92} className="fill-white text-[18px] font-semibold">{r("wsRoles")}</text>
            <rect x={690} y={58} width={452} height={184} rx={8} className="fill-accent/5 stroke-accent stroke-[1.5]" />
            <text x={716} y={94} className="fill-grey-400 text-[15px]">{r("proj")}</text>
            <text x={716} y={120} className="fill-white text-[18px] font-semibold">{r("projRoles")}</text>
            {[
              { x: 716, a: r("ext"), b: r("extSees") },
              { x: 926, a: r("ds"), b: r("dsSees") },
            ].map((c) => (
              <g key={c.x}>
                <rect x={c.x} y={150} width={190} height={64} rx={6} className="fill-ink-800 stroke-ink-line-2" />
                <text x={c.x + 16} y={176} className="fill-grey-400 text-[13px]">{c.a}</text>
                <text x={c.x + 16} y={198} className="fill-white text-[14px] font-medium">{c.b}</text>
              </g>
            ))}
            <rect x={28} y={190} width={270} height={64} rx={6} className="fill-ink-800 stroke-ink-line-2" />
            <text x={44} y={216} className="fill-grey-400 text-[13px]">{r("admin")}</text>
            <text x={44} y={238} className="fill-white text-[14px] font-medium">{r("adminSees")}</text>
          </svg>
        </div>
      </Section>

      <Section tone="lightAlt" containerClassName="flex flex-col gap-12 text-ink-800">
        <h2 className="max-w-[820px] text-[36px] font-medium leading-[1.1] tracking-[-0.02em] md:text-[56px]">{t("deploy.title")}</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {deploys.map((item, i) => (
            <div key={item.title} className={cx("flex flex-col gap-3 border-t-2 pt-8", i === 0 ? "border-accent" : "border-ink-800")}>
              <div className="rounded-[6px] border border-paper-line bg-white p-2">
                <DeployDiagram kind={i as 0 | 1 | 2 | 3} l={d} />
              </div>
              <span className="mt-2 text-[26px] font-medium tracking-[-0.01em]">{item.title}</span>
              <span className="text-[15px] leading-[1.6] text-grey-600">{item.body}</span>
            </div>
          ))}
        </div>
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      <CtaBand
        layout="split"
        tone="darker"
        title={t("cta.title")}
        lede={t("cta.lede")}
        actions={
          <ButtonLink size="lg" href="/contact" track={{ event: "cta_talk_to_engineer", page: "security", section: "cta" }}>
            {tc("cta.talk")}
          </ButtonLink>
        }
      />
    </>
  );
}
