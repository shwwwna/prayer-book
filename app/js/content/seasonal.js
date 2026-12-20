// Hymns for the Nativity of Christ and the Theophany (Epiphany).
//
// Source: Isabel Florence Hapgood, Service Book of the Holy Orthodox-Catholic
// Apostolic (Greco-Russian) Church (Boston and New York: Houghton, Mifflin and
// Company, 1906), Nativity of Christ (pp. 174-181) and the Epiphany service.
// Public domain (published 1906, translator d. 1928). Scan and OCR used:
// https://archive.org/details/cu31924029363128 (Cornell copy; also on HathiTrust).
//
// Hapgood's Thee/Thou/-eth wording is kept; OCR errors are corrected. Unit titles
// are my own labels (the tone for the Nativity Troparion is Hapgood's). Seasonal:
// Nativity (Dec 25 / Jan 7 O.S.) and Theophany (Jan 6 / Jan 19 O.S.).

export const seasonalHymns = {
  id: 'seasonal-hymns',
  title: 'Hymns of the Nativity and the Theophany',
  short: 'Nativity and Theophany',
  sub: 'from Hapgood’s Service Book (1906)',
  units: [
    { id: 'nativity-troparion', title: 'Troparion of the Nativity of Christ', t: 2, b: [
      ['r', `Tone 4`],
      ['p', `§Thy Nativity, O Christ our God^, hath arisen upon the world as the light of wisdom. For at it, they who worshipped the stars were, by a Star, taught to adore thee, the Sun of Righteousness, and to know thee, the Orient from on high. O Lord, glory to thee.`],
    ] },
    { id: 'nativity-kontakion', title: 'Kontakion of the Nativity of Christ', t: 2, b: [
      ['p', `§To-day a Virgin^ bringeth forth the Supersubstantial, and earth offereth a cavern to the Unapproachable; Angels together with the Shepherds sing praises; the Wise Men journey on with the Star. For, for our sakes, God, who is before all the ages, is born a little Child.`],
    ] },
    { id: 'nativity-exaltation', title: 'Exaltation of the Nativity', t: 2, b: [
      ['p', `§We magnify thee^, O Life-giving Christ, who for our sakes now art born in the flesh of the Virgin Mary, unwedded and most pure.`],
    ] },
    { id: 'theophany-troparion', title: 'Troparion of the Theophany', t: 2, b: [
      ['p', `§When in Jordan thou wast baptized^, O Lord, the worship of the Trinity was made manifest. For the voice of the Father bare witness unto thee, calling thee his beloved Son, and the Spirit, in the form of a Dove, confirmed the steadfastness of that word: O Christ our God, who didst manifest thyself, and dost enlighten the world, glory to thee.`],
    ] },
    { id: 'theophany-kontakion', title: 'Kontakion of the Theophany', t: 2, b: [
      ['p', `§To-day hast thou revealed^ thyself unto the universe, and thy Light, O Lord, hath showed a sign unto us, who with understanding sing unto thee: Thou art come, and hast revealed thyself, O Light Unapproachable.`],
    ] },
    { id: 'theophany-exaltation', title: 'Exaltation of the Theophany', t: 2, b: [
      ['p', `§We magnify thee^, O life-giving Christ, for our sakes now baptized of John in the waters of the Jordan.`],
    ] },
  ],
};
