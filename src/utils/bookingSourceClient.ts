import type { BookingSource } from '../data/bookingChannels.ts';
import { bookingTypeForUrl, dedicatedBookingUrl, resolveBookingSource } from './bookingSource.ts';

const STORAGE_KEY = 'luma-booking-source';

/** Reads and remembers the source label for this browser tab. No click IDs or personal data are stored. */
export function currentBookingSource(): BookingSource {
  let remembered: string | null = null;
  try {
    remembered = sessionStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked; the current address still identifies the source.
  }
  const source = resolveBookingSource(window.location.pathname, window.location.search, remembered);
  try {
    sessionStorage.setItem(STORAGE_KEY, source);
  } catch {
    // See above.
  }
  return source;
}

/** Labels the page for analytics and points its booking links at this source's portal link. */
export function applyBookingSource() {
  const source = currentBookingSource();
  document.documentElement.dataset.bookingSource = source;

  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href]')) {
    const type = bookingTypeForUrl(link.href);
    if (!type) continue;
    link.dataset.bookingType = type;
    const dedicated = dedicatedBookingUrl(source, type);
    if (dedicated) link.href = dedicated;
  }
}
