import { sections, byId, plainText, hourLabel } from './content/index.js';
import { hourPrayers, seasonal, church, situations } from './content/jump.js';
import { sources } from './content/confession-questions.js';
import { hapgood } from './content/hapgood.js';
import { show, episodes } from './content/podcast.js';
import { tones } from './content/tones.js';
import { renderBlocks, inline, smart, esc } from './render.js';
import { state, save, isExcluded, setIncluded, isFavourite, toggleFavourite } from './store.js';
import * as cal from './calendar.js';
import * as orthocal from './orthocal.js';
import * as icons from './icons.js';

const main = document.getElementById('main');
const pageTitle = document.getElementById('page-title');
const backBtn = document.getElementById('back');

const OFFICES = ['morning', 'afternoon', 'vespers', 'compline'];
const DAY_MS = 86400000;

// Office for the hour: morning 4–12, afternoon 12–17, early evening 17–21, late evening 21–4.
const officeFor = (h) => (h >= 4 && h < 12 ? 'morning' : h >= 12 && h < 17 ? 'afternoon' : h >= 17 && h < 21 ? 'vespers' : 'compline');
// True if hour h falls in [from, to); the range may wrap past midnight.
const inHours = (h, from, to) => (from < to ? h >= from && h < to : h >= from || h < to);
const hapgoodFor = (h) => hapgood.find(({ from, to }) => inHours(h, from, to));
const episodesFor = (h) => episodes.filter((e) => e.from !== undefined && inHours(h, e.from, e.to));
const mealFor = (h) => (h < 11 ? { id: 'before-breakfast', label: 'Breakfast' } : h < 16 ? { id: 'before-midday', label: 'Midday meal' } : { id: 'before-evening', label: 'Evening meal' });

const fmtDay = (n, opts) => new Date(n * DAY_MS).toLocaleDateString(undefined, { timeZone: 'UTC', ...opts });
const calOpts = () => ({ eastertideFastFree: state.eastertideFastFree });

const icon = {
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>',
  chevL: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  chevR: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
};

// ---------------------------------------------------------------- appearance

function applyAppearance() {
  const root = document.documentElement;
  if (state.theme === 'auto') delete root.dataset.theme; else root.dataset.theme = state.theme;
  root.style.setProperty('--scale', state.textScale);
}

// ---------------------------------------------------------------- routing

let editingSection = null;
let calSelected = null;
// Which Prayers page is showing; kept so Back from a prayer returns to the same place.
const prayersView = { tab: 'find', find: 'time', situation: null };

function setChrome(tab, title, back) {
  document.querySelectorAll('.tabs a').forEach((a) => {
    if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  pageTitle.textContent = title;
  document.title = title === 'Today' ? 'Prayer Book' : `${title} · Prayer Book`;
  backBtn.hidden = !back;
  backBtn.dataset.parent = back || '';
}

function route() {
  const [path, query = ''] = location.hash.slice(1).split('?');
  const parts = path.split('/').filter(Boolean);
  const params = new URLSearchParams(query);
  const target = parts[0];
  if (target !== 's') editingSection = null;
  switch (target) {
    case 'prayers': viewContents(); break;
    case 's': viewSection(parts[1], parts[2]); break;
    case 'confession': viewConfession(); break;
    case 'calendar': viewCalendar(params); break;
    case 'search': viewSearch(params.get('q') || ''); break;
    case 'names': viewNames(); break;
    case 'settings': viewSettings(); break;
    default: viewToday();
  }
  if (!(target === 's' && parts[2])) window.scrollTo(0, 0);
}

// How many in-app steps deep this history entry is, kept in history.state so Back and
// Forward (and a reload) see the right number. The Back button goes back only if there
// is an earlier in-app page; otherwise it goes to the page's parent.
let depth = history.state?.depth ?? 0;
history.replaceState({ depth }, '');
window.addEventListener('hashchange', () => {
  if (history.state?.depth == null) { depth++; history.replaceState({ depth }, ''); } else depth = history.state.depth;
  route();
});
backBtn.addEventListener('click', () => {
  if (depth > 0) history.back();
  else location.hash = backBtn.dataset.parent;
});

// ---------------------------------------------------------------- today

function viewToday() {
  setChrome('today', 'Today');
  const now = new Date();
  const n = cal.fromDate(now);
  const info = cal.dayInfo(n, calOpts());
  const h = now.getHours();
  const office = byId[officeFor(h)];
  const meal = mealFor(h);
  const hour = byId.saints.units.find((u) => u.id === `hour-${h}`);
  const service = hapgoodFor(h);
  const listening = episodesFor(h);
  const day = orthocal.cachedDay(now, state.readingsCalendar);

  const feasts = info.feasts.map((f) => `<p class="feast${f.great ? ' great' : ''}">${esc(f.name)}</p>`).join('');
  const feastIcon = info.feasts.map((f) => [f, icons.feastIcon(f.name)]).find(([, i]) => i);
  const fast = cal.fastLabel(info);
  const seasonNotes = [];
  if (info.season.pascha) seasonNotes.push(`Paschal season: “Christ is risen” replaces “O Heavenly King” in your prayers.`);
  if (info.season.lent) seasonNotes.push('Great Lent: the Prayer of St. Ephrem is added to your prayers.');

  main.innerHTML = `
    <header class="today-head">
      ${feastIcon ? `<figure class="feast-icon"><img src="${feastIcon[1].src}" alt="Icon of ${esc(feastIcon[0].name.replace(/^The /, 'the '))}"><figcaption><a href="${feastIcon[1].credit}" target="_blank" rel="noopener">Image: Wikimedia Commons, public domain</a></figcaption></figure>` : ''}
      <p class="date">${fmtDay(n, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
      ${feasts}
      ${fast ? `<p class="fast-line fast-${info.fast}">${esc(fast)}${info.single ? ` · ${esc(info.single)}` : ''}</p>` : ''}
      ${info.note ? `<p class="note">${esc(info.note)}</p>` : ''}
      ${seasonNotes.map((t) => `<p class="note season">${esc(t)}</p>`).join('')}
    </header>

    <a class="card now" href="#/s/${office.id}">
      <span class="eyebrow">Now</span>
      <span class="card-title">${esc(office.title)}</span>
      <span class="card-sub">${office.sub ? `${esc(office.sub)} · ` : ''}your rule</span>
    </a>

    ${listening.length ? `<section class="card listen-card" aria-label="Listen">
      <p class="eyebrow">Listen · ${esc(show.title)}</p>
      ${listening.map((ep) => listenHtml(ep)).join('')}
    </section>` : ''}

    ${sundayHymnsHtml(n)}

    <section class="card hour" aria-labelledby="hour-h">
      <p class="eyebrow">This hour · St. John Chrysostom</p>
      <h2 id="hour-h" class="hour-title">${esc(hour.title)}</h2>
      ${renderBlocks(hour.b)}
      <a class="more" href="#/s/saints/hour-0">All 24 hours</a>
    </section>

    <section class="card hour" aria-labelledby="service-h">
      <p class="eyebrow">Hapgood’s Service Book</p>
      <h2 id="service-h" class="hour-title">${esc(service.title)}</h2>
      ${renderBlocks(service.b)}
    </section>

    <a class="card meal" href="#/s/meals/${meal.id}">
      <span class="eyebrow">Mealtime</span>
      <span class="card-title small">${esc(meal.label)}: before and after</span>
    </a>

    <section class="card saints-readings" aria-labelledby="sr-h">
      <p class="eyebrow">Today · orthocal.info${state.readingsCalendar === 'julian' ? ' · Old Calendar' : ''}</p>
      <h2 id="sr-h" class="hour-title">Saints and readings</h2>
      <div id="sr-body">${day ? saintsReadingsHtml(day, now) : '<p class="muted">Loading…</p>'}</div>
    </section>

    ${favouritesHtml()}
  `;

  todayShown = todayKey(now);
  (day ? Promise.resolve() : loadSaints(now)).then(() => { fillIcons(); orthocal.prefetchAhead(now, state.readingsCalendar); });
}

function sundayHymnsHtml(n) {
  const tone = cal.sundayTone(n);
  if (!tone) return '';
  const { troparion, kontakion } = tones[tone - 1];
  return `
    <section class="card hour" aria-labelledby="tone-h">
      <p class="eyebrow">Sunday · Hapgood’s Service Book</p>
      <h2 id="tone-h" class="hour-title">Resurrection hymns, Tone ${tone}</h2>
      ${renderBlocks([['r', 'Troparion'], ['p', troparion], ['r', 'Kontakion'], ['p', kontakion]])}
    </section>`;
}

// What Today's content depends on: the date and the hour. Today is only redrawn when it changes.
const todayKey = (now) => `${cal.fromDate(now)}:${now.getHours()}`;
let todayShown = null;
let loadingSaints = false;

// Fill the Saints and readings card. A failure is marked on the card so a retry can find it.
function loadSaints(now) {
  loadingSaints = true;
  return orthocal.fetchDay(now, state.readingsCalendar)
    .then((d) => saintsReadingsHtml(d, now), () => null)
    .then((html) => {
      loadingSaints = false;
      const body = document.getElementById('sr-body');
      if (!body) return;
      if (html) {
        delete body.dataset.failed;
        body.innerHTML = html;
      } else {
        body.dataset.failed = '';
        body.innerHTML = '<p class="muted">Saints and readings need a connection. They’ll load when you’re back online.</p>';
      }
    });
}

function retrySaints() {
  if (!loadingSaints && document.querySelector('#sr-body[data-failed]')) loadSaints(new Date());
}

function saintsReadingsHtml(day, now) {
  // OCA's Lives follow the New Calendar, so they'd show the wrong saints on the Old.
  const lives = state.readingsCalendar === 'julian' ? null : orthocal.livesUrl(now);
  const feasts = new Set(day.feasts || []);
  const saints = day.saints.map((s) => {
    const link = lives ? `<a href="${lives}" target="_blank" rel="noopener">${esc(smart(s))}</a>` : esc(smart(s));
    if (feasts.has(s)) return `<li>${link}</li>`;
    const icon = icons.cachedIcon(s);
    return `<li class="sr-saint" data-saint="${esc(s)}">${icon ? iconHtml(icon) : ''}${link}</li>`;
  }).join('');
  return `
    <p class="sr-fast">${esc(day.fast)}</p>
    ${saints ? `<ul class="sr-saints">${saints}</ul>` : ''}
    ${day.readings.map((r) => `<details class="sr-reading"><summary>${esc(r.title)}</summary>${r.paras.map((p) => `<p>${esc(smart(p))}</p>`).join('')}${r.catena ? `<a class="more" href="${r.catena}" target="_blank" rel="noopener">Commentary on Catena</a>` : ''}</details>`).join('')}`;
}

// A saint's picture, linked to its Wikipedia file page for the licence and credit.
const iconHtml = (icon) => `<a class="sr-icon" href="${icons.fileUrl(icon.file)}" target="_blank" rel="noopener" title="Image: Wikimedia Commons (${esc(icon.article)})"><img src="${esc(icon.src)}" alt="" loading="lazy"></a>`;

// Look up pictures for the saints on the card that haven't been looked up yet.
function fillIcons() {
  document.querySelectorAll('.sr-saint[data-saint]').forEach((li) => {
    const name = li.dataset.saint;
    if (icons.cachedIcon(name) !== undefined) return;
    icons.iconFor(name).then((icon) => {
      if (icon && li.isConnected && !li.querySelector('.sr-icon')) li.insertAdjacentHTML('afterbegin', iconHtml(icon));
    }, () => {});
  });
}

function favouritesHtml() {
  const items = state.favourites.map((key) => {
    const [sid, uid] = key.split('/');
    const s = byId[sid];
    const u = s && s.units.find((x) => x.id === uid);
    return u ? `<li><a href="#/s/${sid}/${uid}"><span class="fav-t">${inline(u.title || uid)}</span><span class="fav-s">${esc(s.short || s.title)}</span></a></li>` : '';
  }).join('');
  if (!items) return '';
  return `<section class="favs" aria-labelledby="fav-h"><h2 id="fav-h" class="label">Favourites</h2><ul class="fav-list">${items}</ul></section>`;
}

// ---------------------------------------------------------------- listen

function spotifyUrl(ep) {
  if (ep.spotify) return `https://open.spotify.com/episode/${ep.spotify}`;
  if (show.spotify) return `https://open.spotify.com/show/${show.spotify}`;
  return `https://open.spotify.com/search/${encodeURIComponent(`${show.title} ${ep.title}`)}`;
}

// One episode: title, a Play button that loads the Spotify player (only once tapped,
// so nothing loads from Spotify until then), and links out. opts.read adds links to
// the chapters it goes with; opts.now marks it as the current one.
function listenHtml(ep, { read = false, now = false } = {}) {
  const chapters = read ? ep.offices.map((id) => byId[id]).filter(Boolean) : [];
  return `
    <div class="listen${now ? ' is-now' : ''}" id="ep-${ep.id}">
      <p class="listen-t">${esc(ep.title)}${now ? ' · now' : ''}</p>
      ${ep.note ? `<p class="listen-s">${esc(ep.note)}</p>` : ''}
      <div class="player" data-player>
        ${ep.spotify ? `<button type="button" class="btn primary play" data-play="${esc(ep.spotify)}" data-title="${esc(ep.title)}">Play</button>` : ''}
      </div>
      <div class="pills">
        <a href="${spotifyUrl(ep)}" target="_blank" rel="noopener">Open in Spotify</a>
        ${show.podcastAddict ? `<a href="${show.podcastAddict}" target="_blank" rel="noopener">Podcast Addict</a>` : ''}
      </div>
      ${chapters.length ? `<p class="listen-read">Read along: ${chapters.map((s) => `<a href="#/s/${s.id}">${esc(s.title)}</a>`).join(', ')}</p>` : ''}
    </div>`;
}

function listenViewHtml() {
  const h = new Date().getHours();
  const current = episodesFor(h);
  return `
    <h2 class="label">${esc(show.title)}</h2>
    <p class="fine">Audio readings from the podcast, in other translations than the book’s. They play from Spotify and need a connection.</p>
    <div class="listen-list">${episodes.map((ep) => listenHtml(ep, { read: true, now: current.includes(ep) })).join('')}</div>
    <div class="pills">
      <a href="${show.spotify ? `https://open.spotify.com/show/${show.spotify}` : `https://open.spotify.com/search/${encodeURIComponent(show.title)}`}" target="_blank" rel="noopener">All episodes on Spotify</a>
      ${show.podcastAddict ? `<a href="${show.podcastAddict}" target="_blank" rel="noopener">All episodes on Podcast Addict</a>` : ''}
    </div>`;
}

// Play: swap the button for Spotify's player. Offline, say so instead.
main.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-play]');
  if (!btn) return;
  const box = btn.closest('[data-player]');
  if (!navigator.onLine) {
    box.innerHTML = '<p class="muted">The player needs a connection. Try again when you’re online.</p>';
    return;
  }
  box.innerHTML = `<iframe class="spotify" title="Spotify player: ${esc(btn.dataset.title)}" src="https://open.spotify.com/embed/episode/${encodeURIComponent(btn.dataset.play)}?utm_source=generator" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`;
});

// ---------------------------------------------------------------- contents

function viewContents() {
  setChrome('prayers', 'Prayers');
  const finding = prayersView.tab === 'find';
  main.innerHTML = `
    <h1 class="cartouche">${finding ? 'Find a Prayer' : 'Contents'}</h1>
    <div class="switch"><div class="seg" role="group" aria-label="Prayers">
      <button type="button" data-ptab="contents" aria-pressed="${!finding}">Contents</button>
      <button type="button" data-ptab="find" aria-pressed="${finding}">Find</button>
    </div></div>
    ${finding ? findHtml() : contentsHtml()}`;
}

function contentsHtml() {
  return `
    ${favouritesHtml()}
    <ol class="toc">
      ${sections.map((s) => `
        <li><a href="#/s/${s.id}"><span class="toc-n">${s.n || ''}</span><span class="toc-t${s.n ? '' : ' it'}">${esc(s.title)}</span><span class="toc-p">${s.page || ''}</span></a></li>`).join('')}
      <li><a href="#/calendar"><span class="toc-n"></span><span class="toc-t it">Calendar of Great Feasts and Fasts</span><span class="toc-p">168</span></a></li>
    </ol>
    <p class="fine">Page numbers refer to the printed book.</p>`;
}

// ---------------------------------------------------------------- find

const FIND_VIEWS = [['time', 'Time'], ['season', 'Season'], ['church', 'Church'], ['situation', 'Situation'], ['listen', 'Listen']];

// 'section/prayer', 'section', or ['section/prayer', 'label'] → a link, or null if it names nothing.
function resolveRef(entry) {
  const [key, label] = Array.isArray(entry) ? entry : [entry];
  const [sid, uid] = key.split('/');
  const s = byId[sid];
  const u = s && uid && s.units.find((x) => x.id === uid);
  if (!s || (uid && !u)) { console.warn(`Find: no such prayer "${key}"`); return null; }
  if (!uid) return { key, href: `#/s/${sid}`, title: label || s.title, where: s.page ? `p. ${s.page}` : s.sub || '' };
  return { key, href: `#/s/${sid}/${uid}`, title: label || u.title || excerpt(u), where: s.short || s.title };
}

// opts.where: show the chapter name beside each prayer (default true). opts.now: key to highlight.
function jumpList(entries, { where = true, now } = {}) {
  const items = entries.map(resolveRef).filter(Boolean);
  // A run of prayers from the same chapter names the chapter once, not on every row.
  return `<ul class="jl">${items.map((r, i) => `
    <li><a href="${r.href}"${r.key === now ? ' class="is-now"' : ''}><span class="jl-t">${inline(r.title)}</span>${where && r.where !== items[i - 1]?.where ? `<span class="jl-s">${inline(r.where)}</span>` : ''}</a></li>`).join('')}</ul>`;
}

// The hours an office covers, taken from officeFor so the two cannot disagree.
function officeRange(id) {
  const hours = Array.from({ length: 24 }, (_, h) => h);
  const start = hours.find((h) => officeFor(h) === id && officeFor((h + 23) % 24) !== id);
  const end = hours.find((h) => officeFor(h) !== id && officeFor((h + 23) % 24) === id);
  const short = (h) => hourLabel(h).replace(':00', '');
  return `${short(start)} – ${short(end)}`;
}

// Each seasonal prayer once, with a link to its place in every office that carries it.
function seasonalHtml() {
  const { season } = cal.dayInfo(cal.fromDate(new Date()), calOpts());
  const nowOffice = officeFor(new Date().getHours());
  return `<div class="seasonal-list">${seasonal.map((p) => {
    const on = season[p.season];
    // Link to every office that carries the prayer, marking the one for the current hour.
    const links = p.offices.map((o) => ({ o, r: resolveRef(`${o}/${p.unit}`) })).filter((x) => x.r);
    return `
      <div class="seasonal${on ? ' is-now' : ''}">
        <p class="seasonal-t">${inline(p.title)}</p>
        <p class="seasonal-s">${esc(p.label)}${on ? ' · now' : ''}</p>
        <div class="pills">${links.map(({ o, r }) => `<a href="${r.href}"${o === nowOffice ? ' class="is-now"' : ''}>${esc(r.where.replace(/ Prayers$/, ''))}</a>`).join('')}</div>
      </div>`;
  }).join('')}</div>`;
}

function timeHtml() {
  const h = new Date().getHours();
  const nowOffice = officeFor(h);
  const meals = byId.meals.units.filter((u) => u.id).map((u) => `meals/${u.id}`);
  const mealNow = `meals/${mealFor(h).id}`;
  return `
    <h2 class="label">Daily prayers</h2>
    <ul class="jl">${OFFICES.map((id) => `
      <li><a href="#/s/${id}"${id === nowOffice ? ' class="is-now"' : ''}><span class="jl-t">${esc(byId[id].title)}${id === nowOffice ? ' · now' : ''}</span><span class="jl-s once">${officeRange(id)}</span></a></li>`).join('')}
    </ul>
    <h2 class="label">Added in season</h2>
    ${seasonalHtml()}
    <h2 class="label">St. John Chrysostom, hour by hour</h2>
    <div class="hours">${Array.from({ length: 24 }, (_, x) => `<a href="#/s/saints/hour-${x}"${x === h ? ' class="is-now"' : ''} aria-label="${hourLabel(x)}">${x % 12 || 12}${x < 12 ? 'a' : 'p'}</a>`).join('')}</div>
    <h2 class="label">A prayer for a particular hour</h2>
    <div class="pills">${hourPrayers.map(resolveRef).filter(Boolean).map((r) => `<a href="${r.href}">${esc(r.title)}</a>`).join('')}</div>
    <h2 class="label">Before meals</h2>
    ${jumpList(meals.filter((k) => !k.startsWith('meals/after')), { where: false, now: mealNow })}
    <h2 class="label">After meals</h2>
    ${jumpList(meals.filter((k) => k.startsWith('meals/after')), { where: false })}`;
}

function seasonHtml() {
  const n = cal.fromDate(new Date());
  const { season } = cal.dayInfo(n, calOpts());
  const now = season.lent ? 'Great Lent and Holy Week' : season.pascha ? 'The Paschal season' : '';
  return `
    <div class="day-detail">${dayDetailHtml(n)}</div>
    <ul class="jl">
      <li${now ? ' class="is-now"' : ''}><button type="button" data-pview="time"><span class="jl-t">Prayers added in season</span><span class="jl-s">${now ? `${now} · now` : 'none today'}</span></button></li>
      <li><a href="#/calendar"><span class="jl-t">Calendar of Great Feasts and Fasts</span><span class="jl-s">p. 168</span></a></li>
    </ul>`;
}

function churchHtml() {
  return church.map(([label, entries]) => `<h2 class="label">${esc(label)}</h2>${jumpList(entries)}`).join('');
}

// Two chips per row; the open situation's prayers appear straight under its row.
function situationHtml() {
  const open = prayersView.situation;
  const cells = situations.map(([label, entries], i) => {
    const count = entries.map(resolveRef).filter(Boolean).length;
    const chip = `<button type="button" class="chip" data-sit="${i}" aria-expanded="${open === i}" aria-controls="sit-panel"><span>${esc(label)}</span><small>${count} ${count === 1 ? 'prayer' : 'prayers'}</small></button>`;
    const endOfRow = i % 2 === 1 || i === situations.length - 1;
    const panelHere = open !== null && Math.floor(open / 2) === Math.floor(i / 2) && endOfRow;
    return chip + (panelHere ? `<div class="sit-panel" id="sit-panel"><h2 class="label">${esc(situations[open][0])}</h2>${jumpList(situations[open][1])}</div>` : '');
  });
  return `<div class="sit-grid">${cells.join('')}</div>`;
}

function findHtml() {
  const view = prayersView.find;
  const body = { time: timeHtml, season: seasonHtml, church: churchHtml, situation: situationHtml, listen: listenViewHtml }[view]();
  return `
    <nav class="find-nav" aria-label="Find by">
      ${FIND_VIEWS.map(([id, label]) => `<button type="button" data-pview="${id}" aria-pressed="${view === id}">${label}</button>`).join('')}
    </nav>
    ${body}`;
}

main.addEventListener('click', (e) => {
  const t = e.target.closest('[data-ptab], [data-pview], [data-sit]');
  if (!t) return;
  const y = window.scrollY;
  let sel;
  if (t.dataset.ptab) { prayersView.tab = t.dataset.ptab; sel = `[data-ptab="${t.dataset.ptab}"]`; }
  if (t.dataset.pview) { prayersView.find = t.dataset.pview; sel = `[data-pview="${t.dataset.pview}"]`; }
  if (t.dataset.sit) {
    const i = Number(t.dataset.sit);
    prayersView.situation = prayersView.situation === i ? null : i;
    sel = `[data-sit="${i}"]`;
  }
  viewContents();
  window.scrollTo(0, y);
  main.querySelector(sel).focus({ preventScroll: true });
});

// ---------------------------------------------------------------- confession

// Chapters that belong to the Confession tab.
const CONFESSION = ['confession', 'confession-questions'];

function viewConfession() {
  setChrome('confession', 'Confession');
  main.innerHTML = `
    <h1 class="cartouche">Confession</h1>
    <h2 class="label">Prayers before confession</h2>
    ${jumpList(['confession/ps50', 'confession/manasseh', 'confession/repentance'], { where: false })}
    <h2 class="label">Questions to ask yourself</h2>
    <p class="fine">Open the sets that apply to you; there is no need to go through them all at once. They are compiled from Orthodox guides, reworded for this app. Your priest’s guidance comes first.</p>
    <div class="q-all">
      <button type="button" data-qall="open">Expand all</button>
      <button type="button" data-qall="close">Collapse all</button>
    </div>
    ${byId['confession-questions'].units.map((u) => (u.group
      ? `<h3 class="q-group">${inline(u.group)}</h3>`
      : `<details class="jump questions"><summary><h4>${inline(u.title)}</h4></summary>${renderBlocks(u.b)}</details>`)).join('')}
    <h2 class="label">After confession</h2>
    ${jumpList(['confession/after'], { where: false })}
    <details class="jump questions q-sources"><summary><h2>Sources</h2></summary><ul>
      ${Object.values(sources).map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(smart(s.full))}</a></li>`).join('')}
    </ul></details>`;
}

// Opens or folds every set of questions; Sources is left as it is.
main.addEventListener('click', (e) => {
  const t = e.target.closest('[data-qall]');
  if (!t) return;
  main.querySelectorAll('.questions:not(.q-sources)').forEach((d) => { d.open = t.dataset.qall === 'open'; });
});

// ---------------------------------------------------------------- sections

function inRule(s, u, season) {
  if (!u || !u.id || isExcluded(s.id, u.id)) return false;
  if (u.season === 'pascha') return season.pascha;
  if (u.season === 'notPascha') return !season.pascha;
  if (u.season === 'lent') return season.lent;
  return true;
}

const SEASON_TAG = { pascha: 'Paschal season', lent: 'Great Lent & Holy Week', notPascha: 'Outside the Paschal season' };

function excerpt(u) {
  const words = plainText(u.b).split(/\s+/);
  return words.slice(0, 7).join(' ') + (words.length > 7 ? '…' : '');
}

function unitHtml(s, u, ctx) {
  if (u.group) return `<h2 class="group">${inline(u.group)}</h2>`;
  const reading = ctx.mode === 'rule' && !ctx.editing;

  if (!u.id) { // instructions
    const isLink = u.b.some((b) => b[0] === 'go');
    if (reading && !isLink) return '';
    return `<div class="unit rubric-unit">${renderBlocks(u.b)}</div>`;
  }
  if (reading && !inRule(s, u, ctx.season)) return '';

  const excluded = isExcluded(s.id, u.id);
  const showTitle = u.title && (u.titleIn !== 'rule' || reading);
  const tag = u.season && (!reading || u.season !== 'notPascha') ? `<p class="tag">${SEASON_TAG[u.season]}</p>` : '';
  const favKey = `${s.id}/${u.id}`;
  const fav = isFavourite(favKey);
  const star = u.title ? `<button class="star" type="button" data-fav="${favKey}" aria-pressed="${fav}" aria-label="Favourite: ${esc(smart(u.title))}">${icon.star}</button>` : '';
  const heading = ctx.hasGroups ? 'h3' : 'h2';
  const include = ctx.editing
    ? `<label class="include"><input type="checkbox" data-include="${u.id}"${excluded ? '' : ' checked'}><span>${u.title ? inline(u.title) : esc(smart(excerpt(u)))}</span></label>`
    : '';

  return `
    <section class="unit${ctx.editing && excluded ? ' is-excluded' : ''}" id="u-${u.id}">
      ${include}
      ${tag}
      ${showTitle ? `<div class="unit-head t-${u.t || 1}"><${heading} class="title">${inline(u.title)}</${heading}>${star}</div>` : ''}
      ${renderBlocks(u.b, reading ? 'rule' : 'full')}
    </section>`;
}

// The podcast episodes that go with a chapter, folded so the text stays first.
function sectionListenHtml(s) {
  const eps = episodes.filter((ep) => ep.offices.includes(s.id));
  if (!eps.length) return '';
  return `<details class="jump listen-jump"><summary>Listen · ${esc(show.title)}</summary>${eps.map((ep) => listenHtml(ep)).join('')}</details>`;
}

function viewSection(id, unitId) {
  const s = byId[id];
  if (!s) { location.hash = '#/prayers'; return; }
  if (editingSection !== id) editingSection = null;
  const editing = editingSection === id;
  const season = cal.season(cal.fromDate(new Date()));
  const target = unitId && s.units.find((u) => u.id === unitId);
  let mode = s.rule ? (state.view[id] || 'rule') : 'full';
  if (target && mode === 'rule' && !editing && !inRule(s, target, season)) mode = 'full';

  const tab = CONFESSION.includes(id) ? 'confession' : 'prayers';
  setChrome(tab, s.short || s.title, `#/${tab}`);
  const ctx = { mode, editing, season, hasGroups: s.units.some((u) => u.group) };
  const idx = sections.indexOf(s);
  const prev = sections[idx - 1];
  const next = sections[idx + 1];

  const toolbar = s.rule ? `
    <div class="toolbar">
      ${editing ? `
        <p class="edit-help">Untick anything you don’t say. Seasonal prayers still appear only in their season.</p>
        <div class="row"><button type="button" class="btn" data-act="include-all">Include everything</button><button type="button" class="btn primary" data-act="done">Done</button></div>`
      : `
        <div class="seg" role="group" aria-label="Show">
          <button type="button" data-view="rule" aria-pressed="${mode === 'rule'}">My rule</button>
          <button type="button" data-view="full" aria-pressed="${mode === 'full'}">Full text</button>
        </div>
        <button type="button" class="btn quiet" data-act="edit">Edit my rule</button>`}
    </div>` : '';

  const jump = !s.rule && s.units.filter((u) => u.title || u.group).length > 6 ? `
    <details class="jump"><summary>In this section</summary><ul>
      ${s.units.filter((u) => u.title || u.group).map((u) => (u.group
        ? `<li class="jg">${inline(u.group)}</li>`
        : `<li><a href="#/s/${s.id}/${u.id}">${inline(u.title)}</a></li>`)).join('')}
    </ul></details>` : '';

  main.innerHTML = `
    <article class="reader${editing ? ' editing' : ''}">
      <header class="sec-head">
        <h1 class="cartouche">${esc(s.title)}</h1>
        ${s.sub ? `<p class="sub">(${esc(s.sub)})</p>` : ''}
      </header>
      ${toolbar}
      ${sectionListenHtml(s)}
      ${jump}
      ${s.units.map((u) => unitHtml(s, u, ctx)).join('')}
      <nav class="pager" aria-label="Sections">
        ${prev ? `<a href="#/s/${prev.id}" class="prev">${icon.chevL}<span>${esc(prev.short || prev.title)}</span></a>` : '<span></span>'}
        ${next ? `<a href="#/s/${next.id}" class="next"><span>${esc(next.short || next.title)}</span>${icon.chevR}</a>` : '<a href="#/calendar" class="next"><span>Calendar</span>' + icon.chevR + '</a>'}
      </nav>
    </article>`;

  if (target) {
    const el = document.getElementById(`u-${unitId}`);
    if (el) requestAnimationFrame(() => el.scrollIntoView());
  }
}

main.addEventListener('click', (e) => {
  const view = e.target.closest('[data-view]');
  const act = e.target.closest('[data-act]');
  const fav = e.target.closest('[data-fav]');
  const sid = location.hash.split('/')[2];
  if (view) {
    state.view[sid] = view.dataset.view;
    save();
    route();
  } else if (act) {
    const a = act.dataset.act;
    if (a === 'edit') { editingSection = sid; route(); }
    if (a === 'done') { editingSection = null; route(); }
    if (a === 'include-all') { state.excluded[sid] = []; save(); route(); }
  } else if (fav) {
    const on = toggleFavourite(fav.dataset.fav);
    fav.setAttribute('aria-pressed', on);
  }
});

main.addEventListener('change', (e) => {
  const box = e.target.closest('[data-include]');
  if (!box) return;
  const sid = location.hash.split('/')[2];
  setIncluded(sid, box.dataset.include, box.checked);
  box.closest('.unit').classList.toggle('is-excluded', !box.checked);
});

// ---------------------------------------------------------------- search

let index = null;
const fold = (s) => s.toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"');

function buildIndex() {
  index = [];
  for (const s of sections) {
    let group = '';
    for (const u of s.units) {
      if (u.group) { group = u.group; continue; }
      if (!u.id) continue;
      const text = plainText(u.b);
      index.push({ s, u, group, title: u.title || excerpt(u), text, hay: fold(`${u.title || ''}\n${text}`), titleHay: fold(u.title || '') });
    }
  }
}

function searchResults(q) {
  const terms = fold(q).split(/\s+/).filter(Boolean);
  if (!terms.length) return '';
  if (!index) buildIndex();
  const hits = index
    .filter((e) => terms.every((t) => e.hay.includes(t)))
    .sort((a, b) => terms.filter((t) => b.titleHay.includes(t)).length - terms.filter((t) => a.titleHay.includes(t)).length);
  if (!hits.length) return '<p class="count">No prayers found.</p>';
  const re = new RegExp(`(${terms.map((t) => esc(t.replace(/'/g, '’')).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  const items = hits.slice(0, 60).map((e) => {
    const at = Math.max(0, fold(e.text).indexOf(terms[0]));
    const start = Math.max(0, at - 50);
    let snip = e.text.slice(start, start + 160).replace(/\s+/g, ' ');
    snip = (start > 0 ? '…' : '') + snip + (start + 160 < e.text.length ? '…' : '');
    const mark = (s) => esc(smart(s)).replace(re, '<mark>$1</mark>');
    return `<li><a href="#/s/${e.s.id}/${e.u.id}">
      <span class="r-title">${mark(e.title)}</span>
      <span class="r-sec">${esc(e.s.short || e.s.title)}${e.group ? ` · ${esc(e.group)}` : ''}</span>
      <span class="r-snip">${mark(snip)}</span></a></li>`;
  }).join('');
  return `<p class="count">${hits.length} ${hits.length === 1 ? 'prayer' : 'prayers'}${hits.length > 60 ? ', showing the first 60' : ''}</p><ol class="results">${items}</ol>`;
}

function viewSearch(q) {
  setChrome('search', 'Search');
  main.innerHTML = `
    <form class="search" role="search" onsubmit="return false">
      <label for="q" class="label">Search the prayer book</label>
      <input id="q" type="search" autocomplete="off" placeholder="e.g. Psalm 50, guardian angel, journey" value="${esc(q)}">
    </form>
    <div id="results" aria-live="polite">${searchResults(q)}</div>`;
  const input = document.getElementById('q');
  const results = document.getElementById('results');
  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      results.innerHTML = searchResults(input.value);
      history.replaceState(history.state, '', input.value ? `#/search?q=${encodeURIComponent(input.value)}` : '#/search');
    }, 120);
  });
  if (!q) input.focus();
}

// ---------------------------------------------------------------- calendar

function viewCalendar(params) {
  setChrome('calendar', 'Calendar');
  const today = cal.fromDate(new Date());
  const t = cal.toParts(today);
  const y = Number(params.get('y')) || t.y;
  const m = params.has('m') ? Number(params.get('m')) : t.m;
  const first = cal.dayNum(y, m, 1);
  const days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const last = first + days - 1;
  if (calSelected === null || calSelected < first || calSelected > last) calSelected = today >= first && today <= last ? today : first;

  // One day either side of the month, to know where each fast period starts and ends.
  const infos = [];
  for (let n = first - 1; n <= last + 1; n++) infos.push(cal.dayInfo(n, calOpts()));

  const lead = cal.toParts(first).dow;
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push('<td></td>');
  for (let n = first; n <= last; n++) {
    const i = n - first + 1;
    const info = infos[i];
    const feast = info.feasts.length > 0;
    const starts = info.period && !infos[i - 1].period;
    const ends = info.period && !infos[i + 1].period;
    const cls = ['day', info.fast ? `f-${info.fast}` : '', info.period ? 'run' : '', starts ? 'run-start' : '', ends ? 'run-end' : '', feast ? 'feast' : '', n === today ? 'today' : '', n === calSelected ? 'sel' : ''].filter(Boolean).join(' ');
    const edge = [starts && 'first day', ends && 'last day'].filter(Boolean).join(' and ');
    const fastText = cal.fastLabel(info) + (edge ? ` (${edge})` : '');
    const label = [fmtDay(n, { weekday: 'long', month: 'long', day: 'numeric' }), ...info.feasts.map((f) => f.name), fastText].filter(Boolean).join(', ');
    cells.push(`<td><button type="button" class="${cls}" data-day="${n}" aria-label="${esc(label)}"${n === calSelected ? ' aria-current="date"' : ''}><span>${n - first + 1}</span></button></td>`);
  }
  while (cells.length % 7) cells.push('<td></td>');
  const rows = [];
  for (let i = 0; i < cells.length; i += 7) rows.push(`<tr>${cells.slice(i, i + 7).join('')}</tr>`);
  const weekdays = [0, 1, 2, 3, 4, 5, 6].map((i) => `<th scope="col"><abbr title="${fmtDay(3 + i, { weekday: 'long' })}">${fmtDay(3 + i, { weekday: 'narrow' })}</abbr></th>`).join('');
  const prevM = m === 0 ? `y=${y - 1}&m=11` : `y=${y}&m=${m - 1}`;
  const nextM = m === 11 ? `y=${y + 1}&m=0` : `y=${y}&m=${m + 1}`;

  const yd = cal.yearDates(y);
  const D = (n, o = { weekday: 'short', month: 'short', day: 'numeric' }) => fmtDay(n, o);
  const greatFeasts = [
    ...cal.FIXED_FEASTS.map(([fm, fd, name]) => [cal.dayNum(y, fm, fd), name]),
    [yd.palmSunday, 'Palm Sunday'], [yd.ascension, 'Ascension'], [yd.pentecost, 'Pentecost'],
  ].sort((a, b) => a[0] - b[0]);
  const paschaRows = Array.from({ length: 10 }, (_, i) => y + i)
    .map((yr) => `<tr><th scope="row">${yr}</th><td>${D(cal.pascha(yr), { month: 'long', day: 'numeric' })}</td><td>${D(cal.latinEaster(yr), { month: 'long', day: 'numeric' })}</td></tr>`).join('');

  main.innerHTML = `
    <h1 class="cartouche">Feasts &amp; Fasts</h1>
    <section id="upcoming" class="card upcoming" aria-labelledby="up-h">${upcomingHtml()}</section>
    <div class="cal-nav">
      <a class="icon-btn" href="#/calendar?${prevM}" aria-label="Previous month">${icon.chevL}</a>
      <h2>${fmtDay(first, { month: 'long', year: 'numeric' })}</h2>
      <a class="icon-btn" href="#/calendar?${nextM}" aria-label="Next month">${icon.chevR}</a>
    </div>
    <table class="month"><thead><tr>${weekdays}</tr></thead><tbody>${rows.join('')}</tbody></table>
    <ul class="legend">
      <li><span class="sw feast" aria-hidden="true">25</span>Feast</li>
      <li><span class="sw f-fast"></span>Fast</li>
      <li><span class="sw f-fish"></span>Fish permitted</li>
      <li><span class="sw f-meat"></span>Meat-free</li>
      <li><span class="sw f-free"></span>Fast-free</li>
    </ul>
    ${t.y !== y || t.m !== m ? '<p class="center"><a href="#/calendar">Back to today</a></p>' : ''}
    <div id="day-detail" class="day-detail" aria-live="polite">${dayDetailHtml(calSelected)}</div>

    <section class="cal-section">
      <h2 class="label">${y}: movable dates</h2>
      <dl class="dates">
        <dt>Pascha</dt><dd>${D(yd.pascha, { weekday: 'long', month: 'long', day: 'numeric' })}</dd>
        <dt>Great Lent begins</dt><dd>${D(yd.cleanMonday)} <span class="muted">(Clean Monday)</span></dd>
        <dt>Palm Sunday</dt><dd>${D(yd.palmSunday)}</dd>
        <dt>Ascension</dt><dd>${D(yd.ascension)}</dd>
        <dt>Pentecost</dt><dd>${D(yd.pentecost)}</dd>
        <dt>Apostles’ Fast</dt><dd>${!yd.apostles ? 'None this year' : yd.apostles[0] === yd.apostles[1] ? `${D(yd.apostles[0])} (one day)` : `${D(yd.apostles[0])} – ${D(yd.apostles[1])}`}</dd>
      </dl>
    </section>

    <section class="cal-section">
      <h2 class="label">The Twelve Great Feasts in ${y}</h2>
      <dl class="dates">${greatFeasts.map(([n, name]) => `<dt>${esc(name)}</dt><dd>${D(n)}</dd>`).join('')}</dl>
    </section>

    <section class="cal-section">
      <h2 class="label">The Fasts</h2>
      <dl class="dates fasts">
        <dt>Great Lent and Holy Week</dt><dd>Clean Monday to Pascha</dd>
        <dt>The Apostles’ Fast</dt><dd>Monday after All Saints to <span class="nb">June 28</span></dd>
        <dt>The Dormition Fast</dt><dd><span class="nb">August 1–14</span></dd>
        <dt>Advent</dt><dd><span class="nb">November 15</span> – <span class="nb">December 24</span></dd>
        <dt>Single fast days</dt><dd><span class="nb">January 5</span>, <span class="nb">August 29</span>, <span class="nb">September 14</span></dd>
        <dt>Wednesdays and Fridays</dt><dd>Except Christmastide (<span class="nb">Dec 25–Jan 4</span>), the week after the Publican and the Pharisee, <span class="nb">${state.eastertideFastFree ? 'all of Eastertide' : 'Renewal Week'}</span>, and Trinity Week</dd>
        <dt>Meat only</dt><dd>Cheese Week, the week before Great Lent</dd>
      </dl>
      <p class="fine">Fish is permitted on Wednesdays and Fridays that fall on one of the Great Feasts, except the Exaltation of the Cross. Following common practice, this calendar also permits fish on a Great Feast that falls within a fast (the Annunciation in Lent, Palm Sunday, the Transfiguration, the Entry of the Mother of God); the book does not say so. It gives no more detailed fasting rules; follow the guidance of your spiritual father.</p>
    </section>

    <section class="cal-section">
      <h2 class="label">Pascha and Latin Easter</h2>
      <table class="pascha"><thead><tr><th scope="col">Year</th><th scope="col">Orthodox Pascha</th><th scope="col">Latin Easter</th></tr></thead><tbody>${paschaRows}</tbody></table>
    </section>`;
}

// The next three feasts and fast beginnings, counted in whole days from today.
function upcomingHtml() {
  const today = cal.fromDate(new Date());
  const when = (days) => (days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : `<b>${days}</b> days`);
  const rows = cal.upcoming(today, 3, calOpts()).map((e) => `
    <li class="up up-${e.kind}">
      <span class="up-main"><span class="up-name">${esc(e.name)}</span><span class="up-date">${fmtDay(e.n, { weekday: 'short', month: 'short', day: 'numeric' })}</span></span>
      <span class="up-when">${when(e.n - today)}</span>
    </li>`).join('');
  return `<h2 id="up-h" class="label">Coming up</h2><ul class="up-list">${rows}</ul>`;
}

function dayDetailHtml(n) {
  const info = cal.dayInfo(n, calOpts());
  const fast = cal.fastLabel(info);
  const lines = [
    ...info.feasts.map((f) => `<p class="feast${f.great ? ' great' : ''}">${esc(f.name)}</p>`),
    fast ? `<p class="fast-line fast-${info.fast}">${esc(fast)}${info.single ? ` · ${esc(info.single)}` : ''}</p>` : '',
    info.note ? `<p class="note">${esc(info.note)}</p>` : '',
    info.season.pascha ? '<p class="note season">Paschal season: “Christ is risen” is said in place of “O Heavenly King”.</p>' : '',
    info.season.lent ? '<p class="note season">The Prayer of St. Ephrem is said.</p>' : '',
  ].filter(Boolean);
  return `<h3>${fmtDay(n, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</h3>${lines.join('') || '<p class="note">No feast or fast.</p>'}`;
}

main.addEventListener('click', (e) => {
  const day = e.target.closest('[data-day]');
  if (!day) return;
  calSelected = Number(day.dataset.day);
  main.querySelectorAll('.day.sel').forEach((b) => { b.classList.remove('sel'); b.removeAttribute('aria-current'); });
  day.classList.add('sel');
  day.setAttribute('aria-current', 'date');
  document.getElementById('day-detail').innerHTML = dayDetailHtml(calSelected);
});

// ---------------------------------------------------------------- names

const LISTS = [
  ['living', 'The living', 'General Intercession, in Late Evening Prayers'],
  ['departed', 'The departed', 'General Intercession, and Prayers for the Departed'],
  ['sick', 'The sick', 'Prayer for a Sick Person, in Various Needs'],
];

function viewNames() {
  setChrome('settings', 'Names', '#/settings');
  const n = state.names;
  main.innerHTML = `
    <h1 class="cartouche">Names</h1>
    <p class="intro">Names you add here fill the blanks the book marks <em>(name)</em>. They are kept only on this device.</p>
    <section class="form-section">
      <h2 class="label"><label for="patron">Patron saint</label></h2>
      <input id="patron" class="text" data-patron value="${esc(n.patron)}" placeholder="e.g. Nicholas" autocomplete="off">
      <p class="fine">Used in the Prayer to our Patron Saint, in Morning and Late Evening Prayers.</p>
    </section>
    ${LISTS.map(([key, label, where]) => `
      <section class="form-section">
        <h2 class="label">${label}</h2>
        <ul class="name-list">${n[key].map((name, i) => `<li><span>${esc(name)}</span><button type="button" class="icon-btn small" data-remove="${key}" data-i="${i}" aria-label="Remove ${esc(name)}">×</button></li>`).join('') || '<li class="empty">No names yet</li>'}</ul>
        <form class="add-name" data-list="${key}">
          <label class="vh" for="add-${key}">Add a name to ${label.toLowerCase()}</label>
          <input id="add-${key}" class="text" placeholder="Add a name" autocomplete="off">
          <button class="btn" type="submit">Add</button>
        </form>
        <p class="fine">Used in the ${where}.</p>
      </section>`).join('')}`;

  main.querySelector('[data-patron]').addEventListener('input', (e) => { state.names.patron = e.target.value; save(); });
  main.querySelectorAll('form.add-name').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = f.querySelector('input');
    const value = input.value.trim();
    if (!value) return;
    state.names[f.dataset.list].push(value);
    save();
    viewNames();
    document.getElementById(`add-${f.dataset.list}`).focus();
  }));
  main.querySelectorAll('[data-remove]').forEach((b) => b.addEventListener('click', () => {
    state.names[b.dataset.remove].splice(Number(b.dataset.i), 1);
    save();
    viewNames();
  }));
}

// ---------------------------------------------------------------- settings

const isInstalled = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

function viewSettings() {
  setChrome('settings', 'Settings');
  const pct = Math.round(state.textScale * 100);
  main.innerHTML = `
    <h1 class="cartouche">Settings</h1>
    <nav class="settings-links">
      <a href="#/names"><span>Names</span><span class="muted">Patron saint, the living, the departed, the sick</span></a>
      <a href="#/s/intro"><span>How to Use This Book</span><span class="muted">From the compiler, with St. Theophan the Recluse</span></a>
    </nav>

    <section class="form-section">
      <h2 class="label"><label for="scale">Text size</label></h2>
      <div class="row"><input id="scale" type="range" min="0.85" max="1.6" step="0.05" value="${state.textScale}"><output id="scale-out">${pct}%</output></div>
      <p class="preview">O Heavenly King, Comforter, Spirit of Truth…</p>
    </section>

    <fieldset class="form-section">
      <legend class="label">Appearance</legend>
      ${[['auto', 'Match this device'], ['light', 'Light'], ['dark', 'Dark']].map(([v, l]) => `
        <label class="radio"><input type="radio" name="theme" value="${v}"${state.theme === v ? ' checked' : ''}> ${l}</label>`).join('')}
    </fieldset>

    <fieldset class="form-section">
      <legend class="label">Fasting</legend>
      <label class="check"><input type="checkbox" id="eastertide"${state.eastertideFastFree ? ' checked' : ''}> No Wednesday and Friday fast for all of Eastertide (Pascha to Ascension)</label>
      <p class="fine">The book gives this as a variation. When unticked, only Renewal Week is fast-free.</p>
    </fieldset>

    <fieldset class="form-section">
      <legend class="label">Saints and readings</legend>
      ${[['gregorian', 'New Calendar'], ['julian', 'Old Calendar']].map(([v, l]) => `
        <label class="radio"><input type="radio" name="readings-cal" value="${v}"${state.readingsCalendar === v ? ' checked' : ''}> ${l}</label>`).join('')}
      <p class="fine">Changes only the Saints and readings card on Today, from orthocal.info. The feasts, fasts and calendar in this book stay on the New Calendar.</p>
    </fieldset>

    ${isInstalled() ? '' : `
    <section class="form-section install">
      <h2 class="label">Install on your device</h2>
      <p class="fine">Add Prayer Book to your home screen to open it full-screen, like any other app, with or without a connection.</p>
      <dl>
        <dt>iPhone or iPad</dt>
        <dd>In Safari, tap Share, then Add to Home Screen.</dd>
        <dt>Android</dt>
        <dd>In Chrome, open the ⋮ menu, then tap Install app.</dd>
        <dt>Computer</dt>
        <dd>In Chrome or Edge, click the install icon at the right end of the address bar.</dd>
      </dl>
    </section>`}

    <section class="form-section about">
      <h2 class="label">About</h2>
      <p>Texts from <cite>The Ancient Faith Prayer Book</cite>, compiled and edited by Vassilios Papavassiliou. Compilation © 2014 Ancient Faith Publishing. This copy is for personal, non-commercial use.</p>
      <p>Calendar: New (Revised Julian) Calendar, with Pascha calculated for any year. Your rule, names and favourites are stored only in this browser.</p>
      <p class="fine" id="offline-status"></p>
    </section>`;

  const scale = main.querySelector('#scale');
  scale.addEventListener('input', () => {
    state.textScale = Number(scale.value);
    main.querySelector('#scale-out').textContent = `${Math.round(state.textScale * 100)}%`;
    applyAppearance();
    save();
  });
  main.querySelectorAll('input[name="theme"]').forEach((r) => r.addEventListener('change', () => { state.theme = r.value; applyAppearance(); save(); }));
  main.querySelectorAll('input[name="readings-cal"]').forEach((r) => r.addEventListener('change', () => { state.readingsCalendar = r.value; todayShown = null; save(); }));
  main.querySelector('#eastertide').addEventListener('change', (e) => { state.eastertideFastFree = e.target.checked; save(); });
  const status = main.querySelector('#offline-status');
  status.textContent = navigator.serviceWorker && navigator.serviceWorker.controller ? 'Saved for offline use.' : '';
}

// ---------------------------------------------------------------- start

applyAppearance();
route();

// Keep "Now" and the calendar countdown current when the app comes back to the foreground.
// Today is left alone unless the date or hour has changed, so an open reading stays open.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  // Re-drawing Today would remove a Spotify player that is playing, so leave it alone then.
  if (!location.hash.slice(2)) {
    if (todayKey(new Date()) !== todayShown && !main.querySelector('iframe.spotify')) viewToday(); else retrySaints();
  }
  const up = document.getElementById('upcoming');
  if (up) up.innerHTML = upcomingHtml();
});
window.addEventListener('online', retrySaints);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js'));
}
