import { act, renderHook } from '@testing-library/react'

import { useCopyToClipboard } from '../use-copy-clipboard'

function mockClipboard(clipboard: Partial<Clipboard> | undefined) {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: clipboard,
  })
}

describe('useCopyToClipboard', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.restoreAllMocks()
    mockClipboard(undefined)
  })

  it('starts with no copied text', () => {
    const { result } = renderHook(() => useCopyToClipboard())

    expect(result.current[0]).toBeNull()
  })

  it('copies the text and stores it when the clipboard write succeeds', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    mockClipboard({ writeText })
    const { result } = renderHook(() => useCopyToClipboard())

    let success: boolean | undefined
    await act(async () => {
      success = await result.current[1]('hello')
    })

    expect(writeText).toHaveBeenCalledWith('hello')
    expect(success).toBe(true)
    expect(result.current[0]).toBe('hello')
  })

  it('resets the copied text and returns false when the clipboard write fails', async () => {
    const writeText = vi
      .fn()
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error('denied'))
    mockClipboard({ writeText })
    const { result } = renderHook(() => useCopyToClipboard())

    await act(async () => {
      await result.current[1]('first')
    })

    let success: boolean | undefined
    await act(async () => {
      success = await result.current[1]('second')
    })

    expect(success).toBe(false)
    expect(result.current[0]).toBeNull()
    expect(console.warn).toHaveBeenCalledWith('Copy failed', expect.any(Error))
  })

  it('returns false when the clipboard API is not available', async () => {
    mockClipboard(undefined)
    const { result } = renderHook(() => useCopyToClipboard())

    let success: boolean | undefined
    await act(async () => {
      success = await result.current[1]('hello')
    })

    expect(success).toBe(false)
    expect(result.current[0]).toBeNull()
    expect(console.warn).toHaveBeenCalledWith('Clipboard not supported')
  })
})
