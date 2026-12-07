import { renderHook } from '@testing-library/react'
import { renderToString } from 'react-dom/server'

import { useIsClientSide } from '../use-is-client-side'

function ClientSideProbe() {
  return useIsClientSide() ? 'client' : 'server'
}

describe('useIsClientSide', () => {
  it('returns true when rendered on the client', () => {
    const { result } = renderHook(() => useIsClientSide())

    expect(result.current).toBe(true)
  })

  it('returns false when rendered on the server', () => {
    expect(renderToString(<ClientSideProbe />)).toBe('server')
  })
})
