import '@testing-library/jest-dom/vitest'

// Testes com `@vitest-environment node` (ex.: proxy) não têm `window`
if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })
}

class ObserverMock {
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
  takeRecords = vi.fn(() => [])
}

global.ResizeObserver = vi.fn(ObserverMock) as unknown as typeof ResizeObserver
global.IntersectionObserver = vi.fn(
  ObserverMock,
) as unknown as typeof IntersectionObserver

afterEach(() => {
  vi.clearAllMocks()
})
