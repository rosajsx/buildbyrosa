import ScrollReveal from './ScrollReveal'
import T from './T'
import { TranslationKey } from '@/lib/translations'

const categories: { labelKey: TranslationKey | null; staticLabel?: string; items: string[] }[] = [
  { labelKey: 'stack_languages', items: ['TypeScript', 'JavaScript', 'Python', 'Dart', 'Java'] },
  { labelKey: 'stack_frontend', items: ['React', 'Next.js', 'CSS / Tailwind', 'Material UI', 'Styled Components'] },
  { labelKey: null, staticLabel: 'Mobile', items: ['React Native', 'Expo', 'Flutter'] },
  { labelKey: 'stack_backend', items: ['Node.js', 'NestJS', '.NET', 'Express', 'Apollo'] },
  {
    labelKey: null,
    staticLabel: 'Tooling',
    items: ['Git / GitHub', 'Azure DevOps', 'Storybook', 'Vite / Webpack', 'Jest / Vitest', 'Testing Library', 'Cypress'],
  },
  { labelKey: null, staticLabel: 'Workflow', items: ['Figma', 'Scrum / Kanban', 'CI/CD'] },
  { labelKey: 'stack_database', items: ['SQL / PostgreSQL', 'Firebase', 'GraphQL'] },
  { labelKey: null, staticLabel: 'Cloud & infra', items: ['AWS', 'S3', 'Sentry', 'Dynatrace', 'Elastic', 'CloudWatch'] },
  { labelKey: 'stack_publish', items: ['Apple App Store', 'Google Play Store', 'EAS Build'] },
  { labelKey: 'stack_ai', items: ['Claude API', 'OpenAI / ChatGPT', 'N8N', 'Evolution API', 'WhatsApp Bot'] },
]

export default function Stack() {
  return (
    <section id="stack" className="section">
      <ScrollReveal>
        <div className="section-head label">
          <T k="section_stack" />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="stack-list">
          {categories.map(cat => (
            <div key={cat.labelKey ?? cat.staticLabel} className="stack-row">
              <h3 className="stack-name">
                {cat.labelKey ? <T k={cat.labelKey} /> : cat.staticLabel}
              </h3>
              <ul className="stack-items label">
                {cat.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  )
}
