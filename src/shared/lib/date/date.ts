import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'

dayjs.extend(utc)
dayjs.extend(timezone)

// The clinic's schedule is in its own time zone (`GET /v1/clinic` → `timezone`): days are
// `YYYY-MM-DD` and times `HH:mm` there, whatever the browser's time zone

export const WEEKDAY_LABELS = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
]

export const WEEKDAY_SHORT_LABELS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

// Day and time of the time zone → ISO instant with its offset (`2026-10-27T08:00:00-03:00`),
// as the API takes instants
export function toInstant(day: string, time: string, timeZone: string) {
  return dayjs.tz(`${day} ${time}`, timeZone).format()
}

export function toZonedDay(instant: string | Date, timeZone: string) {
  return dayjs(instant).tz(timeZone).format('YYYY-MM-DD')
}

export function toZonedTime(instant: string | Date, timeZone: string) {
  return dayjs(instant).tz(timeZone).format('HH:mm')
}

export function todayIn(timeZone: string) {
  return dayjs().tz(timeZone).format('YYYY-MM-DD')
}

// `HH:mm` → minutes since midnight
export function minutesOfDay(time: string) {
  const [hours = 0, minutes = 0] = time.split(':').map(Number)
  return hours * 60 + minutes
}

// Minutes since midnight → `HH:mm`
export function toTime(minutes: number) {
  const hours = String(Math.floor(minutes / 60)).padStart(2, '0')
  return `${hours}:${String(minutes % 60).padStart(2, '0')}`
}

// Calendar arithmetic on `YYYY-MM-DD`, in UTC so no time zone moves the day
export function addDays(day: string, amount: number) {
  return dayjs.utc(day).add(amount, 'day').format('YYYY-MM-DD')
}

// The 31st falls on the last day of shorter months
export function addMonths(day: string, amount: number) {
  return dayjs.utc(day).add(amount, 'month').format('YYYY-MM-DD')
}

// 0 = Sunday … 6 = Saturday
export function weekdayOf(day: string) {
  return dayjs.utc(day).day()
}

// Monday of the day's week
export function startOfWeek(day: string) {
  return addDays(day, -((weekdayOf(day) + 6) % 7))
}

// `YYYY-MM-DD` → `27/10`
export function formatShortDay(day: string) {
  const [, month, date] = day.split('-')
  return `${date}/${month}`
}
