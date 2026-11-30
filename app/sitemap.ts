import { MetadataRoute } from 'next'

// Required for `output: "export"`: metadata routes must be marked static.
export const dynamic = 'force-static'

import { ALL_BLOG_POSTS } from '@/lib/config'
import { TOOLS_FULL } from '@/lib/content/tools'
import { NEW_GUIDES } from '@/lib/content/guides'
import { NICHE_SLUGS } from '@/lib/content/niche'
import { isIndexablePath } from '@/lib/indexing'

const baseUrl = 'https://www.utilitymania.com'

/** The day the homepage and /tools hub were rewritten around the paycheck & work-time niche. */
const NICHE_LAUNCH = new Date('2026-11-02')

type Entry = MetadataRoute.Sitemap[number]

/**
 * Only indexable URLs belong here: live, self-canonical, and not noindexed.
 * `isIndexablePath` is the same list that drives each page's robots meta, so
 * the two can't disagree. `lastModified` is set only where we have a real
 * content date; stamping every URL with the build time made all of them look
 * "modified" on every deploy, which teaches Google to ignore the field.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const tools: Entry[] = TOOLS_FULL
    .filter((tool) => isIndexablePath(tool.path))
    .map((tool) => ({
      url: `${baseUrl}${tool.path}`,
      ...(tool.lastUpdated ? { lastModified: new Date(tool.lastUpdated) } : {}),
      changeFrequency: 'monthly' as const,
      priority: NICHE_SLUGS.includes(tool.slug) ? 0.9 : 0.5,
    }))

  const articles: Entry[] = [
    ...ALL_BLOG_POSTS.map((p) => ({ path: p.path, date: p.publishedAt })),
    ...NEW_GUIDES.map((g) => ({ path: g.path, date: g.publishedAt })),
  ]
    .filter((a) => isIndexablePath(a.path))
    .map((a) => ({
      url: `${baseUrl}${a.path}`,
      ...(a.date ? { lastModified: new Date(a.date) } : {}),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }))

  const staticPages: Entry[] = [
    { url: `${baseUrl}/blog`, priority: 0.5 },
    { url: `${baseUrl}/about`, priority: 0.4 },
    { url: `${baseUrl}/contact`, priority: 0.3 },
    { url: `${baseUrl}/affiliate-disclosure`, priority: 0.2 },
    { url: `${baseUrl}/privacy-policy`, priority: 0.2 },
    { url: `${baseUrl}/terms-of-service`, priority: 0.2 },
    { url: `${baseUrl}/disclaimer`, priority: 0.2 },
  ]
    .filter((p) => isIndexablePath(p.url.replace(baseUrl, '')))
    .map((p) => ({ ...p, changeFrequency: 'yearly' as const }))

  return [
    { url: baseUrl, lastModified: NICHE_LAUNCH, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/tools`, lastModified: NICHE_LAUNCH, changeFrequency: 'weekly', priority: 0.9 },
    ...tools,
    ...articles,
    ...staticPages,
  ]
}
