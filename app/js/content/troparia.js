// Weekday kontakia and the troparia and kontakia of the Twelve Great Feasts, from
// Isabel Florence Hapgood, Service Book of the Holy Orthodox-Catholic Apostolic
// (Greco-Russian) Church (1906; translator died 1928, public domain).
// Scan: https://archive.org/details/cu31924029363128 (Cornell copy).
// Weekday kontakia: "The Typical Psalms" (pp. 61-62). Feast hymns: "Special
// Services" (pp. 164-265), and the Annunciation kontakion from the First Hour
// (p. 42), which Hapgood's Annunciation service cross-references.
//
// The Sunday (Resurrectional) hymns of the Eight Tones are already in tones.js and
// are not repeated here. Hapgood has no weekday troparia (Angels, Forerunner, Cross,
// Apostles) and no Dormition kontakion, so none are given.
//
// Hapgood's spaces before : ; ! ? are dropped to match the rest of the app. Only the
// tones Hapgood states are shown. Her "N." placeholders and the (Emperor, King, or
// President) wording are kept as printed. Dates are Hapgood's: Old Style, with the
// New Style (Gregorian) date in brackets as she gives it.

export const weekday = [
  { day: 'Sunday', note: 'The Resurrection: see tones.js' },
  { day: 'Monday', subject: 'The Bodiless Powers', tone: 2, kontakion: `O ye Chieftains of God, servitors of the divine glory, Guides of men and Captains of the Bodiless Powers: Entreat that which is profitable for us, and great mercy; in that ye are the Chieftains of the Bodiless Powers.` },
  { day: 'Tuesday', subject: 'The Forerunner', tone: 2, kontakion: `O Prophet of God, and Forerunner of Grace, in that we have found thy holy head as a most sacred rose budding forth from the earth, we receive always thy healing. For still, as aforetime in the world, thou dost preach repentance.` },
  { day: 'Wednesday and Friday', subject: 'The Cross', tone: 3, kontakion: `Do thou who, of thine own good will, upon the cross wast lifted up, bestow thy bounties upon the new State which is called by thy Name, O Christ our God; make glad with thy might our most God-fearing (Emperor, King, or President), N., granting victory over his adversaries unto him who hath thine aid, which is a panoply of peace, a trophy invincible.` },
  { day: 'Thursday', subject: 'The Holy Apostles', tone: 2, kontakion: `Thou hast received thy steadfast Preachers, God-inspired in speech, the Crown of thy Disciples, O Lord, into the delights and the repose of thy blessed ones; for thou hast accepted their labours and their death as greater than any whole burnt-offerings, O thou who alone knowest the secrets of the heart.` },
  { day: 'Thursday', subject: 'St. Nicholas', tone: 3, kontakion: `In Myra, O Saint, wast thou shown forth a sacrificing priest; for fulfilling the Gospel of Christ, O Holy One, thou didst lay down thy life for thy people, and didst save the innocent from death. For which cause thou wert proclaimed a Saint, as one deeply initiated into the mysteries of the goodness of God.` },
  { day: 'Saturday', subject: 'The Martyrs', kontakion: `Unto thee, O Lord, the Author of Creation, the universe doth offer the God-bearing Martyrs as the first-fruits of nature: By whose prayers, through the Birth-giver of God, do thou preserve in peace profound thy Church, which is thine estate, O most merciful One.`, after: { label: 'Then, on every day', text: `To the souls of thy servants, O Lord, give rest with thy Saints, where there is neither sickness nor sighing, but life everlasting.` } },
];

// The Twelve Great Feasts in Hapgood's order (she counts Palm Sunday and lists
// Easter apart). `tone` is given where Hapgood gives one.
export const feasts = [
  { id: 'nativity-theotokos', title: 'The Nativity of the Birth-giver of God', date: 'September 8 (21, N. S.)',
    troparion: { tone: 4, text: `Thy holy Nativity, O virgin Birth-giver of God, hath proclaimed joy unto all the universe; for from thee is risen the Sun of Righteousness, even Christ our God. And having destroyed the curse, he hath bestowed a blessing; and having brought Death to naught, he hath given unto us life eternal.` },
    kontakion: { text: `Joachim and Anna were delivered from the reproach of childlessness, and Adam and Eve from the corruption of death, at thy holy Nativity, O All-pure One. This do thy people celebrate, being redeemed from the guilt of transgressions, when they cry unto thee: The barren giveth birth to the Birth-giver of God and the Nourisher of our Life.` } },
  { id: 'exaltation', title: 'The Exaltation of the Precious and Life-giving Cross', date: 'September 14 (27, N. S.)',
    troparion: { tone: 1, text: `O Lord, save thy people, and bless thine inheritance, granting victory over enemies unto our Sovereign, N., and through thy Cross preserving thine Estate.` },
    kontakion: { text: `Do thou who, of thine own good will, upon the cross wast lifted up, bestow thy bounties upon the new State which is called by thy Name, O Christ our God; make glad with thy might our most God-fearing (Emperor, King, or President), N., granting victory over his adversaries unto him who hath thine aid, which is a panoply of peace, a trophy invincible.`, note: 'Hapgood refers to p. 61 (the Wednesday and Friday kontakion) and gives no separate text.' } },
  { id: 'presentation-theotokos', title: 'The Presentation in the Temple of the Birth-giver of God', date: 'November 21 (December 4, N. S.)',
    troparion: { text: `To-day is the foreshadowing of the beneficence of God which is to come, and the heralding of man's salvation. The Virgin is clearly manifested in the temple of God, and in anticipation announceth Christ unto all men. Unto her let us, also, cry aloud: Hail, thou who art the fulfilment of the Creator's providence!` },
    kontakion: { text: `The all-pure Temple of the Saviour, the most precious Bridal-chamber and Virgin, the Treasure-house of the glory of God, to-day is led into the temple of the Lord, bringing with her the grace which is in the Divine Spirit; whom also the Angels of God do celebrate in song: This is the Abode of Heaven.` } },
  { id: 'nativity', title: 'The Nativity of our Lord Jesus Christ', date: 'December 25 (January 7, N. S.)',
    troparion: { tone: 4, text: `Thy Nativity, O Christ our God, hath arisen upon the world as the light of wisdom. For at it, they who worshipped the stars were, by a Star, taught to adore thee, the Sun of Righteousness, and to know thee, the Orient from on high. O Lord, glory to thee.` },
    kontakion: { text: `To-day a Virgin bringeth forth the Supersubstantial, and earth offereth a cavern to the Unapproachable; Angels together with the Shepherds sing praises; the Wise Men journey on with the Star. For, for our sakes, God, who is before all the ages, is born a little Child.` } },
  { id: 'epiphany', title: 'The Manifestation of God (Epiphany)', date: 'January 6 (19, N. S.)',
    troparion: { text: `When in Jordan thou wast baptized, O Lord, the worship of the Trinity was made manifest. For the voice of the Father bare witness unto thee, calling thee his beloved Son, and the Spirit, in the form of a dove, confirmed the steadfastness of that word. O Christ our God, who didst manifest thyself, and dost enlighten the world, glory to thee.` },
    kontakion: { text: `To-day hast thou revealed thyself unto the universe, and thy Light, O Lord, hath showed a sign unto us, who with understanding sing unto thee: Thou art come, and hast revealed thyself, O Light Unapproachable.` } },
  { id: 'meeting', title: 'The Meeting of the Lord (The Purification of the Virgin)', date: 'February 2 (15, N. S.)',
    troparion: { tone: 1, text: `Hail, O Virgin Birth-giver of God: for from thee hath shone forth the Sun of Righteousness, Christ our God, who giveth light to those who are in darkness. And rejoice, thou aged, righteous man, that didst receive in thine arms the Redeemer of our souls, who giveth unto us resurrection.` },
    kontakion: { text: `Thou who by thy birth didst sanctify the Virgin's womb, and didst bless the arms of Simeon, as it was meet, having preserved us in anticipation from condemnation, hast now also saved us, O Christ-God. But grant tranquillity amid the alarms of war unto our Emperor, whom thou hast adopted into thy love, O thou who alone lovest mankind.` } },
  { id: 'annunciation', title: 'The Annunciation of the Birth-giver of God', date: 'March 25 (April 7, N. S.)',
    troparion: { tone: 4, text: `To-day is the crown of our salvation, and the manifestation of that mystery which is from everlasting: The Son of God becometh the son of a Virgin, and Gabriel announceth the glad tidings of grace. Wherefore let us also cry aloud with him unto the Birth-giver of God: Hail, thou that art full of grace, the Lord is with thee!` },
    kontakion: { text: `We, thy servants, in that we have been delivered from calamities, do offer unto thee, O Birth-giver of God, who as victorious Chieftain warrest for us, songs of triumph and thanksgiving: Do thou also, in that thou hast might invincible, free us from all assaults, that we may cry unto thee: Hail, O Bride unwedded!`, note: 'Hapgood refers to p. 42 (the First Hour).' } },
  { id: 'palm-sunday', title: 'Palm Sunday', date: 'Movable (the Sunday before Easter)',
    troparion: { text: `Thou didst raise Lazarus from the dead, O Christ our God, making certain the universal resurrection, before thy Passion. For which cause we also, like unto the children, bearing the emblems of victory, cry aloud unto thee, the Conqueror of Death: Hosanna in the highest! Blessed is he that cometh in the Name of the Lord.` },
    kontakion: { text: `O Christ-God, who in heaven art borne upon the throne, and on earth upon the foal of an ass, thou didst accept the praises of the Angels, and the hymns of the children that cried unto thee: Blessed art thou who art come to recall Adam from the dead!` } },
  { id: 'ascension', title: 'The Ascension of our Lord Jesus Christ', date: 'Movable (the Thursday forty days after Easter)',
    troparion: { tone: 1, text: `Thou art ascended up into glory, O Christ our God, having made joyful thy disciples by the promise of thy Holy Spirit, the blessing which was announced unto them. For thou art the Son of God, the Redeemer of the world.` },
    kontakion: { text: `When thou hadst accomplished thy dispensation to usward, and hadst united things earthly with things heavenly, thou didst ascend into glory, O Christ our God, yet in no wise departing but abiding uninterruptedly with us, and crying unto those who love thee: I am with you, and none shall prevail against you.` } },
  { id: 'pentecost', title: 'Pentecost (Trinity Sunday, and the Day of the Spirit)', date: 'Movable (the tenth day after the Ascension)',
    troparion: { tone: 8, text: `Blessed art thou, O Christ our God, who hast revealed fishers most wise, sending down upon them the Holy Spirit, and thereby catching the universe as in a net. O Christ our God, who lovest mankind, glory to thee.` },
    kontakion: { text: `When the Most High confounded the tongues, he dispersed the nations: but when he distributed the tongues of fire, he called all men unto unity. Wherefore, with one accord, we glorify the All-holy Spirit.` } },
  { id: 'transfiguration', title: 'The Transfiguration of our Lord Jesus Christ', date: 'August 6 (19, N. S.)',
    troparion: { tone: 7, text: `Thou wast transfigured upon the Mount, O Christ-God, revealing unto thy disciples thy glory in so far as they were able to bear it. Let thy light everlasting illumine us sinners also; through the prayers of the Birth-giver of God. O Light-giver, glory to thee!` },
    kontakion: { tone: 7, text: `Upon the Mount wast thou transfigured, and thy disciples, in so far as they were qualified, beheld thy glory, O Christ-God; that when they should see thee crucified they might comprehend that thy suffering was voluntary, and proclaim it unto the world: For thou art, of a truth, the effulgence of the Father.` } },
  { id: 'dormition', title: 'The Falling-asleep (Assumption) of the Birth-giver of God', date: 'August 15 (28, N. S.)',
    troparion: { tone: 1, text: `In Birth-giving thou didst preserve thy virginity; in thy Falling-asleep thou hast not forsaken the world, O Birth-giver of God. Thou hast passed over into life, thou who art the Mother of Life, and through thine intercessions dost deliver our souls from death.` },
    kontakion: null },
];

const toneLabel = (name, tone) => (tone ? `${name}, Tone ${tone}` : name);

export const troparia = {
  id: 'troparia',
  title: 'Weekday Hymns and the Twelve Great Feasts',
  short: 'Weekday & Feast Hymns',
  sub: 'Hapgood, 1906',
  units: [
    { id: 'troparia-weekday', title: 'Kontakia of the Days of the Week', t: 2, b: [
      ...weekday.filter((d) => d.kontakion).flatMap((d) => [
        ['r', `${d.day}: ${d.subject}${d.tone ? `, Tone ${d.tone}` : ''}`],
        ['p', d.kontakion],
        ...(d.after ? [['r', d.after.label], ['p', d.after.text]] : []),
      ]),
    ] },
    { id: 'troparia-feasts', title: 'The Twelve Great Feasts', t: 2, b: [
      ...feasts.flatMap((f) => [
        ['r', `${f.title}: ${f.date}`],
        ['r', toneLabel('Troparion', f.troparion.tone)],
        ['p', f.troparion.text],
        ...(f.kontakion
          ? [['r', toneLabel('Kontakion', f.kontakion.tone)], ['p', f.kontakion.text], ...(f.kontakion.note ? [['i', f.kontakion.note]] : [])]
          : [['i', 'Hapgood gives no kontakion for this feast.']]),
      ]),
    ] },
  ],
};
