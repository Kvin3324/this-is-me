import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { SECTION_IDS } from './data/content'
import { LocaleContext } from './i18n/LocaleContext'

describe('App in English', () => {
  beforeEach(() => {
    render(
      <LocaleContext value="en">
        <App />
      </LocaleContext>,
    )
  })

  it('translates every section', () => {
    expect(screen.getByRole('heading', { level: 1 })).toHaveAccessibleName(
      'I turn product needs into reliable AI platforms, shipped to production.',
    )
    expect(screen.getByText('Product')).toBeInTheDocument()
    expect(document.body.textContent).toContain('(new tab)')
    expect(document.body.textContent).not.toMatch(/nouvel onglet|Produit|Fermer/)
  })

  it('keeps the French anchors', () => {
    for (const id of SECTION_IDS) expect(document.getElementById(id), id).not.toBeNull()
  })
})
