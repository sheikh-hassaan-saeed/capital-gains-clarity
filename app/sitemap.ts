import { MetadataRoute } from 'next';
import { blogPosts, type BlogPost } from '../src/lib/blogData';
import { BLOG_CONTENT } from '../src/lib/blog-content';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.utilitymania.com';

  // Tax Blogs
  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post: BlogPost) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // Math Blogs
  const mathBlogEntries: MetadataRoute.Sitemap = Object.keys(BLOG_CONTENT).map((slug) => ({
    url: `${baseUrl}/tools/fraction-to-percentage-calculator/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const routes: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms-of-service',
    '/disclaimer',
    '/blog',
    // New Tool Paths
    '/tools/fraction-to-percentage-calculator',
    '/tools/fraction-to-percentage-calculator/about',
    '/tools/fraction-to-percentage-calculator/contact',
    '/tools/fraction-to-percentage-calculator/privacy-policy',
    '/tools/fraction-to-percentage-calculator/terms-of-service',
    '/tools/fraction-to-percentage-calculator/disclaimer',
    '/tools/fraction-to-percentage-calculator/blog',
  ].map((route: string) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route.includes('calculator') ? 'daily' : 'weekly',
    priority: route === '' || route.includes('calculator') ? 1 : 0.8,
  }));

  return [...routes, ...blogEntries, ...mathBlogEntries];
}
