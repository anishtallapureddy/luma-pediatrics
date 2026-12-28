/**
 * Holidays the office closes for, worked out for any year. Each one appears in
 * the site banner a week ahead and drops off at midnight Central afterward.
 */
const NOTICE_DAYS = 7;
const DAY_MS = 24 * 60 * 60 * 1000;
const MONDAY = 1;
const THURSDAY = 4;

const utc = (year: number, month: number, day: number) => Date.UTC(year, month - 1, day);
const nthWeekday = (year: number, month: number, weekday: number, nth: number) => {
  const firstWeekday = new Date(utc(year, month, 1)).getUTCDay();
  return utc(year, month, 1 + ((weekday - firstWeekday + 7) % 7) + (nth - 1) * 7);
};
const lastMondayOfMay = (year: number) => {
  const may31 = utc(year, 5, 31);
  return may31 - ((new Date(may31).getUTCDay() - MONDAY + 7) % 7) * DAY_MS;
};

const holidaysIn = (year: number) => [
  { name: 'New Year’s Day', date: utc(year, 1, 1) },
  { name: 'Memorial Day', date: lastMondayOfMay(year) },
  { name: 'Independence Day', date: utc(year, 7, 4) },
  { name: 'Labor Day', date: nthWeekday(year, 9, MONDAY, 1) },
  { name: 'Thanksgiving', date: nthWeekday(year, 11, THURSDAY, 4) },
  { name: 'Christmas Eve', date: utc(year, 12, 24) },
  { name: 'Christmas Day', date: utc(year, 12, 25) },
];

/** Unplanned closures, as YYYY-MM-DD. Shown without a reason; past dates drop off on their own. */
const ONE_OFF_CLOSURES = ['2026-12-28', '2026-12-29'].map((date) => Date.parse(date));

/** One-day changes to the usual hours, as YYYY-MM-DD. Shown under the office hours; past dates drop off. */
const ONE_OFF_HOURS = [{ date: Date.parse('2026-12-30'), time: '7:30 am – 4:30 pm' }];

const formatDate = (date: number) => new Date(date).toLocaleDateString('en-US', {
  month: 'short', day: 'numeric', timeZone: 'UTC',
});

/** Calendar date at the office, so visitors in other time zones see the same notice. */
const officeDate = (nowMs: number) => Date.parse(
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(nowMs),
);

/** True on days the office is closed for a holiday or an unplanned closure. */
export function isClosedToday(nowMs: number): boolean {
  const today = officeDate(nowMs);
  return [...ONE_OFF_CLOSURES, ...holidaysIn(new Date(today).getUTCFullYear()).map(({ date }) => date)].includes(today);
}

/** The next one-day change to the usual hours within a week, or null when there is none. */
export function getSpecialHours(nowMs: number): string | null {
  const today = officeDate(nowMs);
  const next = ONE_OFF_HOURS.find(({ date }) => date >= today && date <= today + NOTICE_DAYS * DAY_MS);
  if (!next) return null;
  const weekday = new Date(next.date).toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
  return `${weekday}, ${formatDate(next.date)}: ${next.time}`;
}

/** One-line banner text for closures in the coming week, or null when there are none. */
export function getHolidayNotice(nowMs: number): string | null {
  const today = officeDate(nowMs);
  const inNotice = (date: number) => date >= today && date <= today + NOTICE_DAYS * DAY_MS;
  const year = new Date(today).getUTCFullYear();
  const holidays = [...holidaysIn(year), ...holidaysIn(year + 1)].filter(({ date }) => inNotice(date));
  const dates = [...ONE_OFF_CLOSURES.filter(inNotice), ...holidays.map(({ date }) => date)].sort((a, b) => a - b);
  if (dates.length === 0) return null;
  const list = new Intl.ListFormat('en-US', { type: 'conjunction' }).format(dates.map(formatDate));
  // A lone holiday is named; longer lists stay short enough for one line on a phone.
  return dates.length === 1 && holidays.length === 1 ? `Closed ${list} for ${holidays[0].name}.` : `Closed ${list}.`;
}
