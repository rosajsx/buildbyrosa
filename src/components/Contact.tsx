import ScrollReveal from './ScrollReveal'
import T from './T'
import TH from './TH'

const links = [
  { label: 'email', value: 'lucas.rosa.js@icloud.com', href: 'mailto:lucas.rosa.js@icloud.com' },
  { label: 'github', value: 'github.com/rosajsx', href: 'https://github.com/rosajsx' },
  { label: 'linkedin', value: 'linkedin.com/in/lucrosa', href: 'https://www.linkedin.com/in/lucrosa/' },
  { label: 'site', value: 'buildbyrosa.com', href: 'https://buildbyrosa.com' },
]

export default function Contact() {
  return (
    <section id="contact" className="section panel">
      <ScrollReveal>
        <div className="section-head label">
          <T k="section_contact" />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="contact-headline">
          <TH k="contact_headline" />
        </h2>
      </ScrollReveal>

      <ScrollReveal style={{ transitionDelay: '0.12s' }}>
        <div className="contact-links">
          {links.map(link => {
            const external = link.href.startsWith('http')
            return (
              <a
                key={link.label}
                href={link.href}
                className="contact-link-item"
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
              >
                <span className="label">{link.label}</span>
                <span className="contact-link-value">
                  {link.value}
                  <span className="contact-link-arrow" aria-hidden="true">↗</span>
                </span>
              </a>
            )
          })}
        </div>
      </ScrollReveal>
    </section>
  )
}
