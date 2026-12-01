import { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { JsonLd, breadcrumbJsonLd } from "@/lib/json-ld";
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { localizedUrl, localizedAlternates } from "@/lib/seo";
import { groupLines, renderInline } from "@/lib/policy-markdown";

const PRIVACY_LINK_CLASS = "text-ink-800 underline underline-offset-4 hover:text-grey-600";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'privacy.metadata' });
  const canonical = localizedUrl("/privacy", locale);
  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical,
      languages: localizedAlternates("/privacy"),
    },
    openGraph: {
      title: t('ogTitle'),
      description: t('ogDescription'),
      url: canonical,
    },
  };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'privacy' });
  const tSections = t.raw('sections') as Array<{id: string; title: string; content: string}>;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Privacy Policy", url: "/privacy" }], locale)}
      />
      {/* Hero Section */}
      <section className="pt-[156px] lg:pt-[164px] pb-16 border-b border-paper-line">
        <div className="max-w-4xl mx-auto px-5 md:px-10">
          <div className="mb-8">
            <span className="text-ink-800 text-sm font-medium">
              {t('legalLabel')}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold mb-6 tracking-tight">
            {t('title')}
          </h1>

          <p className="text-lg text-grey-600 mb-8 max-w-2xl">
            {t('subtitle')}
          </p>

          <div className="flex items-center gap-6 text-sm text-grey-500">
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>{t('lastUpdated')}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <span>{t('gdprCompliant')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="py-12 border-b border-paper-line bg-paper-100">
        <div className="max-w-4xl mx-auto px-5 md:px-10">
          <h2 className="text-sm font-semibold text-grey-600 mb-4">
            {t('tableOfContents')}
          </h2>
          <nav className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {tSections.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="text-sm text-grey-600 hover:text-ink-800 transition-colors py-1"
              >
                <span className="text-grey-500 mr-2">
                  {index + 1}.
                </span>
                {section.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-5 md:px-10">
          <div className="space-y-16">
            {tSections.map((section, index) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-24"
              >
                <div className="flex items-start gap-4 mb-6">
                  <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-use/10 text-ink-800 flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </span>
                  <h2 className="text-2xl font-semibold text-ink-800 pt-0.5">
                    {section.title}
                  </h2>
                </div>
                <div className="pl-12 prose prose-invert max-w-none">
                  {section.content.split("\n\n").map((paragraph, i) => {
                    // Handle tables
                    if (paragraph.includes("|--------")) {
                      const lines = paragraph.split("\n");
                      const headers = lines[0]
                        .split("|")
                        .filter(Boolean)
                        .map((h) => h.trim());
                      const rows = lines.slice(2).map((line) =>
                        line
                          .split("|")
                          .filter(Boolean)
                          .map((cell) => cell.trim()),
                      );

                      return (
                        <div key={i} className="overflow-x-auto my-6">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b border-paper-line">
                                {headers.map((header, hi) => (
                                  <th
                                    key={hi}
                                    className="text-left py-3 pr-4 font-semibold text-ink-800"
                                  >
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {rows.map((row, ri) => (
                                <tr
                                  key={ri}
                                  className="border-b border-paper-line"
                                >
                                  {row.map((cell, ci) => (
                                    <td
                                      key={ci}
                                      className="py-3 pr-4 text-grey-600"
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      );
                    }

                    return (
                      <div key={i}>
                        {groupLines(paragraph).map((block, bi) =>
                          block.list ? (
                            <ul
                              key={bi}
                              className="list-disc list-inside space-y-2 my-4 text-grey-600"
                            >
                              {block.lines.map((item, li) => (
                                <li
                                  key={li}
                                  dangerouslySetInnerHTML={{ __html: renderInline(item, PRIVACY_LINK_CLASS) }}
                                />
                              ))}
                            </ul>
                          ) : (
                            <p
                              key={bi}
                              className="text-grey-600 leading-relaxed my-4"
                              dangerouslySetInnerHTML={{
                                __html: block.lines.map((line) => renderInline(line, PRIVACY_LINK_CLASS)).join("<br />"),
                              }}
                            />
                          ),
                        )}
                      </div>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related Pages */}
      <section className="py-16 border-t border-paper-line bg-paper-100">
        <div className="max-w-4xl mx-auto px-5 md:px-10">
          <h2 className="text-xl font-semibold text-ink-800 mb-8">
            {t('relatedPolicies')}
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <Link
              href="/cookies"
              className="rounded-[10px] border border-paper-line bg-paper p-6 hover:border-use/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-use/10 flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-ink-800"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-ink-800 mb-1">
                {t('cookiePolicy')}
              </h3>
              <p className="text-sm text-grey-500">
                {t('cookiePolicyDesc')}
              </p>
            </Link>

            <Link
              href="/enterprise"
              className="rounded-[10px] border border-paper-line bg-paper p-6 hover:border-use/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-use/10 flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-ink-800"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-ink-800 mb-1">
                {t('securityLink')}
              </h3>
              <p className="text-sm text-grey-500">
                {t('securityLinkDesc')}
              </p>
            </Link>

            <Link
              href="/contact"
              className="rounded-[10px] border border-paper-line bg-paper p-6 hover:border-use/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-ink-800"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-ink-800 mb-1">
                {t('contactUs')}
              </h3>
              <p className="text-sm text-grey-500">
                {t('contactUsDesc')}
              </p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
