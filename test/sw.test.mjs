import test from 'node:test';
import assert from 'node:assert/strict';
import { compute, stamp, readSw } from '../scripts/stamp-sw.mjs';

const lf = (s) => s.replace(/\r\n/g, '\n'); // line endings don't matter to the worker

test('app/sw.js is stamped for the current files (run: npm run stamp)', () => {
  const source = readSw();
  assert.equal(lf(source), lf(stamp(source, compute())), 'app/sw.js is out of date: run `npm run stamp` before deploying');
});

test('stamping twice changes nothing', () => {
  const once = stamp(readSw(), compute());
  assert.equal(stamp(once, compute()), once);
});

test('a CRLF checkout of sw.js counts as stamped, and stamping keeps CRLF', () => {
  const crlf = stamp(readSw(), compute()).replace(/\r?\n/g, '\r\n');
  assert.equal(stamp(crlf, compute()), crlf);
  assert.ok(!/[^\r]\n/.test(stamp(crlf, { version: 'x', files: ['./', './a.js'] })), 'no bare LF introduced');
});

test('the offline list includes the app shell and leaves out the worker itself', () => {
  const { files } = compute();
  for (const f of ['./', './index.html', './manifest.webmanifest', './js/app.js']) assert.ok(files.includes(f), f);
  assert.ok(!files.includes('./sw.js'));
});
