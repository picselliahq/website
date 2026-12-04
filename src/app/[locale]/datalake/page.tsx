import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { ArrowIcon, Breadcrumb, ButtonLink, Container, FaqSection, SmartLink } from "@/components/v2";

const PAGE_LAST_UPDATED = "2026-12-01";
const PAGE = "datalake";

const CODE = `client.get_datalake().upload_data(
    filepaths, tags=["uc-land-cover"],
    fill_metadata=True,
    custom_metadata={"land_region": "Nile Delta"},
)`;

const HERO_CHIPS = [
  { key: "road", x: 33, y: 6, c: "border-[#A78BFA]", d: "bg-[#A78BFA]" },
  { key: "farmland", x: 60, y: 13, c: "border-accent", d: "bg-accent" },
  { key: "cracks", x: 88, y: 4, c: "border-[#F472B6]", d: "bg-[#F472B6]" },
  { key: "mixed", x: 86, y: 44, c: "border-use", d: "bg-use" },
  { key: "dry", x: 66, y: 92, c: "border-warn", d: "bg-warn" },
  { key: "outlier", x: 76, y: 12, c: "border-accent", d: "bg-accent" },
] as const;

const META_LINES = [
  [330, 52, 420, 110], [330, 212, 430, 230], [330, 372, 440, 350],
  [950, 52, 860, 90], [950, 172, 850, 200], [950, 292, 840, 300], [950, 412, 860, 420],
];

const BARS = [
  { label: "line-1", h: 82 }, { label: "line-2", h: 64 }, { label: "line-3", h: 95 },
  { label: "edge-case", h: 22, hi: true }, { label: "night", h: 41 }, { label: "drone-02", h: 56 },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v2_datalake.meta" });
  const canonical = localizedUrl("/datalake", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/datalake") },
    openGraph: { title: t("title"), description: t("description"), url: canonical },
  };
}

function Pill({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-[5px] text-[13px] text-ink-800 ${dark ? "border-ink-800" : "border-[#D6D3D1]"}`}>
      {children}
    </span>
  );
}

function Badge({ children, className }: { children: React.ReactNode; className: string }) {
  return <span className={`absolute rounded bg-ink-900/80 px-2.5 py-[5px] text-[13px] text-white ${className}`}>{children}</span>;
}

const STORAGE = [
  { k: "s3", logo: "/images/community/partners/amazon-s3.svg" },
  { k: "gcs", logo: "/images/community/partners/google-cloud.svg" },
  { k: "azure", logo: "/images/community/partners/azure.svg" },
  { k: "eu", logo: "/images/Icon_white.svg" },
] as const;

export default async function DatalakePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("v2_datalake");
  const tc = await getTranslations("v2_common");

  const talk = (section: string) => (
    <ButtonLink href="/contact" track={{ event: "cta_talk_to_engineer", page: PAGE, section }}>
      {tc("cta.talk")}
    </ButtonLink>
  );

  const strips = [
    { k: "example", src: "/v2/img/eight-concrete-cracks-returned-as-look-a.webp", w: 1844 },
    { k: "words", src: "/v2/img/satellite-images-showing-rivers-crossing.webp", w: 1148 },
    { k: "meta", src: "/v2/img/night-time-drone-images-of-road-traffic.webp", w: 920 },
  ] as const;

  const metaLeft = [
    { k: "tag", top: 40 }, { k: "region", top: 200 }, { k: "season", top: 360 },
  ];
  const metaRight = [
    { k: "size", top: 40 }, { k: "sensor", top: 160 }, { k: "acq", top: 280 }, { k: "cloud", top: 400 },
  ];

  const faqs = [1, 2, 3, 4, 5, 6].map((i) => ({ question: t(`faq.q${i}`), answer: t(`faq.a${i}`) }));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Platform", url: "/product-overview" }, { name: "Datalake", url: "/datalake" }], locale)} />
      <JsonLd data={webPageJsonLd("/datalake", PAGE_LAST_UPDATED, locale)} />

      {/* Hero */}
      <section className="bg-ink-900 pt-nav text-white">
        <div className="relative w-full overflow-hidden lg:h-[760px]">
          <Container className="relative z-10 pt-12 lg:absolute lg:inset-x-0 lg:top-1/2 lg:-translate-y-1/2 lg:pt-0">
            <div className="flex max-w-[520px] flex-col gap-6">
              <Breadcrumb
                tone="dark"
                className="text-grey-300"
                items={[
                  { label: t("hero.bcPlatform"), href: "/product-overview" },
                  { label: t("hero.bcEngine"), href: "/data-engine" },
                  { label: t("hero.bcHere") },
                ]}
              />
              <h1 className="m-0 text-[44px] font-semibold leading-[0.96] tracking-[-0.04em] sm:text-[60px] lg:text-[clamp(48px,5.6vw,84px)]">
                {t("hero.title")}
              </h1>
              <p className="m-0 text-[17px] leading-[1.6] text-grey-300 md:text-[19px]">{t("hero.lede")}</p>
              <div className="flex flex-wrap gap-3">
                {talk("hero")}
                <ButtonLink href="https://documentation.picsellia.com/docs/datalake" variant="secondary" theme="dark">
                  {t("hero.docs")}
                </ButtonLink>
              </div>
            </div>
          </Container>
          <div className="relative mx-5 mt-12 mb-10 aspect-[2400/1080] md:mx-10 lg:absolute lg:top-1/2 lg:left-1/4 lg:m-0 lg:w-[74%] lg:-translate-y-1/2">
            <Image src="/v2/img/a-map-of-a-data-lake-images-grouped-by-w.webp" alt={t("hero.imgAlt")} fill priority sizes="(min-width:1024px) 74vw, 100vw" className="object-contain" />
            <div aria-hidden="true" className="absolute inset-0 hidden sm:block">
              {HERO_CHIPS.map((c) => (
                <span
                  key={c.key}
                  style={{ left: `${c.x}%`, top: `${c.y}%` }}
                  className={`absolute inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full border bg-ink-900/85 px-3 py-1.5 text-[13px] text-white ${c.c}`}
                >
                  <span className={`size-[7px] rounded-full ${c.d}`} />
                  {t(`hero.chips.${c.key}`)}
                </span>
              ))}
            </div>
          </div>
          <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,#0E0E0E_0%,#0E0E0E_26%,rgba(14,14,14,0.6)_40%,rgba(14,14,14,0)_52%)] lg:block" />
        </div>
        <div className="border-t border-ink-line">
          <Container className="flex flex-wrap items-center gap-x-12 gap-y-4 py-7 text-base text-grey-400">
            <span className="text-white">{t("hero.sitsOn")}</span>
            {STORAGE.map((st) => (
              <span key={st.k} className="inline-flex items-center gap-3">
                <Image src={st.logo} alt="" aria-hidden width={24} height={24} className="h-6 w-auto" />
                {t(`hero.${st.k}`)}
              </span>
            ))}
          </Container>
        </div>
      </section>

      {/* Find */}
      <section className="overflow-hidden bg-[#F5F5F4] text-ink-800">
        <Container className="pt-24 pb-16 md:pt-[136px] md:pb-24">
          <div className="flex flex-wrap items-end gap-x-16 gap-y-6 pb-14">
            <h2 className="m-0 flex-[1.4_1_640px] text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[64px]">{t("find.title")}</h2>
            <div className="flex-[1_1_320px]">
              <p className="m-0 text-lg leading-[1.6] text-grey-600">{t("find.lede")}</p>
            </div>
          </div>
          {strips.map((s) => (
            <div key={s.k} className="grid items-center gap-8 border-t border-[#D6D3D1] py-14 md:grid-cols-[minmax(260px,360px)_1fr] md:gap-12">
              <div className="flex flex-col gap-[18px]">
                <span className="text-[15px] text-[#78716C]">{t(`find.${s.k}.label`)}</span>
                {s.k === "example" && (
                  <Image src="/v2/img/the-example-crack.webp" alt={t("find.example.imgAlt")} width={168} height={168} className="size-[168px] rounded-lg object-cover outline-[3px] outline-offset-4 outline-accent outline-solid" />
                )}
                {s.k === "words" && (
                  <span className="text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[40px]">{t("find.words.query")}</span>
                )}
                {s.k === "meta" && (
                  <span className="inline-flex flex-wrap gap-2">
                    <Pill dark>{t("find.meta.f1")}</Pill>
                    <Pill dark>{t("find.meta.f2")}</Pill>
                    <Pill dark>{t("find.meta.f3")}</Pill>
                  </span>
                )}
                <p className="m-0 text-base leading-[1.6] text-grey-600">{t(`find.${s.k}.body`)}</p>
              </div>
              <div className="-mr-5 overflow-hidden md:-mr-10 xl:mr-[calc((1280px-100vw)/2-40px)]">
                <Image src={s.src} alt={t(`find.${s.k}.stripAlt`)} width={s.w} height={220} sizes={`${s.w}px`} className="block h-[160px] w-auto max-w-none md:h-[220px]" />
              </div>
            </div>
          ))}
        </Container>
      </section>

      {/* Metadata */}
      <section className="bg-ink-900 text-white">
        <Container className="flex flex-col items-center gap-14 py-24 md:py-[136px]">
          <div className="flex max-w-[820px] flex-col items-center gap-5 text-center">
            <h2 className="m-0 text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[64px]">{t("metadata.title")}</h2>
            <p className="m-0 text-lg leading-[1.6] text-grey-300">{t("metadata.lede")}</p>
          </div>
          <div className="relative w-full max-w-[1280px] lg:h-[540px]">
            <svg viewBox="0 0 1280 540" width="1280" height="540" aria-hidden="true" className="absolute top-0 left-1/2 hidden -translate-x-1/2 lg:block">
              {META_LINES.map(([x1, y1, x2, y2]) => (
                <g key={`${x1}-${y1}`}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3F3F46" strokeWidth={1} />
                  <circle cx={x2} cy={y2} r={4} fill="#1ADE84" />
                </g>
              ))}
            </svg>
            <Image src="/v2/img/meta.webp" alt={t("metadata.imgAlt")} width={540} height={520} sizes="540px" className="mx-auto block aspect-[540/520] w-full max-w-[540px] rounded-md object-cover lg:absolute lg:top-0 lg:left-1/2 lg:h-[520px] lg:-translate-x-1/2" />
            <dl className="mt-8 grid grid-cols-2 gap-6 lg:mt-0 lg:block">
              {metaLeft.map((m) => (
                <div key={m.k} style={{ ["--top" as string]: `${m.top}px` }} className="flex flex-col gap-1 lg:absolute lg:top-[var(--top)] lg:right-[calc(50%+300px)] lg:w-[260px] lg:text-right">
                  <dt className="text-[13px] text-grey-400">{t(`metadata.${m.k}K`)}</dt>
                  <dd className="m-0 text-xl font-semibold">{t(`metadata.${m.k}V`)}</dd>
                </div>
              ))}
              {metaRight.map((m) => (
                <div key={m.k} style={{ ["--top" as string]: `${m.top}px` }} className="flex flex-col gap-1 lg:absolute lg:top-[var(--top)] lg:left-[calc(50%+300px)] lg:w-[260px]">
                  <dt className="text-[13px] text-grey-400">{t(`metadata.${m.k}K`)}</dt>
                  <dd className="m-0 text-xl font-semibold">{t(`metadata.${m.k}V`)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="w-full max-w-[640px]">
            <pre className="m-0 overflow-x-auto rounded-md border border-[#2A2A2A] bg-ink-800 px-5 py-[18px]">
              <code className="font-mono text-sm leading-[1.7] text-paper-line">{CODE}</code>
            </pre>
          </div>
        </Container>
      </section>

      {/* Storage */}
      <section className="bg-white text-ink-800">
        <Container className="flex flex-col gap-16 py-24 md:py-[136px]">
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <h2 className="m-0 text-[40px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[56px]">{t("storage.title")}</h2>
            <div className="grid gap-7 sm:grid-cols-3">
              {(["own", "pcs", "several"] as const).map((k) => (
                <div key={k} className="flex flex-col gap-2.5 border-t border-ink-800 pt-6 pr-6">
                  <span className="text-[22px] font-semibold tracking-[-0.01em]">{t(`storage.${k}.title`)}</span>
                  <p className="m-0 text-base leading-[1.6] text-grey-600">{t(`storage.${k}.body`)}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: "images", src: "/v2/img/images.webp", fmts: ["JPEG", "PNG", "TIFF", "WebP", "HEIC", "DICOM"] },
              { k: "video", src: "/v2/img/video.webp", fmts: ["MP4", "WebM", "MOV", "Ogg", "AVI"] },
              { k: "multi", src: "/v2/img/f_proj.webp", fmts: ["HDF5", "TIFF", t("storage.multi.ir")] },
              { k: "large", src: "/v2/img/f_tile.webp", fmts: [t("storage.large.tiling")] },
            ].map((f) => (
              <div key={f.k} className="flex flex-col gap-4">
                <div className="relative aspect-[640/470] overflow-hidden rounded-lg">
                  <Image src={f.src} alt={t(`storage.${f.k}.title`)} fill sizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 100vw" className="object-cover" />
                  {f.k === "images" && <Badge className="top-3.5 left-3.5">{t("storage.images.badge")}</Badge>}
                  {f.k === "multi" && (
                    <>
                      <Badge className="top-3.5 left-3.5">{t("storage.multi.ir")}</Badge>
                      <Badge className="top-3.5 right-3.5">{t("storage.multi.rgb")}</Badge>
                    </>
                  )}
                  {f.k === "large" && <Badge className="bottom-3.5 left-3.5">{t("storage.large.badge")}</Badge>}
                  {f.k === "video" && (
                    <>
                      <span aria-hidden="true" className="absolute top-[42%] left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90">
                        <svg width="18" height="20" viewBox="0 0 18 20"><path d="M2 1 L17 10 L2 19 Z" fill="#0E0E0E" /></svg>
                      </span>
                      <div aria-hidden="true" className="absolute inset-x-3.5 bottom-3.5 h-1.5 rounded-[3px] bg-white/30">
                        <span className="absolute inset-y-0 left-0 w-[38%] rounded-[3px] bg-accent" />
                        {[12, 38, 64, 86].map((x) => (
                          <span key={x} style={{ left: `${x}%` }} className="absolute -top-1 h-3.5 w-[3px] bg-white" />
                        ))}
                      </div>
                    </>
                  )}
                </div>
                <span className="text-[22px] font-semibold tracking-[-0.01em]">{t(`storage.${f.k}.title`)}</span>
                <div className="flex flex-wrap gap-1.5">
                  {f.fmts.map((x) => <Pill key={x}>{x}</Pill>)}
                </div>
                <p className="m-0 text-[15px] leading-[1.6] text-grey-600">{t(`storage.${f.k}.body`)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Charts */}
      <section className="bg-ink-800 text-white">
        <Container className="grid items-center gap-16 py-24 md:py-[120px] lg:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col gap-[22px]">
            <h3 className="m-0 text-[32px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[44px]">{t("charts.title")}</h3>
            <p className="m-0 text-lg leading-[1.6] text-grey-300">{t("charts.p1")}</p>
            <p className="m-0 text-lg leading-[1.6] text-grey-300">{t("charts.p2")}</p>
          </div>
          <div className="flex flex-col gap-4 rounded-[10px] border border-[#2A2A2A] bg-ink-900 p-5 md:p-8" aria-hidden="true">
            <div className="flex justify-between gap-4">
              <span className="text-[15px] font-medium">{t("charts.chartTitle")}</span>
              <span className="text-[13px] text-grey-400">{t("charts.chartQuery")}</span>
            </div>
            <div className="grid h-[260px] grid-cols-6 gap-2 md:gap-[18px]">
              {BARS.map((b) => (
                <div key={b.label} className="flex h-full flex-col items-center justify-end gap-2.5">
                  <span style={{ height: `${b.h}%` }} className={`w-full rounded-t-[3px] ${b.hi ? "bg-accent" : "bg-ink-line-2"}`} />
                  <span className="text-[13px] text-grey-400">{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Next */}
      <section className="bg-paper-50">
        <Container className="grid gap-4 py-20 md:py-[104px] lg:grid-cols-[1.3fr_1fr]">
          <SmartLink href="/dataset-management" className="grid items-center gap-6 border border-ink-800 bg-white p-7 text-ink-800 sm:grid-cols-[1fr_220px] md:p-9">
            <div className="flex flex-col gap-3">
              <span className="text-[15px] text-grey-400">{t("next.nextK")}</span>
              <span className="text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[30px]">{t("next.nextTitle")}</span>
              <span className="inline-flex items-center gap-2 font-semibold">{t("next.nextLink")} <ArrowIcon /></span>
            </div>
            <Image src="/v2/img/img-43.webp" alt="" width={220} height={183} className="block h-auto w-[220px]" />
          </SmartLink>
          <SmartLink href="/labeling-tool" className="flex flex-col justify-center gap-3 bg-ink-800 p-7 text-white md:p-9">
            <span className="text-[15px] text-grey-400">{t("next.thenK")}</span>
            <span className="text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[30px]">{t("next.thenTitle")}</span>
            <span className="inline-flex items-center gap-2 font-semibold text-accent">{t("next.thenLink")} <ArrowIcon /></span>
          </SmartLink>
        </Container>
      </section>

      <FaqSection title={t("faq.title")} faqs={faqs} locale={locale} />

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <Image src="/v2/img/a-map-of-a-data-lake-images-grouped-by-w.webp" alt="" aria-hidden="true" width={2400} height={1080} sizes="90vw" className="absolute top-[-20%] right-[-10%] h-auto w-[90%] opacity-45" />
        <Container className="relative flex flex-col gap-7 py-28 md:py-[168px]">
          <h2 className="m-0 max-w-[760px] text-[44px] font-semibold leading-[0.98] tracking-[-0.035em] lg:text-[clamp(44px,5.4vw,80px)]">{t("cta.title")}</h2>
          <div className="max-w-[560px]">
            <p className="m-0 text-[19px] leading-[1.6] text-grey-300">{t("cta.lede")}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {talk("cta")}
            <ButtonLink href="/trial" variant="secondary" theme="dark" track={{ event: "free_tier_started", page: PAGE, section: "cta" }}>
              {t("cta.try")}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
