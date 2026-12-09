// Writes the offline file list and a content-hash VERSION into app/sw.js, so neither
// has to be kept up to date by hand. Run before every deploy: npm run stamp
// `npm test` fails if sw.js is out of date.

import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const APP = fileURLToPath(new URL('../app/', import.meta.url));
const SW = join(APP, 'sw.js');

// Not cached for offline: the worker itself, and a licence text nobody opens in the app.
const SKIP = new Set(['sw.js', 'fonts/AtkinsonHyperlegibleNext-OFL.txt']);
const BINARY = /\.(png|woff2)$/;

function walk(dir, prefix = '') {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (
    e.isDirectory() ? walk(join(dir, e.name), `${prefix}${e.name}/`) : [`${prefix}${e.name}`]
  ));
}

// { version, files } for the current contents of app/.
export function compute() {
  const paths = walk(APP).filter((p) => !SKIP.has(p)).sort();
  const hash = createHash('sha256');
  for (const p of paths) {
    let data = readFileSync(join(APP, p));
    // Same hash whether git checked the text files out with LF or CRLF line endings.
    if (!BINARY.test(p)) data = Buffer.from(data.toString('utf8').replace(/\r\n/g, '\n'));
    hash.update(`${p}\0`).update(data).update('\0');
  }
  return { version: hash.digest('hex').slice(0, 10), files: ['./', ...paths.map((p) => `./${p}`)] };
}

// sw.js source with its VERSION and FILES replaced, using one line ending throughout:
// the file's own (git may check it out with CRLF on Windows).
export function stamp(source, { version, files }) {
  const eol = source.includes('\r\n') ? '\r\n' : '\n';
  const list = files.map((f) => `  '${f}',`).join(eol);
  return source
    .replace(/\r?\n/g, eol)
    .replace(/const VERSION = '[^']*';/, `const VERSION = '${version}';`)
    .replace(/const FILES = \[[\s\S]*?\n\];/, `const FILES = [${eol}${list}${eol}];`);
}

export const readSw = () => readFileSync(SW, 'utf8');

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const next = compute();
  const before = readSw();
  const after = stamp(before, next);
  if (after === before) {
    console.log(`sw.js already up to date (version ${next.version}, ${next.files.length} files).`);
  } else {
    writeFileSync(SW, after);
    console.log(`sw.js stamped: version ${next.version}, ${next.files.length} files.`);
  }
}
