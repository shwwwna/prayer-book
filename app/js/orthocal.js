// Today's fasting rule, commemorations and readings from orthocal.info (OCA, New
// Calendar), as in the Instead chapel. This is the only part of the app that needs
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

// { 'y-m-d': day }. The old format (one day, no `days`) reads as empty.
function readDays() {
  try {
    return JSON.parse(localStorage.getItem(KEY)).days || {};
  } catch {
    return {};
  }
}

export function cachedDay(now) {
  return readDays()[dateKey(now)] || null;
}

// Add one day to the cache and drop everything outside today..today+DAYS_AHEAD.
function remember(today, key, day) {
  const keep = new Set(Array.from({ length: DAYS_AHEAD + 1 }, (_, i) => dateKey(addDays(today, i))));
  const days = Object.fromEntries(Object.entries(readDays()).filter(([k]) => keep.has(k)));
  days[key] = day;
  try {
    localStorage.setItem(KEY, JSON.stringify({ days }));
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

async function download(date) {
  const [y, m, d] = ymd(date);
  const res = await fetch(`https://orthocal.info/api/gregorian/${y}/${m}/${d}/`);
  if (!res.ok) throw new Error(`orthocal.info: ${res.status}`);
  const full = await res.json();
  // The full response carries every reading and the saints' stories; keep only what Today shows.
  return {
    fast: full.fast_level === 0
      ? 'No fast'
      : full.fast_exception_desc ? `${full.fast_level_desc}: ${full.fast_exception_desc}` : full.fast_level_desc,
    saints: [...(full.feasts || []), ...(full.saints || [])],
    readings: (full.abbreviated_reading_indices || []).map((i) => {
      const r = full.readings[i];
      return { title: `${r.source}: ${r.display}`, paras: paragraphs(r.passage) };
    }),
  };
}

export async function fetchDay(now) {
  const day = await download(now);
  remember(now, dateKey(now), day);
  return day;
}

// Fetch the days after today that aren't kept yet, one at a time. Stops at the first
// failure (most likely offline) and never throws; the next visit tries again.
let prefetching = false;
export async function prefetchAhead(now) {
  if (prefetching) return;
  prefetching = true;
  try {
    for (let i = 1; i <= DAYS_AHEAD; i++) {
      const date = addDays(now, i);
      if (cachedDay(date)) continue;
      remember(now, dateKey(date), await download(date));
    }
  } catch {
    // Offline or orthocal.info is down.
  } finally {
    prefetching = false;
  }
}
