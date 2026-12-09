import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Header } from './Header'

const openMenu = async () => {
  const user = userEvent.setup()
  render(<Header />)
  const button = screen.getByRole('button', { name: 'Menu' })
  await user.click(button)
  return { user, button }
}

describe('Header', () => {
  it('toggles menu', async () => {
    const { button } = await openMenu()
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('dialog', { name: 'Menu' })).toBeVisible()
  })

  it('moves focus into the panel', async () => {
    await openMenu()
    expect(screen.getByRole('button', { name: 'Fermer' })).toHaveFocus()
  })

  it('escape closes and restores focus', async () => {
    const { user, button } = await openMenu()
    await user.keyboard('{Escape}')
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(button).toHaveFocus()
  })

  it('link click closes', async () => {
    const { user, button } = await openMenu()
    await user.click(within(screen.getByRole('dialog')).getByRole('link', { name: /Travaux/ }))
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })

  it('traps focus inside the panel', async () => {
    const { user } = await openMenu()
    const dialog = screen.getByRole('dialog')
    await user.tab({ shift: true })
    expect(dialog).toContainElement(document.activeElement as HTMLElement)
  })

  it('locks scroll', async () => {
    const { user } = await openMenu()
    expect(document.body.style.overflow).toBe('hidden')
    await user.keyboard('{Escape}')
    expect(document.body.style.overflow).toBe('')
  })

  it('closes on desktop breakpoint', async () => {
    let onChange: (e: { matches: boolean }) => void = () => {}
    vi.mocked(window.matchMedia).mockImplementation(
      (query) =>
        ({
          matches: false,
          media: query,
          addEventListener: (_: string, cb: typeof onChange) => (onChange = cb),
          removeEventListener: vi.fn(),
        }) as unknown as MediaQueryList,
    )
    const { button } = await openMenu()
    act(() => onChange({ matches: true }))
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(window.matchMedia).toHaveBeenCalledWith('(width >= 768px)')
    expect(
      within(screen.getByRole('banner')).getByRole('link', { name: 'Kévin Joya' }),
    ).toHaveFocus()
    expect(document.body.style.overflow).toBe('')
  })
})
