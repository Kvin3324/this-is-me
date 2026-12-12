import { KEY_FACT_MARKER } from '../../data/content'
import { useContent } from '../../i18n/LocaleContext'
import { Card } from '../ui/Card'
import { ChipList } from '../ui/ChipList'
import { Icon } from '../ui/Icon'
import { Section } from '../ui/Section'
import styles from './Work.module.css'

function Architecture() {
  const { label, summary, layers, ai } = useContent().work.featured.architecture
  return (
    <div className={styles.arch} role="img" aria-label={summary}>
      <span className="mono muted">{label}</span>
      {layers.map((layer) => (
        <div key={layer}>
          <div className={styles.box}>{layer}</div>
          <Icon name="down" size={18} className={styles.arrow} />
        </div>
      ))}
      <div className={`dark ${styles.box}`}>
        <b>{ai.title}</b>
        <div className={styles.aiText}>{ai.text}</div>
      </div>
    </div>
  )
}

export function Work() {
  const { work } = useContent()
  const { featured } = work
  const [textBefore, textAfter] = featured.text.split(KEY_FACT_MARKER)

  return (
    <Section id="travaux" title={work.title}>
      <article className={styles.featured}>
        <div>
          <p className="mono muted">{featured.meta}</p>
          <h3 className={styles.featuredTitle}>{featured.title}</h3>
          <p className={styles.desc}>
            {textBefore}
            <strong className={styles.key}>{featured.keyFact}</strong>
            {textAfter}
          </p>
          <ChipList items={featured.tags} />
        </div>
        <Architecture />
      </article>

      <div className={styles.grid}>
        {work.others.map(({ meta, title, text, tags }) => (
          <Card key={title}>
            <p className="mono muted">{meta}</p>
            <h3 className={styles.cardTitle}>{title}</h3>
            <p className={styles.text}>{text}</p>
            <ChipList items={tags} />
          </Card>
        ))}
      </div>
    </Section>
  )
}
