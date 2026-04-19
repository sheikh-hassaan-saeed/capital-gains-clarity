import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/fraction-to-percentage-calculator',
        destination: '/tools/fraction-to-percentage-calculator',
        permanent: true,
      },
      {
        source: '/fraction-to-percentage-calculator/:path*',
        destination: '/tools/fraction-to-percentage-calculator/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
