import ScrollReveal from './ScrollReveal'
import T from './T'
import { TranslationKey } from '@/lib/translations'

// Only the first date changes with lang ("presente" vs "present"); others are numeric ranges
const jobs: { date: string | null; roleKey: TranslationKey; companyKey: TranslationKey; descKey: TranslationKey }[] = [
  { date: null, roleKey: 'exp1_role', companyKey: 'exp1_company', descKey: 'exp1_desc' },
  { date: '2021 — 2022', roleKey: 'exp2_role', companyKey: 'exp2_company', descKey: 'exp2_desc' },
  { date: '2020 — 2021', roleKey: 'exp3_role', companyKey: 'exp3_company', descKey: 'exp3_desc' },
  { date: '2020 — 2021', roleKey: 'exp4_role', companyKey: 'exp4_company', descKey: 'exp4_desc' },
]

export default function Experience() {
  return (
    <section id="experience" className="section">
      <ScrollReveal>
        <div className="section-head label">
          <T k="section_experience" />
        </div>
      </ScrollReveal>

      <div className="exp-list">
        {jobs.map((job, i) => (
          <ScrollReveal key={job.roleKey} style={{ transitionDelay: `${i * 0.06}s` }}>
            <article className="exp-row">
              <div className="exp-date label">{job.date ?? <T k="exp1_date" />}</div>
              <div className="exp-main">
                <h3 className="exp-role"><T k={job.roleKey} /></h3>
                <div className="exp-company label"><T k={job.companyKey} /></div>
              </div>
              <p className="exp-desc"><T k={job.descKey} /></p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
