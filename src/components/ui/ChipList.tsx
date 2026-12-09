import { cx } from '../../utils/cx'
import styles from './ChipList.module.css'

interface ChipListProps {
  items: readonly string[]
  tone?: 'default' | 'hot' | 'dim'
  labelledBy?: string
}

export function ChipList({ items, tone = 'default', labelledBy }: ChipListProps) {
  return (
    <ul className={styles.list} aria-labelledby={labelledBy}>
      {items.map((item) => (
        <li key={item} className={cx(styles.chip, styles[tone])}>
          {item}
        </li>
      ))}
    </ul>
  )
}
