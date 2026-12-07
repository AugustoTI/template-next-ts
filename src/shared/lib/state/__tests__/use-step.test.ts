import { act, renderHook } from '@testing-library/react'

import { useStep } from '../use-step'

describe('useStep', () => {
  it('starts at step 1 by default', () => {
    const { result } = renderHook(() => useStep(3))

    expect(result.current[0]).toBe(1)
    expect(result.current[1].canGoToPrevStep).toBe(false)
    expect(result.current[1].canGoToNextStep).toBe(true)
  })

  it('starts at the given default step', () => {
    const { result } = renderHook(() => useStep(3, 2))

    expect(result.current[0]).toBe(2)
  })

  it('goes to the next step until the max step', () => {
    const { result } = renderHook(() => useStep(3))

    act(() => result.current[1].goToNextStep())
    expect(result.current[0]).toBe(2)

    act(() => result.current[1].goToNextStep())
    expect(result.current[0]).toBe(3)
    expect(result.current[1].canGoToNextStep).toBe(false)

    act(() => result.current[1].goToNextStep())
    expect(result.current[0]).toBe(3)
  })

  it('goes to the previous step until the first step', () => {
    const { result } = renderHook(() => useStep(3, 3))

    act(() => result.current[1].goToPrevStep())
    expect(result.current[0]).toBe(2)

    act(() => result.current[1].goToPrevStep())
    expect(result.current[0]).toBe(1)
    expect(result.current[1].canGoToPrevStep).toBe(false)

    act(() => result.current[1].goToPrevStep())
    expect(result.current[0]).toBe(1)
  })

  it('sets the step to a given value', () => {
    const { result } = renderHook(() => useStep(5))

    act(() => result.current[1].setStep(4))

    expect(result.current[0]).toBe(4)
  })

  it('sets the step using an updater function', () => {
    const { result } = renderHook(() => useStep(5, 2))

    act(() => result.current[1].setStep(step => step + 2))

    expect(result.current[0]).toBe(4)
  })

  it.each([0, 6])('throws when setting an invalid step (%i)', step => {
    const { result } = renderHook(() => useStep(5))

    expect(() => act(() => result.current[1].setStep(step))).toThrow('Step not valid')
    expect(result.current[0]).toBe(1)
  })

  it('resets to the default step', () => {
    const { result } = renderHook(() => useStep(5, 2))

    act(() => result.current[1].setStep(5))
    act(() => result.current[1].reset())

    expect(result.current[0]).toBe(2)
  })
})
