import { useContent } from '../../i18n/LocaleContext'
import { cx } from '../../utils/cx'
import styles from './Keywords.module.css'

export function Keywords() {
  const { keywords } = useContent()
  return (
    <div className={styles.band}>
      <ul className={cx('wrap', styles.list)} aria-label={keywords.label}>
        {keywords.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
