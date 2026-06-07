import { Metadata } from "next";

export const SITE_NAME = "Utilitymania";
export const BASE_URL = "https://www.utilitymania.com";

interface SeoProps {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
  icon?: string;
}

export function constructMetadata({
  title,
  description,
  path,
  noindex = false,
  icon,
}: SeoProps): Metadata {
  const metadata: Metadata = {
    // The root layout applies a "%s | Utilitymania" title template — pass the raw title
    // so it isn't suffixed with the site name twice.
    title,
    description,
    robots: {
      index: !noindex,
      follow: !noindex,
    },
    openGraph: {
      title,
      description,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };

  if (path) {
    metadata.alternates = {
      canonical: `${BASE_URL}${path}`,
    };
    if (metadata.openGraph) {
      metadata.openGraph.url = `${BASE_URL}${path}`;
    }
  }

  if (icon) {
    metadata.icons = {
      icon: icon,
    };
  }

  return metadata;
}
