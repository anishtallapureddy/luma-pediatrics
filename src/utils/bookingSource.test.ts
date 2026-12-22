import assert from 'node:assert/strict';
import test from 'node:test';
import { APPOINTMENT_URL, BOOKING_CHANNELS, MEET_AND_GREET_URL } from '../data/bookingChannels.ts';
import { bookingTypeForUrl, dedicatedBookingUrl, detectBookingSource, resolveBookingSource } from './bookingSource.ts';

test('each marketing source is recognized from its landing address', () => {
  assert.equal(detectBookingSource('/new-patients/', '?gclid=abc'), 'google_ads');
  assert.equal(detectBookingSource('/', '?gbraid=abc'), 'google_ads');
  assert.equal(detectBookingSource('/', '?utm_source=google&utm_medium=cpc'), 'google_ads');
  assert.equal(detectBookingSource('/', '?utm_source=google_business_profile&utm_medium=organic'), 'google_business_profile');
  assert.equal(detectBookingSource('/heb', ''), 'heb_kiosk');
  assert.equal(detectBookingSource('/heb/', ''), 'heb_kiosk');
});

test('ordinary and unrelated traffic is not credited to a campaign', () => {
  assert.equal(detectBookingSource('/', ''), null);
  assert.equal(detectBookingSource('/', '?gclid='), null);
  assert.equal(detectBookingSource('/', '?utm_source=google&utm_medium=organic'), null);
  assert.equal(detectBookingSource('/blog/heb/', ''), null);
});

test('an ad click outranks a Business Profile tag on the same address', () => {
  assert.equal(detectBookingSource('/', '?utm_source=google_business_profile&gclid=abc'), 'google_ads');
});

test('the source follows a family across pages until a newer signal arrives', () => {
  assert.equal(resolveBookingSource('/about/', '', 'heb_kiosk'), 'heb_kiosk');
  assert.equal(resolveBookingSource('/', '?gclid=abc', 'heb_kiosk'), 'google_ads');
  assert.equal(resolveBookingSource('/', '', null), 'website');
  assert.equal(resolveBookingSource('/', '', 'toString'), 'website');
});

test('links are matched by destination even when they carry tags', () => {
  assert.equal(bookingTypeForUrl(`${APPOINTMENT_URL}?utm_source=heb_kiosk`), 'appointment');
  assert.equal(bookingTypeForUrl(MEET_AND_GREET_URL), 'meet_and_greet');
  assert.equal(bookingTypeForUrl('tel:+14692001151'), null);
});

test('a dedicated link is used per booking type and missing ones fall back', () => {
  const channels = {
    ...BOOKING_CHANNELS,
    google_ads: { appointmentUrl: 'https://phreesia.me/AdsExample', meetAndGreetUrl: '' },
  };
  assert.equal(dedicatedBookingUrl('google_ads', 'appointment', channels), 'https://phreesia.me/AdsExample');
  assert.equal(dedicatedBookingUrl('google_ads', 'meet_and_greet', channels), null);
  assert.equal(dedicatedBookingUrl('website', 'appointment', channels), null);
});
