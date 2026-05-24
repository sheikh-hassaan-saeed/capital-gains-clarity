import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.utilitymania.com/tools/ai-token-calculator'
  const lastModified = new Date()

  return [
    { url: base, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/about`, lastModified, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${base}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${base}/disclaimer`, lastModified, changeFrequency: 'monthly', priority: 0.2 },
    { url: `${base}/privacy-policy`, lastModified, changeFrequency: 'monthly', priority: 0.2 },
    { url: `${base}/terms-of-service`, lastModified, changeFrequency: 'monthly', priority: 0.2 },
  ]
}
