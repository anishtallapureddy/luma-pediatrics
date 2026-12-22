import assert from 'node:assert/strict';
import test from 'node:test';
import { getHolidayNotice } from './holidayHours.ts';

const closures = ['2026-12-24', '2026-12-25', '2027-01-01'];
const textAt = (iso: string) => getHolidayNotice(Date.parse(iso), closures)?.text ?? null;

test('holiday notice lists every closure still ahead', () => {
  assert.equal(textAt('2026-12-22T18:00:00Z'), 'We’re closed December 24, 25 and January 1.');
});

test('a closure stays listed until midnight Central, then drops off', () => {
  assert.equal(textAt('2026-12-26T05:59:59Z'), 'We’re closed December 25 and January 1.');
  assert.equal(textAt('2026-12-26T06:00:00Z'), 'We’re closed January 1.');
});

test('the notice ends at midnight Central after the last closure', () => {
  assert.equal(getHolidayNotice(Date.parse('2027-01-01T18:00:00Z'), closures)?.endsAtMs, Date.parse('2027-01-02T06:00:00Z'));
  assert.equal(textAt('2027-01-02T06:00:00Z'), null);
});
