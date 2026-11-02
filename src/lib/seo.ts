import { Metadata } from "next";
import { isNoindexPath } from "./indexing";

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
  noindex,
  icon,
}: SeoProps): Metadata {
  // An explicit `noindex` wins; otherwise the shared list in lib/indexing.ts decides, so
  // every page that goes through this helper stays in step with the sitemap.
  const isNoindex = noindex ?? (path ? isNoindexPath(path) : false);
  const metadata: Metadata = {
    // The root layout applies a "%s | Utilitymania" title template — pass the raw title
    // so it isn't suffixed with the site name twice.
    title,
    description,
    // "noindex, follow": keep the page out of the index but let Google follow its links.
    robots: {
      index: !isNoindex,
      follow: true,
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
