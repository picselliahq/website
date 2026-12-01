import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import { localizedUrl } from "@/lib/seo";
import { ArrowIcon, ButtonLink, Container, Section, SmartLink, cx } from "@/components/v2";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_thank_you.metadata" });
  const canonical = localizedUrl("/thank-you", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical },
    openGraph: { title: t("title"), description: t("description"), url: "/thank-you" },
    robots: { index: false, follow: false },
  };
}

const CARDS = [
  { href: "/use-cases", img: "/v2/img/cs_band.webp" },
  { href: "/security", img: "/v2/img/e_panels.webp" },
  { href: "/blog/mlops-for-computer-vision-complete-guide", img: "/v2/img/p_metrics.webp" },
];

export default async function ThankYouPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_thank_you" });

  return (
    <>
      <section className="bg-ink-900 pt-nav text-white">
        <Container className="flex flex-col gap-14 pb-24 pt-16 md:pb-32 md:pt-24">
          <div className="flex max-w-[860px] flex-col gap-7">
            <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
              <circle cx="36" cy="36" r="34" fill="none" stroke="#1ADE84" strokeWidth="3" />
              <path d="M22 37 L32 47 L51 26" fill="none" stroke="#1ADE84" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h1 className="text-[48px] font-semibold leading-[0.96] tracking-[-0.045em] lg:text-[clamp(48px,6vw,92px)]">
              {t("hero.title")}
            </h1>
            <p className="text-lg leading-[1.6] text-grey-300 md:text-xl">{t("hero.lede")}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink
                href="/demo"
                track={{ event: "cal_booking_opened", page: "thank-you", section: "hero" }}
              >
                {t("hero.cta")}
              </ButtonLink>
            </div>
          </div>
          <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <li
                key={i}
                className={cx(
                  "flex flex-col gap-3.5 rounded-[10px] p-7",
                  i === 0 ? "bg-accent text-ink-900" : "border border-[#333333]",
                )}
              >
                <span className={cx("text-sm font-semibold", i !== 0 && "text-grey-400")}>
                  {t(`steps.${i}.kicker`)}
                </span>
                <span className="text-[22px] font-semibold">{t(`steps.${i}.title`)}</span>
                <p className={cx("text-base leading-[1.55]", i === 0 ? "text-ink-900" : "text-grey-300")}>
                  {t(`steps.${i}.body`)}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Section tone="light" containerClassName="flex flex-col gap-10">
        <h2 className="text-[34px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[44px]">
          {t("wait.title")}
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CARDS.map((c, i) => (
            <SmartLink
              key={c.href}
              href={c.href}
              className="pcs-card flex flex-col overflow-hidden rounded-[10px] border border-paper-line text-ink-800"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={c.img}
                  alt=""
                  fill
                  sizes="(min-width:768px) 400px, 100vw"
                  className="object-cover object-left-top grayscale"
                />
              </div>
              <div className="flex flex-col gap-2 p-6">
                <span className="text-xl font-semibold">{t(`wait.cards.${i}.title`)}</span>
                <p className="text-[15px] leading-[1.6] text-grey-600">{t(`wait.cards.${i}.body`)}</p>
                <span className="inline-flex items-center gap-2 pt-1.5 text-[15px] font-semibold">
                  {t("wait.read")} <ArrowIcon />
                </span>
              </div>
            </SmartLink>
          ))}
        </div>
      </Section>
    </>
  );
}
