import test from 'node:test';
import assert from 'node:assert/strict';
import { personalName, pickMatch } from '../app/js/icons.js';

const page = (index, title, pageimage) => ({ index, title, pageimage, thumbnail: { source: `https://img/${pageimage}` } });

test('personalName skips ranks and titles', () => {
  assert.equal(personalName('Saint Joasaph, Bishop of Belgorod'), 'Joasaph');
  assert.equal(personalName('Venerable Leontios of Achaia'), 'Leontios');
  assert.equal(personalName('Martyrs Menas, Hermogenes, Eugraphus'), 'Menas');
  assert.equal(personalName('Thomas the Righteous of Bithynia'), 'Thomas');
});

test('pickMatch keeps only an article about the saint', () => {
  const pages = [page(1, 'Justinian I', 'Justinian.jpg'), page(2, 'Thomas the Apostle', 'Thomas.jpg')];
  assert.equal(pickMatch('Thomas the Righteous of Bithynia', [pages[0]]), null);
  assert.equal(pickMatch('Thomas the Righteous of Bithynia', pages).article, 'Thomas the Apostle');
});

test('pickMatch skips calendar pages, SVG crosses and pages without a picture', () => {
  const pages = [
    page(1, 'December 10 (Eastern Orthodox liturgics)', 'Cross.jpg'),
    page(2, 'Menas of Egypt', 'East-Ortho-cross.svg'),
    { index: 3, title: 'Menas (martyr)' },
    page(4, 'Saint Menas', 'Menas.jpg'),
  ];
  assert.equal(pickMatch('Martyrs Menas, Hermogenes, Eugraphus', pages).file, 'Menas.jpg');
});

test('pickMatch ignores accents', () => {
  assert.equal(pickMatch('Saint Nicolás', [page(1, 'Nicolas of Myra', 'N.jpg')]).file, 'N.jpg');
});

test('every feast icon names a calendar feast and a bundled file', async () => {
  const { FEAST_ICONS, feastIcon } = await import('../app/js/icons.js');
  const { FIXED_FEASTS } = await import('../app/js/calendar.js');
  const { existsSync } = await import('node:fs');
  const names = new Set([...FIXED_FEASTS.map((f) => f[2]), 'Palm Sunday', 'Pascha', 'Ascension', 'Pentecost']);
  for (const name of Object.keys(FEAST_ICONS)) {
    assert.ok(names.has(name), name);
    assert.ok(existsSync(new URL(`../app/${feastIcon(name).src.slice(2)}`, import.meta.url)), name);
  }
});

test('personalName skips "Virgin" and the "Ven." abbreviation', () => {
  assert.equal(personalName('Holy Virgin Martyr Lucy of Syracuse (304)'), 'Lucy');
  assert.equal(personalName('Ven. Daniel the Stylite'), 'Daniel');
  assert.equal(pickMatch('Holy Virgin Martyr Lucy of Syracuse (304)', [page(1, 'Virgin (title)', 'V.jpg')]), null);
});
