import { z } from 'zod'

export const PASSWORD_MIN_LENGTH = 10
export const PASSWORD_MAX_LENGTH = 128

/**
 * New password, mirroring the API policy (`PASSWORD_POLICY_VIOLATION`): 10–128
 * characters with uppercase and lowercase letters, digits and symbols. Accented letters
 * count as letters; a symbol is anything that is not a letter, a digit or whitespace.
 * The API also rejects passwords containing the email or equal to the previous one.
 */
export const passwordSchema = z
  .string()
  .min(
    PASSWORD_MIN_LENGTH,
    `A senha precisa ter pelo menos ${PASSWORD_MIN_LENGTH} caracteres`,
  )
  .max(
    PASSWORD_MAX_LENGTH,
    `A senha pode ter no máximo ${PASSWORD_MAX_LENGTH} caracteres`,
  )
  .regex(/\p{Lu}/u, 'A senha precisa ter uma letra maiúscula')
  .regex(/\p{Ll}/u, 'A senha precisa ter uma letra minúscula')
  .regex(/\p{Nd}/u, 'A senha precisa ter um número')
  .regex(/[^\p{L}\p{N}\s]/u, 'A senha precisa ter um símbolo')
