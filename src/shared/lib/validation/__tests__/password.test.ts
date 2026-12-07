import { passwordSchema } from '../password'

const messageOf = (value: string) =>
  passwordSchema.safeParse(value).error?.issues.map(issue => issue.message)

describe('passwordSchema', () => {
  it('accepts a password with every character class', () => {
    expect(passwordSchema.safeParse('Nova-Senha-2026!').success).toBe(true)
  })

  it('counts accented letters as letters', () => {
    expect(passwordSchema.safeParse('Ébano#ação9').success).toBe(true)
  })

  it('rejects passwords out of the length range', () => {
    expect(messageOf('Aa1!')).toContain('A senha precisa ter pelo menos 10 caracteres')
    expect(messageOf(`Aa1!${'a'.repeat(125)}`)).toContain(
      'A senha pode ter no máximo 128 caracteres',
    )
  })

  it.each([
    ['nova-senha-2026!', 'A senha precisa ter uma letra maiúscula'],
    ['NOVA-SENHA-2026!', 'A senha precisa ter uma letra minúscula'],
    ['Nova-Senha-Dois!', 'A senha precisa ter um número'],
    ['NovaSenha2026', 'A senha precisa ter um símbolo'],
    ['Nova Senha 2026', 'A senha precisa ter um símbolo'],
  ])('rejects %s', (value, message) => {
    expect(messageOf(value)).toEqual([message])
  })
})
