import type { BlogPost } from "@/types/blog";

const BASE_URL = "https://www.picsellia.com";

function toInLanguage(locale?: string): string {
  return locale === "fr" ? "fr-FR" : "en-US";
}

export function organizationJsonLd(locale?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Picsellia",
    url: BASE_URL,
    logo: `${BASE_URL}/icon.svg`,
    sameAs: [
      "https://github.com/picselliahq",
      "https://linkedin.com/company/picsellia",
      "https://x.com/picsellia",
      "https://www.youtube.com/@picselliahq",
    ],
    description:
      "Picsellia runs computer vision for industrial teams: store and label images, train, deploy and monitor models in SaaS, your cloud or on-prem.",
    inLanguage: toInLanguage(locale),
  };
}

export function articleJsonLd(post: BlogPost, slug: string, locale?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.frontmatter.title,
    description: post.frontmatter.description,
    image: post.frontmatter.image
      ? `${BASE_URL}${post.frontmatter.image}`
      : undefined,
    datePublished: post.frontmatter.date,
    dateModified: post.frontmatter.updated || post.frontmatter.date,
    author: {
      "@type": "Person",
      name: post.frontmatter.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: "Picsellia",
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/icon.svg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE_URL}/blog/${slug}`,
    },
    inLanguage: toInLanguage(locale),
  };
}

export function breadcrumbJsonLd(
  items: { name: string; url: string }[],
  locale?: string,
) {
  const homeItem = {
    "@type": "ListItem",
    position: 1,
    name: locale === "fr" ? "Accueil" : "Home",
    item: locale === "fr" ? `${BASE_URL}/fr` : BASE_URL,
  };
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      homeItem,
      ...items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: item.name,
        item: `${BASE_URL}${item.url}`,
      })),
    ],
    inLanguage: toInLanguage(locale),
  };
}

export function faqJsonLd(
  questions: { question: string; answer: string }[],
  locale?: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
    inLanguage: toInLanguage(locale),
  };
}

/**
 * Minimal WebPage schema carrying a real dateModified — pass the actual
 * date the page's content was last substantively edited, not today's date
 * on every build. Static marketing pages have no CMS-tracked edit date, so
 * this has to be maintained by hand as pages change.
 */
export function webPageJsonLd(url: string, dateModified: string, locale?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${BASE_URL}${url}`,
    url: `${BASE_URL}${url}`,
    dateModified,
    inLanguage: toInLanguage(locale),
  };
}

export type FounderInput = { id: string; name: string; jobTitle: string; image?: string };

function founderId(id: string) {
  return `${BASE_URL}/about-us#${id}`;
}

/**
 * Person entity for a founder named on /about-us. `id` builds a stable @id so
 * the Organization's `founder` list can reference the same node.
 */
export function founderPersonJsonLd(founder: FounderInput, locale?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": founderId(founder.id),
    name: founder.name,
    jobTitle: founder.jobTitle,
    image: founder.image ? `${BASE_URL}${founder.image}` : undefined,
    worksFor: { "@type": "Organization", name: "Picsellia", url: BASE_URL },
    inLanguage: toInLanguage(locale),
  };
}

/**
 * The shared Organization schema extended with founding facts stated on
 * /about-us (founding date and founders).
 */
export function aboutOrganizationJsonLd(
  { foundingDate, founders }: { foundingDate: string; founders: FounderInput[] },
  locale?: string,
) {
  return {
    ...organizationJsonLd(locale),
    foundingDate,
    founder: founders.map((f) => ({
      "@type": "Person",
      "@id": founderId(f.id),
      name: f.name,
      jobTitle: f.jobTitle,
    })),
  };
}

/**
 * Article schema for a customer case study page (no blog frontmatter).
 * `about` names the customer organization.
 */
export function caseStudyJsonLd(
  {
    url,
    headline,
    description,
    customer,
    image,
    dateModified,
  }: { url: string; headline: string; description: string; customer: string; image: string; dateModified: string },
  locale?: string,
) {
  const publisher = {
    "@type": "Organization",
    name: "Picsellia",
    url: BASE_URL,
    logo: { "@type": "ImageObject", url: `${BASE_URL}/icon.svg` },
  };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    about: { "@type": "Organization", name: customer },
    image: `${BASE_URL}${image}`,
    dateModified,
    author: publisher,
    publisher,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE_URL}${url}` },
    inLanguage: toInLanguage(locale),
  };
}

export function itemListJsonLd(
  items: { name: string; description?: string; url: string }[],
  locale?: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      description: item.description,
      url: `${BASE_URL}${item.url}`,
    })),
    inLanguage: toInLanguage(locale),
  };
}

/**
 * Service + OfferCatalog for the pricing page. Picsellia is sold on a quote
 * (modules, users by role, data volume, deployment), so the offers carry no
 * price, currency or unit: the page shows no figure to mirror.
 */
export function pricingServiceJsonLd(
  service: { name: string; description: string; url: string },
  modules: { name: string; description: string }[],
  locale?: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: `${BASE_URL}${service.url}`,
    serviceType: "Computer vision platform",
    provider: {
      "@type": "Organization",
      name: "Picsellia",
      url: BASE_URL,
    },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Picsellia Platform modules",
      itemListElement: modules.map((module) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: module.name,
          description: module.description,
        },
      })),
    },
    inLanguage: toInLanguage(locale),
  };
}

export function softwareApplicationJsonLd(
  locale?: string,
  overrides?: {
    name?: string;
    url?: string;
    description?: string;
    featureList?: string[];
  },
) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: overrides?.name ?? "Picsellia",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: overrides?.url ? `${BASE_URL}${overrides.url}` : BASE_URL,
    description:
      overrides?.description ??
      "Picsellia runs computer vision for industrial teams: store and label images, train, deploy and monitor models in SaaS, your cloud or on-prem.",
    author: {
      "@type": "Organization",
      name: "Picsellia",
    },
    featureList: overrides?.featureList ?? [
      "Data Management & Versioning",
      "Image & Video Annotation",
      "Model Training & Experiment Tracking",
      "Model Deployment (Cloud & Edge)",
      "Production Monitoring & Drift Detection",
      "Automated ML Pipelines",
    ],
    inLanguage: toInLanguage(locale),
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
