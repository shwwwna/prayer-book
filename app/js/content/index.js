import { shared } from './shared.js';
import { morning, afternoon, meals, vespers, compline } from './daily.js';
import { canon, beforeCommunion, afterCommunion } from './communion.js';
import { intro, departed, confession, needs } from './occasions.js';
import { saints, hourLabel } from './saints.js';
import { love } from './love.js';
import { akathist } from './akathist.js';
import { seasonalHymns } from './seasonal.js';
import { pascha } from './pascha.js';
import { troparia } from './troparia.js';
import { healing } from './healing.js';
import { childbirth } from './childbirth.js';
import { travel } from './travel.js';
import { family } from './family.js';
import { examination } from './examination.js';
import { confessionQuestions } from './confession-questions.js';

export { hourLabel };

// Book order. `n` is the chapter number shown in the contents.
export const sections = [
  intro,
  { ...morning, n: 1 },
  { ...afternoon, n: 2 },
  { ...meals, n: 3 },
  { ...vespers, n: 4 },
  { ...compline, n: 5 },
  { ...canon, n: 6 },
  { ...beforeCommunion, n: 7 },
  { ...afterCommunion, n: 8 },
  { ...departed, n: 9 },
  { ...confession, n: 10 },
  { ...needs, n: 11 },
  { ...saints, n: 12 },
  love, // not from the book
  // Also not from the book: public-domain texts, each file's header cites its source.
  akathist,
  seasonalHymns,
  pascha,
  troparia,
  healing,
  childbirth,
  travel,
  family,
  examination,
  confessionQuestions,
];

export const byId = Object.fromEntries(sections.map((s) => [s.id, s]));

// Replace ['x', key] references with the shared blocks they name.
export function expand(blocks) {
  return blocks.flatMap((b) => (b[0] === 'x' ? expand(shared[b[1]]) : [b]));
}

// Plain text of a block list, with markup removed. Used for search and checks.
export function plainText(blocks) {
  const strip = (s) => s.replace(/[§^*]/g, '').replace(/\{\w+\|([^}]+)\}/g, '($1)');
  return expand(blocks)
    .map((b) => {
      const [type, a, c] = b;
      if (type === 'go') return strip(c);
      if (Array.isArray(a)) return a.map(strip).join('\n');
      return typeof a === 'string' ? strip(a) : '';
    })
    .filter(Boolean)
    .join('\n');
}
