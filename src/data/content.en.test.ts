import { describe, expect, it } from 'vitest'
import { content, KEY_FACT_MARKER, SECTION_IDS } from './content'
import { contentEn } from './content.en'

/** Remplace chaque valeur par son type, pour ne comparer que la structure. */
const shape = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(shape)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, shape(child)]))
  }
  return typeof value
}

describe('contentEn', () => {
  it('has the same structure as French', () => {
    expect(shape(contentEn)).toEqual(shape(content))
  })

  it('keeps the same anchors', () => {
    expect(contentEn.nav.map((item) => item.id)).toEqual(SECTION_IDS)
  })

  it('keeps the key fact marker', () => {
    expect(contentEn.work.featured.text).toContain(KEY_FACT_MARKER)
  })

  it('has no French left', () => {
    const text = JSON.stringify(contentEn).replaceAll('Kévin', '')
    expect(text).not.toMatch(/[àâçéèêëîïôùûœ]/i)
  })
})
