import { content } from '../../data/content'
import { Section } from '../ui/Section'
import styles from './Career.module.css'

const { career } = content

export function Career() {
  return (
    <Section id="parcours" title={career.title}>
      <ol className={styles.timeline}>
        {career.items.map(({ period, company, role }) => (
          <li key={company} className={styles.row}>
            <span className={`mono ${styles.period}`}>{period}</span>
            <span className={styles.company}>{company}</span>
            <span className="muted">{role}</span>
          </li>
        ))}
      </ol>
    </Section>
  )
}
