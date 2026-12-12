import { describe, expect, it } from 'vitest'
import { localeFromPath } from './locales'

describe('localeFromPath', () => {
  it.each([
    ['/', 'fr'],
    ['/en/', 'en'],
    ['/en', 'en'],
    ['/english', 'fr'],
  ])('%s is served in %s', (path, locale) => {
    expect(localeFromPath(path)).toBe(locale)
  })
})
