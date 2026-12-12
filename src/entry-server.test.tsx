import { describe, expect, it } from 'vitest'
import template from '../index.html?raw'
import { render, renderPage } from './entry-server'

const SITE = 'https://example.com'

describe('entry-server', () => {
  it('renders the full page to static HTML', () => {
    const html = render()
    expect(html).toContain('<h1')
    expect(html).toContain('plateformes IA')
    expect(html).toContain('id="contact"')
  })
})

describe('renderPage', () => {
  it.each([
    ['fr', '/', 'Kévin Joya — Product Engineer IA', '/og-image.png'],
    ['en', '/en/', 'Kévin Joya — AI Product Engineer', '/og-image-en.png'],
  ] as const)('describes the %s page', (locale, path, title, image) => {
    const doc = new DOMParser().parseFromString(renderPage(template, locale, SITE), 'text/html')
    const attr = (selector: string, name: string) =>
      doc.head.querySelector(selector)?.getAttribute(name)

    expect(doc.documentElement.lang).toBe(locale)
    expect(doc.querySelectorAll('title')).toHaveLength(1)
    expect(doc.title).toBe(title)
    expect(attr('link[rel=canonical]', 'href')).toBe(SITE + path)
    expect(attr('meta[property="og:url"]', 'content')).toBe(SITE + path)
    expect(attr('meta[property="og:image"]', 'content')).toBe(SITE + image)
    expect(attr('link[hreflang=fr]', 'href')).toBe(`${SITE}/`)
    expect(attr('link[hreflang=en]', 'href')).toBe(`${SITE}/en/`)
    expect(attr('link[hreflang=x-default]', 'href')).toBe(`${SITE}/`)

    const jsonLd = doc.head.querySelector('script[type="application/ld+json"]')
    expect(JSON.parse(jsonLd!.textContent!)).toMatchObject({ url: SITE + path })
    expect(doc.querySelector('#root h1')).not.toBeNull()
  })

  it('leaves no French or placeholder in the English page', () => {
    expect(renderPage(template, 'en', SITE)).not.toMatch(
      /__SITE_URL__|Product Engineer IA|plateformes|Je transforme/,
    )
  })

  it('throws when the template lacks a marker', () => {
    expect(() => renderPage('<html lang="fr"></html>', 'en', SITE)).toThrow('introuvable')
  })
})
