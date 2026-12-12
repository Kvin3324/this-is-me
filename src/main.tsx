import { inject } from '@vercel/analytics'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import '@fontsource/hanken-grotesk/400.css'
import '@fontsource/hanken-grotesk/500.css'
import '@fontsource/hanken-grotesk/600.css'
import '@fontsource/jetbrains-mono/500.css'
import './styles/tokens.css'
import './styles/global.css'
import App from './App'
import { LocaleContext } from './i18n/LocaleContext'
import { isLocale, localeFromPath } from './i18n/locales'

const root = document.getElementById('root')!
const html = document.documentElement
const prerendered = root.hasChildNodes()

// Page prérendue : sa langue fait foi. En développement, elle se déduit de l'adresse.
const locale = prerendered && isLocale(html.lang) ? html.lang : localeFromPath(location.pathname)
html.lang = locale

const app = (
  <StrictMode>
    <LocaleContext value={locale}>
      <App />
    </LocaleContext>
  </StrictMode>
)

// En production, la page arrive déjà rendue (prérendu) : React s'y raccroche.
if (prerendered) hydrateRoot(root, app)
else createRoot(root).render(app)

// Mesure d'audience Vercel, sans cookie. En développement, rien n'est envoyé.
inject()

// Défilement doux à partir du premier clic : une page ouverte sur une ancre s'y place d'emblée.
document.addEventListener('click', () => html.classList.add('smooth'), { once: true })
