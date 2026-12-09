import { content } from '../../data/content'
import { cx } from '../../utils/cx'
import styles from './Keywords.module.css'

const { keywords } = content

export function Keywords() {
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
