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
        destination: '/',
        permanent: true,
      },
      {
        source: '/tools/chronological-age-calculator/:path*',
        destination: '/',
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
