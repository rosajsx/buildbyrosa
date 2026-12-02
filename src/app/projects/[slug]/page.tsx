import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { projects, getProject } from '@/lib/projects'
import ProjectDetail from '@/components/ProjectDetail'

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  const description = project.tagline.pt
  return {
    title: project.title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: 'build by rosa',
      title: `${project.title} | build by rosa`,
      description,
      url: `/projects/${project.slug}`,
      ...(project.cover ? { images: [{ url: project.cover, alt: project.title }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | build by rosa`,
      description,
      ...(project.cover ? { images: [project.cover] } : {}),
    },
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  return <ProjectDetail project={project} />
}
