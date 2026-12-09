/**
 * Holiday hours (2026–27).
 * `endDate` is the last day an entry applies (YYYY-MM-DD, restaurant local time).
 * Entries disappear from the site automatically one day after that date
 * (GRACE_DAYS of safety margin); when none are left the banner and the
 * Holiday Hours card hide themselves.
 */
export const holidayHours = [
  { date: 'Sun, Dec 13', short: 'Dec 13', endDate: '2026-12-13', hours: '4:00 p.m. – 8:00 p.m.', shortHours: '4–8pm' },
  { date: 'Thu, Dec 24', short: 'Dec 24', endDate: '2026-12-24', hours: '11:00 a.m. – 9:00 p.m.', shortHours: '11am–9pm' },
  { date: 'Fri, Dec 25 – Mon, Dec 28', short: 'Dec 25–28', endDate: '2026-12-28', closed: true },
  { date: 'Thu, Dec 31', short: 'Dec 31', endDate: '2026-12-31', hours: '11:00 a.m. – 9:00 p.m.', shortHours: '11am–9pm' },
  { date: 'Fri, Jan 1', short: 'Jan 1', endDate: '2027-01-01', hours: '11:00 a.m. – 9:00 p.m.', shortHours: '11am–9pm' },
]

const RESTAURANT_TIME_ZONE = 'America/Vancouver'

/** Extra days an entry stays up after its endDate, as a safety margin. */
const GRACE_DAYS = 1

/** YYYY-MM-DD plus a number of days (calendar math in UTC, so no DST surprises). */
function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

/** Today's date in the restaurant's time zone, as YYYY-MM-DD. */
function todayInRestaurantTime(now) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: RESTAURANT_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

/** Holiday entries still on display: visible through endDate plus GRACE_DAYS. */
export function getUpcomingHolidayHours(now = new Date()) {
  const today = todayInRestaurantTime(now)
  return holidayHours.filter((item) => addDays(item.endDate, GRACE_DAYS) >= today)
}
