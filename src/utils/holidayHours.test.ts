import assert from 'node:assert/strict';
import test from 'node:test';
import { getHolidayNotice, getSpecialHours, isClosedToday } from './holidayHours.ts';

const at = (iso: string) => getHolidayNotice(Date.parse(iso));

test('an unplanned closure shows ahead of the holiday and drops off a day at a time', () => {
  assert.equal(at('2026-12-28T10:00:00-06:00'), 'Closed Dec 28, Dec 29, and Jan 1.');
  assert.equal(at('2026-12-29T23:59:00-06:00'), 'Closed Dec 29 and Jan 1.');
  assert.equal(at('2026-12-30T00:00:00-06:00'), 'Closed Jan 1 for New Year’s Day.');
});

test('same-day offers pause only on days the office is closed', () => {
  const closed = (iso: string) => isClosedToday(Date.parse(iso));
  assert.equal(closed('2026-12-28T10:00:00-06:00'), true);
  assert.equal(closed('2026-12-29T23:59:00-06:00'), true);
  assert.equal(closed('2026-12-30T00:00:00-06:00'), false);
  assert.equal(closed('2027-01-01T12:00:00-06:00'), true);
});

test('a notice starts seven days ahead and ends at midnight Central after the holiday', () => {
  assert.equal(at('2027-05-23T23:59:00-05:00'), null);
  assert.equal(at('2027-05-24T00:00:00-05:00'), 'Closed May 31 for Memorial Day.');
  assert.equal(at('2027-05-31T23:59:00-05:00'), 'Closed May 31 for Memorial Day.');
  assert.equal(at('2027-06-01T00:00:00-05:00'), null);
  assert.equal(at('2027-01-01T23:59:00-06:00'), 'Closed Jan 1 for New Year’s Day.');
  assert.equal(at('2027-01-02T00:00:00-06:00'), null);
});

test('holidays that move are worked out for each year', () => {
  assert.equal(at('2027-09-01T12:00:00-05:00'), 'Closed Sep 6 for Labor Day.');
  assert.equal(at('2027-11-20T12:00:00-06:00'), 'Closed Nov 25 for Thanksgiving.');
  assert.equal(at('2028-05-25T12:00:00-05:00'), 'Closed May 29 for Memorial Day.');
  assert.equal(at('2028-11-20T12:00:00-06:00'), 'Closed Nov 23 for Thanksgiving.');
  assert.equal(at('2028-07-01T12:00:00-05:00'), 'Closed Jul 4 for Independence Day.');
});

test('Christmas Eve and Christmas share one notice', () => {
  assert.equal(
    at('2027-12-20T12:00:00-06:00'),
    'Closed Dec 24 and Dec 25.',
  );
});

test('a one-day hours change shows through that day and then disappears', () => {
  const hours = (iso: string) => getSpecialHours(Date.parse(iso));
  assert.equal(hours('2026-12-28T10:00:00-06:00'), 'Wednesday, Dec 30: 7:30 am – 4:30 pm');
  assert.equal(hours('2026-12-30T23:59:00-06:00'), 'Wednesday, Dec 30: 7:30 am – 4:30 pm');
  assert.equal(hours('2026-12-31T00:00:00-06:00'), null);
});
