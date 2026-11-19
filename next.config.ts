import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // Canonical host: bare domain -> www. Also enforced at the Vercel domain level; kept here so the repo is the source of truth.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'utilitymania.com' }],
        destination: 'https://www.utilitymania.com/:path*',
        permanent: true,
      },
      // Section 1.3: Short URLs 301 redirects to /tools/...
      { source: '/paycheck-calculator', destination: '/tools/paycheck-calculator', permanent: true },
      { source: '/overtime-calculator', destination: '/tools/overtime-calculator', permanent: true },
      { source: '/weighted-overtime-calculator', destination: '/tools/weighted-overtime-calculator', permanent: true },
      { source: '/california-overtime-calculator', destination: '/tools/california-overtime-calculator', permanent: true },
      { source: '/timesheet-calculator', destination: '/tools/timesheet-calculator', permanent: true },
      { source: '/salary-to-hourly-calculator', destination: '/tools/salary-to-hourly-calculator', permanent: true },
      { source: '/work-hours-calculator', destination: '/tools/work-hours-calculator', permanent: true },
      { source: '/time-and-a-half-calculator', destination: '/tools/time-and-a-half-calculator', permanent: true },
      { source: '/holiday-pay-calculator', destination: '/tools/holiday-pay-calculator', permanent: true },
      { source: '/pto-calculator', destination: '/tools/pto-calculator', permanent: true },
      { source: '/pto-payout-calculator', destination: '/tools/pto-payout-calculator', permanent: true },
      { source: '/shift-differential-calculator', destination: '/tools/shift-differential-calculator', permanent: true },
      { source: '/bonus-tax-calculator', destination: '/tools/bonus-tax-calculator', permanent: true },
      { source: '/time-duration-calculator', destination: '/tools/time-duration-calculator', permanent: true },
      { source: '/countdown-calculator', destination: '/tools/countdown-calculator', permanent: true },
      { source: '/meeting-time-finder', destination: '/tools/meeting-time-finder', permanent: true },
      { source: '/time-zone-converter', destination: '/tools/time-zone-converter', permanent: true },
      { source: '/unix-timestamp-converter', destination: '/tools/unix-timestamp-converter', permanent: true },
      { source: '/texas-overtime-calculator', destination: '/tools/texas-overtime-calculator', permanent: true },
      { source: '/new-york-overtime-calculator', destination: '/tools/new-york-overtime-calculator', permanent: true },
      { source: '/florida-overtime-calculator', destination: '/tools/florida-overtime-calculator', permanent: true },
      { source: '/colorado-overtime-calculator', destination: '/tools/colorado-overtime-calculator', permanent: true },
      // YardMath: redirect /tools/<slug> to clean flat URLs /<slug>
      { source: '/tools/mulch-calculator', destination: '/mulch-calculator', permanent: true },
      { source: '/tools/topsoil-calculator', destination: '/topsoil-calculator', permanent: true },
      { source: '/tools/gravel-calculator', destination: '/gravel-calculator', permanent: true },
      { source: '/tools/pea-gravel-calculator', destination: '/pea-gravel-calculator', permanent: true },
      { source: '/tools/gravel-driveway-calculator', destination: '/gravel-driveway-calculator', permanent: true },
      { source: '/tools/sand-calculator', destination: '/sand-calculator', permanent: true },
      { source: '/tools/paver-sand-calculator', destination: '/paver-sand-calculator', permanent: true },
      { source: '/tools/polymeric-sand-calculator', destination: '/polymeric-sand-calculator', permanent: true },
      { source: '/tools/paver-calculator', destination: '/paver-calculator', permanent: true },
      { source: '/tools/sod-calculator', destination: '/sod-calculator', permanent: true },
      { source: '/tools/retaining-wall-calculator', destination: '/retaining-wall-calculator', permanent: true },
      { source: '/tools/cubic-yard-calculator', destination: '/cubic-yard-calculator', permanent: true },
      { source: '/tools/yards-to-tons', destination: '/yards-to-tons', permanent: true },
      // French-language page; retired so the site's topical signal stays US paycheck & work-time.
      {
        source: '/racine-carree-calculator',
        destination: '/',
        permanent: true,
      },
      // Redirect legacy off-topic routes to home
      {
        source: '/tools/crcl-calculator',
        destination: '/',
        permanent: true,
      },
      {
        source: '/tools/crcl-calculator/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/tools/japanese-name-generator',
        destination: '/',
        permanent: true,
      },
      {
        source: '/tools/japanese-name-generator/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/tools/ama-citation-generator',
        destination: '/',
        permanent: true,
      },
      {
        source: '/tools/ama-citation-generator/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/tools/fraction-to-percentage-calculator',
        destination: '/',
        permanent: true,
      },
      {
        source: '/tools/fraction-to-percentage-calculator/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/tools/chronological-age-calculator',
        destination: '/tools/age-calculator',
        permanent: true,
      },
      {
        source: '/tools/chronological-age-calculator/:path*',
        destination: '/tools/age-calculator',
        permanent: true,
      },
      {
        source: '/crcl-calculator',
        destination: '/',
        permanent: true,
      },
      {
        source: '/crcl-calculator/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/fraction-to-percentage-calculator',
        destination: '/',
        permanent: true,
      },
      {
        source: '/fraction-to-percentage-calculator/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/tax/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/tools/france-vat-refund-calculator',
        destination: '/',
        permanent: true,
      },
      {
        source: '/tools/france-vat-refund-calculator/:path*',
        destination: '/',
        permanent: true,
      },
      // Root-level variants of removed tools (the /tools/... variants are handled above).
      {
        source: '/chronological-age-calculator',
        destination: '/tools/age-calculator',
        permanent: true,
      },
      {
        source: '/chronological-age-calculator/:path*',
        destination: '/tools/age-calculator',
        permanent: true,
      },
      {
        source: '/japanese-name-generator',
        destination: '/',
        permanent: true,
      },
      {
        source: '/japanese-name-generator/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/calculators',
        destination: '/',
        permanent: true,
      },
      // Old per-tool guides and blog posts that now have a live equivalent, so
      // their 404s hand any inbound links to a relevant page instead of dead-ending.
      {
        source: '/blog/crypto-and-stock-capital-gains-tax-2026',
        destination: '/',
        permanent: true,
      },
      {
        source: '/blog/capital-gains-tax-on-inherited-property-2026',
        destination: '/',
        permanent: true,
      },
      {
        source: '/blog/capital-gains-tax-on-real-estate-guide',
        destination: '/',
        permanent: true,
      },
      {
        source: '/tools/ai-token-calculator/guides',
        destination: '/tools/ai-token-calculator',
        permanent: true,
      },
      {
        source: '/tools/ai-token-calculator/guides/ai-api-pricing-2026',
        destination: '/tools/ai-token-calculator',
        permanent: true,
      },
      {
        source: '/tools/ai-token-calculator/guides/ai-context-windows-limits',
        destination: '/tools/context-window-estimator',
        permanent: true,
      },
      {
        source: '/tools/ai-token-calculator/guides/how-to-convert-ai-tokens-to-word-counts',
        destination: '/tools/ai-token-calculator',
        permanent: true,
      },
      {
        source: '/tools/ai-token-calculator/guides/ai-model-token-efficiency',
        destination: '/tools/ai-token-calculator',
        permanent: true,
      },
      {
        source: '/tools/saas-calculator/blog',
        destination: '/tools/saas-calculator',
        permanent: true,
      },
      {
        source: '/tools/saas-calculator/blog/ltv-cac-master-guide-2026',
        destination: '/tools/saas-calculator',
        permanent: true,
      },
      {
        source: '/tools/saas-calculator/blog/cac-payback-period-guide-2026',
        destination: '/tools/saas-calculator',
        permanent: true,
      },
      {
        source: '/tools/saas-calculator/blog/saas-churn-survival-manual-2026',
        destination: '/tools/saas-calculator',
        permanent: true,
      },
      {
        source: '/tools/saas-calculator/blog/ai-economics-future-proofing-2026',
        destination: '/tools/ai-token-calculator',
        permanent: true,
      },
      {
        source: '/tools/amazon-review-checker',
        destination: '/tools/review-intelligence',
        permanent: true,
      },
      {
        source: '/tools/amazon-review-checker/:path*',
        destination: '/tools/review-intelligence',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
