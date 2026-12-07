import { act, renderHook } from '@testing-library/react'

import { useQueue } from '../use-queue'

describe('useQueue', () => {
  it('starts empty by default', () => {
    const { result } = renderHook(() => useQueue<number>())

    expect(result.current.queue).toEqual([])
    expect(result.current.size).toBe(0)
    expect(result.current.first).toBeUndefined()
    expect(result.current.last).toBeUndefined()
  })

  it('starts with the initial value', () => {
    const { result } = renderHook(() => useQueue([1, 2, 3]))

    expect(result.current.queue).toEqual([1, 2, 3])
    expect(result.current.size).toBe(3)
    expect(result.current.first).toBe(1)
    expect(result.current.last).toBe(3)
  })

  it('adds elements to the end of the queue', () => {
    const { result } = renderHook(() => useQueue([1]))

    act(() => {
      result.current.add(2)
      result.current.add(3)
    })

    expect(result.current.queue).toEqual([1, 2, 3])
    expect(result.current.last).toBe(3)
    expect(result.current.size).toBe(3)
  })

  it('removes elements from the start of the queue', () => {
    const { result } = renderHook(() => useQueue([1, 2, 3]))

    act(() => {
      result.current.remove()
    })

    expect(result.current.queue).toEqual([2, 3])
    expect(result.current.first).toBe(2)
    expect(result.current.size).toBe(2)
  })

  it('returns the removed element', () => {
    const { result } = renderHook(() => useQueue([1, 2, 3]))

    let removed: number | undefined
    act(() => {
      removed = result.current.remove()
    })

    expect(removed).toBe(1)
  })

  it('returns each removed element when removing several times before a re-render', () => {
    const { result } = renderHook(() => useQueue([1, 2, 3]))

    const removed: (number | undefined)[] = []
    act(() => {
      removed.push(result.current.remove())
      removed.push(result.current.remove())
    })

    expect(removed).toEqual([1, 2])
    expect(result.current.queue).toEqual([3])
  })

  it('sees elements added before a re-render when removing', () => {
    const { result } = renderHook(() => useQueue<number>())

    let removed: number | undefined
    act(() => {
      result.current.add(1)
      removed = result.current.remove()
    })

    expect(removed).toBe(1)
    expect(result.current.queue).toEqual([])
  })

  it('returns undefined and keeps the queue empty when removing from an empty queue', () => {
    const { result } = renderHook(() => useQueue<number>())

    let removed: number | undefined = -1
    act(() => {
      removed = result.current.remove()
    })

    expect(removed).toBeUndefined()
    expect(result.current.queue).toEqual([])
    expect(result.current.size).toBe(0)
  })

  it('clears the queue', () => {
    const { result } = renderHook(() => useQueue([1, 2, 3]))

    act(() => result.current.clear())

    expect(result.current.queue).toEqual([])
    expect(result.current.size).toBe(0)
    expect(result.current.first).toBeUndefined()
    expect(result.current.last).toBeUndefined()
  })
})
