import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ArrowIcon, ButtonLink, Container, Eyebrow, Section, SectionHeader, SmartLink } from "@/components/v2";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "developers";
const DOCS = "https://documentation.picsellia.com";

const RESOURCES = [
  { href: `${DOCS}/docs/welcome`, img: "/v2/img/img-38.webp", w: 37 },
  { href: `${DOCS}/reference`, img: "/v2/img/img-32.webp", w: 40 },
  { href: `${DOCS}/docs/tutorial-connect-storage`, img: "/v2/img/img-8.webp", w: 31 },
  { href: `${DOCS}/docs/integrate-picsellia-into-your-training-scripts`, img: "/v2/img/img-21.webp", w: 40 },
  { href: `${DOCS}/docs/create-your-own-processings`, img: "/v2/img/img-37.webp", w: 41 },
  { href: `${DOCS}/docs/what-is-a-webhook`, img: "/v2/img/img-19.webp", w: 46 },
];

const GUIDES = [
  { href: `${DOCS}/docs/tutorial-connect-storage`, img: "/v2/img/p_datalake.webp" },
  { href: `${DOCS}/docs/integrate-picsellia-into-your-training-scripts`, img: "/v2/img/p_loss.webp" },
  { href: `${DOCS}/docs/migrate-your-models-to-picsellia`, img: "/v2/img/p_deploy.webp" },
  { href: `${DOCS}/docs/monitoring-an-external-model`, img: "/v2/img/p_ks.webp" },
  { href: `${DOCS}/docs/evaluate-your-model-performances`, img: "/v2/img/p_eval.webp" },
  { href: `${DOCS}/docs/use-mlflow-with-picsellia`, img: "/v2/img/p_metrics.webp" },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_developers.metadata" });
  const canonical = localizedUrl("/developers", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/developers") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

function Str({ children }: { children: string }) {
  return <span className="text-accent">{children}</span>;
}

function CodeBlock({ file, lang }: { file: string; lang: string }) {
  return (
    <div className="overflow-hidden rounded-[10px] border border-ink-line bg-ink-900">
      <div className="flex justify-between border-b border-ink-line px-5 py-3 text-[13px] text-grey-400">
        <span>{file}</span>
        <span>{lang}</span>
      </div>
      <pre className="overflow-x-auto px-5 py-8 font-mono text-[13px] leading-[2] text-paper md:text-[15px]">
        <code>
          <span className="text-grey-500"># Python 3.8+</span>
          {"\npip install picsellia\n\nfrom picsellia import Client\n\nclient = Client(api_token="}
          <Str>&quot;YOUR_TOKEN&quot;</Str>
          {", organization_name="}
          <Str>&quot;your-org&quot;</Str>
          {")\ndatalake = client.get_datalake()\ndatalake.upload_data(filepaths=["}
          <Str>&quot;line3/part_0001.jpg&quot;</Str>
          {"], tags=["}
          <Str>&quot;line-3&quot;</Str>
          {"])"}
        </code>
      </pre>
    </div>
  );
}

export default async function DevelopersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_developers" });
  const resources = t.raw("resources.items") as { title: string; body: string }[];
  const guides = t.raw("guides.items") as string[];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: t("breadcrumb"), url: "/developers" }], locale)} />
      <JsonLd data={webPageJsonLd("/developers", PAGE_LAST_UPDATED, locale)} />

      <section className="bg-ink-900 pt-nav text-paper">
        <Container className="pb-20 pt-12 md:pb-32 md:pt-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
            <div>
              <Eyebrow color="mutedDark" size="sm">{t("hero.eyebrow")}</Eyebrow>
              <h1 className="mt-4 max-w-[560px] text-[44px] font-semibold leading-[0.97] tracking-[-0.04em] md:text-[64px] lg:text-[88px]">
                {t("hero.title")}
              </h1>
            </div>
            <div className="lg:pl-12">
              <p className="text-[17px] leading-[1.6] text-grey-300 md:text-[18px]">{t("hero.lede")}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={DOCS}>{t("hero.docs")}</ButtonLink>
                <ButtonLink href="/trial" variant="secondary" theme="dark">{t("hero.free")}</ButtonLink>
              </div>
            </div>
          </div>
          <div className="mt-14">
            <CodeBlock file={t("hero.file")} lang={t("hero.lang")} />
          </div>
        </Container>
      </section>

      <Section tone="light" spacing="lg">
        <h2 className="text-[32px] font-semibold leading-[1.05] tracking-[-0.025em] text-ink-800 md:text-[52px]">{t("resources.title")}</h2>
        <div className="mt-8 grid gap-x-16 md:grid-cols-2">
          {RESOURCES.map((r, i) => (
            <SmartLink
              key={r.href}
              href={r.href}
              className="group flex items-center gap-4 border-t border-paper-line py-6 text-ink-800 last:border-b md:[&:nth-last-child(2)]:border-b"
            >
              <Image src={r.img} alt="" aria-hidden="true" width={r.w} height={40} className="h-10 w-auto shrink-0" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-[20px] font-medium">{resources[i].title}</span>
                <span className="text-[15px] text-grey-600">{resources[i].body}</span>
              </span>
              <ArrowIcon className="shrink-0 motion-safe:transition-transform group-hover:translate-x-1" />
            </SmartLink>
          ))}
        </div>
      </Section>

      <Section tone="lightAlt" spacing="lg">
        <SectionHeader title={t("guides.title")} lede={t("guides.lede")} size="lg" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g, i) => (
            <SmartLink
              key={g.img}
              href={g.href}
              className="pcs-card group flex flex-col overflow-hidden rounded-[4px] border border-paper-line bg-paper text-ink-800"
            >
              <span className="relative block aspect-[2/1] overflow-hidden bg-ink-900">
                <Image src={g.img} alt="" fill className="object-cover object-top" sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" />
              </span>
              <span className="flex flex-1 flex-col justify-between gap-6 p-6">
                <span className="text-[19px] font-medium leading-[1.35]">{guides[i]}</span>
                <span className="flex items-center gap-2 text-[14px] text-grey-600">
                  {t("guides.read")} <ArrowIcon />
                </span>
              </span>
            </SmartLink>
          ))}
        </div>
      </Section>

      <Section tone="darker" spacing="lg">
        <div className="grid gap-10 text-paper lg:grid-cols-[1fr_2fr] lg:items-center lg:gap-16">
          <div className="flex flex-col">
            <span className="text-[72px] font-semibold leading-none tracking-[-0.04em] md:text-[112px]">{t("free.stat")}</span>
            <span className="mt-2 text-[17px] text-grey-300">{t("free.statLabel")}</span>
          </div>
          <div>
            <h3 className="text-[28px] font-semibold tracking-[-0.02em] md:text-[40px]">{t("free.title")}</h3>
            <p className="mt-4 max-w-[760px] text-[17px] leading-[1.6] text-grey-300">{t("free.lede")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink
                href="https://app.picsellia.com/signup"
                track={{ event: "free_tier_started", page: PAGE, section: "free" }}
              >
                {t("free.start")}
              </ButtonLink>
              <ButtonLink href="/trial" variant="secondary" theme="dark">{t("free.included")}</ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
