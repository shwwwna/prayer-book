import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';

// orthocal.js uses the browser's localStorage and fetch, so give it stand-ins.
const store = new Map();
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
};

let requests;
let online;
globalThis.fetch = async (url) => {
  requests.push(url);
  if (!online) throw new TypeError('Failed to fetch');
  return {
    ok: true,
    json: async () => ({
      fast_level: 0,
      feasts: ['A feast'],
      saints: ['A saint'],
      abbreviated_reading_indices: [0],
      readings: [{ source: 'Gospel', display: 'John 1:1', passage: [{ content: 'In the beginning', paragraph_start: true }, { content: 'was the Word.' }] }],
    }),
  };
};

const orthocal = await import('../app/js/orthocal.js');
const noon = (y, m, d) => new Date(y, m - 1, d, 12);

beforeEach(() => { store.clear(); requests = []; online = true; });

test('fetchDay trims the response and keeps the day for offline use', async () => {
  const day = await orthocal.fetchDay(noon(2027, 3, 5));
  assert.deepEqual(day, {
    fast: 'No fast',
    saints: ['A feast', 'A saint'],
    feasts: ['A feast'],
    readings: [{ title: 'Gospel: John 1:1', paras: ['In the beginning was the Word.'], catena: 'https://catenabible.com/bible/nkjv/jn/1' }],
  });
  assert.equal(requests[0], 'https://orthocal.info/api/gregorian/2027/3/5/');
  assert.deepEqual(orthocal.cachedDay(noon(2027, 3, 5)), day);
  assert.equal(orthocal.cachedDay(noon(2027, 3, 6)), null);
});

test('prefetchAhead keeps the next seven days, and only asks for the ones it lacks', async () => {
  const today = noon(2027, 3, 5);
  await orthocal.fetchDay(today);
  await orthocal.prefetchAhead(today);
  assert.equal(requests.length, 8);
  for (let i = 0; i <= 7; i++) assert.ok(orthocal.cachedDay(noon(2027, 3, 5 + i)), `day +${i}`);
  assert.equal(orthocal.cachedDay(noon(2027, 3, 13)), null);

  requests = [];
  await orthocal.prefetchAhead(today);
  assert.equal(requests.length, 0, 'nothing left to fetch');
});

test('days that have passed are dropped', async () => {
  await orthocal.fetchDay(noon(2027, 3, 5));
  await orthocal.fetchDay(noon(2027, 3, 20));
  assert.equal(orthocal.cachedDay(noon(2027, 3, 5)), null);
  assert.ok(orthocal.cachedDay(noon(2027, 3, 20)));
});

test('prefetchAhead gives up quietly when offline', async () => {
  online = false;
  await orthocal.prefetchAhead(noon(2027, 3, 5));
  assert.equal(requests.length, 1, 'stops at the first failure');
});

test('a cache in the old one-day format reads as empty', () => {
  store.set('prayer-book.orthocal', JSON.stringify({ date: '2027-3-5', day: { fast: 'x', saints: [], readings: [] } }));
  assert.equal(orthocal.cachedDay(noon(2027, 3, 5)), null);
});

test('the Old Calendar asks orthocal for julian and keeps its own days', async () => {
  const day = await orthocal.fetchDay(noon(2027, 3, 5), 'julian');
  assert.equal(requests[0], 'https://orthocal.info/api/julian/2027/3/5/');
  assert.deepEqual(orthocal.cachedDay(noon(2027, 3, 5), 'julian'), day);
  assert.equal(orthocal.cachedDay(noon(2027, 3, 5)), null, 'New Calendar cache untouched');
});

test('catenaUrl links readings to Catena, and skips books it lacks', () => {
  assert.equal(orthocal.catenaUrl('Titus 1.5-2.1'), 'https://catenabible.com/bible/nkjv/ti/1/5');
  assert.equal(orthocal.catenaUrl('1 Corinthians 10.1-4'), 'https://catenabible.com/bible/nkjv/1cor/10/1');
  assert.equal(orthocal.catenaUrl('Proverbs 10.31-11.12'), 'https://catenabible.com/bible/nkjv/prv/10/31');
  assert.equal(orthocal.catenaUrl('Wisdom of Solomon 3.1-9'), null);
  assert.equal(orthocal.catenaUrl('Composite 2 - Proverbs 10, 3, 8'), null);
});
