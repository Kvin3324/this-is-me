import type { ReactNode } from 'react'
import { cx } from '../../utils/cx'
import styles from './Card.module.css'

interface CardProps {
  dark?: boolean
  className?: string
  children: ReactNode
}

export function Card({ dark = false, className, children }: CardProps) {
  return <article className={cx(styles.card, dark && 'dark', className)}>{children}</article>
}
