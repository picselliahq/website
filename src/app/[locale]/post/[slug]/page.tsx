import { permanentRedirect } from "next/navigation";
import { defaultLocale } from "@/i18n/config";

type Props = {
  params: Promise<{ slug: string; locale: string }>;
};

// Legacy post URLs (/post/{slug}, /fr/article/{slug}) now live under /blog/{slug}.
export default async function LegacyPostRedirect({ params }: Props) {
  const { slug, locale } = await params;
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  permanentRedirect(`${prefix}/blog/${slug}`);
}
