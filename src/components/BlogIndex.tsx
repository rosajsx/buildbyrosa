'use client'

import Link from 'next/link'
import { useLang } from '@/context/LangContext'
import { formatDate } from '@/lib/formatDate'
import type { Post } from '@/lib/posts'
import ScrollReveal from './ScrollReveal'
import Footer from './Footer'
import T from './T'

export default function BlogIndex({ posts }: { posts: Post[] }) {
  const { lang } = useLang()

  return (
    <main>
      <header className="pd-hero">
        <ScrollReveal>
          <div className="pd-index label"><T k="blog_index" /></div>
        </ScrollReveal>
        <ScrollReveal style={{ transitionDelay: '0.08s' }}>
          <h1 className="pd-title">Blog</h1>
        </ScrollReveal>
        <ScrollReveal style={{ transitionDelay: '0.16s' }}>
          <p className="pd-tagline"><T k="blog_intro" /></p>
        </ScrollReveal>
      </header>

      <section className="section post-list-section">
        <ScrollReveal>
          <div className="section-head label">
            <T k="blog_posts" />
            <span>({String(posts.length).padStart(2, '0')})</span>
          </div>
        </ScrollReveal>

        {posts.length === 0 ? (
          <p className="post-empty"><T k="blog_empty" /></p>
        ) : (
          <ul className="post-list">
            {posts.map((post, i) => {
              const meta = post.meta[lang] ?? post.meta.pt
              return (
                <li key={post.slug}>
                  <ScrollReveal style={{ transitionDelay: `${Math.min(i, 4) * 0.06}s` }}>
                    <Link href={`/blog/${post.slug}`} className="post-row">
                      <time className="label" dateTime={post.date}>{formatDate(post.date, lang)}</time>
                      <div className="post-row-main">
                        <h2 className="post-row-title">{meta.title}</h2>
                        <p className="post-row-desc">{meta.description}</p>
                      </div>
                      <span className="post-row-arrow" aria-hidden="true">→</span>
                    </Link>
                  </ScrollReveal>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      <Footer />
    </main>
  )
}
