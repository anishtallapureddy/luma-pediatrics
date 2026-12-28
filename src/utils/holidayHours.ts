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

const formatDate = (date: number) => new Date(date).toLocaleDateString('en-US', {
  weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC',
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

/** Banner label and text for closures in the coming week, or null when there are none. */
export function getHolidayNotice(nowMs: number): { label: string; text: string } | null {
  const today = officeDate(nowMs);
  const inNotice = (date: number) => date >= today && date <= today + NOTICE_DAYS * DAY_MS;
  const oneOff = ONE_OFF_CLOSURES.filter(inNotice).map(formatDate).join(' and ');
  const year = new Date(today).getUTCFullYear();
  const upcoming = [...holidaysIn(year), ...holidaysIn(year + 1)]
    .filter(({ date }) => inNotice(date));
  if (upcoming.length === 0) return oneOff ? { label: 'Please note:', text: `We’re closed ${oneOff}.` } : null;
  const dates = upcoming.map(({ date }) => formatDate(date)).join(' and ');
  const names = upcoming.map(({ name }) => name).join(' and ');
  return oneOff
    ? { label: 'Please note:', text: `We’re closed ${oneOff}. We’re also closed ${dates} for ${names}.` }
    : { label: 'Holiday hours:', text: `We’re closed ${dates} for ${names}.` };
}
