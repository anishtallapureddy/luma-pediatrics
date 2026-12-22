/** Dates the office is closed for a holiday (Central Time). Past dates drop off automatically. */
export const HOLIDAY_CLOSURES = ['2026-12-24', '2026-12-25', '2027-01-01'];

// Closures fall in winter, so Central Time is UTC-6. Midnight that ends the closed day:
const closureEndMs = (date: string) => Date.parse(`${date}T06:00:00Z`) + 24 * 60 * 60 * 1000;

function joinDates(dates: string[]) {
  let previousMonth = '';
  const labels = dates.map((date) => {
    const [month, day] = new Date(`${date}T00:00:00Z`)
      .toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' })
      .split(' ');
    const label = month === previousMonth ? day : `${month} ${day}`;
    previousMonth = month;
    return label;
  });
  return labels.length < 2 ? labels.join('') : `${labels.slice(0, -1).join(', ')} and ${labels.at(-1)}`;
}

/** Banner text for the closures still ahead, or null once the last one has passed. */
export function getHolidayNotice(nowMs: number, closures = HOLIDAY_CLOSURES) {
  const upcoming = closures.filter((date) => nowMs < closureEndMs(date));
  if (upcoming.length === 0) return null;
  return {
    text: `We’re closed ${joinDates(upcoming)}.`,
    endsAtMs: closureEndMs(upcoming[upcoming.length - 1]),
  };
}
