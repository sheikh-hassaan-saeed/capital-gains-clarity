import { MetadataRoute } from 'next'
import { TOOLS, ALL_BLOG_POSTS } from '@/lib/config'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.utilitymania.com'

  const tools = TOOLS.map((tool) => ({
    url: `${baseUrl}${tool.path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  const blogPosts = ALL_BLOG_POSTS.map((post) => ({
    url: `${baseUrl}${post.path}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const staticPages = [
    { url: `${baseUrl}/blog`, priority: 0.6 },
    { url: `${baseUrl}/about`, priority: 0.4 },
    { url: `${baseUrl}/contact`, priority: 0.3 },
    { url: `${baseUrl}/privacy-policy`, priority: 0.2 },
    { url: `${baseUrl}/terms-of-service`, priority: 0.2 },
    { url: `${baseUrl}/disclaimer`, priority: 0.2 },
  ].map((p) => ({
    ...p,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    ...tools,
    ...blogPosts,
    ...staticPages,
  ]
}
