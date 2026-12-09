import type { ReactNode } from 'react'
import type { SectionId } from '../../data/content'
import { cx } from '../../utils/cx'
import styles from './Section.module.css'

interface SectionProps {
  id: SectionId
  title: string
  className?: string
  children: ReactNode
}

/** Section de page nommée par son titre h2 (région accessible, ancre de navigation). */
export function Section({ id, title, className, children }: SectionProps) {
  const titleId = `${id}-title`
  return (
    <section className={cx('section', className)} id={id} aria-labelledby={titleId}>
      <div className="wrap">
        <h2 className={styles.title} id={titleId}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}
