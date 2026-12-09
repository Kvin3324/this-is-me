import type { ReactNode } from 'react'
import { cx } from '../../utils/cx'
import styles from './ButtonGroup.module.css'

/** Rangée de boutons : passe en pleine largeur sous 768 px de large. */
export function ButtonGroup({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx(styles.group, className)}>{children}</div>
}
