import { useContent } from '../../i18n/LocaleContext'
import { Section } from '../ui/Section'
import styles from './Approach.module.css'

export function Approach() {
  const { approach } = useContent()
  return (
    <Section id="approche" title={approach.title} className="dark">
      <ol className={styles.steps}>
        {approach.steps.map(({ title, text }) => (
          <li key={title} className={styles.step}>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.text}>{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
