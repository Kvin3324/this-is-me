import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
  it('external button', () => {
    render(
      <Button href="https://x.y" variant="accent" external>
        LinkedIn
      </Button>,
    )
    const link = screen.getByRole('link', { name: /^LinkedIn ?\(nouvel onglet\)$/ })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    expect(link.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('internal button', () => {
    render(
      <Button href="#contact" variant="ghost">
        Me contacter
      </Button>,
    )
    const link = screen.getByRole('link', { name: 'Me contacter' })
    expect(link).toHaveAttribute('href', '#contact')
    expect(link).not.toHaveAttribute('target')
    expect(link).not.toHaveAttribute('rel')
  })
})
