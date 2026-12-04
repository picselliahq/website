import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ArrowIcon, Breadcrumb, ButtonLink, Container, SmartLink, cx } from "@/components/v2";

const PAGE = "ai-factory";
const PATH = "/ai-factory";
const PAGE_LAST_UPDATED = "2026-12-01";
const DOCS = "https://documentation.picsellia.com/docs/experiment";

const STEPS = ["train", "track", "evaluate", "registry", "automate"] as const;
const MODES = ["nocode", "sdk", "own"] as const;
const LINEAGE: { key: "dataset" | "experiment" | "model" | "deployment"; icon: string; w: number; dark?: boolean }[] = [
  { key: "dataset", icon: "/v2/img/img-38.webp", w: 37 },
  { key: "experiment", icon: "/v2/img/img-21.webp", w: 40 },
  { key: "model", icon: "/v2/img/img-37.webp", w: 41, dark: true },
  { key: "deployment", icon: "/v2/img/img-11.webp", w: 40 },
];

const h2 = "text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[56px]";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_ai_factory.metadata" });
  const canonical = localizedUrl(PATH, locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates(PATH) },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

export default async function AiFactoryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_ai_factory" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });
  const faqs = t.raw("faq.items") as { question: string; answer: string }[];
  const talk = (section: string) => ({ event: "cta_talk_to_engineer" as const, page: PAGE, section });

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: t("hero.bcPlatform"), url: "/product-overview" },
            { name: t("hero.bcHere"), url: PATH },
          ],
          locale,
        )}
      />
      <JsonLd data={webPageJsonLd(PATH, PAGE_LAST_UPDATED, locale)} />
      <JsonLd data={faqJsonLd(faqs, locale)} />

      {/* Hero */}
      <section className="bg-ink-800 pt-nav text-white">
        <Container className="flex flex-col gap-16 pb-20 pt-14 md:gap-24 md:pb-28 md:pt-[88px]">
          <div className="flex max-w-[980px] flex-col gap-[26px]">
            <Breadcrumb tone="dark" items={[{ label: t("hero.bcPlatform"), href: "/product-overview" }, { label: t("hero.bcHere") }]} />
            <h1 className="text-[46px] font-semibold leading-[0.97] tracking-[-0.04em] md:text-[72px] lg:text-[92px]">
              {t("hero.title")}
            </h1>
            <p className="max-w-[640px] text-lg leading-[1.55] text-grey-300 md:text-xl">{t("hero.lede")}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact" track={talk("hero")}>{tc("cta.talk")}</ButtonLink>
              <ButtonLink href={DOCS} variant="secondary" theme="dark">{t("hero.docs")}</ButtonLink>
            </div>
          </div>
          <nav aria-label={t("hero.bcHere")} className="flex flex-wrap">
            {STEPS.map((s, i) => (
              <SmartLink
                key={s}
                href={`#${s}`}
                className={cx(
                  "relative flex min-w-0 flex-[1_1_170px] flex-col gap-2.5 border-t-2 px-5 pb-[26px] pt-7 text-white",
                  i === 0 ? "border-accent" : "border-ink-line-2",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cx(
                    "-mt-[35px] size-3 rounded-full border-2",
                    i === 0 ? "border-accent bg-accent" : "border-grey-500 bg-ink-800",
                  )}
                />
                <span className="text-2xl font-semibold tracking-[-0.01em]">{t(`hero.steps.${s}.title`)}</span>
                <span className="text-[15px] text-grey-400">{t(`hero.steps.${s}.sub`)}</span>
              </SmartLink>
            ))}
          </nav>
        </Container>
      </section>

      {/* Train */}
      <section id="train" className="scroll-mt-4 bg-white">
        <Container className="flex flex-col gap-16 py-20 md:py-[136px]">
          <h2 className={cx(h2, "max-w-[900px]")}>{t("train.title")}</h2>
          <div className="border-b border-ink-800">
            {MODES.map((m) => (
              <div key={m} className="flex flex-col gap-2 border-t border-ink-800 py-[30px] md:flex-row md:gap-12">
                <span className="text-2xl font-semibold tracking-[-0.02em] md:flex-[1_1_280px] md:text-[32px]">
                  {t(`train.modes.${m}.title`)}
                </span>
                <span className="text-lg leading-[1.6] text-grey-600 md:flex-[1.6_1_420px]">{t(`train.modes.${m}.body`)}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row">
            <div className="flex min-w-0 flex-1 flex-col gap-3 bg-ink-800 p-8 text-white md:p-11">
              <h3 className="text-[26px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[30px]">{t("train.gpuTitle")}</h3>
              <p className="text-[17px] leading-[1.6] text-grey-300">{t("train.gpuBody")}</p>
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-3 bg-paper-100 p-8 md:p-11">
              <h3 className="text-[26px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[30px]">{t("train.awsTitle")}</h3>
              <p className="text-[17px] leading-[1.6] text-grey-600">{t("train.awsBody")}</p>
            </div>
          </div>
          <p className="-mt-8 text-[17px] text-grey-600">{t("train.frameworks")}</p>
        </Container>
      </section>

      {/* Track */}
      <section id="track" className="bg-ink-900 text-white">
        <Container className="flex flex-col gap-14 py-20 md:py-[136px]">
          <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
            <div className="flex min-w-0 flex-1 flex-col gap-5">
              <h2 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[52px]">{t("track.title")}</h2>
              <p className="text-lg leading-[1.6] text-grey-300">{t("track.lede")}</p>
            </div>
            <div className="min-w-0 flex-[1.1]">
              <Image
                src="/v2/img/training-loss-curve-going-down-over-29-e.webp"
                alt={t("track.lossAlt")}
                width={936}
                height={605}
                sizes="(min-width:1024px) 620px, 100vw"
                className="h-auto w-full rounded-md border border-[#2A2A2A]"
              />
            </div>
          </div>
          <Image
            src="/v2/img/experiment-dashboard-with-map-values-per.webp"
            alt={t("track.dashAlt")}
            width={1568}
            height={421}
            sizes="(min-width:1280px) 1200px, 100vw"
            className="h-auto w-full rounded-md border border-[#2A2A2A]"
          />
        </Container>
      </section>

      {/* Evaluate */}
      <section id="evaluate" className="bg-ink-900 pb-20 text-white md:pb-[136px]">
        <div className="mx-auto max-w-[1440px]">
          <div className="relative overflow-hidden md:pb-[80px]">
            <Image
              src="/v2/img/ai-factory-evaluation-strawberry-comparison.webp"
              alt={t("evaluate.alt")}
              width={1814}
              height={746}
              sizes="100vw"
              className="block h-auto w-full"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 hidden h-[58%] bg-[linear-gradient(0deg,rgba(14,14,14,0.96)_0%,rgba(14,14,14,0.7)_35%,rgba(14,14,14,0)_100%)] md:block"
            />
            <div className="relative mx-auto flex max-w-site flex-col gap-5 px-5 pt-8 md:absolute md:inset-x-0 md:bottom-0 md:flex-row md:items-end md:gap-16 md:px-10 md:pb-14 md:pt-0">
              <h2 className={cx(h2, "md:flex-[1_1_480px]")}>{t("evaluate.title")}</h2>
              <p className="text-lg leading-[1.6] text-grey-300 md:flex-[1_1_380px]">{t("evaluate.lede")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Registry */}
      <section id="registry" className="bg-paper-100">
        <Container className="flex flex-col items-center gap-14 py-20 text-center md:py-[136px]">
          <div className="flex max-w-[820px] flex-col items-center gap-[18px]">
            <h2 className={h2}>{t("registry.title")}</h2>
            <p className="text-lg leading-[1.6] text-grey-600">{t("registry.lede")}</p>
          </div>
          <div className="flex w-full flex-col gap-3 text-left lg:flex-row">
            {LINEAGE.map((item, i) => (
              <div key={item.key} className="contents">
                {i > 0 && (
                  <div aria-hidden="true" className="flex-none self-center rotate-90 lg:rotate-0">
                    <ArrowIcon />
                  </div>
                )}
                <div
                  className={cx(
                    "flex min-w-0 flex-1 flex-col gap-3 border border-ink-800 p-7",
                    item.dark ? "bg-ink-800 text-white" : "bg-white text-ink-800",
                  )}
                >
                  <Image src={item.icon} alt="" width={item.w} height={40} className="h-10 w-auto object-contain" />
                  <span className="text-xl font-semibold">{t(`registry.items.${item.key}.title`)}</span>
                  <span className={cx("text-sm", item.dark ? "text-grey-400" : "text-grey-600")}>
                    {t(`registry.items.${item.key}.sub`)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Automate */}
      <section id="automate" className="bg-white">
        <Container className="flex flex-col gap-16 py-20 md:py-[136px]">
          <div className="flex max-w-[860px] flex-col gap-[18px]">
            <h2 className={h2}>{t("automate.title")}</h2>
            <p className="text-lg leading-[1.6] text-grey-600">{t("automate.lede")}</p>
          </div>
          <div className="flex flex-col gap-10 lg:flex-row">
            {(
              [
                { k: "retrain", src: "/v2/img/continuous-training-settings-with-a-feed.webp", w: 742, h: 607 },
                { k: "promote", src: "/v2/img/deployment-with-a-champion-model-a-shado.webp", w: 1568, h: 317 },
              ] as const
            ).map((c) => (
              <div key={c.k} className="flex min-w-0 flex-1 flex-col gap-5">
                <h3 className="text-[24px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[28px]">{t(`automate.${c.k}Title`)}</h3>
                <p className="text-[17px] leading-[1.6] text-grey-600">{t(`automate.${c.k}Body`)}</p>
                <Image
                  src={c.src}
                  alt={t(`automate.${c.k}Alt`)}
                  width={c.w}
                  height={c.h}
                  sizes="(min-width:1024px) 600px, 100vw"
                  className="h-auto w-full rounded-md border border-grey-300"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-paper-100">
        <Container className="flex flex-col gap-10 py-16 md:flex-row md:gap-16 md:py-24">
          {faqs.map((f) => (
            <div key={f.question} className="flex min-w-0 flex-1 flex-col gap-2.5">
              <h3 className="text-[22px] font-semibold leading-[1.08] tracking-[-0.02em]">{f.question}</h3>
              <p className="text-[17px] leading-[1.6] text-grey-600">{f.answer}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-ink-900 text-white">
        <Container className="flex justify-center py-20 md:py-[136px]">
          <div className="w-full max-w-[900px] overflow-hidden rounded-[10px] border border-[#2A2A2A] bg-ink-800">
            <div className="flex items-center gap-2 border-b border-[#2A2A2A] px-5 py-3.5">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-ink-line-2" />
              <span aria-hidden="true" className="size-2.5 rounded-full bg-ink-line-2" />
              <span aria-hidden="true" className="size-2.5 rounded-full bg-ink-line-2" />
              <span className="ml-2.5 text-sm text-grey-400">{t("cta.window")}</span>
            </div>
            <div className="flex flex-col gap-7 px-6 pb-11 pt-12 md:px-10">
              <h2 className="text-[36px] font-semibold leading-[1.04] tracking-[-0.03em] md:text-[58px]">{t("cta.title")}</h2>
              <div className="flex flex-wrap gap-2">
                <span className="border border-ink-line-2 px-3.5 py-2 text-[15px] text-paper-line">{t("cta.dataset")}</span>
                <span className="border border-ink-line-2 px-3.5 py-2 text-[15px] text-paper-line">{t("cta.metric")}</span>
                <span className="border border-accent px-3.5 py-2 text-[15px] text-accent">{t("cta.status")}</span>
              </div>
              <div>
                <ButtonLink href="/contact" track={talk("cta")}>{tc("cta.talk")}</ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
