import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LocaleContext } from '../../i18n/LocaleContext'
import { LanguageSwitch } from './LanguageSwitch'

describe('LanguageSwitch', () => {
  it('links to the English page', () => {
    render(<LanguageSwitch anchor={null} />)
    const link = screen.getByRole('link', { name: 'EN – English version' })
    expect(link).toHaveAttribute('href', '/en/')
    expect(link).toHaveAttribute('hreflang', 'en')
    expect(link).toHaveAttribute('lang', 'en')
  })

  it('links back to the same section in French', () => {
    render(
      <LocaleContext value="en">
        <LanguageSwitch anchor="travaux" />
      </LocaleContext>,
    )
    expect(screen.getByRole('link', { name: 'FR – Version française' })).toHaveAttribute(
      'href',
      '/#travaux',
    )
  })
})
