import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Approach } from './Approach'
import { Work } from './Work'

describe('Work', () => {
  it('key fact is strong', () => {
    render(<Work />)
    expect(screen.getByText('plus de 700 utilisateurs').tagName).toBe('STRONG')
  })

  it('architecture is an image', () => {
    render(<Work />)
    expect(screen.getByRole('img', { name: /Architecture simplifiée/ })).toBeInTheDocument()
  })

  it('two other projects', () => {
    render(<Work />)
    const titles = screen
      .getAllByRole('article')
      .map((article) => within(article).getByRole('heading', { level: 3 }).textContent)
    expect(titles).toEqual(['Celad Academy', 'Ticket', 'Migration vers la Composition API'])
  })

  it('section is labelled by its title', () => {
    render(<Work />)
    expect(screen.getByRole('region', { name: 'Ce que j’ai construit.' })).toHaveAttribute(
      'id',
      'travaux',
    )
  })
})

describe('Approach', () => {
  it('approach list', () => {
    render(<Approach />)
    const region = screen.getByRole('region', { name: /Product Engineer, concrètement/ })
    expect(within(region).getAllByRole('listitem')).toHaveLength(4)
  })
})
