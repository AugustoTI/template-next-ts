import {
  formatCalendarDate,
  formatCentsInput,
  formatCnpj,
  formatCpf,
  formatCurrency,
  formatDate,
  formatDateTime,
  formatPhone,
  formatTime,
  maskCnpj,
  maskCpf,
  maskCurrency,
  maskPhone,
  onlyDigits,
  parseCurrencyToCents,
} from '../format'

describe('formatCnpj', () => {
  it('formats 14 digits', () => {
    expect(formatCnpj('12345678000190')).toBe('12.345.678/0001-90')
    expect(formatCnpj('12.345.678/0001-90')).toBe('12.345.678/0001-90')
  })

  it('keeps other values as they are', () => {
    expect(formatCnpj('123')).toBe('123')
  })
})

describe('onlyDigits', () => {
  it('drops every non-digit', () => {
    expect(onlyDigits('12.345.678/0001-90')).toBe('12345678000190')
  })
})

describe('formatDate', () => {
  it('formats in pt-BR on the Brazilian timezone', () => {
    expect(formatDate('2026-10-22T02:00:00.000Z')).toBe('21/10/2026')
  })
})

describe('formatDateTime', () => {
  it('formats date and time on the Brazilian timezone', () => {
    expect(formatDateTime('2026-10-22T02:30:00.000Z')).toBe('21/10/2026, 23:30')
  })

  it('uses the given time zone', () => {
    expect(formatDateTime('2026-10-22T02:30:00.000Z', 'America/Manaus')).toBe(
      '21/10/2026, 22:30',
    )
  })
})

describe('formatTime', () => {
  it('formats the time on the given time zone', () => {
    expect(formatTime('2026-10-22T11:05:00.000Z')).toBe('08:05')
    expect(formatTime('2026-10-22T11:05:00.000Z', 'America/Manaus')).toBe('07:05')
  })
})

describe('formatCalendarDate', () => {
  it('keeps the day of dates without time', () => {
    expect(formatCalendarDate('1990-05-01')).toBe('01/05/1990')
  })

  it('keeps other values as they are', () => {
    expect(formatCalendarDate('ontem')).toBe('ontem')
  })
})

describe('formatCpf', () => {
  it('formats 11 digits', () => {
    expect(formatCpf('12345678909')).toBe('123.456.789-09')
  })

  it('keeps other values as they are', () => {
    expect(formatCpf('123')).toBe('123')
  })
})

describe('formatPhone', () => {
  it('formats mobile and landline numbers', () => {
    expect(formatPhone('11912345678')).toBe('(11) 91234-5678')
    expect(formatPhone('1133334444')).toBe('(11) 3333-4444')
  })

  it('keeps partly hidden numbers as they are', () => {
    expect(formatPhone('*******5678')).toBe('*******5678')
  })
})

describe('formatCurrency', () => {
  it('formats cents as BRL', () => {
    expect(formatCurrency(125050)).toBe('R$\u00a01.250,50')
    expect(formatCurrency(0)).toBe('R$\u00a00,00')
  })
})

describe('formatCentsInput', () => {
  it('formats cents for a price input', () => {
    expect(formatCentsInput(25000)).toBe('250,00')
    expect(formatCentsInput(5)).toBe('0,05')
  })
})

describe('parseCurrencyToCents', () => {
  it.each([
    ['250', 25000],
    ['250,5', 25050],
    ['1.250,50', 125050],
    ['R$ 1.250,50', 125050],
    ['1250.50', 125050],
    ['1.250', 125000],
    ['0', 0],
  ])('parses %s', (value, cents) => {
    expect(parseCurrencyToCents(value)).toBe(cents)
  })

  it.each(['', 'abc', '1,2,3', '-10', '10,999'])('refuses %s', value => {
    expect(parseCurrencyToCents(value)).toBeNull()
  })
})

describe('maskCpf', () => {
  it('formats progressively', () => {
    expect(maskCpf('')).toBe('')
    expect(maskCpf('123')).toBe('123')
    expect(maskCpf('1234')).toBe('123.4')
    expect(maskCpf('12345678909')).toBe('123.456.789-09')
  })

  it('ignores non-digits and extra digits', () => {
    expect(maskCpf('123.456.789-0999')).toBe('123.456.789-09')
    expect(maskCpf('abc')).toBe('')
  })
})

describe('maskCnpj', () => {
  it('formats progressively', () => {
    expect(maskCnpj('12')).toBe('12')
    expect(maskCnpj('123')).toBe('12.3')
    expect(maskCnpj('12345678000190')).toBe('12.345.678/0001-90')
  })

  it('ignores extra digits', () => {
    expect(maskCnpj('1234567800019099')).toBe('12.345.678/0001-90')
  })
})

describe('maskPhone', () => {
  it('formats progressively', () => {
    expect(maskPhone('')).toBe('')
    expect(maskPhone('1')).toBe('(1')
    expect(maskPhone('11')).toBe('(11')
    expect(maskPhone('119')).toBe('(11) 9')
    expect(maskPhone('1112345678')).toBe('(11) 1234-5678')
    expect(maskPhone('11912345678')).toBe('(11) 91234-5678')
  })

  it('ignores extra digits', () => {
    expect(maskPhone('119123456789')).toBe('(11) 91234-5678')
  })
})

describe('maskCurrency', () => {
  it('types from the right', () => {
    expect(maskCurrency('')).toBe('')
    expect(maskCurrency('0')).toBe('')
    expect(maskCurrency('5')).toBe('0,05')
    expect(maskCurrency('50')).toBe('0,50')
    expect(maskCurrency('12345')).toBe('123,45')
    expect(maskCurrency('123456789')).toBe('1.234.567,89')
  })

  it('round-trips with parseCurrencyToCents', () => {
    expect(parseCurrencyToCents(maskCurrency('125050'))).toBe(125050)
  })

  it('reformats an already masked value', () => {
    expect(maskCurrency('250,00')).toBe('250,00')
    expect(maskCurrency('1.250,005')).toBe('12.500,05')
  })
})
