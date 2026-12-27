// Episodes of the Orthodox Christian Reads podcast, shown as Spotify players.
// Not from the book: these are audio readings in other translations, so the
// text on screen stays the book's.
//
// To turn on a player, paste the 22-character id from the episode's Spotify
// link (open.spotify.com/episode/<id>) into `spotify`. Until then the episode
// shows a link that opens Spotify instead.
//
// `offices`: the chapters the episode is linked from (ids as in index.js).
// `from`/`to`: the hours it shows on Today, on a 24-hour clock; it may wrap
// past midnight. Episodes whose hours overlap all show. Leave both out for an
// episode that isn't tied to a time: it is still listed in Prayers > Find > Listen.
// To add an episode, copy an entry and give it a new `id`.

export const show = {
  title: 'Orthodox Christian Reads',
  spotify: '5vIoTWGLxlbGUXL0qBCpzS', // id from open.spotify.com/show/<id>
  // The show's old Podcast Addict page (id 4305667) is gone. Paste a new page address
  // here and the Podcast Addict links come back.
  podcastAddict: '',
};

export const episodes = [
  {
    id: 'morning',
    title: 'Orthodox Christian Morning Prayers',
    spotify: '09vTYYGvypi7uaPfm6SJTC',
    offices: ['morning'],
    from: 4, to: 12,
  },
  {
    id: 'evening',
    title: 'Orthodox Christian Evening Prayers',
    spotify: '4NJTsrqR2cuy9mC99HJvWW',
    offices: ['vespers', 'compline'],
    from: 17, to: 4,
  },
  {
    id: 'compline',
    title: 'Small Compline',
    spotify: '73HqI2QD4aIU3hLJOhlPll',
    offices: ['compline'],
    from: 21, to: 4,
  },
  {
    id: 'thanksgiving',
    title: 'Prayers of Thanksgiving After Holy Communion',
    spotify: '4DCo4k6kQbbGYXjqjMRXV0',
    offices: ['after-communion'],
  },
  {
    id: 'jesus-prayer',
    title: 'St. John Chrysostom and the Jesus Prayer',
    spotify: '46IxirK6hue6AncVtntLdS',
    offices: ['saints'],
  },
  {
    id: 'humble-heart',
    title: 'Reflections of a Humble Heart: A Fifteenth Century Text on the Spiritual Life',
    spotify: '56KukITfaf5q0B97seqKmR',
    offices: [],
  },
];
