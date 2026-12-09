import { describe, expect, it } from 'vitest'
import { render } from './entry-server'

describe('entry-server', () => {
  it('renders the full page to static HTML', () => {
    const html = render()
    expect(html).toContain('<h1')
    expect(html).toContain('plateformes IA')
    expect(html).toContain('id="contact"')
  })
})
