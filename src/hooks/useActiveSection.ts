import { useEffect, useState } from 'react'
import type { SectionId } from '../data/content'

/** Zones sans lien de navigation : les traverser désactive le lien courant. */
const BOUNDARIES = ['top', 'contact']

/** Section dont le titre traverse le milieu de l'écran, ou null. */
export function useActiveSection(ids: readonly SectionId[]): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const isSection = (id: string): id is SectionId => (ids as readonly string[]).includes(id)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) setActive(isSection(target.id) ? target.id : null)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    for (const id of [...BOUNDARIES, ...ids]) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [ids])

  return active
}
