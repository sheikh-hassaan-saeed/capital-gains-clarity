import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.utilitymania.com/tools/mrr-arr-calculator'
  const lastModified = new Date()
  return [{ url: base, lastModified, changeFrequency: 'weekly', priority: 1 }]
}
