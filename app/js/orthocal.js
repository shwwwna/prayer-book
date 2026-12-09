// Today's fasting rule, commemorations and readings from orthocal.info (OCA, New
// Calendar), as in the Instead chapel. This is the only part of the app that needs
// a connection. The day is kept in localStorage, so once fetched it still shows
// offline until midnight.

const KEY = 'prayer-book.orthocal';

const ymd = (now) => [now.getFullYear(), now.getMonth() + 1, now.getDate()];
const pad = (n) => String(n).padStart(2, '0');

// OCA's Lives of the Saints page for the day. orthocal has no page per saint.
export function livesUrl(now) {
  const [y, m, d] = ymd(now);
  return `https://www.oca.org/saints/lives/${y}/${pad(m)}/${pad(d)}`;
}

export function cachedDay(now) {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && saved.date === ymd(now).join('-') ? saved.day : null;
  } catch {
    return null;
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

export async function fetchDay(now) {
  const [y, m, d] = ymd(now);
  const res = await fetch(`https://orthocal.info/api/gregorian/${y}/${m}/${d}/`);
  if (!res.ok) throw new Error(`orthocal.info: ${res.status}`);
  const full = await res.json();
  // The full response carries every reading and the saints' stories; keep only what Today shows.
  const day = {
    fast: full.fast_level === 0
      ? 'No fast'
      : full.fast_exception_desc ? `${full.fast_level_desc}: ${full.fast_exception_desc}` : full.fast_level_desc,
    saints: [...(full.feasts || []), ...(full.saints || [])],
    readings: (full.abbreviated_reading_indices || []).map((i) => {
      const r = full.readings[i];
      return { title: `${r.source}: ${r.display}`, paras: paragraphs(r.passage) };
    }),
  };
  localStorage.setItem(KEY, JSON.stringify({ date: [y, m, d].join('-'), day }));
  return day;
}
