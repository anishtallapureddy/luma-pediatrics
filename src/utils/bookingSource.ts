import {
  APPOINTMENT_URL,
  BOOKING_CHANNELS,
  MEET_AND_GREET_URL,
  type BookingSource,
  type BookingType,
} from '../data/bookingChannels.ts';

const AD_CLICK_IDS = ['gclid', 'gbraid', 'wbraid'];
const PAID_MEDIUMS = new Set(['cpc', 'ppc', 'paid', 'paidsearch', 'paid_search']);
const PROFILE_SOURCES = new Set(['google_business_profile', 'gbp', 'gmb']);

function isBookingSource(value: unknown): value is BookingSource {
  return value === 'website' || (typeof value === 'string' && Object.hasOwn(BOOKING_CHANNELS, value));
}

/** Source named by this page's address, or null when the address carries no marketing signal. */
export function detectBookingSource(pathname: string, search: string): BookingSource | null {
  const params = new URLSearchParams(search);
  const source = params.get('utm_source')?.toLowerCase() ?? '';
  const medium = params.get('utm_medium')?.toLowerCase() ?? '';

  // An ad click ID wins: a Business Profile link shown inside an ad carries both.
  if (AD_CLICK_IDS.some((id) => params.get(id))) return 'google_ads';
  if (source === 'google_ads' || (source === 'google' && PAID_MEDIUMS.has(medium))) return 'google_ads';
  if (PROFILE_SOURCES.has(source)) return 'google_business_profile';
  if (source === 'heb_kiosk' || /^\/heb\/?$/.test(pathname)) return 'heb_kiosk';
  return null;
}

/** The most recent marketing signal wins; ordinary page views keep the remembered source. */
export function resolveBookingSource(pathname: string, search: string, remembered: unknown): BookingSource {
  return detectBookingSource(pathname, search) ?? (isBookingSource(remembered) ? remembered : 'website');
}

export function bookingTypeForUrl(href: string): BookingType | null {
  const base = href.split(/[?#]/)[0];
  if (base === APPOINTMENT_URL) return 'appointment';
  if (base === MEET_AND_GREET_URL) return 'meet_and_greet';
  return null;
}

/** Dedicated link for this source, or null when it still shares the website link. */
export function dedicatedBookingUrl(
  source: BookingSource,
  type: BookingType,
  channels = BOOKING_CHANNELS,
): string | null {
  if (source === 'website') return null;
  const channel = channels[source];
  return (type === 'appointment' ? channel.appointmentUrl : channel.meetAndGreetUrl) || null;
}
