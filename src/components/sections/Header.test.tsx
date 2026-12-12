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

const englishLink = (role: 'banner' | 'dialog') =>
  within(screen.getByRole(role)).getByRole('link', { name: 'EN – English version' })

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

  it('language switch is reachable by keyboard in the open menu', async () => {
    const { user } = await openMenu()
    await user.tab({ shift: true })
    expect(englishLink('dialog')).toHaveFocus()
  })

  it('language switch closes the menu', async () => {
    const { user, button } = await openMenu()
    await user.click(englishLink('dialog'))
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })

  it('language switch keeps the current section, contact included', () => {
    let notify: (entries: Array<Partial<IntersectionObserverEntry>>) => void = () => {}
    let notifyVisible = notify
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: typeof notify, options: IntersectionObserverInit) {
          if (options.threshold) notifyVisible = callback
          else notify = callback
        }
        observe = vi.fn()
        disconnect = vi.fn()
      },
    )
    const contact = document.createElement('footer')
    contact.id = 'contact'
    document.body.append(contact)
    render(<Header />)
    expect(englishLink('banner')).toHaveAttribute('href', '/en/')

    for (const id of ['travaux', 'contact']) {
      const target = document.createElement('section')
      target.id = id
      act(() => notify([{ isIntersecting: true, target }]))
      expect(englishLink('banner')).toHaveAttribute('href', `/en/#${id}`)
    }

    const parcours = document.createElement('section')
    parcours.id = 'parcours'
    act(() => notify([{ isIntersecting: true, target: parcours }]))
    act(() => notifyVisible([{ isIntersecting: true, target: contact }]))
    expect(englishLink('banner')).toHaveAttribute('href', '/en/#contact')
    expect(screen.getByRole('link', { name: 'Parcours' })).toHaveAttribute('aria-current', 'true')

    contact.remove()
    vi.unstubAllGlobals()
  })
})
