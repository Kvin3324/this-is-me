import { StrictMode } from 'react'
import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App'
import { Head } from './Head'
import { LocaleContext } from './i18n/LocaleContext'
import type { Locale } from './i18n/locales'

export { LOCALES as locales } from './i18n/locales'

/** Rendu HTML statique du contenu de la page. */
export const render = (locale: Locale = 'fr'): string =>
  renderToString(
    <StrictMode>
      <LocaleContext value={locale}>
        <App />
      </LocaleContext>
    </StrictMode>,
  )

/** Page complète dans une langue, à partir d'index.html (voir scripts/prerender.mjs). */
export function renderPage(template: string, locale: Locale, siteUrl: string): string {
  const head = renderToStaticMarkup(<Head locale={locale} siteUrl={siteUrl} />)
  const replacements: Array<[RegExp, string]> = [
    [/<html lang="fr">/, `<html lang="${locale}">`],
    [/<!-- head:start[\s\S]*head:end -->/, head],
    [/<div id="root"><\/div>/, `<div id="root">${render(locale)}</div>`],
  ]

  return replacements.reduce((html, [marker, value]) => {
    if (!marker.test(html)) throw new Error(`${marker} introuvable dans index.html`)
    // Fonction plutôt que chaîne : un « $ » dans un texte reste intact.
    return html.replace(marker, () => value)
  }, template)
}
