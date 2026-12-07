import { act, renderHook } from '@testing-library/react'

import { useGeolocation } from '../use-geolocation'

type SuccessCallback = (position: GeolocationPosition) => void
type ErrorCallback = (error: GeolocationPositionError) => void

const position = {
  timestamp: 1_700_000_000_000,
  coords: {
    latitude: -23.55,
    longitude: -46.63,
    altitude: 760,
    accuracy: 10,
    altitudeAccuracy: 5,
    heading: 90,
    speed: 1.5,
  },
} as GeolocationPosition

const positionError = { code: 1, message: 'User denied' } as GeolocationPositionError

function mockGeolocation() {
  const geolocation = {
    getCurrentPosition: vi.fn<(success: SuccessCallback, error: ErrorCallback) => void>(),
    watchPosition: vi
      .fn<(success: SuccessCallback, error: ErrorCallback) => number>()
      .mockReturnValue(42),
    clearWatch: vi.fn(),
  }

  Object.defineProperty(navigator, 'geolocation', {
    configurable: true,
    value: geolocation,
  })

  return geolocation
}

describe('useGeolocation', () => {
  let geolocation: ReturnType<typeof mockGeolocation>

  beforeEach(() => {
    geolocation = mockGeolocation()
  })

  it('starts in the loading state with empty coordinates', () => {
    const { result } = renderHook(() => useGeolocation())

    expect(result.current).toEqual({
      loading: true,
      accuracy: null,
      altitude: null,
      altitudeAccuracy: null,
      heading: null,
      latitude: null,
      longitude: null,
      speed: null,
      timestamp: null,
      error: null,
    })
  })

  it('requests the current position and watches it with the given options', () => {
    const options = { enableHighAccuracy: true, timeout: 5000 }

    renderHook(() => useGeolocation(options))

    expect(geolocation.getCurrentPosition).toHaveBeenCalledWith(
      expect.any(Function),
      expect.any(Function),
      options,
    )
    expect(geolocation.watchPosition).toHaveBeenCalledWith(
      expect.any(Function),
      expect.any(Function),
      options,
    )
  })

  it('fills the state with the received position', () => {
    const { result } = renderHook(() => useGeolocation())
    const [onSuccess] = geolocation.getCurrentPosition.mock.calls[0]

    act(() => onSuccess(position))

    expect(result.current).toEqual({
      loading: false,
      timestamp: position.timestamp,
      ...position.coords,
      error: null,
    })
  })

  it('updates the state when the watched position changes', () => {
    const { result } = renderHook(() => useGeolocation())
    const [onWatch] = geolocation.watchPosition.mock.calls[0]

    act(() =>
      onWatch({
        ...position,
        coords: { ...position.coords, latitude: 1, longitude: 2 },
      } as GeolocationPosition),
    )

    expect(result.current.latitude).toBe(1)
    expect(result.current.longitude).toBe(2)
  })

  it('stores the error and keeps the last known position', () => {
    const { result } = renderHook(() => useGeolocation())
    const [onSuccess, onError] = geolocation.getCurrentPosition.mock.calls[0]

    act(() => onSuccess(position))
    act(() => onError(positionError))

    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe(positionError)
    expect(result.current.latitude).toBe(position.coords.latitude)
  })

  it('clears the watcher on unmount', () => {
    const { unmount } = renderHook(() => useGeolocation())

    unmount()

    expect(geolocation.clearWatch).toHaveBeenCalledWith(42)
  })
})
