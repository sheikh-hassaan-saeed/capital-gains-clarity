import { MetadataRoute } from 'next'
import { TOOLS, ALL_BLOG_POSTS } from '@/lib/config'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.utilitymania.com'

  const tools = TOOLS.map((tool) => ({
    url: `${baseUrl}${tool.path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const blogs = ALL_BLOG_POSTS.map((post) => ({
    url: `${baseUrl}${post.path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Policy pages per tool
  const policies = TOOLS.flatMap(tool => [
    { url: `${baseUrl}${tool.path}/privacy-policy`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.3 },
    { url: `${baseUrl}${tool.path}/terms-of-service`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.3 },
    { url: `${baseUrl}${tool.path}/disclaimer`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.3 },
  ])

  const states = [
    'new-jersey', 'new-york', 'california', 'texas', 'florida', 'pennsylvania', 
    'illinois', 'washington', 'georgia', 'north-carolina', 'arizona', 
    'massachusetts', 'tennessee', 'indiana', 'virginia', 'minnesota'
  ].map(state => ({
    url: `${baseUrl}/tax/${state}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    ...tools,
    ...blogs,
    ...states,
    ...policies,
  ]

}
