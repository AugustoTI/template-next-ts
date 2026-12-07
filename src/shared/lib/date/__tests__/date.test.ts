import {
  addDays,
  addMonths,
  formatShortDay,
  minutesOfDay,
  startOfWeek,
  toInstant,
  toTime,
  toZonedDay,
  toZonedTime,
  weekdayOf,
} from '../date'

describe('toInstant', () => {
  it('reads the day and time in the given time zone', () => {
    expect(toInstant('2026-10-27', '08:00', 'America/Sao_Paulo')).toBe(
      '2026-10-27T08:00:00-03:00',
    )
    expect(toInstant('2026-10-27', '08:00', 'America/Manaus')).toBe(
      '2026-10-27T08:00:00-04:00',
    )
  })
})

describe('toZonedDay / toZonedTime', () => {
  it('converts an instant to the day and time of the time zone', () => {
    const instant = '2026-10-28T02:30:00.000Z'
    expect(toZonedDay(instant, 'America/Sao_Paulo')).toBe('2026-10-27')
    expect(toZonedTime(instant, 'America/Sao_Paulo')).toBe('23:30')
    expect(toZonedTime(instant, 'America/Manaus')).toBe('22:30')
  })
})

describe('minutesOfDay / toTime', () => {
  it('converts between HH:mm and minutes', () => {
    expect(minutesOfDay('08:30')).toBe(510)
    expect(toTime(510)).toBe('08:30')
    expect(toTime(0)).toBe('00:00')
  })
})

describe('calendar days', () => {
  it('adds days across months', () => {
    expect(addDays('2026-10-31', 1)).toBe('2026-11-01')
    expect(addDays('2026-11-01', -1)).toBe('2026-10-31')
  })

  it('adds months, the 31st falling on the last day of shorter months', () => {
    expect(addMonths('2026-11-10', 2)).toBe('2027-01-10')
    expect(addMonths('2027-01-31', 1)).toBe('2027-02-28')
  })

  it('finds the weekday and the Monday of the week', () => {
    expect(weekdayOf('2026-10-27')).toBe(2)
    expect(startOfWeek('2026-10-27')).toBe('2026-10-26')
    expect(startOfWeek('2026-11-01')).toBe('2026-10-26')
    expect(startOfWeek('2026-10-26')).toBe('2026-10-26')
  })

  it('formats a short day', () => {
    expect(formatShortDay('2026-10-27')).toBe('27/10')
  })
})
