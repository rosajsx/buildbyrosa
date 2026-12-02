'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { useLang } from '@/context/LangContext'
import { formatDate } from '@/lib/formatDate'
import type { Post } from '@/lib/posts'
import ScrollReveal from './ScrollReveal'
import Footer from './Footer'
import T from './T'

/** Both language bodies are rendered on the server; the toggle picks one. */
export default function PostView({ post, pt, en }: { post: Post; pt: ReactNode; en?: ReactNode }) {
  const { lang } = useLang()
  const translated = lang === 'en' && post.meta.en && en
  const meta = translated ? post.meta.en! : post.meta.pt
  const untranslated = lang !== 'pt' && !translated

  return (
    <main>
      <article lang={untranslated ? 'pt-BR' : undefined}>
        <header className="pd-hero">
          <ScrollReveal>
            <div className="pd-index label post-meta">
              <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
              {post.tags.map(tag => <span key={tag}>{tag}</span>)}
            </div>
          </ScrollReveal>
          <ScrollReveal style={{ transitionDelay: '0.08s' }}>
            <h1 className="post-title">{meta.title}</h1>
          </ScrollReveal>
          <ScrollReveal style={{ transitionDelay: '0.16s' }}>
            <p className="pd-tagline">{meta.description}</p>
          </ScrollReveal>
        </header>

        <div className="post-body">
          {untranslated && (
            <p className="post-note label" lang="en"><T k="blog_only_pt" /></p>
          )}
          <div className="prose">{translated ? en : pt}</div>
        </div>
      </article>

      <section className="section panel post-foot">
        <Link href="/blog" className="btn"><T k="blog_all" /></Link>
      </section>

      <Footer />
    </main>
  )
}
