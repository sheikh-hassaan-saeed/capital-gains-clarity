import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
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
    ];
  },
};

export default nextConfig;
