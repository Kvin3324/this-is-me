import { SECTION_IDS } from '../../data/content'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useIsVisible } from '../../hooks/useIsVisible'
import { useMobileMenu } from '../../hooks/useMobileMenu'
import { useContent } from '../../i18n/LocaleContext'
import { cx } from '../../utils/cx'
import { Button } from '../ui/Button'
import { ButtonGroup } from '../ui/ButtonGroup'
import { Icon } from '../ui/Icon'
import { LanguageSwitch } from '../ui/LanguageSwitch'
import styles from './Header.module.css'

/** Le contact n'est pas dans la navigation, mais le changement de langue doit y ramener. */
const CONTACT_ID = 'contact'
const TRACKED_IDS = [...SECTION_IDS, CONTACT_ID] as const

function Logo({ onClick, light = false }: { onClick?: () => void; light?: boolean }) {
  const { owner } = useContent()
  return (
    <a className={styles.logo} href="#top" onClick={onClick}>
      <span className={cx(styles.mark, light && styles.markLight)} aria-hidden="true" />
      {owner}
    </a>
  )
}

export function Header() {
  const { nav, ui, profiles } = useContent()
  const active = useActiveSection(TRACKED_IDS)
  // Sur un écran haut, le contact est visible sans jamais atteindre le milieu.
  const contactVisible = useIsVisible(CONTACT_ID)
  const anchor = contactVisible ? CONTACT_ID : active
  const { open, toggle, close, dismiss, buttonRef, panelRef } = useMobileMenu()

  return (
    <>
      <div className={styles.bar}>
        <header className={cx('wrap', styles.header)}>
          <Logo />
          <div className={styles.actions}>
            <nav className={styles.nav} aria-label={ui.mainNav}>
              {nav.map(({ id, label }) => (
                <a
                  key={id}
                  className={cx(styles.link, active === id && styles.active)}
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                >
                  {label}
                </a>
              ))}
              <Button href="#contact" variant="ghost" size="sm">
                {ui.contact}
              </Button>
            </nav>
            <LanguageSwitch anchor={anchor} />
            <button
              ref={buttonRef}
              className={styles.menuButton}
              type="button"
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={toggle}
            >
              <Icon name="menu" size={18} />
              {ui.menu}
            </button>
          </div>
        </header>
      </div>

      <div
        ref={panelRef}
        id="menu-mobile"
        className={cx('dark', styles.panel)}
        role="dialog"
        aria-modal="true"
        aria-label={ui.menu}
        hidden={!open}
      >
        <div className="wrap">
          <div className={styles.header}>
            <Logo onClick={close} light />
            <div className={styles.actions}>
              <LanguageSwitch anchor={anchor} onClick={close} />
              <button className={styles.menuButton} type="button" onClick={dismiss}>
                <Icon name="close" size={18} />
                {ui.close}
              </button>
            </div>
          </div>
          <nav aria-label={ui.mobileNav}>
            <ul className={styles.panelLinks}>
              {nav.map(({ id, label }, index) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={close}>
                    {label}
                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ButtonGroup className={styles.panelActions}>
            <Button href={profiles.linkedin.href} variant="accent" external onClick={close}>
              {profiles.linkedin.label}
            </Button>
            <Button href={profiles.github.href} variant="light" external onClick={close}>
              {profiles.github.label}
            </Button>
          </ButtonGroup>
        </div>
      </div>
    </>
  )
}
