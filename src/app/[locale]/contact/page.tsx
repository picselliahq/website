import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { JsonLd, breadcrumbJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ALL_LOGOS, ArrowIcon, LogoWall, Section, SmartLink } from "@/components/v2";
import ContactForm from "@/components/v2/pages/contact/ContactForm";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_contact.meta" });
  const canonical = localizedUrl("/contact", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/contact") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

const OTHER_HREFS = ["/trial", "/developers", "/enterprise"];

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ topic?: string | string[] }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { topic } = await searchParams;
  const t = await getTranslations("v2_contact");
  const steps = t.raw("hero.steps") as { title: string; body: string }[];
  const cards = t.raw("other.cards") as { title: string; body: string; cta: string }[];
  // The lead message sent to the sales team stays in English, whatever the page language.
  const te = locale === "en" ? t : await getTranslations({ locale: "en", namespace: "v2_contact" });
  const crm = {
    labels: { product: te("form.product"), hosting: te("form.hosting"), constraints: te("form.constraints") },
    productOptions: te.raw("form.productOptions") as string[],
    hostingOptions: te.raw("form.hostingOptions") as string[],
    constraintOptions: te.raw("form.constraintOptions") as string[],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: t("breadcrumb"), url: "/contact" }], locale)} />

      <section className="bg-paper-100 pt-nav text-ink-800">
        <div className="mx-auto grid max-w-site gap-12 px-5 pb-20 pt-12 md:px-10 md:pb-32 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:pt-16">
          <div className="min-w-0">
            <h1 className="m-0 text-[44px] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-[60px] lg:text-[76px]">
              {t("hero.title")}
            </h1>
            <p className="mt-8 max-w-[480px] text-lg leading-[1.6] text-grey-700 md:text-xl">{t("hero.lede")}</p>
            <ol className="m-0 mt-10 max-w-[500px] list-none border-t border-grey-300 p-0">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-5 border-b border-grey-300 py-6">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink-800 text-[13px] font-semibold text-white">
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-lg font-medium">{s.title}</span>
                    <span className="text-base leading-[1.55] text-grey-600">{s.body}</span>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap items-center gap-5 text-base text-grey-600">
              <span>{t("hero.bookPrompt")}</span>
              <SmartLink
                href="/demo"
                track={{ event: "cal_booking_opened", page: "contact", section: "hero" }}
                className="inline-flex items-center gap-2 border-b border-ink-800 pb-0.5 font-medium text-ink-800"
              >
                {t("hero.bookLink")} <ArrowIcon />
              </SmartLink>
            </div>
          </div>
          <ContactForm defaultProduct={topic === "use" ? 1 : 0} crm={crm} />
        </div>
      </section>

      <Section tone="dark" spacing="md" containerClassName="flex flex-col gap-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between">
          <h2 className="m-0 text-[28px] font-medium tracking-[-0.02em] text-white md:text-[32px]">{t("logos.title")}</h2>
          <p className="m-0 text-sm text-grey-400">{t("logos.aside")}</p>
        </div>
        <LogoWall logos={ALL_LOGOS} tone="dark" columns={6} />
      </Section>

      <Section tone="lightAlt" spacing="md" containerClassName="flex flex-col gap-10">
        <h2 className="m-0 text-[32px] font-medium tracking-[-0.02em] text-ink-800 md:text-[40px]">{t("other.title")}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {cards.map((c, i) => (
            <SmartLink
              key={c.title}
              href={OTHER_HREFS[i]}
              track={i === 0 ? { event: "free_tier_started", page: "contact", section: "other" } : undefined}
              className="group flex flex-col gap-3 border border-paper-line bg-white p-8 text-ink-800 transition-colors hover:border-ink-800"
            >
              <span className="text-[22px] font-medium tracking-[-0.01em]">{c.title}</span>
              <span className="text-base leading-[1.55] text-grey-600">{c.body}</span>
              <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold">
                {c.cta} <ArrowIcon className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
              </span>
            </SmartLink>
          ))}
        </div>
      </Section>
    </>
  );
}
