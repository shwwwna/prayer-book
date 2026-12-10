import test from 'node:test';
import assert from 'node:assert/strict';
import * as cal from '../app/js/calendar.js';

const iso = (n) => new Date(n * 86400000).toISOString().slice(0, 10);
const day = (y, m, d, opts) => cal.dayInfo(cal.dayNum(y, m - 1, d), opts); // m is 1-based here

test('Orthodox Pascha, 2024–2040', () => {
  const known = {
    2024: '05-05', 2025: '04-20', 2026: '04-12', 2027: '05-02', 2028: '04-16', 2029: '04-08', 2030: '04-28',
    2031: '04-13', 2032: '05-02', 2033: '04-24', 2034: '04-09', 2035: '04-29', 2036: '04-20', 2037: '04-05',
    2038: '04-25', 2039: '04-17', 2040: '05-06',
  };
  for (const [y, md] of Object.entries(known)) assert.equal(iso(cal.pascha(Number(y))), `${y}-${md}`, `Pascha ${y}`);
});

test('Latin Easter', () => {
  assert.equal(iso(cal.latinEaster(2026)), '2026-04-05');
  assert.equal(iso(cal.latinEaster(2027)), '2027-03-28');
});

test('seasons begin and end on the right days', () => {
  const P = cal.pascha(2027);
  assert.deepEqual(cal.season(P - 49), { pascha: false, lent: false }, 'Cheesefare Sunday');
  assert.equal(cal.season(P - 48).lent, true, 'Clean Monday');
  assert.equal(cal.season(P - 1).lent, true, 'Holy Saturday');
  assert.deepEqual(cal.season(P), { pascha: true, lent: false }, 'Pascha');
  assert.equal(cal.season(P + 38).pascha, true, 'eve of Ascension');
  assert.equal(cal.season(P + 39).pascha, false, 'Ascension');
});

test('fasting: ordinary days', () => {
  assert.equal(day(2027, 10, 6).dow, 3);
  assert.equal(day(2027, 10, 6).fast, 'fast', 'an ordinary Wednesday');
  assert.equal(day(2027, 10, 1).dow, 5);
  assert.equal(day(2027, 10, 1).fast, 'fast', 'an ordinary Friday');
  assert.equal(day(2027, 10, 5).fast, null, 'an ordinary Tuesday');
  assert.equal(day(2027, 5, 2).fast, null, 'Pascha itself');
});

test('fasting: fast periods and single days', () => {
  assert.equal(day(2027, 3, 15).period, 'Great Lent', 'Clean Monday 2027');
  assert.equal(day(2027, 4, 26).period, 'Holy Week');
  assert.equal(day(2027, 8, 10).period, 'The Dormition Fast');
  assert.equal(day(2027, 11, 15).period, 'Advent');
  assert.equal(day(2027, 12, 24).period, 'Advent');
  assert.equal(day(2027, 12, 25).period, null);
  assert.equal(day(2027, 1, 5).fast, 'fast', 'Eve of Theophany');
  assert.equal(day(2027, 8, 29).fast, 'fast', 'Beheading of St. John');
  assert.equal(day(2027, 9, 14).fast, 'fast', 'Exaltation of the Cross stays a strict fast, even on a Tuesday');
});

test('fasting: the Apostles’ Fast runs from the Monday after All Saints to June 28', () => {
  assert.deepEqual(cal.yearDates(2028).apostles, [cal.pascha(2028) + 57, cal.dayNum(2028, 5, 28)]);
  assert.equal(day(2028, 6, 12).period, 'The Apostles\' Fast');
  assert.equal(day(2028, 6, 29).period, null);
  assert.deepEqual(cal.yearDates(2027).apostles, [cal.dayNum(2027, 5, 28), cal.dayNum(2027, 5, 28)], 'late Pascha: a single day');
});

test('fasting: weeks with no Wednesday and Friday fast', () => {
  assert.equal(day(2027, 5, 5).fast, 'free', 'Wednesday of Renewal Week');
  assert.equal(day(2027, 5, 12).fast, 'fast', 'Wednesday after Renewal Week');
  assert.equal(day(2027, 5, 12, { eastertideFastFree: true }).fast, 'free', 'same day, whole Eastertide option');
  assert.equal(day(2027, 12, 29).fast, 'free', 'Christmastide');
  assert.equal(day(2027, 6, 23).fast, 'free', 'Trinity Week (Wednesday)');
  assert.equal(day(2027, 3, 10).fast, 'meat', 'Cheese Week');
  // Week after the Publican and the Pharisee: Pascha - 69 .. Pascha - 64
  assert.equal(cal.dayInfo(cal.pascha(2027) - 67).fast, 'free');
});

test('fasting: fish on a Great Feast', () => {
  assert.equal(day(2027, 1, 6).dow, 3);
  assert.equal(day(2027, 1, 6).fast, 'fish', 'Theophany on a Wednesday');
  assert.equal(day(2027, 3, 25).fast, 'fish', 'Annunciation, inside Great Lent');
  assert.equal(day(2027, 8, 6).fast, 'fish', 'Transfiguration, inside the Dormition Fast');
  assert.equal(day(2027, 11, 21).fast, 'fish', 'Entry of the Mother of God, inside Advent');
  assert.equal(cal.dayInfo(cal.yearDates(2027).palmSunday).fast, 'fish', 'Palm Sunday');
  assert.equal(day(2027, 3, 24).fast, 'fast', 'the day before the Annunciation is still a fast');
});

test('labels', () => {
  assert.equal(cal.fastLabel(day(2027, 3, 24)), 'Great Lent');
  assert.equal(cal.fastLabel(day(2027, 3, 25)), 'Great Lent · fish permitted');
  assert.equal(cal.fastLabel(day(2027, 10, 6)), 'Fast day');
  assert.equal(cal.fastLabel(day(2027, 10, 5)), '');
});

test('upcoming lists feasts and fast beginnings in date order', () => {
  const start = cal.dayNum(2027, 0, 1);
  const list = cal.upcoming(start, 3, {});
  assert.ok(list.length >= 3);
  assert.deepEqual(list.map((e) => e.n), [...list.map((e) => e.n)].sort((a, b) => a - b));
  assert.equal(list[0].name, 'The Eve of the Theophany (fast day)');
  assert.equal(list[1].name, 'The Theophany of Our Lord');
});

test('Sunday tone', () => {
  const tone = (y, m, d) => cal.sundayTone(cal.dayNum(y, m - 1, d));
  assert.equal(tone(2026, 4, 19), 1, 'Thomas Sunday starts the cycle');
  assert.equal(tone(2026, 6, 14), 1, 'eight weeks later');
  assert.equal(tone(2026, 12, 6), 2);
  assert.equal(tone(2027, 1, 3), 6, 'carries over the new year');
  assert.equal(tone(2026, 12, 7), null, 'Monday');
  assert.equal(tone(2026, 4, 5), null, 'Palm Sunday');
  assert.equal(tone(2026, 4, 12), null, 'Pascha');
  assert.equal(tone(2026, 5, 31), null, 'Pentecost');
});
