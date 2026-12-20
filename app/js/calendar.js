// Church calendar for the New (Revised Julian) Calendar: fixed feasts on their
// civil dates, Pascha computed by the Julian reckoning (as all Orthodox do).
// Rules follow the book's "Calendar of the Great Feasts and Fasts" (p. 168).
//
// Dates are handled as day numbers (days since 1970-01-01, UTC) so that time
// zones and daylight saving never shift a date.

const DAY = 86400000;
export const dayNum = (y, m, d) => Date.UTC(y, m, d) / DAY; // m is 0-based
export const fromDate = (date) => dayNum(date.getFullYear(), date.getMonth(), date.getDate());
export const toParts = (n) => { const d = new Date(n * DAY); return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate(), dow: d.getUTCDay() }; };

const cache = new Map();

// Orthodox Pascha as a Gregorian day number.
export function pascha(y) {
  if (cache.has(y)) return cache.get(y);
  const a = y % 4, b = y % 7, c = y % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31); // Julian month (3 or 4)
  const day = ((d + e + 114) % 31) + 1;
  const julianToGregorian = Math.floor(y / 100) - Math.floor(y / 400) - 2; // 13 for 1900–2099
  const n = dayNum(y, month - 1, day) + julianToGregorian;
  cache.set(y, n);
  return n;
}

// Western (Gregorian) Easter, for the comparison table.
export function latinEaster(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return dayNum(y, month - 1, day);
}

export const FIXED_FEASTS = [
  [0, 6, 'The Theophany of Our Lord'],
  [1, 2, 'The Meeting of the Lord'],
  [2, 25, 'The Annunciation to the Theotokos'],
  [7, 6, 'The Transfiguration of Our Lord'],
  [7, 15, 'The Dormition of the Mother of God'],
  [8, 8, 'The Nativity of the Mother of God'],
  [8, 14, 'The Exaltation of the Cross'],
  [10, 21, 'The Entry of the Mother of God'],
  [11, 25, 'The Nativity of Our Lord'],
];

const MOVABLE = [
  [-7, 'Palm Sunday', true],
  [0, 'Pascha', false],
  [39, 'Ascension', true],
  [49, 'Pentecost', true],
];

// Key dates for a year, as day numbers.
export function yearDates(y) {
  const P = pascha(y);
  const apostlesStart = P + 57; // Monday after All Saints (Sunday after Pentecost)
  const apostlesEnd = dayNum(y, 5, 28); // eve of Ss. Peter and Paul, June 29
  return {
    pascha: P,
    palmSunday: P - 7,
    ascension: P + 39,
    pentecost: P + 49,
    cleanMonday: P - 48,
    apostles: apostlesStart <= apostlesEnd ? [apostlesStart, apostlesEnd] : null,
  };
}

// Season flags used by the prayers:
//  pascha — Pascha to its Leave-taking (the eve of Ascension): "Christ is risen"
//           replaces "O Heavenly King".
//  lent   — Clean Monday to Holy Saturday: the Prayer of St. Ephrem is added.
export function season(n) {
  const P = pascha(toParts(n).y);
  const off = n - P;
  return { pascha: off >= 0 && off <= 38, lent: off >= -48 && off <= -1 };
}

const inRange = (n, a, b) => n >= a && n <= b;

// The tone (1–8) whose Resurrection hymns are sung on day n if it is a Sunday, else null.
// The cycle starts at Tone 1 on the Sunday after Pascha and runs until the next one.
// Null too on Sundays whose own feast replaces those hymns: Palm Sunday, Pascha,
// Pentecost and the fixed Great Feasts of the Lord.
export function sundayTone(n) {
  const { y, m, d, dow } = toParts(n);
  if (dow !== 0) return null;
  const off = n - pascha(y);
  const lordsFeast = [[0, 6], [7, 6], [8, 14], [11, 25]].some(([fm, fd]) => fm === m && fd === d);
  if (lordsFeast || off === -7 || off === 0 || off === 49) return null;
  const start = pascha(off >= 7 ? y : y - 1) + 7;
  return (((n - start) / 7) % 8) + 1;
}

// Everything the calendar knows about one day.
//   fast: 'fast' | 'fish' | 'meat' | 'free' | null
//     fast  — a fast day
//     fish  — a Great Feast on a Wednesday/Friday, or inside a fast period (Annunciation
//             in Lent, Palm Sunday, Transfiguration, the Entry): fish permitted
//     meat  — Cheese Week: fasting from meat only
//     free  — a fast-free week: no Wednesday/Friday fast
export function dayInfo(n, { eastertideFastFree = false } = {}) {
  const { y, m, d, dow } = toParts(n);
  const P = pascha(y);
  const off = n - P;
  const dates = yearDates(y);

  const feasts = [];
  for (const [fm, fd, name] of FIXED_FEASTS) if (fm === m && fd === d) feasts.push({ name, great: true });
  for (const [o, name, great] of MOVABLE) if (o === off) feasts.push({ name, great });

  let period = null;
  if (inRange(off, -48, -1)) period = off >= -6 ? 'Holy Week' : 'Great Lent';
  else if (dates.apostles && inRange(n, ...dates.apostles)) period = `The Apostles' Fast`;
  else if (m === 7 && d >= 1 && d <= 14) period = 'The Dormition Fast';
  else if ((m === 10 && d >= 15) || (m === 11 && d <= 24)) period = 'Advent';

  let single = null;
  if (m === 0 && d === 5) single = 'The Eve of the Theophany';
  else if (m === 7 && d === 29) single = 'The Beheading of St. John the Baptist';
  else if (m === 8 && d === 14) single = 'The Exaltation of the Cross';

  let freeWeek = null;
  if ((m === 11 && d >= 25) || (m === 0 && d <= 4)) freeWeek = 'Christmastide';
  else if (inRange(off, -69, -64)) freeWeek = 'Week after the Sunday of the Publican and the Pharisee';
  else if (eastertideFastFree ? inRange(off, 1, 39) : inRange(off, 1, 6)) freeWeek = eastertideFastFree ? 'Eastertide' : 'Renewal Week';
  else if (inRange(off, 50, 55)) freeWeek = 'Trinity Week';

  const cheeseWeek = inRange(off, -55, -49);
  const wedFri = dow === 3 || dow === 5;

  let fast = null;
  let note = '';
  if (off === 0) {
    fast = null;
  } else if (period) {
    const greatFeast = feasts.some((f) => f.great);
    fast = greatFeast ? 'fish' : 'fast';
    if (greatFeast) note = 'A Great Feast within a fast: fish is permitted.';
  } else if (single) {
    fast = 'fast';
  } else if (cheeseWeek) {
    fast = 'meat';
    note = 'Cheese Week: fasting from meat only.';
  } else if (freeWeek) {
    fast = 'free';
    note = `${freeWeek}: no Wednesday and Friday fast.`;
  } else if (wedFri) {
    const greatFeast = feasts.some((f) => f.great);
    fast = greatFeast ? 'fish' : 'fast';
    if (greatFeast) note = 'Wednesday or Friday falling on a Great Feast: fish is permitted.';
  }

  return { n, y, m, d, dow, off, feasts, period, single, fast, note, season: season(n) };
}

// The next feasts and fast beginnings on or after day n, as { n, name, kind: 'feast' | 'fast' }.
// Reads dayInfo day by day, so the rules stay in one place. A day with several events is
// never split, so this can return more than `count`.
export function upcoming(n, count, opts) {
  const out = [];
  let prev = dayInfo(n - 1, opts);
  for (let i = n; out.length < count && i < n + 400; i++) {
    const info = dayInfo(i, opts);
    for (const f of info.feasts) out.push({ n: i, name: f.name, kind: 'feast' });
    if (info.period && !prev.period) out.push({ n: i, name: `${info.period} begins`, kind: 'fast' });
    if (info.single && !info.feasts.length) out.push({ n: i, name: `${info.single} (fast day)`, kind: 'fast' });
    prev = info;
  }
  return out;
}

export function fastLabel(info) {
  if (info.period) return info.fast === 'fish' ? `${info.period} · fish permitted` : info.period;
  if (info.single) return 'Fast day';
  switch (info.fast) {
    case 'fast': return 'Fast day';
    case 'fish': return 'Fast day · fish permitted';
    case 'meat': return 'Cheese Week';
    case 'free': return 'Fast-free';
    default: return '';
  }
}
