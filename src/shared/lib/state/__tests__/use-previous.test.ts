import { renderHook } from '@testing-library/react'

import { usePrevious } from '../use-previous'

describe('usePrevious', () => {
  it('returns null on the first render', () => {
    const { result } = renderHook(() => usePrevious(1))

    expect(result.current).toBeNull()
  })

  it('returns the previous value after the value changes', () => {
    const { result, rerender } = renderHook(({ value }) => usePrevious(value), {
      initialProps: { value: 1 },
    })

    rerender({ value: 2 })
    expect(result.current).toBe(1)

    rerender({ value: 3 })
    expect(result.current).toBe(2)
  })

  it('keeps the previous value when re-rendered with the same value', () => {
    const { result, rerender } = renderHook(({ value }) => usePrevious(value), {
      initialProps: { value: 'a' },
    })

    rerender({ value: 'b' })
    rerender({ value: 'b' })

    expect(result.current).toBe('a')
  })
})
