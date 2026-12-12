import type { ReactNode } from 'react'
import { useContent } from '../../i18n/LocaleContext'
import { cx } from '../../utils/cx'
import styles from './Button.module.css'
import { Icon } from './Icon'

interface ButtonProps {
  href: string
  variant: 'main' | 'ghost' | 'accent' | 'light'
  size?: 'sm'
  /** Ouvre le lien dans un nouvel onglet et l'annonce aux lecteurs d'écran. */
  external?: boolean
  onClick?: () => void
  children: ReactNode
}

export function Button({ href, variant, size, external = false, onClick, children }: ButtonProps) {
  const { ui } = useContent()
  return (
    <a
      className={cx(styles.btn, styles[variant], size && styles[size])}
      href={href}
      onClick={onClick}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {children}
      {external && (
        <>
          <Icon name="external" className={styles.icon} />
          <span className="sr-only">{ui.newTab}</span>
        </>
      )}
    </a>
  )
}
