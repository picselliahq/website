import type { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import { locales, defaultLocale, type Locale } from "@/i18n/config";
import { routing } from "@/i18n/routing";
import { getCategories } from "@/lib/blog";
import { categorySlug } from "@/components/v2/pages/blog-category/categories";

function getLocalizedPath(pathname: string, locale: Locale): string {
  const pathnames = routing.pathnames as Record<string, string | Record<string, string>>;
  const entry = pathnames[pathname];
  if (!entry) return pathname;
  if (typeof entry === "string") return entry;
  return entry[locale] || pathname;
}

/** Lightweight frontmatter reader: avoids importing heavy MDX deps */
function readPostMeta(filePath: string): { date: string } | null {
  if (!fs.existsSync(filePath)) return null;
  const content = fs.readFileSync(filePath, "utf-8");
  const publishedMatch = content.match(/^published:\s*(false)/m);
  if (publishedMatch) return null;
  const dateMatch = content.match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})["']?/m);
  const updatedMatch = content.match(/^updated:\s*["']?(\d{4}-\d{2}-\d{2})["']?/m);
  return { date: updatedMatch?.[1] || dateMatch?.[1] || "2026-01-01" };
}

/** Per-post publish dates, keyed by every locale that has a published translation */
function getBlogPostsByLocale(): { slug: string; dates: Partial<Record<Locale, string>> }[] {
  const dir = path.join(process.cwd(), "content", "blog");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const slug = f.replace(/\.mdx$/, "");
      const enMeta = readPostMeta(path.join(dir, f));
      if (!enMeta) return null;

      const dates: Partial<Record<Locale, string>> = { [defaultLocale]: enMeta.date };
      for (const locale of locales) {
        if (locale === defaultLocale) continue;
        const localeMeta = readPostMeta(path.join(dir, locale, f));
        if (localeMeta) dates[locale] = localeMeta.date;
      }

      return { slug, dates };
    })
    .filter((p): p is { slug: string; dates: Partial<Record<Locale, string>> } => p !== null);
}

function getLocalizedPostPath(slug: string, locale: Locale): string {
  const entry = routing.pathnames["/blog/[slug]"] as Record<string, string>;
  const template = entry[locale] || `/blog/${slug}`;
  return template.replace("[slug]", slug);
}

/**
 * Per-page last-significant-edit timestamps. Pages rebuilt on the v2 design
 * carry the v2 rebuild date; untouched pages keep their earlier git date.
 * Update an entry when that page's content meaningfully changes.
 */
const V2_REBUILD = "2026-12-01T12:00:00+01:00";
const LAST_SIGNIFICANT_UPDATE: Record<string, string> = {
  "/": V2_REBUILD,
  "/product-overview": V2_REBUILD,
  "/use": V2_REBUILD,
  "/use/pharma": V2_REBUILD,
  "/use/logistics": V2_REBUILD,
  "/use/automotive": V2_REBUILD,
  "/pricing": V2_REBUILD,
  "/enterprise": V2_REBUILD,
  "/contact": V2_REBUILD,
  "/demo": V2_REBUILD,
  "/data-engine": V2_REBUILD,
  "/datalake": V2_REBUILD,
  "/dataset-management": V2_REBUILD,
  "/labeling-tool": V2_REBUILD,
  "/data-model": V2_REBUILD,
  "/ai-factory": V2_REBUILD,
  "/reliability-engine": V2_REBUILD,
  "/developers": V2_REBUILD,
  "/trial": V2_REBUILD,
  "/security": V2_REBUILD,
  "/about-us": V2_REBUILD,
  "/use-cases": V2_REBUILD,
  "/use-cases/pellencst": V2_REBUILD,
  "/use-cases/altaroad": V2_REBUILD,
  "/use-cases/ficha": V2_REBUILD,
  "/use-cases/sgs": V2_REBUILD,
  "/industry/manufacturing": V2_REBUILD,
  "/industry/waste-management": V2_REBUILD,
  "/industry/energy": V2_REBUILD,
  "/industry/aerospace": V2_REBUILD,
  "/industry/agriculture": V2_REBUILD,
  "/industry/defense": V2_REBUILD,
  "/compare": V2_REBUILD,
  "/compare/cvat": V2_REBUILD,
  "/compare/encord": V2_REBUILD,
  "/compare/roboflow": V2_REBUILD,
  "/compare/labelbox": V2_REBUILD,
  "/blog": V2_REBUILD,
  "/faq": "2026-08-25T16:19:56+02:00",
  "/white-papers": "2026-08-25T13:47:15+02:00",
  "/privacy": "2026-08-25T13:47:15+02:00",
  "/cookies": "2026-08-25T13:47:15+02:00",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.picsellia.com";

  // Live routes only. Retired pages redirect (next.config.ts) and stay out.
  const staticPages: { path: string }[] = [
    { path: "/" },
    { path: "/product-overview" },
    { path: "/use" },
    { path: "/use/pharma" },
    { path: "/use/logistics" },
    { path: "/use/automotive" },
    { path: "/pricing" },
    { path: "/enterprise" },
    { path: "/contact" },
    { path: "/demo" },
    { path: "/data-engine" },
    { path: "/datalake" },
    { path: "/dataset-management" },
    { path: "/labeling-tool" },
    { path: "/data-model" },
    { path: "/ai-factory" },
    { path: "/reliability-engine" },
    { path: "/developers" },
    { path: "/trial" },
    { path: "/security" },
    { path: "/about-us" },
    { path: "/use-cases" },
    { path: "/use-cases/pellencst" },
    { path: "/use-cases/altaroad" },
    { path: "/use-cases/ficha" },
    { path: "/use-cases/sgs" },
    { path: "/industry/manufacturing" },
    { path: "/industry/waste-management" },
    { path: "/industry/energy" },
    { path: "/industry/aerospace" },
    { path: "/industry/agriculture" },
    { path: "/industry/defense" },
    { path: "/compare" },
    { path: "/compare/cvat" },
    { path: "/compare/encord" },
    { path: "/compare/roboflow" },
    { path: "/compare/labelbox" },
    { path: "/blog" },
    { path: "/faq" },
    { path: "/white-papers" },
    { path: "/privacy" },
    { path: "/cookies" },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPages.flatMap((page) =>
    locales.map((locale) => {
      const localizedPath = getLocalizedPath(page.path, locale);
      const prefix = locale === defaultLocale ? "" : `/${locale}`;
      const url = `${baseUrl}${prefix}${localizedPath === "/" ? "" : localizedPath}`;

      const alternates: Record<string, string> = {};
      for (const l of locales) {
        const lPath = getLocalizedPath(page.path, l);
        const lPrefix = l === defaultLocale ? "" : `/${l}`;
        alternates[l] = `${baseUrl}${lPrefix}${lPath === "/" ? "" : lPath}`;
      }

      // priority/changeFrequency are intentionally not emitted: Google has
      // ignored both in sitemaps since 2020, they're dead weight on 277 URLs.
      return {
        url,
        lastModified: new Date(LAST_SIGNIFICANT_UPDATE[page.path] ?? V2_REBUILD),
        alternates: {
          languages: alternates,
        },
      };
    })
  );

  // Blog posts: lightweight reader to avoid bundling heavy MDX deps.
  // Each translated post gets its own entry with hreflang alternates, same
  // pattern as staticEntries above, so French articles are discoverable.
  const posts = getBlogPostsByLocale();
  const blogEntries: MetadataRoute.Sitemap = posts.flatMap((post) => {
    const availableLocales = locales.filter((l) => post.dates[l]);

    const alternates: Record<string, string> = {};
    for (const l of availableLocales) {
      const lPrefix = l === defaultLocale ? "" : `/${l}`;
      alternates[l] = `${baseUrl}${lPrefix}${getLocalizedPostPath(post.slug, l)}`;
    }

    return availableLocales.map((locale) => {
      const prefix = locale === defaultLocale ? "" : `/${locale}`;
      return {
        url: `${baseUrl}${prefix}${getLocalizedPostPath(post.slug, locale)}`,
        lastModified: new Date(post.dates[locale]!),
        alternates: {
          languages: alternates,
        },
      };
    });
  });

  // Blog categories, per locale that has posts in that category.
  const categoryPath = (slug: string, l: Locale) =>
    `${baseUrl}${l === defaultLocale ? "" : `/${l}`}${(
      (routing.pathnames["/blog/category/[slug]"] as Record<string, string>)[l] ||
      "/blog/category/[slug]"
    ).replace("[slug]", slug)}`;
  const slugsByLocale = Object.fromEntries(
    locales.map((l) => [l, new Set(getCategories(l).map(categorySlug))])
  ) as Record<Locale, Set<string>>;
  const allCategorySlugs = Array.from(new Set(locales.flatMap((l) => Array.from(slugsByLocale[l]))));
  const categoryEntries: MetadataRoute.Sitemap = allCategorySlugs.flatMap((slug) => {
    const available = locales.filter((l) => slugsByLocale[l].has(slug));
    const languages: Record<string, string> = {};
    for (const l of available) languages[l] = categoryPath(slug, l);
    return available.map((l) => ({
      url: categoryPath(slug, l),
      lastModified: new Date(LAST_SIGNIFICANT_UPDATE["/blog"]),
      alternates: { languages },
    }));
  });

  return [...staticEntries, ...blogEntries, ...categoryEntries];
}
