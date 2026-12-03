import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ArrowIcon, Breadcrumb, ButtonLink, Container, SmartLink } from "@/components/v2";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "reliability";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_reliability.meta" });
  const canonical = localizedUrl("/reliability-engine", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/reliability-engine") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

function StepNumber({ n }: { n: number }) {
  return (
    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-accent text-base font-semibold text-white">
      {n}
    </span>
  );
}

const stepTitle = "text-[30px] font-semibold leading-[1.06] tracking-[-0.025em] md:text-[40px]";
const stepText = "text-[17px] leading-[1.6] text-grey-300 md:text-[19px]";

export default async function ReliabilityEnginePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("v2_reliability");
  const tc = await getTranslations("v2_common");

  const faqs = [
    { question: t("faq.q1"), answer: t("faq.a1") },
    { question: t("faq.q2"), answer: t("faq.a2") },
  ];
  const targets = ["cloud", "yourCloud", "onPrem", "elsewhere"] as const;
  const str = (s: string) => <span className="text-accent">&quot;{s}&quot;</span>;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: t("hero.breadcrumbPlatform"), url: "/product-overview" },
            { name: t("hero.breadcrumbCurrent"), url: "/reliability-engine" },
          ],
          locale,
        )}
      />
      <JsonLd data={webPageJsonLd("/reliability-engine", PAGE_LAST_UPDATED, locale)} />
      <JsonLd data={faqJsonLd(faqs, locale)} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-900 pt-nav text-white">
        <div
          aria-hidden="true"
          className="absolute inset-x-[-20%] top-[96px] bottom-0 flex flex-col gap-5 opacity-40 md:inset-[96px_-6%_0_30%] md:opacity-90"
        >
          <Image
            src="/v2/img/img-34.webp"
            alt=""
            width={1568}
            height={632}
            priority
            sizes="(min-width:768px) 76vw, 140vw"
            className="block h-auto w-full rounded-md border border-[#2A2A2A]"
          />
          <div className="ml-[12%] w-[82%]">
            <Image
              src="/v2/img/img-46.webp"
              alt=""
              width={1568}
              height={466}
              sizes="(min-width:768px) 62vw, 115vw"
              className="block h-auto w-full rounded-md border border-[#2A2A2A]"
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,#0E0E0E_0%,#0E0E0E_26%,rgba(14,14,14,0.7)_46%,rgba(14,14,14,0.1)_75%),linear-gradient(0deg,#0E0E0E_0%,rgba(14,14,14,0)_40%)]"
        />
        <Container className="relative z-[1] flex min-h-[600px] flex-col justify-end gap-7 pt-20 pb-20 md:min-h-[760px] md:pt-[120px] md:pb-[120px]">
          <Breadcrumb
            tone="dark"
            items={[{ label: t("hero.breadcrumbPlatform"), href: "/product-overview" }, { label: t("hero.breadcrumbCurrent") }]}
          />
          <h1 className="max-w-[760px] text-[46px] font-semibold leading-[0.98] tracking-[-0.04em] md:text-[6vw] xl:text-[88px]">
            {t("hero.title")}
          </h1>
          <p className="max-w-[560px] text-lg leading-[1.55] text-grey-300 md:text-xl">{t("hero.lede")}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "hero" }}>
              {tc("cta.talk")}
            </ButtonLink>
            <ButtonLink href="https://documentation.picsellia.com/docs/deployments" variant="secondary" theme="dark">
              {t("hero.docs")}
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Serve */}
      <section className="bg-paper">
        <Container className="flex flex-col gap-12 py-20 md:py-32">
          <div className="flex max-w-[820px] flex-col gap-[18px]">
            <h2 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[52px]">{t("serve.title")}</h2>
            <p className="text-lg leading-[1.6] text-grey-600">{t("serve.lede")}</p>
          </div>
          <div className="overflow-hidden rounded-lg bg-ink-800">
            <div className="flex items-center gap-2 border-b border-[#2A2A2A] px-[18px] py-3">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-ink-line-2" />
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-ink-line-2" />
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-ink-line-2" />
              <span className="ml-2.5 text-[13px] text-grey-400">{t("serve.fileName")}</span>
            </div>
            <pre className="overflow-x-auto px-7 pt-7 pb-8 font-mono text-[13px] leading-[1.75] text-[#E5E7EB] md:text-[15px]">
              <code>
                {"deployment = client.get_deployment("}
                {str("line-3-defects")}
                {")\nresult = deployment.predict("}
                {str("frame_0423.jpg")}
                {")\n\n"}
                <span className="text-grey-500">{t("serve.codeComment")}</span>
                {"\ndeployment.monitor("}
                {str("frame_0424.jpg")}
                {", tags=["}
                {str("production")}
                {"])"}
              </code>
            </pre>
          </div>
          <div className="grid grid-cols-1 border-r border-grey-300 sm:grid-cols-2 lg:grid-cols-4">
            {targets.map((k) => (
              <div key={k} className="flex min-w-0 flex-col gap-1.5 border-l border-grey-300 px-6 py-[22px]">
                <span className="text-lg font-semibold">{t(`serve.targets.${k}.title`)}</span>
                <span className="text-[15px] leading-[1.5] text-grey-600">{t(`serve.targets.${k}.text`)}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Four steps */}
      <section className="bg-ink-900 text-white">
        <Container className="flex flex-col gap-20 py-24 md:gap-28 md:py-[136px]">
          <div className="flex max-w-[860px] flex-col gap-[18px]">
            <h2 className="text-[38px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[56px]">{t("steps.title")}</h2>
            <p className="text-[17px] leading-[1.6] text-grey-400 md:text-[19px]">{t("steps.lede")}</p>
          </div>

          <div className="flex flex-col gap-12 md:flex-row md:items-center md:gap-20">
            <div className="w-full max-w-[420px] min-w-0 md:basis-[420px]">
              <Image
                src="/v2/img/ks-drift-chart-comparing-the-training-an.webp"
                alt={t("steps.s1.alt")}
                width={680}
                height={840}
                sizes="(min-width:768px) 420px, 100vw"
                className="block h-auto w-full rounded-md border border-[#2A2A2A]"
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-[18px]">
              <StepNumber n={1} />
              <h3 className={stepTitle}>{t("steps.s1.title")}</h3>
              <p className={stepText}>{t("steps.s1.text")}</p>
            </div>
          </div>

          <div className="flex flex-col gap-12 md:flex-row-reverse md:items-center md:gap-20">
            <div className="min-w-0 md:flex-[1.1]">
              <Image
                src="/v2/img/alert-rule-with-key-avg-latency-greater-.webp"
                alt={t("steps.s2.alt")}
                width={1380}
                height={852}
                sizes="(min-width:768px) 640px, 100vw"
                className="block h-auto w-full rounded-md border border-[#2A2A2A]"
              />
            </div>
            <div className="flex min-w-0 flex-col gap-[18px] md:flex-[0.9]">
              <StepNumber n={2} />
              <h3 className={stepTitle}>{t("steps.s2.title")}</h3>
              <p className={stepText}>{t("steps.s2.text")}</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#2A2A2A] md:relative">
            <Image
              src="/v2/img/a-production-prediction-on-a-satellite-i.webp"
              alt={t("steps.s3.alt")}
              width={1456}
              height={824}
              sizes="(min-width:1280px) 1200px, 100vw"
              className="block h-auto w-full"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 hidden bg-[linear-gradient(0deg,rgba(14,14,14,0.95)_0%,rgba(14,14,14,0.55)_35%,rgba(14,14,14,0)_60%)] md:block"
            />
            <div className="flex flex-col gap-4 p-6 md:absolute md:inset-x-0 md:bottom-0 md:flex-row md:items-end md:gap-12 md:p-10">
              <div className="flex flex-1 flex-col gap-4">
                <StepNumber n={3} />
                <h3 className={stepTitle}>{t("steps.s3.title")}</h3>
              </div>
              <p className="flex-1 text-[17px] leading-[1.6] text-[#E5E7EB] md:text-lg">{t("steps.s3.text")}</p>
            </div>
          </div>

          <SmartLink
            href="/ai-factory#automate"
            className="group flex flex-col gap-6 border-t border-[#333333] pt-12 pb-2 text-white md:flex-row md:items-center md:justify-between md:gap-12"
          >
            <div className="flex flex-col gap-[18px] md:max-w-[760px]">
              <StepNumber n={4} />
              <h3 className={stepTitle}>{t("steps.s4.title")}</h3>
              <p className={`${stepText} max-w-[640px]`}>{t("steps.s4.text")}</p>
            </div>
            <span className="inline-flex items-center gap-2.5 text-[17px] font-semibold text-accent">
              {t("steps.s4.link")}
              <ArrowIcon className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </span>
          </SmartLink>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-paper">
        <Container className="grid grid-cols-1 gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-[104px]">
          {faqs.map((f) => (
            <div key={f.question} className="flex min-w-0 flex-col gap-2.5">
              <h3 className="text-[22px] font-semibold leading-[1.3]">{f.question}</h3>
              <p className="text-[17px] leading-[1.6] text-grey-600">{f.answer}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-paper-100">
        <Container className="flex justify-center py-20 md:py-32">
          <div className="w-full max-w-[880px] overflow-hidden rounded-[10px] bg-ink-800 text-white shadow-[0_30px_80px_rgba(0,0,0,0.18)]">
            <div className="flex items-center gap-3 border-b border-[#2A2A2A] px-6 py-4">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_0_4px_rgba(26,222,132,0.18)]" />
              <span className="text-sm text-grey-300">{t("cta.status")}</span>
            </div>
            <div className="flex flex-col gap-7 px-6 pt-10 pb-10 md:px-10 md:pt-12 md:pb-11">
              <h2 className="text-[36px] font-semibold leading-[1.04] tracking-[-0.03em] md:text-[4.4vw] xl:text-[56px]">
                {t("cta.title")}
              </h2>
              <p className="max-w-[600px] text-lg leading-[1.6] text-grey-300">{t("cta.lede")}</p>
              <div>
                <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section: "cta" }}>
                  {tc("cta.talk")}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
