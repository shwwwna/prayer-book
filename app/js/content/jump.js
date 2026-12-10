// Hand-picked jump lists for the Find page. These are editorial choices, not
// the book's own structure, so change them freely.
//
// Each entry is 'section/prayer' (ids as in the other content files),
// 'section' for a whole chapter, or ['section/prayer', 'label'] to replace the
// prayer's title. An entry that names nothing is skipped, with a warning in the
// browser console, so check the console after editing.

// Prayers tied to one hour of the day (the 24 hourly prayers have their own grid).
export const hourPrayers = [
  ['morning/six', '6:00 a.m.'],
  ['morning/nine', '9:00 a.m.'],
  ['afternoon/noon', 'Noon'],
  ['afternoon/three', '3:00 p.m.'],
];

// Prayers added in a season, shown on Find > Time. `season` is 'lent' or 'pascha' (the
// calendar decides if it is that season today); `unit` is the prayer's id in each of
// the `offices` that carry it.
export const seasonal = [
  { season: 'lent', label: 'Great Lent and Holy Week', title: 'Prayer of St. Ephrem the Syrian', unit: 'ephrem', offices: ['morning', 'afternoon', 'vespers', 'compline'] },
  { season: 'pascha', label: 'The Paschal season', title: '“Christ is risen”, in place of “O Heavenly King”', unit: 'pascha', offices: ['morning', 'compline'] },
];

// Church life.
export const church = [
  ['Before Communion', ['canon', 'before-communion', 'before-communion/immediately', 'saints/ambrose-communion']],
  ['After Communion', ['after-communion', 'after-communion/theotokos', 'after-communion/simeon', 'after-communion/chrysostom', 'after-communion/basil', 'after-communion/gregory', 'after-communion/james']],
  ['Confession', ['confession/ps50', 'confession/manasseh', 'confession/repentance', 'confession/after']],
  ['At the church door', ['needs/entering-church', 'needs/leaving-church']],
];

// By situation.
export const situations = [
  ['Illness and surgery', ['needs/sick-self', 'needs/sick-other', 'needs/before-operation', 'needs/after-operation', 'needs/recovery', 'needs/terminally-ill', 'saints/ambrose-healing', 'saints/augustine-afflicted']],
  ['Death and grief', ['needs/terminally-ill', 'saints/theologian-death', 'departed/bereaved', 'departed/troparia', 'departed/remember', 'departed/non-orthodox', 'needs/miscarriage-child', 'needs/unbaptized']],
  ['Repentance', ['confession/ps50', 'confession/manasseh', 'confession/repentance', 'compline/forgiveness', 'compline/remit', 'compline/ps142', 'saints/augustine-self']],
  ['Temptation', ['needs/temptation', 'needs/internet', 'compline/ps69', 'needs/jesus-prayer', 'saints/patrick', 'compline/before-sleep']],
  ['Anxiety and trouble', ['needs/need', 'needs/trouble', 'needs/deliverance', 'morning/ps120', 'afternoon/ps90', 'saints/augustine-afflicted', 'needs/jesus-prayer']],
  ['Love, hatred and enmity', ['love', 'love/proskomedia', 'love/great-litany', 'love/troparion', 'love/kontakion', 'love/augmented-litany']],
  ['Danger and war', ['needs/soldiers', 'afternoon/ps90', 'saints/patrick']],
  ['Travel', ['needs/journey', 'morning/ps120']],
  ['Work and study', ['needs/before-work', 'needs/after-work', 'needs/study', 'needs/internet', 'morning/philaret']],
  ['Guidance and decisions', ['morning/guidance', 'morning/illumination', 'morning/philaret', 'saints/augustine-spirit']],
  ['Marriage and home', ['needs/seeking-spouse', 'needs/married-couple', 'needs/new-home']],
  ['Pregnancy, birth and children', ['needs/conceive', 'needs/pregnant', 'needs/labor', 'needs/after-birth', 'needs/children', 'needs/miscarriage', 'needs/miscarriage-child', 'needs/unbaptized']],
  ['Giving thanks', ['morning/thanksgiving', 'needs/recovery', 'needs/deliverance', 'needs/after-work', 'needs/after-operation', 'needs/after-birth', 'confession/after', 'meals/after-breakfast', 'meals/after-midday', 'meals/after-evening']],
  ['Sleepless night', ['compline/before-sleep', 'saints/augustine-afflicted', 'vespers/vespers-prayer']],
  ['Praying for others', ['compline/general-intercession', 'compline/intercession', 'needs/sick-other', 'needs/children', 'departed/remember', 'needs/soldiers']],
  ['Scripture and study', ['needs/scriptures', 'needs/gospel', 'needs/study']],
  ['Longing for God', ['needs/jesus-prayer', 'saints/aidan', 'saints/dimitri', 'saints/augustine-hope', 'saints/augustine-christ', 'saints/nyssa-shepherd', 'saints/theologian-transcendent', 'saints/nikolai', 'saints/sophrony', 'saints/augustine-indwelling']],
];
