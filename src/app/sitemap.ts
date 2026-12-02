import type { MetadataRoute } from 'next'
import { projects } from '@/lib/projects'

const BASE = 'https://buildbyrosa.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, changeFrequency: 'monthly', priority: 1 },
    ...projects.map(p => ({
      url: `${BASE}/projects/${p.slug}`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ]
}
