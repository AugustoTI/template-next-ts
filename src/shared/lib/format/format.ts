// 14 digits → 12.345.678/0001-90. Other values are returned unchanged
export function formatCnpj(value: string) {
  const digits = value.replace(/\D/g, '')
  if (digits.length !== 14) return value
  return digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')
}

export function onlyDigits(value: string) {
  return value.replace(/\D/g, '')
}

// Instants show in São Paulo time unless a time zone is given (e.g. the clinic's)
const TIMEZONE = 'America/Sao_Paulo'

export function formatDate(value: string | Date, timeZone = TIMEZONE) {
  return new Date(value).toLocaleDateString('pt-BR', { timeZone })
}

export function formatDateTime(value: string | Date, timeZone = TIMEZONE) {
  return new Date(value).toLocaleString('pt-BR', {
    timeZone,
    dateStyle: 'short',
    timeStyle: 'short',
  })
}

export function formatTime(value: string | Date, timeZone = TIMEZONE) {
  return new Date(value).toLocaleTimeString('pt-BR', { timeZone, timeStyle: 'short' })
}

// Dates without time (`YYYY-MM-DD`, e.g. a birth date): no time zone conversion, which
// would move them to the previous day
export function formatCalendarDate(value: string) {
  const [year, month, day] = value.split('-')
  if (!year || !month || !day) return value
  return `${day}/${month}/${year}`
}

// 11 digits → 123.456.789-09. Other values are returned unchanged
export function formatCpf(value: string) {
  const digits = onlyDigits(value)
  if (digits.length !== 11) return value
  return digits.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4')
}

// 10 or 11 digits with area code → (11) 91234-5678. Other values (e.g. the partly hidden
// phone of the patient list) are returned unchanged
export function formatPhone(value: string) {
  const digits = onlyDigits(value)
  if (digits.length === 11) return digits.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')
  if (digits.length === 10) return digits.replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3')
  return value
}

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

// The API sends money in cents of BRL
export function formatCurrency(cents: number) {
  return currencyFormatter.format(cents / 100)
}

// Value for a price input: 25000 → "250,00"
export function formatCentsInput(cents: number) {
  return (cents / 100).toFixed(2).replace('.', ',')
}

// "1.250,50" | "1250,5" | "1250.50" → cents; `null` when it isn't a number
export function parseCurrencyToCents(value: string) {
  const trimmed = value.replace(/[R$\s]/g, '')
  // Without a comma, a dot followed by 1–2 digits at the end is the decimal separator
  const normalized = trimmed.includes(',')
    ? trimmed.replace(/\./g, '').replace(',', '.')
    : /\.\d{1,2}$/.test(trimmed)
      ? trimmed
      : trimmed.replace(/\./g, '')
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null
  return Math.round(Number(normalized) * 100)
}

// Progressive masks for inputs: format whatever digits were typed so far
function applyMask(value: string, pattern: string) {
  const digits = onlyDigits(value)
  let result = ''
  let index = 0
  for (const char of pattern) {
    if (index >= digits.length) break
    if (char === '#') result += digits[index++]
    else result += char
  }
  return result
}

// 123.456.789-09 (11 digits max)
export function maskCpf(value: string) {
  return applyMask(value, '###.###.###-##')
}

// 12.345.678/0001-90 (14 digits max)
export function maskCnpj(value: string) {
  return applyMask(value, '##.###.###/####-##')
}

// (11) 1234-5678 or (11) 91234-5678 (11 digits max)
export function maskPhone(value: string) {
  const digits = onlyDigits(value).slice(0, 11)
  if (digits.length === 0) return ''
  if (digits.length <= 2) return `(${digits}`
  return applyMask(digits, digits.length > 10 ? '(##) #####-####' : '(##) ####-####')
}

// Price input, typed from the right like a card machine: "12345" → "123,45",
// "123456789" → "1.234.567,89". Parse it back with `parseCurrencyToCents`
export function maskCurrency(value: string) {
  const digits = onlyDigits(value).replace(/^0+/, '')
  if (digits === '') return ''
  const padded = digits.padStart(3, '0')
  const integer = padded.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `${integer},${padded.slice(-2)}`
}
