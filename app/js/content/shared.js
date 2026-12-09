// Texts that recur across sections. Referenced from sections as ['x', key].
//
// Text markup (see render.js):
//   §            at the start of a paragraph: drop-cap initial
//   ^lead^       small-caps lead words (auto-chosen after § when omitted)
//   *text*       italic
//   {list|text}  filled from the Names lists; shows (text) when the list is empty

const glory = `Glory to the Father and to the Son and to the Holy Spirit, both now and forever and to the ages of ages. Amen.`;

const gloria = `Glory to God in the highest, peace on earth, and goodwill among men. We praise You, we bless You, we worship You, we glorify You, we give You thanks for Your great glory: Lord, King, God of heaven, Father Almighty; Only-begotten Son, Lord Jesus Christ; and Holy Spirit. Lord God, Lamb of God, Son of the Father, who take away the sin of the world, have mercy on us, You who take away the sins of the world. Receive our prayer, O You who sit at the right hand of the Father, and have mercy on us. For You alone are holy, You alone are Lord, Jesus Christ, to the glory of God the Father. Amen.`;

const mayYourMercy = `May Your mercy, O Lord, be upon us, for in You have we put our trust. Blessed are You, O Lord; teach me Your statutes. Blessed are You, O Master; make me understand Your statutes. Blessed are You, O Holy One; enlighten me with Your statutes. Lord, Your mercy endures forever: despise not the works of Your hands. To You is due praise, to You is due song, to You is due glory, to the Father and to the Son and to the Holy Spirit, now and forever, and to the ages of ages. Amen.`;

export const shared = {
  sign: [['p', `§In the name of the Father and of the Son and of the Holy Spirit. Amen.`]],

  heavenlyKing: [['p', `O Heavenly King, Comforter, Spirit of Truth, everywhere present and filling all things, Treasury of blessings and Giver of life, come and abide in us, cleanse us from every stain, and save our souls, O Good One.`]],

  pascha: [
    ['r', `If it is the Paschal season, the above prayer is replaced by the apolytikion of Pascha:`, 'full'],
    ['p', `§Christ is risen from the dead, trampling down death by death, and upon those in the tombs bestowing life.`],
  ],

  glory: [['p', glory]],
  gloryLead: [['p', `^Glory to the Father^ and to the Son and to the Holy Spirit, both now and forever, and to the ages of ages. Amen.`]],
  lhm3: [['p', `Lord, have mercy. *(3x)*`]],
  lhm12: [['p', `Lord, have mercy. *(12x)*`]],

  ourFather: [['p', `Our Father in heaven, hallowed be Your name. Your kingdom come; Your will be done on earth as it is in heaven. Give us this day our daily bread. And forgive us our trespasses as we forgive those who trespass against us. And lead us not into temptation, but deliver us from the evil one.`]],

  trisagion: [
    ['p', `§Holy God, Holy Mighty, Holy Immortal One, have mercy on us. *(3x)*`],
    ['p', glory],
    ['p', `O Most Holy Trinity, have mercy on us. O Lord, cleanse us from our sins. O Master, pardon our iniquities. O Holy One, visit and heal our infirmities for Your name's sake.`],
    ['p', `Lord, have mercy. *(3x)*`],
    ['p', glory],
    ['x', 'ourFather'],
  ],

  comeLetUsWorship: [['l', [
    `Come, let us worship God our King.`,
    `Come, let us worship and fall down before Christ, our King and our God.`,
    `Come, let us worship and fall down before Christ Himself, our King and our God.`,
  ]]],

  psalm50: [['v', [
    `Have mercy on me, O God, according to Your great mercy, and according to the greatness of Your compassion blot out my offense.`,
    `Wash me thoroughly of my iniquity, and cleanse me of my sin.`,
    `For I know my iniquity, and my sin is ever before me.`,
    `Against You alone have I sinned and done evil in Your sight, that You may be justified in Your words and prevail when You are judged.`,
    `For lo, in iniquity I was conceived, and in sins my mother bore me.`,
    `For lo, You have loved truth: the hidden and secret lore of Your wisdom have You revealed to me.`,
    `You will sprinkle me with hyssop, and I shall be cleansed; You will wash me, and I shall be made whiter than snow.`,
    `You will make me hear of joy and gladness; the bones which have been humbled will rejoice.`,
    `Turn away Your face from my sins, and blot out all my iniquities.`,
    `Create a clean heart in me, O God, and renew a right spirit within me.`,
    `Cast me not away from Your presence, and do not take Your Holy Spirit from me.`,
    `Restore to me the joy of Your salvation, and with Your sovereign Spirit establish me.`,
    `I will teach transgressors Your ways, and sinners will turn to You again.`,
    `Deliver me from bloodshed, O God, the God of my salvation, and my tongue will rejoice at Your justice.`,
    `Lord, You will open my lips, and my mouth will proclaim Your praise.`,
    `For if You had desired sacrifice, I would have given it; You will not take pleasure in burnt offerings.`,
    `A sacrifice to God is a broken spirit; a broken and a humbled heart God will not despise.`,
    `Do good to Zion, O Lord, in Your good pleasure; and let the walls of Jerusalem be built.`,
    `Then will You be well-pleased with a sacrifice of righteousness, with oblations and burnt offerings.`,
    `Then will they offer calves upon Your altar.`,
  ]]],

  creed: [['cr', [
    `§I believe in one God^, Father Almighty, Maker of heaven and earth and of all things visible and invisible.`,
    `And in one Lord Jesus Christ, the Only-begotten Son of God, begotten of the Father before all ages.`,
    `Light from Light, true God from true God, begotten not created, of one essence with the Father; through Him all things were made.`,
    `For us men and for our salvation He came down from heaven and was incarnate of the Holy Spirit and the Virgin Mary and became man;`,
    `He was crucified also for us under Pontius Pilate, and suffered and was buried;`,
    `He rose again on the third day, in accordance with the Scriptures, and ascended into heaven, and is seated at the right hand of the Father;`,
    `He is coming again in glory to judge the living and the dead; and His kingdom will have no end.`,
    `And in the Holy Spirit, the Lord, the Giver of life, who proceeds from the Father, who together with the Father and the Son is worshipped and glorified; who spoke through the Prophets.`,
    `In one, Holy, Catholic and Apostolic Church;`,
    `I confess one Baptism for the forgiveness of sins;`,
    `I expect the resurrection of the dead and the life of the age to come. Amen.`,
  ]]],

  everyHour: [['p', `§At every time and at every hour in heaven and on earth You are worshipped and glorified, O Christ our God, You who are longsuffering, most merciful, most compassionate, who love the just and are merciful to sinners, who call all to salvation through the promise of the good things to come. Accept, O Lord, our entreaties at this hour, and guide our lives that we may keep Your commandments. Sanctify our souls, purify our bodies, correct our thoughts, purify our ideas, and deliver us from all distress, evil, and pain. Surround us with Your holy angels that, protected and guided by their host, we may attain unity of faith and the knowledge of Your unapproachable glory. For blessed are You forever and ever. Amen.`]],

  ephrem: [
    ['r', `During Great Lent and Holy Week, we add the prayer of St. Ephrem the Syrian:`, 'full'],
    ['p', `§O Lord and Master of my life^, give me not a spirit of sloth, idle curiosity, love of power, and useless chatter. Rather, accord to me, Your servant, a spirit of chastity, humility, patience, and love. Yes, Lord and King, grant that I may see my own faults and not condemn my brother, for blessed are You forever and ever. Amen.`],
  ],

  dismissal: [['p', `^Through the prayers^ of our holy fathers, Lord Jesus Christ our God, have mercy on us and save us. Amen.`]],

  axion: [['p', `§Greater in honor^ than the cherubim, and beyond compare more glorious than the seraphim, undefiled you gave birth to God the Word: truly the Mother of God, we magnify you.`]],

  patron: [['p', `§Pray to God for me^, O Holy {patron|name}, well-pleasing to God: for I turn to you, who are my swift helper and the intercessor for my soul.`]],

  guardianAngel: [['p', `§O Angel of Christ, holy guardian and protector of my soul and body, forgive me everything wherein I have offended you every day of my life, and protect me from all influence and temptation of the evil one. May I nevermore anger God by any sin. Pray for me to the Lord, that He may make me worthy of the grace of the All-holy Trinity, of the most-holy Mother of God, and of all the saints.`]],

  simeon: [['p', `§Now You let Your servant^ depart in peace, O Master, according to Your word. For my eyes have seen Your salvation, which You have prepared before the face of all peoples: a light of revelation to the nations, and the glory of Your people, Israel.`]],

  morningDoxology: [
    ['p', `§Glory to You^ who have shown us the light. ${gloria}`],
    ['p', `Every morning will I bless You and praise Your name forever and to the ages of ages. You have been our refuge, O Lord, from generation to generation. I said, "Lord, have mercy on me, heal my soul, for against You have I sinned." To You have I fled for refuge; teach me to do Your will, for You are my God. For with You is the source of life, and in Your light shall we see light. Let Your mercy remain upon those who know You.`],
    ['p', `Lord, grant that this day we may be kept without sin. Blessed are You, O Lord, the God of our fathers, and praised and glorified is Your name forevermore. Amen.`],
    ['p', mayYourMercy],
  ],

  eveningDoxology: [
    ['p', `§${gloria.replace('Glory to God', 'Glory to God^')}`],
    ['p', `Every evening will I bless You, and praise Your name forever and to the ages of ages. You have been our refuge, O Lord, from generation to generation. I said, "Lord, have mercy on me; heal my soul, for against You have I sinned." To You have I fled for refuge; teach me to do Your will, for You are my God. For with You is the source of life, and in Your light shall we see light. Let Your mercy remain upon those who know You.`],
    ['p', `Lord, grant that this night we may be kept without sin. Blessed are You, O Lord, the God of our fathers, and praised and glorified is Your name forevermore. Amen.`],
    ['p', mayYourMercy],
  ],

  richPoor: [['p', `§The rich^ have been sent away poor and hungry, while those who seek the Lord will not be deprived of any good thing.`]],
  blessFood: [['p', `O Christ our God, bless the food and drink of Your servants, for You are holy, always, now and forever, and to the ages of ages. Amen.`]],
  fiveLoaves: [['p', `§O Lord Jesus Christ our God, who blessed the five loaves in the wilderness and from them fed five thousand, bless these gifts also, and multiply them in this household and for all Your world, and sanctify Your faithful servants who partake of them. For You are the One who blesses and sanctifies all things, O Christ our God, and to You we give glory, together with Your Eternal Father and Your All-holy, Good, and Life-giving Spirit, now and forever, and to the ages of ages. Amen.`]],

  mysticalSupper: [['p', `Of Your Mystical Supper, Son of God, receive me today as a communicant; for I will not speak of the Mystery to Your enemies; I will not give You a kiss, like Judas, but like the thief I confess You: Remember me, Lord, in Your kingdom.`]],
};
