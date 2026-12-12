import { useLocale } from '../../i18n/LocaleContext'
import { LOCALES } from '../../i18n/locales'
import styles from './LanguageSwitch.module.css'

interface LanguageSwitchProps {
  /** Section à retrouver dans l'autre langue, ou null pour le haut de page. */
  anchor: string | null
  onClick?: () => void
}

/** Lien vers la même page dans l'autre langue. */
export function LanguageSwitch({ anchor, onClick }: LanguageSwitchProps) {
  const target = useLocale() === 'fr' ? 'en' : 'fr'
  const { path, label, name } = LOCALES[target]

  return (
    <a
      className={styles.switch}
      href={anchor ? `${path}#${anchor}` : path}
      hrefLang={target}
      lang={target}
      onClick={onClick}
    >
      {label} <span className="sr-only">– {name}</span>
    </a>
  )
}
