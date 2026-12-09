import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from './Hero'
import { Keywords } from './Keywords'

describe('Hero', () => {
  it('h1 text', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveAccessibleName(
      'Je transforme des besoins produit en plateformes IA fiables, déployées en production.',
    )
  })

  it('calls to action', () => {
    render(<Hero />)
    expect(screen.getByRole('link', { name: 'Voir mes travaux' })).toHaveAttribute(
      'href',
      '#travaux',
    )
    expect(screen.getByRole('link', { name: 'Me contacter' })).toHaveAttribute('href', '#contact')
  })

  it('venn hidden from AT', () => {
    const { container } = render(<Hero />)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('keywords', () => {
    render(<Keywords />)
    const list = screen.getByRole('list', { name: 'Domaines' })
    expect(within(list).getAllByRole('listitem')).toHaveLength(6)
  })
})
