import ScrollReveal from './ScrollReveal'
import T from './T'
import TH from './TH'
import { projects } from '@/lib/projects'

export default function About() {
  return (
    <section id="about" className="section">
      <ScrollReveal>
        <h2 className="statement">
          <TH k="about_headline" />
        </h2>
      </ScrollReveal>

      <ScrollReveal>
        <div className="section-head label">
          <T k="section_about" />
        </div>
      </ScrollReveal>

      <div className="about-grid">
        <ScrollReveal className="about-body">
          <p><T k="about_p1" /></p>
          <p><T k="about_p2" /></p>
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number">5<span>+</span></span>
              <span className="label"><T k="stat_years" /></span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{projects.length}<span>+</span></span>
              <span className="label"><T k="stat_projects" /></span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
