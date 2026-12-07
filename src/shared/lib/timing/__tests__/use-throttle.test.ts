import { act, renderHook } from '@testing-library/react'

import { useThrottle } from '../use-throttle'

describe('useThrottle', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2024-01-01T00:00:01.000Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns the initial value immediately', () => {
    const { result } = renderHook(() => useThrottle('a', 500))

    expect(result.current).toBe('a')
  })

  it('defers the first change until the interval elapses', () => {
    const { result, rerender } = renderHook(({ value }) => useThrottle(value, 500), {
      initialProps: { value: 'a' },
    })

    rerender({ value: 'b' })
    act(() => vi.advanceTimersByTime(499))
    expect(result.current).toBe('a')

    act(() => vi.advanceTimersByTime(1))
    expect(result.current).toBe('b')
  })

  it('updates immediately when the interval has passed since the last update', () => {
    const { result, rerender } = renderHook(({ value }) => useThrottle(value, 500), {
      initialProps: { value: 'a' },
    })

    rerender({ value: 'b' })
    act(() => vi.advanceTimersByTime(500))

    rerender({ value: 'c' })
    expect(result.current).toBe('c')
  })

  it('keeps only the latest value when changes happen within the interval', () => {
    const { result, rerender } = renderHook(({ value }) => useThrottle(value, 500), {
      initialProps: { value: 'a' },
    })

    rerender({ value: 'b' })
    act(() => vi.advanceTimersByTime(200))
    rerender({ value: 'c' })
    act(() => vi.advanceTimersByTime(499))
    expect(result.current).toBe('a')

    act(() => vi.advanceTimersByTime(1))
    expect(result.current).toBe('c')
  })

  it('uses 500ms as the default interval', () => {
    const { result, rerender } = renderHook(({ value }) => useThrottle(value), {
      initialProps: { value: 1 },
    })

    rerender({ value: 2 })
    act(() => vi.advanceTimersByTime(499))
    expect(result.current).toBe(1)

    act(() => vi.advanceTimersByTime(1))
    expect(result.current).toBe(2)
  })
})
