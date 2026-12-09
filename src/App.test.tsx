import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

const textNodes = (root: Node): string[] => {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const texts: string[] = []
  while (walker.nextNode()) texts.push(walker.currentNode.textContent ?? '')
  return texts
}

describe('App', () => {
  it('renders main landmark', () => {
    render(<App />)
    expect(screen.getByRole('main')).toBeInTheDocument()
  })

  it('landmarks', () => {
    render(<App />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('skip link', () => {
    render(<App />)
    expect(screen.getAllByRole('link')[0]).toHaveAttribute('href', '#contenu')
  })

  it('every in-page link targets an existing id', () => {
    const { container } = render(<App />)
    const anchors = container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')
    for (const anchor of anchors) {
      const id = anchor.getAttribute('href')!.slice(1)
      expect(document.getElementById(id), `#${id}`).not.toBeNull()
    }
  })

  it('contact links', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: /^Échanger sur LinkedIn/ })).toHaveAttribute(
      'target',
      '_blank',
    )
    expect(screen.getByRole('link', { name: 'Haut de page' })).toHaveAttribute('href', '#top')
  })

  it('french spacing', () => {
    render(<App />)
    const offenders = textNodes(document.body).filter((text) => / [:?]/.test(text))
    expect(offenders).toEqual([])
  })

  it('no personal data', () => {
    render(<App />)
    const text = document.body.textContent ?? ''
    for (const forbidden of ['@', 'Paris']) expect(text).not.toContain(forbidden)
  })
})
