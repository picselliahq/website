import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd, breadcrumbJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { getCalLink } from "@/lib/cal";
import { ArrowIcon, Container, Section, SmartLink } from "@/components/v2";
import BookingCard, { type BookingCardCopy } from "@/components/v2/pages/book/BookingCard";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "demo.metadata" });
  const canonical = localizedUrl("/demo", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical,
      languages: localizedAlternates("/demo"),
    },
    openGraph: {
      title: t("ogTitle"),
      description: t("ogDescription"),
      url: canonical,
    },
  };
}

type Step = { time: string; title: string; body: string };
type Person = { name: string; role: string; alt: string; img: string };

export default async function DemoPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_book" });

  const points = t.raw("hero.points") as string[];
  const card = t.raw("card") as BookingCardCopy;
  const steps = t.raw("steps.items") as Step[];
  const people = t.raw("team.people") as Person[];
  const useful = t.raw("team.useful") as string[];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Request a Demo", url: "/demo" }], locale)} />

      <section className="border-b border-paper-line bg-paper-200 pt-nav text-ink-800">
        <Container className="grid grid-cols-1 items-center gap-12 pb-20 pt-12 lg:grid-cols-[1fr_1.1fr] lg:gap-[72px] lg:pb-28 lg:pt-[72px]">
          <div className="flex flex-col gap-7">
            <h1 className="text-[44px] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-[64px] xl:text-[84px]">{t("hero.title")}</h1>
            <p className="text-[17px] leading-[1.6] text-grey-600 sm:text-[19px]">{t("hero.lede")}</p>
            <ul className="flex flex-col gap-3 pt-2">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-base">
                  <span aria-hidden="true" className="inline-flex size-[22px] shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-bold text-ink-900">✓</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <BookingCard copy={card} calLink={getCalLink(locale)} />
        </Container>
      </section>

      <Section tone="light" spacing="lg" containerClassName="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-[72px]">
        <div className="flex flex-col gap-5">
          <h2 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[48px]">{t("steps.title")}</h2>
          <p className="text-lg leading-[1.6] text-grey-600">{t("steps.lede")}</p>
        </div>
        <ol className="border-b border-grey-300">
          {steps.map((s) => (
            <li key={s.time} className="grid grid-cols-1 gap-2 border-t border-grey-300 py-7 sm:grid-cols-[110px_1fr] sm:gap-6">
              <span className="text-[28px] font-semibold tracking-[-0.02em] text-grey-400">{s.time}</span>
              <div className="flex flex-col gap-1.5">
                <span className="text-[22px] font-semibold">{s.title}</span>
                <p className="text-[17px] leading-[1.6] text-grey-600">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="darker" spacing="lg" containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-[72px]">
        <div className="flex flex-col gap-8">
          <h2 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[44px]">{t("team.title")}</h2>
          <p className="text-lg leading-[1.6] text-grey-300">{t("team.lede")}</p>
          <div className="flex flex-col gap-6 pt-2">
            {people.map((p) => (
              <div key={p.name} className="flex items-center gap-5">
                <Image src={p.img} alt={p.alt} width={96} height={96} className="size-24 rounded-full object-cover grayscale" />
                <div className="flex flex-col gap-1">
                  <span className="text-xl font-semibold">{p.name}</span>
                  <span className="text-[15px] text-grey-400">{p.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6 self-start rounded-xl border border-ink-line p-6 sm:p-10">
          <h3 className="text-[28px] font-semibold leading-[1.08] tracking-[-0.02em]">{t("team.usefulTitle")}</h3>
          <ul className="flex list-disc flex-col gap-3 pl-5">
            {useful.map((u) => (
              <li key={u} className="text-[17px] leading-[1.5] text-grey-300">{u}</li>
            ))}
          </ul>
          <SmartLink href="/contact" className="inline-flex items-center gap-2 text-base font-semibold text-accent hover:underline">
            {t("team.write")}
            <ArrowIcon />
          </SmartLink>
        </div>
      </Section>
    </>
  );
}
