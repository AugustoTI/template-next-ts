import { renderHook } from '@testing-library/react'

import { DOTS, usePaginationRange } from '../use-pagination'

const baseProps = { totalPageCount: 20, siblingCount: 1, buttonConst: 3 }

describe('usePaginationRange', () => {
  it('returns every page when they all fit', () => {
    const { result } = renderHook(() =>
      usePaginationRange({ ...baseProps, totalPageCount: 5, currentPage: 3 }),
    )

    expect(result.current).toEqual([1, 2, 3, 4, 5])
  })

  it('shows dots only on the right when the current page is near the start', () => {
    const { result } = renderHook(() =>
      usePaginationRange({ ...baseProps, currentPage: 2 }),
    )

    expect(result.current).toEqual([1, 2, 3, 4, 5, DOTS, 20])
  })

  it('shows dots only on the left when the current page is near the end', () => {
    const { result } = renderHook(() =>
      usePaginationRange({ ...baseProps, currentPage: 19 }),
    )

    expect(result.current).toEqual([1, DOTS, 16, 17, 18, 19, 20])
  })

  it('shows dots on both sides when the current page is in the middle', () => {
    const { result } = renderHook(() =>
      usePaginationRange({ ...baseProps, currentPage: 10 }),
    )

    expect(result.current).toEqual([1, DOTS, 9, 10, 11, DOTS, 20])
  })

  it('widens the middle range according to the sibling count', () => {
    const { result } = renderHook(() =>
      usePaginationRange({ ...baseProps, siblingCount: 2, currentPage: 10 }),
    )

    expect(result.current).toEqual([1, DOTS, 8, 9, 10, 11, 12, DOTS, 20])
  })

  it('returns undefined when no layout condition matches', () => {
    const { result } = renderHook(() =>
      usePaginationRange({
        totalPageCount: 4,
        siblingCount: 1,
        buttonConst: 0,
        currentPage: 2,
      }),
    )

    expect(result.current).toBeUndefined()
  })

  it('keeps the same reference while the inputs do not change', () => {
    const { result, rerender } = renderHook(() =>
      usePaginationRange({ ...baseProps, currentPage: 10 }),
    )
    const firstRange = result.current

    rerender()

    expect(result.current).toBe(firstRange)
  })

  it('recomputes the range when the current page changes', () => {
    const { result, rerender } = renderHook(
      ({ currentPage }) => usePaginationRange({ ...baseProps, currentPage }),
      { initialProps: { currentPage: 2 } },
    )

    rerender({ currentPage: 10 })

    expect(result.current).toEqual([1, DOTS, 9, 10, 11, DOTS, 20])
  })
})
