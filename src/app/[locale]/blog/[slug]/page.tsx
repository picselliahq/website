import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  getAllSlugs,
  getPostBySlug,
  getAllPosts,
  extractTableOfContents,
  hasLocalePost,
} from "@/lib/blog";
import { mdxComponents } from "@/components/blog/MDXComponents";
import TableOfContents from "@/components/blog/TableOfContents";
import { ArrowIcon, ButtonLink, SmartLink } from "@/components/v2";
import PostNewsletter from "@/components/v2/pages/blog-post/PostNewsletter";
import { categorySlug } from "@/components/v2/pages/blog-category/categories";
import { JsonLd, articleJsonLd, breadcrumbJsonLd } from "@/lib/json-ld";
import { localizedUrl } from "@/lib/seo";
import { locales, defaultLocale } from "@/i18n/config";
import rehypeShiki from "./rehype-shiki";

type Props = {
  params: Promise<{ slug: string; locale: string }>;
};

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale } = await params;
  const post = getPostBySlug(slug, locale);
  if (!post) return {};

  const href = { pathname: "/blog/[slug]" as const, params: { slug } };
  const canonical = localizedUrl(href, locale);

  // Only list a locale in hreflang if that locale has its own translated file.
  const translatedLocales = locales.filter((l) => hasLocalePost(slug, l));
  const languages: Record<string, string> = {};
  for (const l of translatedLocales) languages[l] = localizedUrl(href, l);
  if (translatedLocales.includes(defaultLocale)) {
    languages["x-default"] = localizedUrl(href, defaultLocale);
  }

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    alternates: { canonical, languages },
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      type: "article",
      publishedTime: post.frontmatter.date,
      modifiedTime: post.frontmatter.updated,
      authors: [post.frontmatter.author.name],
      images: post.frontmatter.image ? [post.frontmatter.image] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      images: post.frontmatter.image ? [post.frontmatter.image] : [],
    },
  };
}

function formatDate(dateStr: string, locale: string): string {
  return new Date(dateStr).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

const sectionH2 = "text-[32px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[44px]";

export default async function BlogPostPage({ params }: Props) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2_blog_post" });
  const post = getPostBySlug(slug, locale);
  if (!post) notFound();

  const { frontmatter } = post;
  const toc = extractTableOfContents(post.content);
  const catSlug = categorySlug(frontmatter.category);

  const others = getAllPosts(locale).filter((p) => p.slug !== slug);
  const sameCategory = others.filter((p) => p.frontmatter.category === frontmatter.category);
  const related = [...sameCategory, ...others.filter((p) => p.frontmatter.category !== frontmatter.category)].slice(0, 3);

  return (
    <>
      <JsonLd data={articleJsonLd(post, slug, locale)} />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: "Blog", url: "/blog" },
            { name: frontmatter.title, url: `/blog/${slug}` },
          ],
          locale,
        )}
      />

      {/* Hero */}
      <section className="bg-paper pt-nav text-ink-800">
        <div className="mx-auto flex max-w-site flex-col gap-10 px-5 pt-12 md:gap-12 md:px-10 md:pt-[72px]">
          <div className="flex max-w-[880px] flex-col gap-6">
            <p className="text-[14px] text-grey-500">
              <SmartLink href="/blog" className="hover:text-ink-800">{t("breadcrumbBlog")}</SmartLink>
              {" / "}
              <SmartLink href={`/blog/category/${catSlug}`} className="hover:text-ink-800">{frontmatter.category}</SmartLink>
            </p>
            <h1 className="text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] lg:text-[64px]">{frontmatter.title}</h1>
            <p className="max-w-[720px] text-[18px] leading-[1.55] text-grey-600 md:text-[21px]">{frontmatter.description}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-[15px] text-grey-600">
              <span className="inline-flex items-center gap-2.5">
                <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-full bg-ink-800">
                  <span className="size-2.5 rounded-full bg-accent" />
                </span>
                <span className="font-medium text-ink-800">{frontmatter.author.name}</span>
              </span>
              <time dateTime={frontmatter.date}>{formatDate(frontmatter.date, locale)}</time>
              {frontmatter.updated && (
                <span>
                  {t("updated")} <time dateTime={frontmatter.updated}>{formatDate(frontmatter.updated, locale)}</time>
                </span>
              )}
              <span>{post.readingTime}</span>
            </div>
          </div>
          {frontmatter.image && (
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] md:aspect-[21/9]">
              <Image
                src={frontmatter.image}
                alt={frontmatter.imageAlt || frontmatter.title}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* Body: TOC, article, aside */}
      <section className="bg-paper text-ink-800">
        <div className="mx-auto grid max-w-site grid-cols-1 items-start gap-12 px-5 pb-20 pt-12 md:px-10 md:pb-[120px] md:pt-16 lg:grid-cols-[minmax(0,700px)_260px] lg:justify-between xl:grid-cols-[220px_minmax(0,700px)_260px]">
          <div className="hidden self-stretch xl:block">
            {toc.length > 0 && <TableOfContents items={toc} title={t("toc")} />}
          </div>

          <article className="min-w-0 [&>div:first-child>*:first-child]:mt-0">
            <div>
              <MDXRemote
                source={post.content}
                components={mdxComponents}
                options={{ mdxOptions: { rehypePlugins: [rehypeShiki] } }}
              />
            </div>
            {frontmatter.tags.length > 0 && (
              <div className="mt-16 flex flex-wrap gap-2.5 border-t border-paper-line pt-7">
                {frontmatter.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-grey-300 px-3 py-1.5 text-[14px] text-grey-700">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </article>

          <div className="self-stretch">
            <aside className="sticky top-8 flex flex-col gap-4 rounded-[6px] bg-ink-900 p-6 text-white">
              <span className="inline-flex items-center gap-2 self-start rounded-full border border-accent px-3 py-1.5 text-[13px] font-medium">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {t("aside.badge")}
              </span>
              <span className="text-[20px] font-semibold leading-[1.3]">{t("aside.title")}</span>
              <span className="text-[15px] leading-[1.55] text-grey-300">{t("aside.lede")}</span>
              <ButtonLink
                href="/contact"
                size="sm"
                className="w-full justify-center"
                track={{ event: "cta_talk_to_engineer", page: "blog-post", section: "aside", blog_slug: slug }}
              >
                {t("aside.cta")}
              </ButtonLink>
              <SmartLink href="/industry/manufacturing" className="inline-flex items-center gap-1.5 text-[14px] text-grey-300 hover:text-white">
                {t("aside.secondary")} <ArrowIcon className="size-3.5" />
              </SmartLink>
            </aside>
          </div>
        </div>
      </section>

      {/* Keep reading */}
      {related.length > 0 && (
        <section className="bg-paper-100 text-ink-800">
          <div className="mx-auto flex max-w-site flex-col gap-10 px-5 py-20 md:px-10 md:py-28">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className={sectionH2}>{t("keepReading.title")}</h2>
              <SmartLink href="/blog" className="inline-flex items-center gap-2 border-b border-current pb-[3px] text-[16px] font-semibold text-ink-800">
                {t("keepReading.all")} <ArrowIcon />
              </SmartLink>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {related.map((p) => (
                <SmartLink key={p.slug} href={`/blog/${p.slug}`} className="pcs-card group flex min-w-0 flex-col gap-4 text-ink-800">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-paper-line">
                    {p.frontmatter.image && (
                      <Image src={p.frontmatter.image} alt="" fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
                    )}
                  </div>
                  <span className="text-[14px] text-grey-500">
                    {p.frontmatter.category} · {formatDate(p.frontmatter.date, locale)}
                  </span>
                  <span className="text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] md:text-[22px]">{p.frontmatter.title}</span>
                </SmartLink>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="bg-ink-900 text-white">
        <div className="mx-auto flex max-w-site flex-wrap items-end gap-x-20 gap-y-8 px-5 py-20 md:px-10 md:py-[104px]">
          <div className="flex flex-[1.2_1_480px] flex-col gap-4 max-sm:basis-full">
            <h2 className={sectionH2}>{t("newsletter.title")}</h2>
            <p className="text-[18px] leading-[1.6] text-grey-300">{t("newsletter.lede")}</p>
          </div>
          <PostNewsletter slug={slug} />
        </div>
      </section>
    </>
  );
}
