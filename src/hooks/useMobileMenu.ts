import { useCallback, useEffect, useRef, useState } from 'react'

/** Complément exact de `(width < 768px)` côté CSS, sans écart aux largeurs fractionnaires. */
const DESKTOP_QUERY = '(width >= 768px)'
const FOCUSABLE = 'a[href], button:not([disabled])'

/**
 * Menu plein écran : verrouille le défilement, piège le focus,
 * se ferme avec Échap ou au passage en mise en page bureau.
 */
export function useMobileMenu() {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const toggle = useCallback(() => setOpen((value) => !value), [])
  /** Ferme sans déplacer le focus (navigation vers une ancre). */
  const close = useCallback(() => setOpen(false), [])
  /** Ferme et rend le focus au bouton « Menu ». */
  const dismiss = useCallback(() => {
    setOpen(false)
    buttonRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!open) return

    const { body } = document
    const previousOverflow = body.style.overflow
    body.style.overflow = 'hidden'
    panelRef.current?.querySelector<HTMLElement>('button')?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') return dismiss()
      if (event.key !== 'Tab' || !panelRef.current) return

      const items = panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const desktop = window.matchMedia(DESKTOP_QUERY)
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (!event.matches) return
      // Le bouton « Menu » disparaît en bureau : le focus passe au logo de l'en-tête.
      if (panelRef.current?.contains(document.activeElement)) {
        buttonRef.current?.closest('header')?.querySelector('a')?.focus({ preventScroll: true })
      }
      close()
    }

    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpoint)
    return () => {
      body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [open, close, dismiss])

  return { open, toggle, close, dismiss, buttonRef, panelRef }
}
