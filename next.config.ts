import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  outputFileTracingExcludes: {
    '*': [
      './content/**',
      './public/videos/**',
      './public/images/**',
      './node_modules/@shikijs/langs/**',
      './node_modules/@shikijs/themes/**',
      './node_modules/oniguruma-parser/**',
      './node_modules/oniguruma-to-es/**',
    ],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'uploads-ssl.webflow.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.prod.website-files.com',
      },
    ],
  },
  // PostHog reverse proxy: /ingest is served from our own origin so ad
  // blockers don't drop analytics. Needs skipTrailingSlashRedirect because
  // PostHog's API paths end with a slash.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      {
        source: '/ingest/static/:path*',
        destination: 'https://eu-assets.i.posthog.com/static/:path*',
      },
      {
        source: '/ingest/:path*',
        destination: 'https://eu.i.posthog.com/:path*',
      },
    ];
  },
  async redirects() {
    return [
      // White papers are hidden for now: temporary redirect to the blog.
      // Remove these two entries (and restore the nav link) to bring the page back.
      { source: '/white-papers', destination: '/blog', permanent: false },
      { source: '/fr/livres-blancs', destination: '/fr/blog', permanent: false },
      // Legacy Webflow blog URLs redirect to new blog paths
      // Individual post redirects are handled by /post/[slug]/page.tsx
      // Website v2: retired pages, permanent for every locale
      { source: '/experiment-tracking', destination: '/ai-factory', permanent: true },
      { source: '/fr/suivi-experiences', destination: '/fr/ai-factory', permanent: true },
      { source: '/fr/experiment-tracking', destination: '/fr/ai-factory', permanent: true },
      { source: '/ai-laboratory', destination: '/ai-factory', permanent: true },
      { source: '/fr/laboratoire-ia', destination: '/fr/ai-factory', permanent: true },
      { source: '/fr/ai-laboratory', destination: '/fr/ai-factory', permanent: true },
      { source: '/automated-pipelines', destination: '/ai-factory', permanent: true },
      { source: '/fr/pipelines-automatises', destination: '/fr/ai-factory', permanent: true },
      { source: '/fr/automated-pipelines', destination: '/fr/ai-factory', permanent: true },
      { source: '/annotation-campaigns', destination: '/labeling-tool', permanent: true },
      { source: '/fr/campagnes-annotation', destination: '/fr/outil-annotation', permanent: true },
      { source: '/fr/annotation-campaigns', destination: '/fr/outil-annotation', permanent: true },
      { source: '/model-deployment', destination: '/reliability-engine', permanent: true },
      { source: '/fr/deploiement-modeles', destination: '/fr/reliability-engine', permanent: true },
      { source: '/fr/model-deployment', destination: '/fr/reliability-engine', permanent: true },
      { source: '/model-monitoring', destination: '/reliability-engine', permanent: true },
      { source: '/fr/monitoring-modeles', destination: '/fr/reliability-engine', permanent: true },
      { source: '/fr/model-monitoring', destination: '/fr/reliability-engine', permanent: true },
      { source: '/community', destination: '/trial', permanent: true },
      { source: '/fr/communaute', destination: '/fr/essai', permanent: true },
      { source: '/fr/community', destination: '/fr/essai', permanent: true },
      { source: '/thank-you-demo', destination: '/thank-you', permanent: true },
      { source: '/fr/merci-demo', destination: '/fr/merci', permanent: true },
      { source: '/fr/thank-you-demo', destination: '/fr/merci', permanent: true },
      { source: '/thank-you-pricing', destination: '/thank-you', permanent: true },
      { source: '/fr/merci-tarifs', destination: '/fr/merci', permanent: true },
      { source: '/fr/thank-you-pricing', destination: '/fr/merci', permanent: true },
      { source: '/thank-you-trial', destination: '/thank-you', permanent: true },
      { source: '/fr/merci-essai', destination: '/fr/merci', permanent: true },
      { source: '/fr/thank-you-trial', destination: '/fr/merci', permanent: true },
      { source: '/use-cases/abelio', destination: '/use-cases', permanent: true },
      { source: '/fr/cas-usage/abelio', destination: '/fr/cas-usage', permanent: true },
      { source: '/fr/use-cases/abelio', destination: '/fr/cas-usage', permanent: true },
      { source: '/use-cases/live-sport-analysis', destination: '/use-cases', permanent: true },
      { source: '/fr/cas-usage/analyse-sport-en-direct', destination: '/fr/cas-usage', permanent: true },
      { source: '/fr/use-cases/live-sport-analysis', destination: '/fr/cas-usage', permanent: true },
      { source: '/use-cases/document-processing', destination: '/use-cases', permanent: true },
      { source: '/fr/cas-usage/traitement-documents', destination: '/fr/cas-usage', permanent: true },
      { source: '/fr/use-cases/document-processing', destination: '/fr/cas-usage', permanent: true },
      { source: '/use-cases/defects-detection', destination: '/industry/manufacturing', permanent: true },
      { source: '/fr/cas-usage/detection-defauts', destination: '/fr/industrie/fabrication', permanent: true },
      { source: '/fr/use-cases/defects-detection', destination: '/fr/industrie/fabrication', permanent: true },
      { source: '/use-cases/remote-visual-inspection', destination: '/industry/manufacturing', permanent: true },
      { source: '/fr/cas-usage/inspection-visuelle-distance', destination: '/fr/industrie/fabrication', permanent: true },
      { source: '/fr/use-cases/remote-visual-inspection', destination: '/fr/industrie/fabrication', permanent: true },
    ];
  },
  async headers() {
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://app.cal.com https://eu.i.posthog.com https://eu-assets.i.posthog.com https://va.vercel-scripts.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://uploads-ssl.webflow.com https://cdn.prod.website-files.com",
      "font-src 'self' data:",
      "connect-src 'self' https://eu.i.posthog.com https://eu-assets.i.posthog.com https://app.cal.com",
      "frame-src 'self' https://app.cal.com https://cal.com",
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ');

    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
          { key: 'Content-Security-Policy', value: csp },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
