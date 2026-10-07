import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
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
        destination: '/blog/understanding-capital-gains-taxes-2026',
        permanent: true,
      },
      {
        source: '/blog/capital-gains-tax-on-inherited-property-2026',
        destination: '/blog/understanding-capital-gains-taxes-2026',
        permanent: true,
      },
      {
        source: '/blog/capital-gains-tax-on-real-estate-guide',
        destination: '/blog/understanding-capital-gains-taxes-2026',
        permanent: true,
      },
      {
        source: '/tools/ai-token-calculator/guides',
        destination: '/tools/ai-token-calculator',
        permanent: true,
      },
      {
        source: '/tools/ai-token-calculator/guides/ai-api-pricing-2026',
        destination: '/comparisons/gpt-vs-claude-vs-gemini-pricing',
        permanent: true,
      },
      {
        source: '/tools/ai-token-calculator/guides/ai-context-windows-limits',
        destination: '/blog/llm-context-windows-explained',
        permanent: true,
      },
      {
        source: '/tools/ai-token-calculator/guides/how-to-convert-ai-tokens-to-word-counts',
        destination: '/glossary/token',
        permanent: true,
      },
      {
        source: '/tools/ai-token-calculator/guides/ai-model-token-efficiency',
        destination: '/blog/ai-token-costs-explained',
        permanent: true,
      },
      {
        source: '/tools/saas-calculator/blog',
        destination: '/tools/saas-calculator',
        permanent: true,
      },
      {
        source: '/tools/saas-calculator/blog/ltv-cac-master-guide-2026',
        destination: '/blog/ltv-cac-ratio-guide',
        permanent: true,
      },
      {
        source: '/tools/saas-calculator/blog/cac-payback-period-guide-2026',
        destination: '/blog/ltv-cac-ratio-guide',
        permanent: true,
      },
      {
        source: '/tools/saas-calculator/blog/saas-churn-survival-manual-2026',
        destination: '/tools/saas-calculator',
        permanent: true,
      },
      {
        source: '/tools/saas-calculator/blog/ai-economics-future-proofing-2026',
        destination: '/guides/how-to-reduce-ai-api-costs',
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
