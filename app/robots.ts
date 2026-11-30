import { MetadataRoute } from 'next';

// Required for `output: "export"`: metadata routes must be marked static.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://www.utilitymania.com/sitemap.xml',
  };
}
