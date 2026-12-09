import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useActiveSection } from './useActiveSection'

type Callback = (entries: Array<Partial<IntersectionObserverEntry>>) => void

describe('useActiveSection', () => {
  let notify: Callback = () => {}
  const observed: string[] = []

  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: Callback) {
        notify = callback
      }
      observe = (el: Element) => observed.push(el.id)
      disconnect = vi.fn()
    },
  )

  afterEach(() => document.body.replaceChildren())

  it('returns the intersecting section, null on top or contact', () => {
    for (const id of ['top', 'travaux', 'contact']) {
      const el = document.createElement('section')
      el.id = id
      document.body.append(el)
    }
    const { result } = renderHook(() => useActiveSection(['travaux']))
    expect(observed).toEqual(expect.arrayContaining(['top', 'travaux', 'contact']))
    expect(result.current).toBeNull()

    act(() => notify([{ isIntersecting: true, target: document.getElementById('travaux')! }]))
    expect(result.current).toBe('travaux')

    act(() => notify([{ isIntersecting: true, target: document.getElementById('contact')! }]))
    expect(result.current).toBeNull()
  })
})
