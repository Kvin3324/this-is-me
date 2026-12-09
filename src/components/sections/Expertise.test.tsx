import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Career } from './Career'
import { Expertise } from './Expertise'

describe('Expertise', () => {
  it('groups', () => {
    render(<Expertise />)
    const count = (name: string) =>
      within(screen.getByRole('list', { name })).getAllByRole('listitem').length
    expect(count('Spécialités')).toBe(6)
    expect(count('Outils & expertise')).toBe(11)
  })

  it('stacks', () => {
    render(<Expertise />)
    for (const name of ['IA générative', 'Front et qualité', 'Back et DevOps']) {
      expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument()
    }
  })
})

describe('Career', () => {
  it('career rows', () => {
    render(<Career />)
    const rows = within(screen.getByRole('list')).getAllByRole('listitem')
    expect(rows).toHaveLength(6)
    expect(rows[0]).toHaveTextContent('CELAD')
    expect(rows[0]).toHaveTextContent('Product Engineer')
  })
})
