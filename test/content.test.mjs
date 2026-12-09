import test from 'node:test';
import assert from 'node:assert/strict';
import { sections, byId, expand } from '../app/js/content/index.js';
import { hourPrayers, seasonal, church, situations } from '../app/js/content/jump.js';
import { hapgood } from '../app/js/content/hapgood.js';
import { shared } from '../app/js/content/shared.js';

test('unit ids are unique within each section', () => {
  for (const s of sections) {
    const ids = s.units.filter((u) => u.id).map((u) => u.id);
    assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [], `duplicate ids in ${s.id}`);
  }
});

test('every shared block and "go" link points at something', () => {
  const blocks = (list) => list.flatMap((b) => (b[0] === 'x' ? (assert.ok(shared[b[1]], `no shared block "${b[1]}"`), expand([b])) : [b]));
  for (const s of sections) {
    for (const u of s.units) {
      for (const b of blocks(u.b || [])) {
        if (b[0] === 'go') assert.ok(byId[b[1]], `${s.id}: "go" link to unknown section "${b[1]}"`);
      }
    }
  }
});

// Mirrors resolveRef in app.js: 'section', 'section/prayer', or ['section/prayer', 'label'].
const exists = (entry) => {
  const key = Array.isArray(entry) ? entry[0] : entry;
  const [sid, uid] = key.split('/');
  return Boolean(byId[sid] && (!uid || byId[sid].units.some((u) => u.id === uid)));
};

test('every Find reference names a real section or prayer', () => {
  const all = [
    ...hourPrayers,
    ...church.flatMap(([, entries]) => entries),
    ...situations.flatMap(([, entries]) => entries),
  ];
  assert.ok(all.length > 50);
  for (const entry of all) assert.ok(exists(entry), `Find: no such prayer "${Array.isArray(entry) ? entry[0] : entry}"`);
});

test('every seasonal prayer exists in each office that lists it', () => {
  for (const p of seasonal) for (const o of p.offices) assert.ok(exists(`${o}/${p.unit}`), `${o}/${p.unit}`);
});

test('St. John Chrysostom has a prayer for each of the 24 hours', () => {
  for (let h = 0; h < 24; h++) assert.ok(byId.saints.units.some((u) => u.id === `hour-${h}`), `hour-${h}`);
});

test('Hapgood’s prayers cover every hour exactly once', () => {
  for (let h = 0; h < 24; h++) {
    const hits = hapgood.filter(({ from, to }) => (from < to ? h >= from && h < to : h >= from || h < to));
    assert.equal(hits.length, 1, `hour ${h} is covered ${hits.length} times`);
  }
});
