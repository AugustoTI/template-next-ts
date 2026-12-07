import { act, renderHook } from '@testing-library/react'

import { useIdle } from '../use-idle'

function setDocumentHidden(hidden: boolean) {
  Object.defineProperty(document, 'hidden', { configurable: true, value: hidden })
}

describe('useIdle', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2024-01-01T00:00:01.000Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
    setDocumentHidden(false)
  })

  it('starts as not idle', () => {
    const { result } = renderHook(() => useIdle(1000))

    expect(result.current).toBe(false)
  })

  it('becomes idle after the given time without activity', () => {
    const { result } = renderHook(() => useIdle(1000))

    act(() => vi.advanceTimersByTime(999))
    expect(result.current).toBe(false)

    act(() => vi.advanceTimersByTime(1))
    expect(result.current).toBe(true)
  })

  it('uses one minute as the default timeout', () => {
    const { result } = renderHook(() => useIdle())

    act(() => vi.advanceTimersByTime(59_999))
    expect(result.current).toBe(false)

    act(() => vi.advanceTimersByTime(1))
    expect(result.current).toBe(true)
  })

  it.each(['mousemove', 'mousedown', 'resize', 'keydown', 'touchstart', 'wheel'])(
    'leaves the idle state on %s',
    eventName => {
      const { result } = renderHook(() => useIdle(1000))

      act(() => vi.advanceTimersByTime(1000))
      expect(result.current).toBe(true)

      act(() => {
        window.dispatchEvent(new Event(eventName))
      })
      expect(result.current).toBe(false)
    },
  )

  it('restarts the idle countdown on activity', () => {
    const { result } = renderHook(() => useIdle(1000))

    act(() => vi.advanceTimersByTime(800))
    act(() => {
      window.dispatchEvent(new Event('mousemove'))
    })
    act(() => vi.advanceTimersByTime(800))
    expect(result.current).toBe(false)

    act(() => vi.advanceTimersByTime(200))
    expect(result.current).toBe(true)
  })

  it('leaves the idle state when the page becomes visible', () => {
    const { result } = renderHook(() => useIdle(1000))

    act(() => vi.advanceTimersByTime(1000))
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'))
    })

    expect(result.current).toBe(false)
  })

  it('stays idle when the page becomes hidden', () => {
    const { result } = renderHook(() => useIdle(1000))

    act(() => vi.advanceTimersByTime(1000))
    setDocumentHidden(true)
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'))
    })

    expect(result.current).toBe(true)
  })

  it('removes the listeners and the timeout on unmount', () => {
    const removeWindowListener = vi.spyOn(window, 'removeEventListener')
    const removeDocumentListener = vi.spyOn(document, 'removeEventListener')
    const { result, unmount } = renderHook(() => useIdle(1000))

    unmount()
    act(() => vi.advanceTimersByTime(1000))

    expect(result.current).toBe(false)
    for (const eventName of [
      'mousemove',
      'mousedown',
      'resize',
      'keydown',
      'touchstart',
      'wheel',
    ]) {
      expect(removeWindowListener).toHaveBeenCalledWith(eventName, expect.any(Function))
    }
    expect(removeDocumentListener).toHaveBeenCalledWith(
      'visibilitychange',
      expect.any(Function),
    )

    removeWindowListener.mockRestore()
    removeDocumentListener.mockRestore()
  })
})
