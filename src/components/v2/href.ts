import type { ComponentProps } from "react";
import type { Link } from "@/i18n/navigation";

export type AppHref = ComponentProps<typeof Link>["href"];

export function isExternalHref(href: string) {
  return /^(https?:|mailto:|tel:|#)/.test(href);
}

/**
 * Turns a plain internal path ("/contact?topic=use", "/blog/my-post",
 * "/blog/category/mlops#top") into the typed href next-intl expects.
 */
export function toAppHref(href: string): AppHref {
  const [beforeHash, hash] = href.split("#");
  const [path, search] = beforeHash.split("?");
  const query: Record<string, string> = {};
  if (search) new URLSearchParams(search).forEach((v, k) => (query[k] = v));
  const extra = {
    ...(search ? { query } : {}),
    ...(hash ? { hash } : {}),
  };

  const cat = path.match(/^\/blog\/category\/([^/]+)\/?$/);
  if (cat) return { pathname: "/blog/category/[slug]", params: { slug: cat[1] }, ...extra } as AppHref;
  const post = path.match(/^\/blog\/([^/]+)\/?$/);
  if (post) return { pathname: "/blog/[slug]", params: { slug: post[1] }, ...extra } as AppHref;
  const legacy = path.match(/^\/post\/([^/]+)\/?$/);
  if (legacy) return { pathname: "/post/[slug]", params: { slug: legacy[1] }, ...extra } as AppHref;

  if (!search && !hash) return path as AppHref;
  return { pathname: path, ...extra } as AppHref;
}
