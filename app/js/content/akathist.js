// The Acathist Hymn to the Most Holy Mother of God (the Annunciation Akathist),
// in the English verse translation of W. J. Birkbeck, edited by the Rev. G. R.
// Woodward: "The Acathist Hymn of the Holy Orthodox Eastern Church in the
// Original Greek Text and Done into English Verse" (London: Longmans, Green and
// Co., 1917, pp. 3-57). Public domain (published 1917).
// https://archive.org/details/acathisthymnofho00orth
//
// The translation's wording, spelling and punctuation are kept, checked against
// the page images. Left out: the Scripture footnotes, the Greek and Slavonic
// facing text and headings, Smirnoff's introduction, and the Synaxarion.
// The numbering (I-XXV) is the book's: odd numbers are the Contakia, which end
// "Alleluya"; the even numbers are the Oikoi, which end with the "Hail" salutations.

const quat = (text) => text.split('\n').map((l, i) => (i % 2 ? `  ${l}` : l));
const hails = (text) => text.split('\n');
const refrain = (first = 'Hail, Maid-Mother,', second = 'Like none other.') => [`  ${first}`, `  ${second}`];

// Builds one stanza: quatrains, then the "Hail" couplets, then the refrain or "Alleluya."
const stanza = (n, quatrains, tail) => {
  const lines = [];
  quatrains.forEach((q, i) => { if (i) lines.push(''); lines.push(...quat(q)); });
  if (tail.hails) {
    tail.hails.forEach((h) => { lines.push('', ...hails(h)); });
    lines.push('', ...refrain(...(tail.refrain || [])));
  } else {
    lines.push('', '  Alleluya.');
  }
  return [['r', n], ['l', lines]];
};

export const akathist = {
  id: 'akathist',
  title: 'The Acathist Hymn to the Most Holy Mother of God',
  short: 'Akathist to the Theotokos',
  sub: 'Birkbeck’s verse translation, 1917',
  units: [
    { id: 'akathist', title: 'The Acathist Hymn to the Most Holy Mother of God', t: 2, b: [
      ...stanza('I. Contakion, Fourth Plagal Tone', [
        `To thee the Champion Leader,\nMother of God our Lord,\nDo I, thy faithful City,\nGlad hymns of thanks accord\nFor victory, and redemption\nFrom famine, plague and sword.`,
        `But since thy might, O Maiden,\nResistless is and free,\nDo thou from every peril,\nWhatever it may be,\nDeliver me thy bedesman,\nThat I may chant for thee:`,
      ], { hails: [], refrain: ["Hail! Maid-Mother,", "Like none other!"] }),
      ...stanza('II', [
        `Gabriël, an Angel chief,\nWith goodly message laden,\nDown from heav’n to earth was sent\nTo hail the Mother-maiden.`,
        `While with fleshless voice he spake,\nAnd born on earth fore-told thee,\nLord, he stood and stood aghast,\nFor why he did behold thee`,
        `Taking flesh in Mary’s womb;\nAnd, as thou wouldest make her\nVery Mother of his God,\nThus Gabriël bespake her:`,
      ], { refrain: ['Hail Maid-Mother,', 'Like none other.'], hails: [
        `Hail Mary! by the help of whom\nJoy shall enlight this vale of gloom:`,
        `Hail Mary! for by thee the curse\nShall fail from off the universe.`,
        `Hail Mary! who, for once and all,\nRestorest Adam’s shameful fall:`,
        `Hail Mary! Maid, that shall conceive\nThe Ransomer of tearful Eve.`,
        `Hail Mary! Altitude sublime,\nWhich human reason cannot climb:`,
        `Hail Mary! Depth, far deeper than\nE’en Arch-angelick eye may scan.`,
        `Hail Mary! for thou art the throne\nOf Christ our royal Solomon:`,
        `Hail Mary! Bearer of that King,\nHimself who beareth every thing.`,
        `Hail Mary! Star, that shall display\nThe Sun of justice’ brighter ray:`,
        `Hail Mary! of whose generous womb\nThe Word of God doth flesh assume.`,
        `Hail Mary! for, by thee subdued,\nThe whole creation is renew’d:`,
        `Hail Mary! for the Holy One,\nThe world’s Creator, is thy Son.`,
      ] }),
      ...stanza('III', [
        `Conscious of her chastity,\nThe Holy Maiden duly\nAnswer made to Gabriël,\n‘Sir, though thou speakest truly,`,
        `Yet thy word, so thinketh me,\nIs hard to be believèd,\nWhen thou say’st, apart from man,\nA Son shall be conceivèd!’`,
      ], {}),
      ...stanza('IV', [
        `To the Envoy spake the pure\nAnd Ever-Virgin, yearning\nFor to learn a mystery\nBeyond the range of learning:`,
        `‘Tell me how shall babe be born\nOf damozél unwedded?’\nThen he answer’d, full of awe,\nAs one that inly dreaded:`,
      ], { hails: [
        `Hail Mary! Mystic, knowing well\nGod’s counsel thrice ineffable:`,
        `Hail Mary! steadfast to conceal\nWhat trust would have thee not reveal.`,
        `Hail Mary! Overture unpriced\nOf all the miracles of Christ:`,
        `Hail Mary! Chapter number one\nOf all the doctrines of thy Son.`,
        `Hail Mary! Ladder, stair whereby\nOur God descended from on high:`,
        `Hail Mary! Bridge, that doth convey\nTo heaven the vessels form’d of clay.`,
        `Hail Mary! Vaunt and theme of love,\nOft utter’d by the Hosts above:`,
        `Hail Mary! ‘Daunt’ and ‘deathly blow’,\nOft mutter’d by the Fiends below.`,
        `Hail Mary! Parent of the Light\nBeyond the bound of mortal sight:`,
        `Hail Mary! who hast, up to now,\nDeclared to none the manner How.`,
        `Hail Mary! that dost over-span\nThe wisdom of the worldly man:`,
        `Hail Mary! that dost light impart\nUnto the simple faithful heart.`,
      ] }),
      ...stanza('V', [
        `Then did Power of God most high\nAnon right over-shade her,\nTo conceive in Virgin womb;\nBy means whereof he made her`,
        `Fruitful as wheat-harvest field,\nWhich health and wealth supplieth\nTo each willing reaper-man,\nAnd joy to him that crieth:`,
      ], {}),
      ...stanza('VI', [
        `When, with God enshrined within,\nOur Lady had proceeded\nAnd had met Elizabeth,\nWhose matters well had speeded,`,
        `Quick Elizabeth’s unborn\nMan-child with rapture bounded,\nAnd, at sound of Mary’s voice,\nThe praise of Mary sounded:`,
      ], { refrain: ['Hail, Maid-Mother,', 'Like none other!'], hails: [
        `Hail Mary! Branch of vine, whereout\nThere sprung the Amaranthine Sprout:`,
        `Hail Mary! Branch and virgin Shoot,\nPossest of rare untainted Fruit.`,
        `Hail Mary! Land, whose fruitful acre\nGave man his philanthropick Maker:`,
        `Hail Mary! that dost gender, rife\nWith bliss, the Gardener of our life.`,
        `Hail Mary! Blest, and fertile field\nWhich doth abundant mercy yield:`,
        `Hail Mary! Rich, as banquet-board,\nWith reconciliation stored.`,
        `Hail Mary! for, Maid-Mother bright,\nThou grow’st the Arbour of delight:`,
        `Hail Mary! for thou dost a fair\nSafe Harbour for the soul prepare.`,
        `Hail Mary! for thy pleas from hence\nRise welcome as the frankincense:`,
        `Hail Mary! since, for all mankind,\nThy bedes with God acceptance find.`,
        `Hail Mary! for by thee we ken\nThat God hath Good-will unto men:`,
        `Hail Mary! for by thee our race\nHath boldness at the throne of grace.`,
      ] }),
      ...stanza('VII', [
        `Toss’d by sea of thoughts within,\nJust Joseph much did doubt thee:\nAnd was minded, though thou wert\nA maid, to dwell without thee,`,
        `Deeming thee an other’s wife:\nBut, after comprehending\nThat ’twas by the Holy Ghost,\nHe sung, with joy unending:`,
      ], {}),
      ...stanza('VIII', [
        `When in flesh came hither Christ,\nAnd Angels sung to greet him,\nShepherds heard their merry strain,\nAnd ran anon to meet him,`,
        `As their Shepherd. There they spied\nThe Lamb of God, and proffer’d\nPraise to Christ on Mary’s lap,\nAnd homage to her offer’d:`,
      ], { refrain: ['Hail, Maid-Mother,', 'Like none other!'], hails: [
        `Hail Mary! Mother, and as dam\nAlike to Shepherd and to Lamb:`,
        `Hail Mary: for thou dost enfold\nMankind, as sheep upon the wold.`,
        `Hail Mary! for thou art a screen,\nDefence against the foe unseen:`,
        `Hail Mary! for thou dost suffice\nTo ope the gates of Paradise.`,
        `Hail Mary! for with earth to-day\nThe heav’ns entune a merry lay:`,
        `Hail Mary! for to-day glad earth\nUnites with heav’n in holy mirth.`,
        `Hail Mary! for thy praise is sung\nAloud by Apostolick tongue:`,
        `Hail Mary! Courage unsubdued\nFor all the Martyr-multitude.`,
        `Hail Mary! Corbel, that up-stay’th\nThe cornice of the Christen Faith:`,
        `Hail Mary! Token, bright and fine,\nOf Charity and grace divine.`,
        `Hail Mary! Hell, though well equipt,\nIs by thee of his armour stript:`,
        `Hail Mary! for ’tis with thine aid\nThat we in glory are array’d.`,
      ] }),
      ...stanza('IX', [
        `When the Mages eyed the Star,\nThe which to God-ward pointed,\nBy his rays, as by a lamp,\nThey sought the Lord’s Anointed.`,
        `Thus did they approach and reach\nThe mighty King of Ages,\nGod the unapproachable:\nThen sung for joy the Sages:`,
      ], {}),
      ...stanza('X', [
        `These Chaldeän sons beheld\nGod handled by his Mother,\nHim whose hands have fashion’d high\nAnd low folk, one with other.`,
        `Him they ’knowledged, Lord supreme,\nIn servile robe if dressèd;\nSwift they honour’d him with gifts,\nAnd call’d his Mother, ‘Blessèd’:`,
      ], { refrain: ['Hail! Maid-Mother,', 'Like none other.'], hails: [
        `Hail Mary! Mother of the bright\nEve-star, that sets not day nor night:`,
        `Hail Mary! Dawn, precursor-ray\nOf Christ, the living Star of Day.`,
        `Hail Mary! quick to quench the blaze\nOf heresy and erring ways:`,
        `Hail Mary! in whose light we see\nThe mystery of the Trinity.`,
        `Hail Mary! able to depone\nTh’ inhuman tyrant from his throne:`,
        `Hail Mary! for of thy pure strain\nWas gend’red Christ, that Lord humane.`,
        `Hail Mary! Thanks to thee, we see\nNo barbarous idolatry:`,
        `Hail Mary! for by thee we shun\nGrim Tartarus, where filth is done.`,
        `Hail Mary! who didst quench desire\nOf worshipping created Fire:`,
        `Hail Mary! Maiden, for thou dost\nBe-free the soul from flame of lust.`,
        `Hail Mary! Guide, whose influence\nDoth teach the Faithful continence:`,
        `Hail Mary! who, without alloy,\nHast brought all generations joy.`,
      ] }),
      ...stanza('XI', [
        `Home again in Babylon,\nThe Magi spread the tiding\nOf the Gospel to the folk\nIn all that land residing.`,
        `But, obedient to their dream,\nTheir journey they did alter,\nShunning Herod, foolish king\nUnversed to sing the psalter:`,
      ], {}),
      ...stanza('XII', [
        `Lord, in Egypt-land thy light\nDispersed the shades of error:\nTruth in lieu of falsehood shone,\nFor, at thy face, in terror,`,
        `Saviour, Egypt’s idols fell,\nUnskill’d to stand afore thee:\nBut thy ransomed people there\nExtoll’d the Maid that bore thee.`,
      ], { refrain: ['Hail! Maid-Mother,', 'Like none other.'], hails: [
        `Hail Mary! Means, whereby we men,\nOnce fallen low, uprise agen:`,
        `Hail Mary! Means whereby, we know,\nFull many a Fiend is laid below.`,
        `Hail Mary! who beneath thy feet\nDefeatest Satan’s arch-deceit:`,
        `Hail Mary! thou that dost convict\nFalse God and idol maledict.`,
        `Hail Mary! Red-Sea wave profound,\nWherein proud Pharao’s host is drown’d:`,
        `Hail Mary! Rock with water rife,\nRefreshing thirsty souls with life.`,
        `Hail Mary! Pillar, fiery bright,\nThat leadeth folk in mirky night:`,
        `Hail Mary! Shelter, that could shroud\nThe race, yet broader than the cloud.`,
        `Hail Mary! Pyx, whereof is fed\nThe soul with Manna, heav’nly Bread:`,
        `Hail Mary! that dost mix and give\nSupernal joy to all that live.`,
        `Hail Mary! who, upon my chart,\nThe very Land of Promise art:`,
        `Hail Mary! out of thee, I trow,\nSweet streams of milk and honey flow.`,
      ] }),
      ...stanza('XIII', [
        `Ere he left this present life\nWhich fawneth but deceiveth,\nThee, Babe Jesu, in his arms\nThe agèd Symeon heaveth,`,
        `He confess’d thee perfect God,\nAnd sung, in pure amazement\nAt thy boundless wisdom, Lord,\nHis latest chant of praisement:`,
      ], {}),
      ...stanza('XIV', [
        `To Creation there was shown\nA new thing by our Maker,\nWhen he raised a tender shoot\nFrom out an unsown acre:`,
        `In this miracle of grace\nThat so we may descry her\nMaid before and after birth,\nAnd singing magnify her:`,
      ], { refrain: ['Hail, Maid-Mother,', 'Like none other.'], hails: [
        `Hail Mary! for in thee we see\nThe flower of immortality:`,
        `Hail Mary! for we reckon thee\nThe garland-wreath of Chastity.`,
        `Hail Mary! for thy life depaints\nThe Resurrection of the Saints:`,
        `Hail Mary! for thy deeds declare\nThe life of Angels, bright and fair.`,
        `Hail Mary! Plant with goodly Fruit\nThat well the Christen taste doth suit:`,
        `Hail Mary! Tree, with leaf array’d,\nAnd many rest beneath thy shade.`,
        `Hail Mary! who dost bring to birth\nA Guide for waifs and strays on earth:`,
        `Hail Mary! Mother, whose good Son\nShall free poor caitiffs, many one.`,
        `Hail Mary! in the time of need\nWho with the righteous Judge shalt plead:`,
        `Hail Mary! for thou shalt prevail\nFor many that do fall and fail.`,
        `Hail Mary! Over-mantling stole\nEmboldening the naked soul:`,
        `Hail Mary! who more tender art\nThan earthly lover’s fondest heart.`,
      ] }),
      ...stanza('XV', [
        `Let this strange and wondrous birth\nFrom love of earth estrange us;\nPilgrims here turn we our hearts\nAbove, where he would range us;`,
        `For for this the lofty God\nBecame right lowly, lying\nIn a manger, fain to draw\nAloft his people crying,`,
      ], {}),
      ...stanza('XVI', [
        `Wholly was the Word below,\nThe Infinite, but never\nHim from God the Father’s side\nMight this abasement sever;`,
        `For, for all that he was Man,\nFrom heav’n he ne’er retreated,\nBeing born of Mary Maid,\nBy Gabriël thus greeted:`,
      ], { refrain: ['Hail, Maid-Mother,', 'Like none other.'], hails: [
        `Hail Mary! Land that doth embrace\nHer God, uncircumscript by space:`,
        `Hail Mary! Gate, that we revere:\nIn mysteries thou hast no peer.`,
        `Hail Mary! Name, the cause of doubt\nTo unbeliever stiff and stout:`,
        `Hail Mary! Theme of holy pride\nTo all believers far and wide.`,
        `Hail Mary! Sacred Car of him\nWho rideth on the Cherubim:`,
        `Hail Mary! Chamber, meet for him,\nWho bideth mid the Seraphim.`,
        `Hail Mary! Mother of that Child\nWho man to God hath reconciled:`,
        `Hail Mary! whom on earth alone\nThe Mother and the Maid we own.`,
        `Hail Mary! for thou dost achieve\nThe undoing of the fault of Eve:`,
        `Hail Mary! for, at all device,\nThy Seed doth open Paradise.`,
        `Hail Mary! for thou art the Key\nTo Christ and to his Kingdom free:`,
        `Hail Mary! for we look through thee\nFor bliss and aeviternity.`,
      ] }),
      ...stanza('XVII', [
        `Angel-nature saw aghast,\nGood Lord, thine Incarnation.\nMighty work of grace divine,\nWhen men of every station`,
        `To the Unapproachable\nWere let approach, conversing\nWith their God in mortal flesh,\nAnd sung, his praise rehearsing:`,
      ], {}),
      ...stanza('XVIII', [
        `Orators of many a tone\nStand, mute as fish, confounded\nBy thee, Mother of thy God;\nFor when hath speech propounded`,
        `How thou skilled’st to remain\nAye-maiden? But astounded\nWe believe this Mystery,\nAnd let thy praise be sounded:`,
      ], { refrain: ['Hail, Maid-Mother,', 'Like none other.'], hails: [
        `Hail Mary! Shrine and casket stored\nWith all the wisdom of the Lord:`,
        `Hail Mary! Magazine and Mine\nFulfill’d of providence divine.`,
        `Hail Mary! for, outside thy school,\nPhilosopher becometh fool.`,
        `Hail Mary! from thy tribune high\nProfessor proud is giv’n the lie.`,
        `Hail Mary! swift to mock the cant\nOf hypocritick disputant:`,
        `Hail Mary! speedy to disable\nAnd wither poets’ tale and fable.`,
        `Hail Mary! thou dost solve the maze\nOf Athens and her quibbling ways:`,
        `Hail Mary! for thou fill’st agen\nThe seine-nets of our fisher-men.`,
        `Hail Mary! drawing souls to ground\nFrom ignorancy’s depth profound:`,
        `Hail Mary! in the Name of Christ,\nThrough thee shall many be baptized.`,
        `Hail Mary! Ark upon the sea,\nWhere, whoso will, in safety be:`,
        `Hail Mary! Port, where mortal-kind,\nLife’s voyage o’er, Fair Haven find.`,
      ] }),
      ...stanza('XIX', [
        `Willing to retrieve the world,\nHe, who did beautify it,\nGod, of his free-will and choice,\nGood Shepherd-like, drew nigh it,`,
        `God and man, for mortal sake,\nHis Deity revealing,\nHe is known as ‘God with us’,\nIn flesh to flesh appealing:`,
      ], {}),
      ...stanza('XX', [
        `Mother-Maid, a Wall to maids\nAnd all that seek and sue thee,\nGod, of earth and heaven King,\nWith virtue did endue thee,`,
        `When he chose thy virgin-womb,\nTo be his holy dwelling;\nYea, he taught all Faithful folk\nTo sing, thy praise forth-telling:`,
      ], { refrain: ['Hail, Maid-Mother,', 'Like none other.'], hails: [
        `Hail Mary! thee we mortals call\nPillar of Virgins, one and all:`,
        `Hail Mary! Portal, bolted fast,\nWhere in and out our Saviour pass’d.`,
        `Hail Mary! Leader, in due season\nRenewing minds with sense and reason:`,
        `Hail Mary! Ruler of the quire\nWith heavenly Virtue’s heat afire.`,
        `Hail Mary! for thy Seed afresh\nRegenerated fallen flesh:`,
        `Hail Mary! for thy blessèd Kind\nDoth call the madman back to mind.`,
        `Hail Mary! for by thee to nought\nTh’ o’erthrówer of the soul is brought:`,
        `Hail Mary! for was born of thee\nThe Sower sowing chastity.`,
        `Hail Mary! in whose wemless womb\nThy Maker found him cloister-room:`,
        `Hail Mary! bringing Faithful folk\nBeneath thy Master’s easy yoke.`,
        `Hail Mary! Nursing Mother-Queen\nTo other Virgins clear and clean:`,
        `Hail Mary! whose good care provides\nSafe escort for these holy brides.`,
      ] }),
      ...stanza('XXI', [
        `Faileth Hymn that would recount\nThe tithe, Lord, of thy mercies;\nWere the sands upon the shore\nOut-number’d by our verses,`,
        `Yet, O Holy King, e’en so\nWe could in no-way show thee\nDue return for half the bliss\nThat we thy singers owe thee:`,
      ], {}),
      ...stanza('XXII', [
        `Unto men in darkness set,\nPure Virgin, we descry thee\nSheen as lamp, equipt with oil\nFor light, but kindled by thee.`,
        `Dame, thou leadest by thy ray\nTo one true Light Supernal,\nAll mankind, who by their lay\nExtol thy name maternal:`,
      ], { refrain: ['Hail! Maid-Mother,', 'Like none other.'], hails: [
        `Hail Mary! Beam of nothing less\nThan Christ the Sun of Righteousness:`,
        `Hail Mary! Gleam of yonder Light,\nWhich setteth never, day nor night.`,
        `Hail Mary! Lightning-flash, that can\nIllume the darkest mood of man:`,
        `Hail Mary! e’en as thunder-blast\nTo smite the enemy aghast.`,
        `Hail Mary! Plenteous Source of Light\nThat shineth in baptismal rite:`,
        `Hail Mary! Springing well of waters,\nWherein bathe Adam’s sons and daughters.`,
        `Hail Mary! from whose Shoot we trace\nThe Font-stone, with new Birth by grace:`,
        `Hail Mary! from whose Fruit we win\nFree shrift for after-deeds of sin.`,
        `Hail Mary! Laver, that doth scour\nThe conscience clear as noon-day hour:`,
        `Hail Mary! Mazer-goblet fine,\nWhose grapes are joyaunce, drink divine.`,
        `Hail Mary! Perfume, sweetly spiced,\nAnd redolent of Jesu Christ:`,
        `Hail Mary! Life of mystick feast\nFor Christen people, West and East.`,
      ] }),
      ...stanza('XXIII', [
        `Willing to bestow free grace,\nThat Lord, to whom are holden\nAll mankind for grievous debts\nFrom days that now are olden,`,
        `He in person, of himself,\n’Mid graceless men sojourneth,\nAnd, destroying debtors’ bonds,\nThanks universal earneth:`,
      ], {}),
      ...stanza('XXIV', [
        `While we hymn thy Son, our Lord,\nWe sing thee too, his Mother,\nThee the Temple, by whose gate\nCame God, and not an other.`,
        `He, that holdeth in his hand\nThe world, from thee progressèd,\nHallowing, blessing, teaching all\nMankind to call thee, Blessèd:`,
      ], { refrain: ['Hail! Maid-Mother,', 'Like none other.'], hails: [
        `Hail Mary! Tent, o’er all preferr’d\nBy God, e’en God the heavenly Word:`,
        `Hail Mary! Saint by all confest\nMore saintly than the saintliest.`,
        `Hail Mary! Ark of beaten gold,\nOf God the Holy Spirit’s mould:`,
        `Hail Mary! Treasure-coffer, rife\nWith never-failing gifts of life.`,
        `Hail Mary! Diadem unpriced\nOf Princes leal to Jesu Christ:`,
        `Hail Mary! Boast and Crown august\nOf Bishops faithful to their trust.`,
        `Hail Mary! Strong, unshaken Tower\nOf Holy Church, hour after hour:`,
        `Hail Mary! City-wall intact;\nThe fortress of our realm unsack’d.`,
        `Hail Mary! for by aid of thee\nWe lift the song of Victory:`,
        `Hail Mary! with thy succour must\nOur adversaries bite the dust.`,
        `Hail Mary! who dost gently tend\nMy fragile body till the end:`,
        `Hail Mary! who dost eke control,\nIn Christ, the welfare of my soul.`,
      ] }),
      ...stanza('XXV', [
        `Glorious Mother of the Word,\nGod Holiest of the Holy,\nTake this gift bestow’d on thee\nBy us thy bedesmen lowly:`,
        `Rescue us, both great and small,\nFrom worm that never dieth:\nAnd from every ill preserve\nBoth him and her that crieth:`,
      ], {}),
    ] },
  ],
};
