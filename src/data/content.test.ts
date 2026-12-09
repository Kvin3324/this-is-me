import { describe, expect, it } from 'vitest'
import { content } from './content'

describe('content', () => {
  it('nav has 4 items', () => {
    expect(content.nav.map((n) => n.id)).toEqual(['approche', 'travaux', 'expertise', 'parcours'])
  })

  it('approach has 4 steps', () => {
    expect(content.approach.steps.map((s) => s.title)).toEqual([
      'Cadrer',
      'Concevoir l’IA',
      'Livrer',
      'Sécuriser',
    ])
  })

  it('expertise counts', () => {
    expect(content.expertise.specialties).toHaveLength(6)
    expect(content.expertise.tools).toHaveLength(11)
  })

  it('career has 6 items', () => {
    const { items } = content.career
    expect(items).toHaveLength(6)
    expect(items[0].company).toBe('CELAD')
    expect(items.at(-1)?.company).toBe('Purchease')
  })

  it('others', () => {
    const { others } = content.work
    expect(others.map((p) => p.title)).toEqual(['Ticket', 'Migration vers la Composition API'])
    expect(others[0].meta).toBe('Ticket · 2024 – 2025')
  })

  it('featured text holds the key fact marker', () => {
    expect(content.work.featured.text).toContain('{keyFact}')
    expect(content.work.featured.keyFact).toBe('plus de 700 utilisateurs')
  })

  it('no personal data', () => {
    const json = JSON.stringify(content)
    for (const forbidden of ['@', 'Paris', 'mobilité']) expect(json).not.toContain(forbidden)
  })

  it('external links are https', () => {
    for (const link of Object.values(content.profiles)) expect(link.href).toMatch(/^https:\/\//)
  })
})
