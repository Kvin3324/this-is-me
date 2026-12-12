import { useContent } from '../../i18n/LocaleContext'
import { cx } from '../../utils/cx'
import { Button } from '../ui/Button'
import { ButtonGroup } from '../ui/ButtonGroup'
import { Icon } from '../ui/Icon'
import styles from './Contact.module.css'
import { VENN_CIRCLES, VENN_VIEWBOX } from './vennGeometry'

export function Contact() {
  const { contact, profiles, ui } = useContent()
  return (
    <footer className={cx('dark', styles.contact)} id="contact">
      <div className="wrap">
        <div className={styles.finale}>
          <div>
            <h2 className={styles.title}>{contact.title}</h2>
            <ButtonGroup className={styles.actions}>
              <Button href={profiles.linkedin.href} variant="accent" external>
                {contact.linkedin}
              </Button>
              <Button href={profiles.github.href} variant="light" external>
                {contact.github}
              </Button>
            </ButtonGroup>
          </div>
          <svg className={styles.venn} viewBox={VENN_VIEWBOX} aria-hidden="true" focusable="false">
            {VENN_CIRCLES.map(({ cx, cy, color }) => (
              <circle
                key={color}
                cx={cx}
                cy={cy}
                r={128}
                fill="none"
                stroke={color}
                strokeWidth={2}
              />
            ))}
          </svg>
        </div>
        <div className={styles.foot}>
          <p className="mono">{contact.copyright}</p>
          <a className={styles.top} href="#top">
            {ui.backToTop}
            <Icon name="up" />
          </a>
        </div>
      </div>
    </footer>
  )
}
