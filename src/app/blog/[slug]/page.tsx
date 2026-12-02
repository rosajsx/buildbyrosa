import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPost, getPostContent, getPosts } from '@/lib/posts'
import PostView from '@/components/PostView'

const BASE = 'https://buildbyrosa.com'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getPosts()).map(p => ({ slug: p.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}
  const { title, description } = post.meta.pt
  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: 'article',
      locale: 'pt_BR',
      siteName: 'build by rosa',
      title: `${title} | build by rosa`,
      description,
      url: `/blog/${slug}`,
      publishedTime: post.date,
      authors: ['Lucas Rosa'],
      tags: post.tags,
    },
    twitter: { card: 'summary_large_image', title: `${title} | build by rosa`, description },
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const [Pt, En] = await Promise.all([getPostContent(slug, 'pt'), getPostContent(slug, 'en')])
  if (!Pt) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.meta.pt.title,
    description: post.meta.pt.description,
    datePublished: post.date,
    inLanguage: 'pt-BR',
    url: `${BASE}/blog/${slug}`,
    author: { '@type': 'Person', name: 'Lucas Rosa', url: BASE },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <PostView post={post} pt={<Pt />} en={En ? <En /> : undefined} />
    </>
  )
}
