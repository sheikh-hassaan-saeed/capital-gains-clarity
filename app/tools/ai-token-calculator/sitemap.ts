import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.utilitymania.com/tools/ai-token-calculator'
  const lastModified = new Date()

  const routes = [
    '',
    '/about',
    '/contact',
    '/disclaimer',
    '/privacy-policy',
    '/terms-of-service',
    '/guides',
    '/guides/how-to-convert-ai-tokens-to-word-counts',
    '/guides/ai-model-token-efficiency',
    '/guides/ai-context-windows-limits',
    '/guides/ai-api-pricing-2026',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  return routes
}
