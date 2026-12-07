import { act, renderHook } from '@testing-library/react'

import { useIsMobile, useMediaQuery } from '../use-media-query'

function mockMatchMedia(initialMatches = false) {
  let matches = initialMatches
  const listeners = new Set<() => void>()

  const matchMedia = vi.fn((query: string) => ({
    get matches() {
      return matches
    },
    media: query,
    addEventListener: (_: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
  }))

  window.matchMedia = matchMedia as unknown as typeof window.matchMedia

  return {
    matchMedia,
    listeners,
    setMatches(value: boolean) {
      matches = value
      listeners.forEach(listener => listener())
    },
  }
}

describe('useMediaQuery', () => {
  const originalMatchMedia = window.matchMedia

  afterEach(() => {
    window.matchMedia = originalMatchMedia
  })

  it.each([
    ['sm', '(min-width: 640px)'],
    ['md', '(min-width: 768px)'],
    ['2xl', '(min-width: 1536px)'],
    ['max-md', '(max-width: 767px)'],
    ['max-xl', '(max-width: 1279px)'],
    ['md:max-lg', '(min-width: 768px) and (max-width: 1023px)'],
    ['(orientation: portrait)', '(orientation: portrait)'],
    ['unknown', 'unknown'],
  ])('resolves the string query "%s" to "%s"', (query, expected) => {
    const { matchMedia } = mockMatchMedia()

    renderHook(() => useMediaQuery(query))

    expect(matchMedia).toHaveBeenCalledWith(expected)
  })

  it.each([
    [{ min: 'lg' as const }, '(min-width: 1024px)'],
    [{ max: 'sm' as const }, '(max-width: 639px)'],
    [{ min: 500, max: 900 }, '(min-width: 500px) and (max-width: 899px)'],
    [
      { min: 'md' as const, pointer: 'coarse' as const },
      '(min-width: 768px) and (pointer: coarse)',
    ],
    [{ pointer: 'fine' as const }, '(pointer: fine)'],
    [{}, '(min-width: 0px)'],
  ])('resolves the object query %o to "%s"', (query, expected) => {
    const { matchMedia } = mockMatchMedia()

    renderHook(() => useMediaQuery(query))

    expect(matchMedia).toHaveBeenCalledWith(expected)
  })

  it('returns the current match state', () => {
    mockMatchMedia(true)

    const { result } = renderHook(() => useMediaQuery('md'))

    expect(result.current).toBe(true)
  })

  it('re-renders when the media query match changes', () => {
    const { setMatches } = mockMatchMedia(false)
    const { result } = renderHook(() => useMediaQuery('md'))

    expect(result.current).toBe(false)

    act(() => setMatches(true))
    expect(result.current).toBe(true)

    act(() => setMatches(false))
    expect(result.current).toBe(false)
  })

  it('unsubscribes from changes on unmount', () => {
    const { listeners } = mockMatchMedia()
    const { unmount } = renderHook(() => useMediaQuery('md'))

    expect(listeners.size).toBe(1)

    unmount()

    expect(listeners.size).toBe(0)
  })
})

describe('useIsMobile', () => {
  const originalMatchMedia = window.matchMedia

  afterEach(() => {
    window.matchMedia = originalMatchMedia
  })

  it('matches viewports below the md breakpoint', () => {
    const { matchMedia } = mockMatchMedia(true)

    const { result } = renderHook(() => useIsMobile())

    expect(matchMedia).toHaveBeenCalledWith('(max-width: 767px)')
    expect(result.current).toBe(true)
  })
})
