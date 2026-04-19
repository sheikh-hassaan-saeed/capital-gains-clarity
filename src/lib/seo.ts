import { Metadata } from "next";

export const SITE_NAME = "Utilitymania";
export const BASE_URL = "https://www.utilitymania.com";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}

export function constructMetadata({
  title,
  description,
  path,
  noindex = false,
}: SeoProps): Metadata {
  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    alternates: {
      canonical: `${BASE_URL}${path}`,
    },
    robots: {
      index: !noindex,
      follow: !noindex,
    },
    openGraph: {
      title,
      description,
      url: `${BASE_URL}${path}`,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
