import { MetadataRoute } from 'next'

// Required for `output: "export"`: metadata routes must be marked static.
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.utilitymania.com/tools/context-window-estimator'
  const lastModified = new Date()

  return [
    { url: base, lastModified, changeFrequency: 'weekly', priority: 1 },
  ]
}
