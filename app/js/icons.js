// A picture for each of the day's saints, from the saint's English Wikipedia article.
// Only freely licensed images (pilicense=free), credited by linking to the file page.
// A match is kept only when the saint's own name is in the article title, since search
// alone can land on someone else (Thomas of Bithynia came back as Justinian I).
// Results, misses included, are kept in localStorage so each name is looked up once.

const KEY = 'prayer-book.icons';

// Ranks and titles orthocal puts before a saint's name.
const RANKS = /^(?:(?:holy|great|glorious|all-praised|new|righteous|venerable|ven\.?|virgins?|saints?|st\.?|martyrs?|hieromartyrs?|virgin-martyrs?|great-martyrs?|monk-martyrs?|nun-martyrs?|confessors?|prophet(?:ess)?|apostles?|hierarchs?|blessed|right-believing|equal-to-the-apostles|holy-unmercenaries|unmercenaries|passion-bearers?|bishop|archbishop|metropolitan|patriarch|pope|the|and|our|father)\s+)+/i;

const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// The saint's personal name: the first word after the ranks ("Joasaph" in "Saint Joasaph of Belgorod").
export function personalName(name) {
  const rest = name.replace(RANKS, '');
  const word = rest.match(/[\p{L}'-]+/u);
  return word ? word[0] : '';
}

// The first search result that is about this saint and has a usable picture, or null.
export function pickMatch(name, pages) {
  const who = fold(personalName(name));
  if (who.length < 3) return null;
  const p = pages
    .slice()
    .sort((a, b) => a.index - b.index)
    .find((x) => x.thumbnail && x.pageimage
      && !/liturgics|calendar|list of/i.test(x.title)
      && !/\.svg$/i.test(x.pageimage)
      && fold(x.title).includes(who));
  return p ? { src: p.thumbnail.source, file: p.pageimage, article: p.title } : null;
}

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

function write(all) {
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    // Storage full or blocked: looked up again next time.
  }
}

// undefined: not looked up yet; null: looked up, nothing usable.
export const cachedIcon = (name) => read()[name];

async function search(name) {
  const q = `${name.replace(RANKS, '')} saint`;
  const url = 'https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*'
    + `&generator=search&gsrlimit=5&gsrsearch=${encodeURIComponent(q)}`
    + '&prop=pageimages&piprop=thumbnail|name&pithumbsize=240&pilicense=free';
  const res = await fetch(url);
  if (!res.ok) throw new Error(`wikipedia: ${res.status}`);
  const data = await res.json();
  return pickMatch(name, data.query ? Object.values(data.query.pages) : []);
}

// Throws when offline, so a miss is only remembered when Wikipedia actually answered.
export async function iconFor(name) {
  const known = cachedIcon(name);
  if (known !== undefined) return known;
  const icon = await search(name);
  write({ ...read(), [name]: icon });
  return icon;
}

export const fileUrl = (file) => `https://en.wikipedia.org/wiki/File:${encodeURIComponent(file)}`;

// Hand-picked public-domain icons for the Great Feasts and Pascha, bundled so they work
// offline. Keyed by the feast names in calendar.js; file is the Wikimedia Commons source.
// The Entry of the Mother of God has none yet: no free icon of it was found.
export const FEAST_ICONS = {
  'The Nativity of the Mother of God': ['nativity-theotokos', 'Nativity of Virgin (Ferapontov).jpg'],
  'The Exaltation of the Cross': ['exaltation', 'Russian icon of the Elevation of the Cross, 18th century, depicting the recovery of the cross from the Persians in 627 AD and its raising in the Temple of the Resurrection by Emperor Heraclius and Patriarch Zacharios.jpg'],
  'The Nativity of Our Lord': ['nativity', 'Nativity (15th c., Annunciation Cathedral in Moscow).jpg'],
  'The Theophany of Our Lord': ['theophany', 'Baptism (15th c., Annunciation Cathedral in Moscow).jpg'],
  'The Meeting of the Lord': ['meeting', 'Aleksandrov Presentation in the Temple.jpg'],
  'The Annunciation to the Theotokos': ['annunciation', 'Annunciation ystuj.jpg'],
  'Palm Sunday': ['palm-sunday', 'Entry into Jerusalem (Annunciation Cathedral in Moscow).jpg'],
  'Pascha': ['pascha', 'Descent into hell-Russian Museum.jpg'],
  'Ascension': ['ascension', 'Ascension (1410-20s, GTG).jpg'],
  'Pentecost': ['pentecost', 'The Descent of the Holy Spirit Novgorod.jpeg'],
  'The Transfiguration of Our Lord': ['transfiguration', 'Theophanes the Cretan - Transfiguration.jpg'],
  'The Dormition of the Mother of God': ['dormition', 'Theofanus uspenie.jpg'],
};

export function feastIcon(name) {
  const hit = FEAST_ICONS[name];
  return hit && {
    src: `./icons/feasts/${hit[0]}.jpg`,
    credit: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(hit[1].replace(/ /g, '_'))}`,
  };
}
