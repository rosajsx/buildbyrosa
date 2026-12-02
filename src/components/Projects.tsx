'use client'

import Image from 'next/image'
import Link from 'next/link'
import { projects } from '@/lib/projects'
import { useLang } from '@/context/LangContext'
import ScrollReveal from './ScrollReveal'
import T from './T'

export default function Projects() {
  const { lang } = useLang()

  return (
    <section id="projects" className="section panel">
      <ScrollReveal>
        <div className="section-head label">
          <T k="section_projects" />
          <span>({String(projects.length).padStart(2, '0')})</span>
        </div>
      </ScrollReveal>

      <div className="projects-grid" data-count={projects.length}>
        {projects.map((p, i) => (
          <ScrollReveal key={p.slug} style={{ transitionDelay: `${i * 0.08}s` }}>
            <Link href={`/projects/${p.slug}`} className="project-card">
              {p.cover && (
                <Image
                  src={p.cover}
                  alt=""
                  fill
                  sizes={projects.length === 1 ? '100vw' : '(max-width: 640px) 100vw, 50vw'}
                  className="project-card-img"
                />
              )}
              <div className="project-card-top label">
                <span>{p.index[lang]}</span>
                <span className="project-tags">
                  {p.tags.map(tag => <span key={tag}>{tag}</span>)}
                </span>
              </div>
              <div className="project-card-bottom">
                <div>
                  <h3 className="project-name">{p.title}</h3>
                  <p className="project-problem">{p.tagline[lang]}</p>
                </div>
                <span className="project-link label"><T k="project_link" /></span>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
