import type { Metadata } from 'next'
import { getPosts } from '@/lib/posts'
import BlogIndex from '@/components/BlogIndex'

const DESCRIPTION = 'Notas de Lucas Rosa sobre desenvolvimento mobile, web e IA.'

export const metadata: Metadata = {
  title: 'Blog',
  description: DESCRIPTION,
  alternates: {
    canonical: '/blog',
    types: { 'application/rss+xml': '/blog/feed.xml' },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'build by rosa',
    title: 'Blog | build by rosa',
    description: DESCRIPTION,
    url: '/blog',
  },
}

export default async function BlogPage() {
  return <BlogIndex posts={await getPosts()} />
}
