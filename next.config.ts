import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Static export for Cloudflare Pages (free). The site is fully static:
  // all 152 routes prerender, no ISR, no dynamic rendering, no env vars.
  output: "export",
  images: {
    unoptimized: true,
  },
  // NOTE: redirects() is not supported with `output: "export"`, so it was
  // removed. All 74 redirects from the old config were moved to
  // public/_redirects (Cloudflare Pages format, 73 path rules). The one
  // host-based rule — bare domain utilitymania.com -> www.utilitymania.com —
  // cannot be expressed in _redirects; see the comment at the top of that
  // file for how to recreate it as a Cloudflare Bulk Redirect.
};

export default nextConfig;
