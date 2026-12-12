import { useContent } from '../../i18n/LocaleContext'
import { cx } from '../../utils/cx'
import { Card } from '../ui/Card'
import { ChipList } from '../ui/ChipList'
import { Section } from '../ui/Section'
import styles from './Expertise.module.css'

export function Expertise() {
  const { expertise } = useContent()
  const groups = [
    {
      id: 'specialites',
      label: expertise.specialtiesLabel,
      items: expertise.specialties,
      tone: 'hot',
    },
    { id: 'outils', label: expertise.toolsLabel, items: expertise.tools, tone: 'dim' },
  ] as const

  return (
    <Section id="expertise" title={expertise.title} className={styles.section}>
      <div className={styles.grid}>
        <Card dark>
          <h3 className={styles.title}>{expertise.ai}</h3>
          {groups.map(({ id, label, items, tone }) => (
            <div key={id} className={styles.group}>
              <p className={styles.groupLabel} id={`groupe-${id}`}>
                <span className={cx(styles.dot, styles[tone])} aria-hidden="true" />
                {label}
              </p>
              <ChipList items={items} tone={tone} labelledBy={`groupe-${id}`} />
            </div>
          ))}
        </Card>

        <Card className={styles.split}>
          {expertise.stacks.map(({ title, items }) => (
            <div key={title}>
              <h3 className={styles.title}>{title}</h3>
              <ul className={styles.list}>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </Card>
      </div>
    </Section>
  )
}
