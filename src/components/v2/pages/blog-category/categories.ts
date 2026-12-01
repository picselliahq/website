export function categorySlug(category: string): string {
  return category
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Category pills shown in the hero, in handoff order. */
export const CATEGORY_PILLS: { key: string; href: string; slug?: string }[] = [
  { key: "all", href: "/blog" },
  { key: "computerVision", href: "/blog/category/computer-vision", slug: "computer-vision" },
  { key: "mlops", href: "/blog/category/mlops", slug: "mlops" },
  { key: "dataManagement", href: "/blog/category/data-management", slug: "data-management" },
  { key: "product", href: "/blog/category/product", slug: "product" },
  { key: "customerStories", href: "/use-cases" },
  { key: "news", href: "/blog/category/news", slug: "news" },
];
