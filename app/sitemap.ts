import { MetadataRoute } from 'next'
import { TOOLS, ALL_BLOG_POSTS } from '@/lib/config'
import { CATEGORIES } from '@/lib/content/categories'
import { GLOSSARY_ENTRIES } from '@/lib/content/glossary'
import { COMPARISONS } from '@/lib/content/comparisons'
import { NEW_GUIDES } from '@/lib/content/guides'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.utilitymania.com'

  // No lastModified on entries without a real content date: stamping every
  // URL with the build time made all ~110 pages report the same "modified"
  // timestamp on every deploy, which teaches Google to ignore lastmod
  // entirely. Omitting it is better than a value that isn't true.
  const tools = TOOLS.map((tool) => ({
    url: `${baseUrl}${tool.path}`,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  const blogPosts = ALL_BLOG_POSTS.map((post) => ({
    url: `${baseUrl}${post.path}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const newGuides = NEW_GUIDES.map((guide) => ({
    url: `${baseUrl}${guide.path}`,
    lastModified: guide.publishedAt ? new Date(guide.publishedAt) : new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const categoryPages = CATEGORIES.map((category) => ({
    url: `${baseUrl}/category/${category.slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }))

  const comparisonPages = COMPARISONS.map((c) => ({
    url: `${baseUrl}${c.path}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const glossaryPages = GLOSSARY_ENTRIES.map((entry) => ({
    url: `${baseUrl}${entry.path}`,
    changeFrequency: 'monthly' as const,
    priority: 0.4,
  }))

  const staticPages = [
    { url: `${baseUrl}/blog`, priority: 0.6 },
    { url: `${baseUrl}/glossary`, priority: 0.4 },
    { url: `${baseUrl}/about`, priority: 0.4 },
    { url: `${baseUrl}/contact`, priority: 0.3 },
    { url: `${baseUrl}/privacy-policy`, priority: 0.2 },
    { url: `${baseUrl}/terms-of-service`, priority: 0.2 },
    { url: `${baseUrl}/disclaimer`, priority: 0.2 },
  ].map((p) => ({
    ...p,
    changeFrequency: 'monthly' as const,
  }))

  return [
    {
      url: baseUrl,
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    ...tools,
    ...blogPosts,
    ...newGuides,
    ...categoryPages,
    ...comparisonPages,
    ...glossaryPages,
    ...staticPages,
  ]
}
