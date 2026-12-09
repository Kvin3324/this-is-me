import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

/** Rendu HTML statique de la page, injecté dans index.html au build (voir scripts/prerender.mjs). */
export const render = (): string =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
