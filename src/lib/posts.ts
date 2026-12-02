import fs from 'node:fs'
import path from 'node:path'
import type { ComponentType } from 'react'
import type { Lang } from '@/lib/translations'

/** Exported as `metadata` from each post file. */
export interface PostMeta {
  title: string
  description: string
  /** ISO date, YYYY-MM-DD. */
  date: string
  tags?: string[]
  /** Drafts are visible in dev only. Read from pt.mdx. */
  draft?: boolean
}

/** A post is a folder in src/content/blog: pt.mdx is required, en.mdx optional. */
export interface Post {
  slug: string
  date: string
  tags: string[]
  meta: { pt: PostMeta } & Partial<Record<Lang, PostMeta>>
}

const BLOG_DIR = path.join(process.cwd(), 'src/content/blog')

const hasFile = (slug: string, lang: Lang) =>
  fs.existsSync(path.join(BLOG_DIR, slug, `${lang}.mdx`))

async function load(slug: string, lang: Lang): Promise<{ default: ComponentType; metadata: PostMeta }> {
  const mod = await import(`@/content/blog/${slug}/${lang}.mdx`)
  if (!mod.metadata) throw new Error(`blog/${slug}/${lang}.mdx must export \`metadata\``)
  return mod
}

async function readPost(slug: string): Promise<Post> {
  const pt = (await load(slug, 'pt')).metadata
  const en = hasFile(slug, 'en') ? (await load(slug, 'en')).metadata : undefined
  return { slug, date: pt.date, tags: pt.tags ?? [], meta: { pt, ...(en ? { en } : {}) } }
}

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  if (!fs.existsSync(BLOG_DIR)) return []
  const slugs = fs
    .readdirSync(BLOG_DIR, { withFileTypes: true })
    .filter(d => d.isDirectory() && hasFile(d.name, 'pt'))
    .map(d => d.name)
  const posts = await Promise.all(slugs.map(readPost))
  return posts
    .filter(p => process.env.NODE_ENV !== 'production' || !p.meta.pt.draft)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find(p => p.slug === slug)
}

/** The rendered body of a post in one language, if that file exists. */
export async function getPostContent(slug: string, lang: Lang): Promise<ComponentType | undefined> {
  return hasFile(slug, lang) ? (await load(slug, lang)).default : undefined
}
