import { content } from '../../data/content'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useMobileMenu } from '../../hooks/useMobileMenu'
import { cx } from '../../utils/cx'
import { Button } from '../ui/Button'
import { ButtonGroup } from '../ui/ButtonGroup'
import { Icon } from '../ui/Icon'
import styles from './Header.module.css'

const { nav, ui, profiles, owner } = content
const NAV_IDS = nav.map((item) => item.id)

function Logo({ onClick, light = false }: { onClick?: () => void; light?: boolean }) {
  return (
    <a className={styles.logo} href="#top" onClick={onClick}>
      <span className={cx(styles.mark, light && styles.markLight)} aria-hidden="true" />
      {owner}
    </a>
  )
}

export function Header() {
  const active = useActiveSection(NAV_IDS)
  const { open, toggle, close, dismiss, buttonRef, panelRef } = useMobileMenu()

  return (
    <>
      <div className={styles.bar}>
        <header className={cx('wrap', styles.header)}>
          <Logo />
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
            <button className={styles.menuButton} type="button" onClick={dismiss}>
              <Icon name="close" size={18} />
              {ui.close}
            </button>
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
