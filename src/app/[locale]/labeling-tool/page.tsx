import Image from "next/image";
import type { ReactNode } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ButtonLink, Section, FaqSection, LoopVideo } from "@/components/v2";
import { JsonLd, breadcrumbJsonLd, softwareApplicationJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "labeling";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_labeling.meta" });
  const canonical = localizedUrl("/labeling-tool", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/labeling-tool") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

const ICONS: Record<string, ReactNode> = {
  classification: (<><rect x="5" y="5" width="22" height="22" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M10 16l4 4 8-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></>),
  box: (<><rect x="6" y="8" width="20" height="16" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 2" /><rect x="4" y="6" width="4" height="4" fill="currentColor" /><rect x="24" y="22" width="4" height="4" fill="currentColor" /></>),
  polygon: (<><path d="M7 22l3-13 9-3 7 9-5 10z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />{[[7,22],[10,9],[19,6],[26,15],[21,25]].map(([cx,cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.8" fill="currentColor" />)}</>),
  mask: <path d="M8 20c-2-6 2-12 8-12s10 4 9 9-6 9-11 8-5-2-6-5z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.6" />,
  point: (<><circle cx="16" cy="16" r="3" fill="currentColor" /><circle cx="16" cy="16" r="8" stroke="currentColor" strokeWidth="1.6" /></>),
  line: <path d="M5 24l7-8 6 4 9-12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />,
  keypoints: (<><path d="M16 6v9M16 15l-7 6M16 15l7 6M16 10l-6-2M16 10l6-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />{[[16,6],[9,21],[23,21],[10,8],[22,8]].map(([cx,cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" fill="currentColor" />)}</>),
};

const KEYS: { keys: string[]; label: string }[] = [
  { keys: ["D"], label: "draw" },
  { keys: ["Esc"], label: "select" },
  { keys: ["Enter"], label: "close" },
  { keys: ["⌘ S"], label: "save" },
  { keys: ["Space"], label: "pan" },
  { keys: ["Tab", "⇧ Tab"], label: "next" },
  { keys: ["⌘ C", "⌘ V"], label: "copy" },
  { keys: ["Del"], label: "delete" },
];

const kbd = "inline-flex h-7 min-w-7 items-center justify-center rounded-[4px] border border-grey-300 bg-white px-2 text-[12px] font-medium text-ink-800 shadow-[0_1px_0_#D1D5DB]";

export default async function LabelingToolPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_labeling" });
  const tc = await getTranslations({ locale, namespace: "v2_common" });
  const faqs = [1, 2, 3, 4].map((i) => ({ question: t(`faq.q${i}`), answer: t(`faq.a${i}`) }));
  const talk = (section: string, size: "md" | "lg" = "md") => (
    <ButtonLink href="/contact" size={size} track={{ event: "cta_talk_to_engineer", page: PAGE, section }}>{tc("cta.talk")}</ButtonLink>
  );

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Platform", url: "/product-overview" }, { name: "Data Engine", url: "/data-engine" }, { name: "Labeling Tool", url: "/labeling-tool" }], locale)} />
      <JsonLd
        data={softwareApplicationJsonLd(locale, {
          name: "Picsellia Labeling Tool",
          url: "/labeling-tool",
          description: t("hero.lede"),
          featureList: [
            "Classification, bounding box, polygon, mask, point, line and keypoint annotation",
            "AI-assisted labeling from one example, a few clicks or a text prompt",
            "Review in the same tool with locked accepted labels and full traceability",
            "Images, video, satellite, medical and multispectral data",
          ],
        })}
      />
      <JsonLd data={webPageJsonLd("/labeling-tool", PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="relative flex min-h-[640px] flex-col justify-end overflow-hidden bg-ink-900 pt-nav text-white md:min-h-[760px] lg:min-h-[880px]">
        <Image src="/v2/img/labeling-studio-masks-attributes-hero.webp" alt={t("hero.imageAlt")} fill priority sizes="100vw" className="object-cover object-top" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/60 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-ink-900 via-ink-900/75 to-transparent" />
        <div className="relative mx-auto w-full max-w-site px-5 pb-16 md:px-10 md:pb-24">
          <p className="mb-6 text-[13px] text-grey-300">
            <Link href="/product-overview" className="hover:text-white">{t("hero.bcPlatform")}</Link> / <Link href="/data-engine" className="hover:text-white">{t("hero.bcDataEngine")}</Link> / {t("hero.bcCurrent")}
          </p>
          <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <h1 className="text-[44px] font-medium leading-[1.05] tracking-[-0.03em] md:text-[64px] lg:text-[80px]">{t("hero.title")}</h1>
            <div>
              <p className="mb-8 text-[17px] leading-[1.6] text-grey-300">{t("hero.lede")}</p>
              <div className="flex flex-wrap gap-3">
                {talk("hero")}
                <ButtonLink href="https://documentation.picsellia.com/docs/dataset-annotation-tool" variant="secondary" theme="dark">{tc("cta.docs")}</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Annotation types */}
      <Section tone="light" containerClassName="flex flex-col items-center gap-12">
        <h2 className="text-center text-[32px] font-medium tracking-[-0.02em] md:text-[48px]">{t("types.title")}</h2>
        <div className="grid w-full grid-cols-2 border-l border-t border-paper-line sm:grid-cols-4 lg:grid-cols-7">
          {Object.entries(ICONS).map(([key, icon]) => (
            <div key={key} className="flex flex-col items-center gap-4 border-b border-r border-paper-line px-4 py-8">
              <svg width="40" height="40" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="text-ink-800">{icon}</svg>
              <span className="text-[14px] font-medium">{t(`types.${key}`)}</span>
            </div>
          ))}
        </div>
        <p className="text-center text-[15px] text-grey-600">{t("types.formats")}</p>
      </Section>

      {/* AI-assisted */}
      <Section tone="lightAlt" spacing="lg" containerClassName="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <LoopVideo sources={[{ src: "/videos/labeling-assist-one-example-wide.webm", type: "video/webm" }, { src: "/videos/labeling-assist-one-example-wide.mp4", type: "video/mp4" }]} poster="/v2/img/labeling-assist-one-example-wide-poster.webp" width={1040} height={588} label={t("ai.imageAlt")} className="block h-auto w-full rounded-[10px] border border-paper-line" />
        <div>
          <h2 className="mb-6 text-[32px] font-medium leading-[1.1] tracking-[-0.02em] md:text-[48px]">{t("ai.title")}</h2>
          <p className="mb-10 text-[16px] leading-[1.6] text-grey-600">{t("ai.lede")}</p>
          <div className="border-t border-grey-300">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex flex-col gap-1 border-b border-grey-300 py-5 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-[15px] font-medium">{t(`ai.r${i}`)}</span>
                <span className="text-[13px] text-grey-500">{t(`ai.r${i}v`)}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Masks and video */}
      <Section tone="light" containerClassName="grid gap-12 md:grid-cols-2 md:gap-10">
        <div>
          <h3 className="mb-5 text-[24px] font-medium tracking-[-0.01em] md:text-[28px]">{t("pair.masks")}</h3>
          <LoopVideo sources={[{ src: "/videos/labeling-masks-brush-refine.webm", type: "video/webm" }, { src: "/videos/labeling-masks-brush-refine.mp4", type: "video/mp4" }]} poster="/v2/img/labeling-masks-brush-refine-poster.webp" width={1000} height={546} label={t("pair.masksAlt")} className="h-auto w-full rounded-[10px] border border-paper-line" />
        </div>
        <div>
          <h3 className="mb-5 text-[24px] font-medium tracking-[-0.01em] md:text-[28px]">{t("pair.video")}</h3>
          <LoopVideo sources={[{ src: "/videos/labeling-video-keyframes.webm", type: "video/webm" }, { src: "/videos/labeling-video-keyframes.mp4", type: "video/mp4" }]} poster="/v2/img/labeling-video-keyframes-poster.webp" width={900} height={552} label={t("pair.videoAlt")} className="h-auto w-full rounded-[10px] border border-paper-line" />
        </div>
      </Section>

      {/* Review */}
      <Section tone="darker" spacing="lg" containerClassName="flex flex-col gap-12 md:gap-16">
        <div className="max-w-[760px]">
          <h2 className="mb-6 text-[32px] font-medium leading-[1.1] tracking-[-0.02em] md:text-[48px]">{t("review.title")}</h2>
          <p className="text-[16px] leading-[1.6] text-grey-400">{t("review.lede")}</p>
        </div>
        <div className="overflow-x-auto">
          <LoopVideo sources={[{ src: "/videos/labeling-issue-raise-and-rework.webm", type: "video/webm" }, { src: "/videos/labeling-issue-raise-and-rework.mp4", type: "video/mp4" }]} poster="/v2/img/labeling-issue-raise-and-rework-poster.webp" width={1280} height={730} label={t("review.imageAlt")} className="block h-auto w-full min-w-[640px] rounded-[10px] border border-ink-line" />
        </div>
        <div className="grid items-center gap-10 md:grid-cols-[1.5fr_1fr] md:gap-16">
          <div>
            <h3 className="mb-5 text-[28px] font-medium tracking-[-0.01em] md:text-[32px]">{t("review.campTitle")}</h3>
            <p className="text-[16px] leading-[1.6] text-grey-400">{t("review.campBody")}</p>
          </div>
          <div className="relative aspect-[1288/821] overflow-hidden rounded-[10px] border border-ink-line">
            <Image src="/v2/img/labeling-issue-thread-on-a-zone.webp" alt={t("review.issueAlt")} fill sizes="(min-width:768px) 460px, 100vw" className="object-cover" />
          </div>
        </div>
      </Section>

      {/* Shortcuts */}
      <Section tone="lightAlt" containerClassName="flex flex-col gap-10">
        <div>
          <h2 className="mb-3 text-[32px] font-medium tracking-[-0.02em] md:text-[40px]">{t("keys.title")}</h2>
          <p className="text-[15px] text-grey-600">{t("keys.lede")}</p>
        </div>
        <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {KEYS.map(({ keys, label }) => (
            <div key={label} className="flex items-center gap-4 border-b border-grey-300 py-4">
              <span className="flex shrink-0 gap-1">{keys.map((k) => <kbd key={k} className={kbd}>{k}</kbd>)}</span>
              <span className="text-[14px] text-grey-700">{t(`keys.${label}`)}</span>
            </div>
          ))}
        </div>
      </Section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      {/* Closing CTA */}
      <Section tone="darker" spacing="xl" containerClassName="flex flex-col items-center gap-8 text-center">
        <div aria-hidden="true" className="flex gap-3">
          <span className="inline-flex h-12 min-w-12 items-center justify-center rounded-[6px] border border-white/40 px-3 text-[18px] font-medium">⌘</span>
          <span className="inline-flex h-12 items-center justify-center rounded-[6px] border border-accent px-4 text-[18px] font-medium text-accent">Enter</span>
        </div>
        <h2 className="max-w-[760px] text-[36px] font-medium leading-[1.1] tracking-[-0.02em] md:text-[56px]">{t("cta.title")}</h2>
        {talk("cta", "lg")}
      </Section>
    </>
  );
}
