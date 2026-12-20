// Personal data, kept in this browser's localStorage only.

const KEY = 'prayer-book.v1';

const defaults = () => ({
  names: { patron: '', living: [], departed: [], sick: [] },
  excluded: {},        // sectionId -> [unitId] left out of My rule
  view: {},            // sectionId -> 'rule' | 'full'
  favourites: [],      // 'sectionId/unitId'
  textScale: 1,
  theme: 'auto',       // 'auto' | 'light' | 'dark'
  eastertideFastFree: false, // book's variation: all of Eastertide instead of Renewal Week
  readingsCalendar: 'gregorian', // orthocal.info: 'gregorian' (New) | 'julian' (Old)
});

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
    const d = defaults();
    return { ...d, ...saved, names: { ...d.names, ...(saved.names || {}) } };
  } catch {
    return defaults();
  }
}

export const state = load();

export function save() {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function isExcluded(sectionId, unitId) {
  return (state.excluded[sectionId] || []).includes(unitId);
}

export function setIncluded(sectionId, unitId, included) {
  const list = new Set(state.excluded[sectionId] || []);
  if (included) list.delete(unitId); else list.add(unitId);
  state.excluded[sectionId] = [...list];
  save();
}

export function isFavourite(key) {
  return state.favourites.includes(key);
}

export function toggleFavourite(key) {
  const i = state.favourites.indexOf(key);
  if (i >= 0) state.favourites.splice(i, 1); else state.favourites.push(key);
  save();
  return i < 0;
}
