import assert from 'node:assert/strict';
import test from 'node:test';
import { getHolidayNotice } from './holidayHours.ts';

const at = (iso: string) => getHolidayNotice(Date.parse(iso));

test('only New Year’s Day shows once Christmas has passed', () => {
  assert.equal(at('2026-12-26T12:00:00-06:00'), 'We’re closed Friday, January 1 for New Year’s Day.');
});

test('a notice starts seven days ahead and ends at midnight Central after the holiday', () => {
  assert.equal(at('2027-05-23T23:59:00-05:00'), null);
  assert.equal(at('2027-05-24T00:00:00-05:00'), 'We’re closed Monday, May 31 for Memorial Day.');
  assert.equal(at('2027-05-31T23:59:00-05:00'), 'We’re closed Monday, May 31 for Memorial Day.');
  assert.equal(at('2027-06-01T00:00:00-05:00'), null);
  assert.equal(at('2027-01-01T23:59:00-06:00'), 'We’re closed Friday, January 1 for New Year’s Day.');
  assert.equal(at('2027-01-02T00:00:00-06:00'), null);
});

test('holidays that move are worked out for each year', () => {
  assert.equal(at('2027-09-01T12:00:00-05:00'), 'We’re closed Monday, September 6 for Labor Day.');
  assert.equal(at('2027-11-20T12:00:00-06:00'), 'We’re closed Thursday, November 25 for Thanksgiving.');
  assert.equal(at('2028-05-25T12:00:00-05:00'), 'We’re closed Monday, May 29 for Memorial Day.');
  assert.equal(at('2028-11-20T12:00:00-06:00'), 'We’re closed Thursday, November 23 for Thanksgiving.');
  assert.equal(at('2028-07-01T12:00:00-05:00'), 'We’re closed Tuesday, July 4 for Independence Day.');
});

test('Christmas Eve and Christmas share one notice', () => {
  assert.equal(
    at('2027-12-20T12:00:00-06:00'),
    'We’re closed Friday, December 24 and Saturday, December 25 for Christmas Eve and Christmas Day.',
  );
});
