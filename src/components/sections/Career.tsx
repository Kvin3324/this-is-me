import { useContent } from '../../i18n/LocaleContext'
import { Section } from '../ui/Section'
import styles from './Career.module.css'

export function Career() {
  const { career } = useContent()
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
