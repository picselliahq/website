import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getAllPosts, getCategories } from "@/lib/blog-meta";
import { JsonLd, breadcrumbJsonLd, itemListJsonLd } from "@/lib/json-ld";
import { localizedAlternates, localizedUrl } from "@/lib/seo";
import { routing } from "@/i18n/routing";
import { SmartLink, cx } from "@/components/v2";
import CategoryNewsletter from "@/components/v2/pages/blog-category/CategoryNewsletter";
import { CATEGORY_PILLS, categorySlug } from "@/components/v2/pages/blog-category/categories";

type Params = { locale: string; slug: string };

const FALLBACK_IMAGES = ["/v2/img/p_metrics.webp", "/v2/img/p_deploy.webp"];

function resolveCategory(slug: string, locale: string) {
  const name = getCategories(locale).find((c) => categorySlug(c) === slug);
  if (!name) return null;
  const posts = getAllPosts(locale).filter((p) => p.frontmatter.category === name);
  return { name, posts };
}

function formatDate(date: string, locale: string) {
  return new Date(date).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getCategories(locale).map((c) => ({ locale, slug: categorySlug(c) })),
  );
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const category = resolveCategory(slug, locale);
  if (!category) return {};
  const t = await getTranslations({ locale, namespace: "v2_blog_category" });
  const href = { pathname: "/blog/category/[slug]" as const, params: { slug } };
  const canonical = localizedUrl(href, locale);
  const title = `${category.name} | Picsellia Blog`;
  const description = t.has(`descriptions.${slug}`)
    ? t(`descriptions.${slug}`)
    : t("listTitle", { category: category.name });
  return {
    title,
    description,
    alternates: { canonical, languages: localizedAlternates(href) },
    openGraph: { title, description, url: canonical },
  };
}

export default async function BlogCategoryPage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const category = resolveCategory(slug, locale);
  if (!category) notFound();
  const t = await getTranslations({ locale, namespace: "v2_blog_category" });
  const { name, posts } = category;
  const featured = posts.slice(0, 2);
  const rest = posts.slice(2);
  const description = t.has(`descriptions.${slug}`) ? t(`descriptions.${slug}`) : null;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: t("breadcrumbBlog"), url: localizedUrl("/blog", locale) },
            { name, url: localizedUrl({ pathname: "/blog/category/[slug]", params: { slug } }, locale) },
          ],
          locale,
        )}
      />
      <JsonLd
        data={itemListJsonLd(
          posts.map((p) => ({ name: p.frontmatter.title, description: p.frontmatter.description, url: localizedUrl({ pathname: "/blog/[slug]", params: { slug: p.slug } }, locale) })),
          locale,
        )}
      />

      <section className="bg-ink-900 pt-nav text-paper">
        <div className="mx-auto flex max-w-site flex-col gap-14 px-5 pt-10 pb-20 md:px-10 md:pt-14 md:pb-28">
          <div className="flex flex-col gap-7 border-b border-[#333333] pb-8">
            <p className="text-sm font-medium text-grey-400">
              <SmartLink href="/blog" className="text-grey-400 hover:text-paper">
                {t("breadcrumbBlog")}
              </SmartLink>{" "}
              / {t("breadcrumbCategory")}
            </p>
            <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
              <h1 className="text-[clamp(56px,9vw,140px)] leading-[0.9] font-semibold tracking-[-0.05em] break-words">
                {name}
              </h1>
              <span className="text-lg text-grey-400">{t("count", { count: posts.length })}</span>
            </div>
            {description && <p className="text-[17px] leading-[1.6] text-grey-300 md:text-[19px]">{description}</p>}
            <div className="flex flex-wrap gap-2">
              {CATEGORY_PILLS.map((pill) => {
                const active = pill.slug === slug;
                return (
                  <SmartLink
                    key={pill.key}
                    href={pill.href}
                    className={cx(
                      "rounded-full px-4 py-2 text-[15px] transition-colors",
                      active
                        ? "bg-paper text-ink-900"
                        : "border border-ink-line-2 text-grey-300 hover:border-grey-400 hover:text-paper",
                    )}
                  >
                    {t(`pills.${pill.key}`)}
                  </SmartLink>
                );
              })}
            </div>
          </div>

          {featured.length > 0 && (
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              {featured.map((post, i) => (
                <SmartLink key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col gap-[18px] text-paper">
                  <span className="relative block aspect-video overflow-hidden rounded-lg">
                    <Image
                      src={post.frontmatter.image ?? FALLBACK_IMAGES[i % FALLBACK_IMAGES.length]}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 600px, 100vw"
                      className="object-cover object-left-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.02]"
                    />
                  </span>
                  <span className="text-sm text-grey-400">
                    {t("readTime", { date: formatDate(post.frontmatter.date, locale), time: post.readingTime })}
                  </span>
                  <span className="text-[24px] leading-[1.12] font-semibold tracking-[-0.02em] md:text-[30px]">
                    {post.frontmatter.title}
                  </span>
                  <span className="line-clamp-2 text-base leading-[1.55] text-grey-300">{post.frontmatter.description}</span>
                </SmartLink>
              ))}
            </div>
          )}
        </div>
      </section>

      {rest.length > 0 && (
        <section className="bg-paper-50 text-ink-800">
          <div className="mx-auto flex max-w-site flex-col gap-6 px-5 pt-16 pb-20 md:px-10 md:pt-24 md:pb-32">
            <h2 className="text-[30px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[40px]">
              {t("listTitle", { category: name })}
            </h2>
            <div className="border-b border-[#D6D3D1]">
              {rest.map((post) => (
                <SmartLink
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group grid grid-cols-1 items-baseline gap-2 border-t border-[#D6D3D1] py-7 text-ink-800 md:grid-cols-[180px_1fr_120px] md:gap-8"
                >
                  <span className="text-[15px] text-[#78716C]">{formatDate(post.frontmatter.date, locale)}</span>
                  <div className="flex flex-col gap-2">
                    <span className="text-xl leading-[1.2] font-semibold tracking-[-0.01em] group-hover:underline md:text-2xl">
                      {post.frontmatter.title}
                    </span>
                    <span className="line-clamp-2 text-base leading-[1.55] text-[#57534E]">{post.frontmatter.description}</span>
                  </div>
                  <span className="text-[15px] text-[#78716C] md:text-right">{post.readingTime}</span>
                </SmartLink>
              ))}
            </div>
          </div>
        </section>
      )}

      <CategoryNewsletter
        slug={slug}
        title={t("newsletter.title", { category: name })}
        label={t("newsletter.label")}
        placeholder={t("newsletter.placeholder")}
        submit={t("newsletter.submit")}
      />
    </>
  );
}
