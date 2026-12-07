import { isValidCpf } from '../cpf'

describe('isValidCpf', () => {
  it('accepts valid CPFs, with or without mask', () => {
    expect(isValidCpf('52998224725')).toBe(true)
    expect(isValidCpf('529.982.247-25')).toBe(true)
  })

  it('refuses wrong check digits, repeated digits and other lengths', () => {
    expect(isValidCpf('52998224724')).toBe(false)
    expect(isValidCpf('11111111111')).toBe(false)
    expect(isValidCpf('5299822472')).toBe(false)
  })
})
