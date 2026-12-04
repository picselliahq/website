import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import { getAllPosts } from "@/lib/blog-meta";
import { JsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/json-ld";
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { Container, Section, SmartLink, ArrowIcon, cx } from "@/components/v2";
import type { BlogPostMeta } from "@/types/blog";
import LoadMore from "@/components/v2/pages/blog/LoadMore";
import NewsletterForm from "@/components/v2/pages/blog/NewsletterForm";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog.metadata" });
  const canonical = localizedUrl("/blog", locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical, languages: localizedAlternates("/blog") },
    openGraph: { title: t("ogTitle"), description: t("ogDescription"), url: canonical },
  };
}

// Design imagery from the handoff, keyed by post slug. Other posts use their own hero image.
const DESIGN_IMAGES: Record<string, string> = {
  "mlops-for-computer-vision-complete-guide": "/v2/img/p_metrics.webp",
  "roboflow-alternatives-for-enterprise-computer-vision-teams": "/v2/img/p_studio.webp",
  "model-monitoring-for-machine-learning-in-production": "/v2/img/p_ks.webp",
  "best-image-annotation-tools-for-machine-learning": "/v2/img/p_labeling.webp",
  "computer-vision-use-cases-by-industry": "/v2/img/m_carline.webp",
  "picsellia-atlas-open-source-ai-co-pilot": "/v2/img/bl_atlas.webp",
  "precision-agriculture-computer-vision-crop-health-monitoring": "/v2/img/ag_crops.webp",
  "anomaly-detection-manufacturing": "/v2/img/b_hero.webp",
  "synthetic-data-for-manufacturing-datasets": "/v2/img/m_line.webp",
  "sahi-computer-vision-tiling": "/v2/img/f_tile.webp",
  "picsellia-visual-search-explore-image-data": "/v2/img/p_umap.webp",
  "2025-trends-in-computer-vision-what-to-expect": "/v2/img/e_wind.webp",
  "ai-livestock-monitoring-animal-welfare-farm-productivity": "/v2/img/bl_livestock.webp",
  "hyperparameters-in-computer-vision": "/v2/img/p_loss.webp",
};
const FALLBACK_IMAGE = "/v2/img/p_deploy.webp";

const FEATURED_SLUG = "mlops-for-computer-vision-complete-guide";
const MOST_READ_SLUGS = ["roboflow-alternatives-for-enterprise-computer-vision-teams", "model-monitoring-for-machine-learning-in-production"];
const GUIDE_SLUGS = [
  "best-image-annotation-tools-for-machine-learning",
  "computer-vision-use-cases-by-industry",
  "roboflow-alternatives-for-enterprise-computer-vision-teams",
  "cost-of-tools-stitching",
];

const CATEGORY_LINKS = [
  { key: "computerVision", href: "/blog/category/computer-vision" },
  { key: "mlops", href: "/blog/category/mlops" },
  { key: "dataManagement", href: "/blog/category/data-management" },
  { key: "product", href: "/blog/category/product" },
  { key: "customerStories", href: "/use-cases" },
  { key: "news", href: "/blog/category/news" },
] as const;

const imageFor = (p: BlogPostMeta) => DESIGN_IMAGES[p.slug] ?? p.frontmatter.image ?? FALLBACK_IMAGE;
const altFor = (p: BlogPostMeta) => (DESIGN_IMAGES[p.slug] ? "" : p.frontmatter.imageAlt ?? "");

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_blog" });
  const posts = getAllPosts(locale);
  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  const pick = (slugs: string[]) => slugs.map((s) => bySlug.get(s)).filter((p): p is BlogPostMeta => Boolean(p));

  const featured = bySlug.get(FEATURED_SLUG) ?? posts[0];
  const mostRead = pick(MOST_READ_SLUGS);
  const guides = pick(GUIDE_SLUGS);
  const latest = posts.filter((p) => p.slug !== featured?.slug);

  const fmtDate = (d: string) =>
    new Date(d).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  const meta = "text-[12px] text-grey-500";

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Blog", url: "/blog" }], locale)} />
      <JsonLd data={webPageJsonLd("/blog", "2026-12-01", locale)} />

      {/* Hero */}
      <section className="bg-paper-50 pt-nav text-ink-800">
        <Container className="pb-20 pt-12 md:pb-24 md:pt-16">
          <div className="flex flex-col gap-8 border-b-2 border-ink-800 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[760px]">
              <h1 className="text-[72px] font-semibold leading-[0.95] tracking-[-0.04em] md:text-[120px]">{t("hero.title")}</h1>
              <p className="mt-5 max-w-[560px] text-[17px] leading-[1.6] text-grey-600">{t("hero.lede")}</p>
              <div className="mt-6 flex max-w-[520px] flex-wrap gap-2">
                <SmartLink href="/blog" className="rounded-full bg-ink-800 px-4 py-2 text-[13px] font-medium text-white">
                  {t("categories.all")}
                </SmartLink>
                {CATEGORY_LINKS.map((c) => (
                  <SmartLink key={c.key} href={c.href} className="rounded-full border border-paper-line bg-white px-4 py-2 text-[13px] font-medium text-grey-700 transition-colors hover:border-ink-800">
                    {t(`categories.${c.key}`)}
                  </SmartLink>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
            {featured && (
              <SmartLink href={`/blog/${featured.slug}`} className="pcs-card group flex flex-col">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[8px] bg-ink-800">
                  <Image src={imageFor(featured)} alt={altFor(featured)} fill priority sizes="(min-width:1024px) 700px, 100vw" className="object-cover" />
                </div>
                <span className={cx(meta, "mt-5")}>
                  {t("featured")} · {featured.frontmatter.category} · {fmtDate(featured.frontmatter.date)} · {featured.readingTime}
                </span>
                <span className="mt-4 text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[44px]">{featured.frontmatter.title}</span>
                <span className="mt-5 max-w-[640px] text-[16px] leading-[1.7] text-grey-600">{featured.frontmatter.description}</span>
              </SmartLink>
            )}
            <div className="flex flex-col">
              <span className="border-b border-paper-line pb-3 text-[14px] font-medium">{t("mostRead")}</span>
              {mostRead.map((p) => (
                <SmartLink key={p.slug} href={`/blog/${p.slug}`} className="pcs-card group flex gap-5 border-b border-paper-line py-6">
                  <div className="relative aspect-[4/3] w-[120px] shrink-0 overflow-hidden rounded-[6px] bg-ink-800 sm:w-[180px]">
                    <Image src={imageFor(p)} alt={altFor(p)} fill sizes="180px" className="object-cover" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className={meta}>{p.frontmatter.category} · {p.readingTime}</span>
                    <span className="text-[17px] font-semibold leading-[1.3] md:text-[20px]">{p.frontmatter.title}</span>
                  </div>
                </SmartLink>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Guides and comparisons */}
      <Section tone="black" spacing="md" containerClassName="text-white">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-[36px] font-semibold tracking-[-0.02em] md:text-[48px]">{t("guides.title")}</h2>
          <SmartLink href="/compare/roboflow" className="inline-flex items-center gap-2 text-[15px] font-semibold text-accent">
            {t("guides.compare")} <ArrowIcon />
          </SmartLink>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((p, i) => (
            <SmartLink key={p.slug} href={`/blog/${p.slug}`} className="pcs-card group flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-ink-800">
                <Image src={imageFor(p)} alt={altFor(p)} fill sizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 100vw" className="object-cover grayscale" />
                <span className="absolute left-3 top-3 flex size-7 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-ink-800">{i + 1}</span>
              </div>
              <span className="mt-4 text-[12px] text-grey-400">{p.frontmatter.category} · {p.readingTime}</span>
              <span className="mt-2 text-[18px] font-semibold leading-[1.3]">{p.frontmatter.title}</span>
            </SmartLink>
          ))}
        </div>
      </Section>

      {/* Latest posts */}
      <Section tone="light" spacing="md" containerClassName="text-ink-800">
        <h2 className="mb-10 text-[36px] font-semibold tracking-[-0.02em] md:text-[48px]">{t("latest.title")}</h2>
        <LoadMore label={t("latest.loadMore")}>
          {latest.map((p) => (
            <SmartLink key={p.slug} href={`/blog/${p.slug}`} className="pcs-card group flex flex-col">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-ink-800">
                <Image src={imageFor(p)} alt={altFor(p)} fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover" />
              </div>
              <span className={cx(meta, "mt-4")}>{p.frontmatter.category} · {fmtDate(p.frontmatter.date)}</span>
              <span className="mt-2 text-[19px] font-semibold leading-[1.3]">{p.frontmatter.title}</span>
            </SmartLink>
          ))}
        </LoadMore>
      </Section>

      {/* Newsletter */}
      <section className="bg-accent text-ink-800">
        <Container className="grid grid-cols-1 items-center gap-8 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-[32px] font-semibold tracking-[-0.02em] md:text-[44px]">{t("newsletter.title")}</h2>
            <p className="mt-3 max-w-[520px] text-[16px] leading-[1.6]">{t("newsletter.lede")}</p>
          </div>
          <NewsletterForm />
        </Container>
      </section>
    </>
  );
}
