import { useEffect, useState } from 'react'

/** Zones sans lien de navigation : les traverser désactive le lien courant. */
const BOUNDARIES = ['top', 'contact']

/** Section dont le titre traverse le milieu de l'écran, ou null. */
export function useActiveSection<T extends string>(ids: readonly T[]): T | null {
  const [active, setActive] = useState<T | null>(null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const isTracked = (id: string): id is T => (ids as readonly string[]).includes(id)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) setActive(isTracked(target.id) ? target.id : null)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    for (const id of new Set([...BOUNDARIES, ...ids])) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [ids])

  return active
}
