/**
 * One booking destination per marketing source. The scheduling portal drops UTM
 * tags, so completed bookings can only be told apart by separate portal links.
 *
 * Leave a URL empty to use the shared website link until the portal vendor
 * supplies a dedicated one.
 */
export const APPOINTMENT_URL = 'https://phreesia.me/LumaPediatricsSelfScheduling';
export const MEET_AND_GREET_URL = 'https://phreesia.me/LumaPediatricsMeetandGreet';

export type BookingSource = 'website' | 'google_ads' | 'google_business_profile' | 'heb_kiosk';
export type BookingType = 'appointment' | 'meet_and_greet';

export const BOOKING_CHANNELS: Record<
  Exclude<BookingSource, 'website'>,
  { appointmentUrl: string; meetAndGreetUrl: string }
> = {
  google_ads: { appointmentUrl: '', meetAndGreetUrl: '' },
  google_business_profile: { appointmentUrl: '', meetAndGreetUrl: '' },
  heb_kiosk: { appointmentUrl: '', meetAndGreetUrl: '' },
};
