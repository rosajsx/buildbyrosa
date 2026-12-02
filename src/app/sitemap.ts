import type { MetadataRoute } from 'next'
import { projects } from '@/lib/projects'
import { getPosts } from '@/lib/posts'

const BASE = 'https://buildbyrosa.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts()
  return [
    { url: BASE, changeFrequency: 'monthly', priority: 1 },
    ...projects.map(p => ({
      url: `${BASE}/projects/${p.slug}`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
    { url: `${BASE}/blog`, changeFrequency: 'weekly', priority: 0.8 },
    ...posts.map(p => ({
      url: `${BASE}/blog/${p.slug}`,
      lastModified: p.date,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ]
}
