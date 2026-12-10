// Today's fasting rule, commemorations and readings from orthocal.info (OCA), on the
// New Calendar ('gregorian') or the Old ('julian'), as in the Instead chapel. This is the only part of the app that needs
// a connection. Today and the next few days are kept in localStorage, so after one
// visit online they still show offline for about a week.

const KEY = 'prayer-book.orthocal';
const DAYS_AHEAD = 7;

const ymd = (now) => [now.getFullYear(), now.getMonth() + 1, now.getDate()];
const pad = (n) => String(n).padStart(2, '0');
const dateKey = (now) => ymd(now).join('-');
const addDays = (now, n) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + n);

// OCA's Lives of the Saints page for the day. orthocal has no page per saint.
export function livesUrl(now) {
  const [y, m, d] = ymd(now);
  return `https://www.oca.org/saints/lives/${y}/${pad(m)}/${pad(d)}`;
}

// Each calendar keeps its own days, so switching back and forth costs nothing.
const keyFor = (calendar) => (calendar === 'julian' ? `${KEY}.julian` : KEY);

// { 'y-m-d': day }. The old format (one day, no `days`) reads as empty.
function readDays(calendar) {
  try {
    return JSON.parse(localStorage.getItem(keyFor(calendar))).days || {};
  } catch {
    return {};
  }
}

export function cachedDay(now, calendar = 'gregorian') {
  return readDays(calendar)[dateKey(now)] || null;
}

// Add one day to the cache and drop everything outside today..today+DAYS_AHEAD.
function remember(calendar, today, key, day) {
  const keep = new Set(Array.from({ length: DAYS_AHEAD + 1 }, (_, i) => dateKey(addDays(today, i))));
  const days = Object.fromEntries(Object.entries(readDays(calendar)).filter(([k]) => keep.has(k)));
  days[key] = day;
  try {
    localStorage.setItem(keyFor(calendar), JSON.stringify({ days }));
  } catch {
    // Storage full or blocked: the day is still shown this time, just not kept.
  }
}

// Verses joined into paragraphs. orthocal marks paragraph starts but not always the first verse.
function paragraphs(passage) {
  const paras = [];
  for (const v of passage) {
    if (v.paragraph_start || !paras.length) paras.push(v.content);
    else paras[paras.length - 1] += ` ${v.content}`;
  }
  return paras;
}

// Catena's commentary page for a reading, from orthocal's display, e.g. 'Titus 1.5-2.1'
// -> https://catenabible.com/bible/nkjv/ti/1/5. Null for books Catena doesn't have
// (Wisdom of Solomon and the other deuterocanonical books) or composite readings.
const CATENA_BOOKS = {
  'Genesis': 'gn', 'Exodus': 'ex', 'Leviticus': 'lv', 'Numbers': 'nm', 'Deuteronomy': 'dt',
  'Joshua': 'jo', 'Judges': 'jgs', 'Ruth': 'ru', '1 Samuel': '1sm', '2 Samuel': '2sm',
  '1 Kings': '1kgs', '2 Kings': '2kgs', '1 Chronicles': '1chr', '2 Chronicles': '2chr',
  'Ezra': 'ezr', 'Nehemiah': 'neh', 'Esther': 'est', 'Job': 'jb', 'Psalms': 'ps', 'Psalm': 'ps',
  'Proverbs': 'prv', 'Ecclesiastes': 'eccl', 'Song of Songs': 'sg', 'Isaiah': 'is',
  'Jeremiah': 'jer', 'Lamentations': 'lam', 'Ezekiel': 'ez', 'Daniel': 'dn', 'Hosea': 'hos',
  'Joel': 'jl', 'Amos': 'am', 'Obadiah': 'ob', 'Jonah': 'jon', 'Micah': 'mi', 'Nahum': 'na',
  'Habakkuk': 'hb', 'Zephaniah': 'zep', 'Haggai': 'hg', 'Zechariah': 'zec', 'Malachi': 'mal',
  'Matthew': 'mt', 'Mark': 'mk', 'Luke': 'lk', 'John': 'jn', 'Acts': 'acts', 'Romans': 'rom',
  '1 Corinthians': '1cor', '2 Corinthians': '2cor', 'Galatians': 'gal', 'Ephesians': 'eph',
  'Philippians': 'phil', 'Colossians': 'col', '1 Thessalonians': '1thes', '2 Thessalonians': '2thes',
  '1 Timothy': '1tm', '2 Timothy': '2tm', 'Titus': 'ti', 'Philemon': 'phlm', 'Hebrews': 'heb',
  'James': 'jas', '1 Peter': '1pt', '2 Peter': '2pt', '1 John': '1jn', '2 John': '2jn',
  '3 John': '3jn', 'Jude': 'jude', 'Revelation': 'rv',
};
export function catenaUrl(display) {
  const m = /^(.+?) (\d+)(?:\.(\d+))?/.exec(display || '');
  const book = m && CATENA_BOOKS[m[1]];
  if (!book) return null;
  return `https://catenabible.com/bible/nkjv/${book}/${m[2]}${m[3] ? `/${m[3]}` : ''}`;
}

async function download(date, calendar) {
  const [y, m, d] = ymd(date);
  // orthocal takes the civil date for both calendars.
  const res = await fetch(`https://orthocal.info/api/${calendar}/${y}/${m}/${d}/`);
  if (!res.ok) throw new Error(`orthocal.info: ${res.status}`);
  const full = await res.json();
  // The full response carries every reading and the saints' stories; keep only what Today shows.
  return {
    fast: full.fast_level === 0
      ? 'No fast'
      : full.fast_exception_desc ? `${full.fast_level_desc}: ${full.fast_exception_desc}` : full.fast_level_desc,
    saints: [...(full.feasts || []), ...(full.saints || [])],
    feasts: full.feasts || [],
    readings: (full.abbreviated_reading_indices || []).map((i) => {
      const r = full.readings[i];
      return { title: `${r.source}: ${r.display}`, paras: paragraphs(r.passage), catena: catenaUrl(r.display) };
    }),
  };
}

export async function fetchDay(now, calendar = 'gregorian') {
  const day = await download(now, calendar);
  remember(calendar, now, dateKey(now), day);
  return day;
}

// Fetch the days after today that aren't kept yet, one at a time. Stops at the first
// failure (most likely offline) and never throws; the next visit tries again.
let prefetching = false;
export async function prefetchAhead(now, calendar = 'gregorian') {
  if (prefetching) return;
  prefetching = true;
  try {
    for (let i = 1; i <= DAYS_AHEAD; i++) {
      const date = addDays(now, i);
      if (cachedDay(date, calendar)) continue;
      remember(calendar, now, dateKey(date), await download(date, calendar));
    }
  } catch {
    // Offline or orthocal.info is down.
  } finally {
    prefetching = false;
  }
}
