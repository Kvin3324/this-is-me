import { useEffect, useState } from 'react'

/** Vrai quand l'élément est visible presque en entier. */
export function useIsVisible(id: string): boolean {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = document.getElementById(id)
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => setVisible(entries.at(-1)?.isIntersecting ?? false),
      { threshold: 0.9 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [id])

  return visible
}
