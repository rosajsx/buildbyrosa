'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLang } from '@/context/LangContext'
import type { Project } from '@/lib/projects'
import ScrollReveal from './ScrollReveal'
import Footer from './Footer'
import T from './T'
import TH from './TH'

export default function ProjectDetail({ project }: { project: Project }) {
  const { lang, t } = useLang()

  return (
    <main>
      <header className="pd-hero">
        <ScrollReveal>
          <div className="pd-index label">{project.index[lang]}</div>
        </ScrollReveal>
        <ScrollReveal style={{ transitionDelay: '0.08s' }}>
          <h1 className="pd-title" dangerouslySetInnerHTML={{ __html: project.titleHtml }} />
        </ScrollReveal>
        <ScrollReveal style={{ transitionDelay: '0.16s' }}>
          <p className="pd-tagline">{project.tagline[lang]}</p>
        </ScrollReveal>
        <ScrollReveal style={{ transitionDelay: '0.24s' }}>
          <div className="pd-meta">
            <div className="pd-meta-item">
              <span className="label"><T k="meta_year" /></span>
              <span className="pd-meta-value">{project.year}</span>
            </div>
            <div className="pd-meta-item">
              <span className="label"><T k="meta_role" /></span>
              <span className="pd-meta-value">{project.role[lang]}</span>
            </div>
            <div className="pd-meta-item">
              <span className="label"><T k="meta_platform" /></span>
              <span className="pd-meta-value">{project.platform[lang]}</span>
            </div>
          </div>
        </ScrollReveal>
      </header>

      {(project.cover || project.images?.length) && (
        <div className="pd-media">
          {project.cover && (
            <ScrollReveal>
              <div className="pd-cover">
                <Image src={project.cover} alt={`${project.title} ${t('img_cover')}`} fill sizes="100vw" preload />
              </div>
            </ScrollReveal>
          )}
          {project.images && project.images.length > 0 && (
            <div className="pd-shots">
              {project.images.map((src, i) => (
                <ScrollReveal key={src} style={{ transitionDelay: `${(i % 2) * 0.08}s` }}>
                  <div className="pd-shot">
                    <Image
                      src={src}
                      alt={`${project.title} ${t('img_screenshot')} ${i + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      )}

      <section className="section">
        <ScrollReveal>
          <div className="section-head label"><T k="proj_desc_section" /></div>
        </ScrollReveal>
        <div className="pd-content">
          <div className="pd-content-main">
            <ScrollReveal>
              <h2 className="pd-headline" dangerouslySetInnerHTML={{ __html: project.headline[lang] }} />
            </ScrollReveal>
            <ScrollReveal style={{ transitionDelay: '0.1s' }}>
              <div className="pd-body">
                {project.body[lang].map((para, i) => <p key={i}>{para}</p>)}
              </div>
            </ScrollReveal>
          </div>
          <ScrollReveal className="pd-sidebar" style={{ transitionDelay: '0.15s' }}>
            <div className="pd-sidebar-block">
              <span className="label"><T k="tech_label" /></span>
              <div className="pd-tags label">
                {project.tags.map(tag => <span key={tag}>{tag}</span>)}
              </div>
            </div>
            <div className="pd-sidebar-block">
              <span className="label"><T k="results_label" /></span>
              {project.stats.map((stat, i) => (
                <div key={i} className="pd-stat">
                  <span className="label">{stat.label[lang]}</span>
                  <span className="pd-stat-value">{stat.value}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section panel">
        <ScrollReveal>
          <h2 className="contact-headline">
            <TH k="proj_cta_headline" />
          </h2>
          <div className="pd-cta-actions">
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              <T k="contact_cta_live" />
            </a>
            <Link href="/#projects" className="btn"><T k="contact_cta_back" /></Link>
          </div>
        </ScrollReveal>

        {project.next && (
          <Link href={`/projects/${project.next.slug}`} className="next-project">
            <div>
              <div className="label"><T k="proj_next_label" /></div>
              <div className="next-name">{project.next.name}</div>
            </div>
            <span className="next-arrow" aria-hidden="true">→</span>
          </Link>
        )}
      </section>

      <Footer />
    </main>
  )
}
