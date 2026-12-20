// Paschal (Easter) hymns, the Paschal Canon, the Hours at Easter and the
// Catechetical Address of St. John Chrysostom.
//
// Source: Isabel Florence Hapgood, Service Book of the Holy Orthodox-Catholic
// Apostolic (Greco-Russian) Church (Boston and New York: Houghton, Mifflin and
// Company, 1906), "Easter", pp. 225-237 (Matins, Canon, Catechetical Address)
// and "The Hours at Easter", pp. 237-238. Public domain (published 1906,
// translator d. 1928). OCR used: https://archive.org/details/cu31924029363128
// (Cornell copy; also on HathiTrust).
//
// Hapgood's Thee/Thou/-eth wording is kept; OCR errors are corrected. Hapgood
// gives the Canon without Canticle II, and with only the irmos and hymns of each
// canticle (litanies, exclamations and priest's directions are left out; the
// repeated irmos and "Christ is risen" refrains are marked briefly in italic).
// Unit titles are my own labels. Seasonal: Pascha through Bright Week; the Hours
// at Easter replace the usual Hours until Saturday of Bright Week.

const risen = `Christ is risen from the dead, trampling down Death by death, and upon those in the tomb bestowing life.`;

export const pascha = {
  id: 'pascha-hymns',
  title: 'Paschal Hymns, Canon and Hours',
  short: 'Paschal Hymns and Canon',
  sub: 'from Hapgood’s Service Book (1906)',
  units: [
    { id: 'troparion', title: 'The Paschal Troparion', t: 2, b: [
      ['r', `Sung thrice`],
      ['p', `§Christ is risen^ from the dead, trampling down Death by death, and upon those in the tomb bestowing life.`],
      ['r', `Verses, with the Troparion after each`],
      ['i', `Let God arise, and let his enemies be scattered, and let them also that hate him flee before him.`],
      ['i', `Like as the smoke vanisheth, so shall they vanish, and like as wax melteth at the fire.`],
      ['i', `So let the ungodly perish at the presence of God, but let the righteous rejoice.`],
      ['i', `This is the day which the Lord hath made: we will rejoice and be glad in it.`],
      ['i', `Glory to the Father, and to the Son, and to the Holy Spirit. Now, and ever, and unto ages of ages. Amen.`],
      ['p', risen],
    ] },
    { id: 'angels', title: 'The Hymn of the Procession', t: 2, b: [
      ['p', `§The Angels in heaven^, O Christ our Saviour, sing thy Resurrection. And do thou enable us on earth to glorify thee with a pure heart.`],
    ] },
    { id: 'beheld', title: 'Having Beheld the Resurrection of Christ', t: 2, b: [
      ['p', `§In that we have beheld^ the Resurrection of Christ, let us bow down before our holy Lord Jesus, the only sinless One. Thy Cross do we adore, O Christ, and thy holy Resurrection we laud and glorify. For thou art our God, and we know none other beside thee, we call upon thy Name. O come, all ye faithful, let us adore Christ's holy Resurrection: for lo, through the Cross is joy come into all the world. Ever blessing the Lord, let us sing his Resurrection. For in that he endured the Cross, he hath destroyed Death by death.`],
    ] },
    { id: 'kontakion', title: 'The Paschal Kontakion', t: 2, b: [
      ['p', `§Though thou didst descend^ into the grave, O Deathless One, yet didst thou annihilate the power of Hell, and didst rise again as conqueror, O Christ our God, announcing unto the Myrrh-bearing Women: Rejoice! and giving peace unto thine Apostles, and bestowing Resurrection upon the fallen.`],
      ['r', `The Ikos`],
      ['p', `The Myrrh-bearing Women forestalled the dawn, ere the rising of the sun, seeking, as it were day, the Sun which had once set in the tomb, and crying one to another: O friends! Come, let us anoint with sweet-smelling spices the life-bringing and buried body of him who raiseth again in the flesh fallen Adam, which lieth in the grave. Let us go, let us seek, like the Wise Men, and let us fall down in worship before him, and bring unto him an offering of myrrh; not unto him in swaddling-clothes, but in his winding-sheet. And let us weep and cry aloud: Arise, O Master, who givest Resurrection unto the fallen!`],
    ] },
    { id: 'canon', title: 'The Paschal Canon', sub: 'by St. John of Damascus', t: 2, b: [
      ['r', `Canticle I, Tone 1`],
      ['p', `§The Day of Resurrection^! Let us be illumined, O ye people! The Passover, the Passover of the Lord! From death unto life, and from earth unto heaven hath Christ our God brought us over, singing a song of victory!`],
      ['i', `Christ is risen from the dead!`],
      ['p', `Let us purify our senses and we shall behold Christ, radiant with the light ineffable of the Resurrection, and shall hear him say, in accents clear: Rejoice! as we sing the song of victory.`],
      ['i', `Christ is risen from the dead!`],
      ['p', `For meet is it that the heavens should rejoice, and that the earth should be glad, and that the whole world, both visible and invisible, should keep the Feast. For Christ is risen, the everlasting joy!`],

      ['r', `Canticle III`],
      ['p', `O come, let us quaff a beverage new, not from a barren rock miraculously called forth; but the Fountain of Immortality springing from the tomb of Christ: on whom also we are founded.`],
      ['i', `Christ is risen from the dead!`],
      ['p', `Now are all things filled with light; heaven, and earth, and the places under the earth. All Creation doth celebrate the Resurrection of Christ, on whom also it is founded.`],
      ['p', `Yesterday, O Christ, was I buried with thee, and to-day I rise again with thy rising. Yesterday was I crucified with thee: Do thou thyself glorify me, O Saviour, in thy kingdom.`],
      ['r', `Ipakoi, Tone 3`],
      ['p', `When they who with the Marys came, forestalling the dawn, and found the stone rolled away from the sepulchre, they heard from the Angel: Why seek ye among the dead, as he were mortal, him who abideth in everlasting light? Behold the grave-clothes. Go quickly, and proclaim to the world that the Lord is risen, and hath slain Death. For he is the Son of God who saveth mankind.`],

      ['r', `Canticle IV`],
      ['p', `May Habakkuk, divinely speaking, now stand with us in watch divine, and show the radiant Angel crying clearly: To-day is salvation come into the world: For Christ is risen, in that he is almighty.`],
      ['i', `Christ is risen from the dead!`],
      ['p', `Christ revealed himself as of the male sex when he opened the Virgin's womb, and as mortal was called the Lamb. Without blemish, also, is our Passover, in that he tasted not corruption; and as very God perfect was proclaimed.`],
      ['p', `Christ, the blessed Crown, like unto a yearling Lamb, of his own good will did sacrifice himself for all, a Passover of purification: and from the grave did he, the glorious Sun of Righteousness, shine forth again upon us.`],
      ['p', `David, the ancestor of our God, danced with leaping before the symbolical Ark of the Covenant. Let us also, the holy people of God, beholding the fulfilment of the symbol, rejoice in godly wise: For Christ is risen, in that he is almighty.`],

      ['r', `Canticle V`],
      ['p', `Right early let us wake, and unto the Lord bring a song instead of myrrh, and we shall behold Christ, the Sun of Righteousness, who lighteth the life of all mankind.`],
      ['i', `Christ is risen from the dead!`],
      ['p', `When they who were led captive in the bonds of Hell beheld thy loving-kindness infinite, O Christ, they hastened to the light with joyful feet, exalting the Passover Everlasting.`],
      ['p', `Bearing lights, let us go forth to meet Christ, who cometh forth from the grave like a bridegroom. And with the hierarchy of Angels who love and praise, let us celebrate the ransoming Passover of God.`],

      ['r', `Canticle VI`],
      ['p', `Thou didst descend into the nethermost parts of the earth, O Christ, and didst shatter the bonds eternal which held the prisoners in captivity: and after three days thou didst rise again from the grave, like Jonah from the whale.`],
      ['i', `Christ is risen from the dead!`],
      ['p', `O Christ, who didst not break the Virgin's gate by thy birth, thou didst rise again from the dead, having kept intact the seals; and thou hast opened unto us the gates of Paradise.`],
      ['p', `O my Saviour, the sacrifice living and unslain, which, inasmuch as thou art God could not be slain! When thou, of thine own will, hadst offered up thyself unto the Father, thou didst raise up with thee also, in that thou thyself didst rise from the grave, Adam, the father of our race.`],

      ['r', `Canticle VII`],
      ['p', `He who delivered the Holy Children from the fiery furnace, when he was made man did suffer like unto a mortal; and through his Passion he doth clothe the mortal in the dignity of immortality, he, the only God of our fathers, blessed and exceedingly glorified.`],
      ['i', `Christ is risen from the dead!`],
      ['p', `The godly-wise women followed after thee in haste with sweet-smelling spices. But him whom they sought with tears as dead, they joyfully adored as the living God, and announced unto thy disciples, O Christ, the glad tidings of the mystical Passover.`],
      ['p', `We celebrate the death of Death, the annihilation of Hell, the beginning of a life new and everlasting. And in ecstasy we sing praises unto the author thereof, the only God of our fathers, blessed and exceeding glorious.`],
      ['p', `For holy, in very truth, and worthy of all solemn triumph, is this redeeming and radiantly effulgent night, the harbinger of the bright-beaming Day of the Resurrection, on which the Light Eternal that hath no bounds shone forth in the flesh from the grave for all mankind.`],

      ['r', `Canticle VIII`],
      ['p', `This is the chosen and holy Day, like unto no other, the King and Lord of Sabbaths, the Feast of Feasts, and the Triumph of Triumphs: Wherein let us bless Christ forevermore!`],
      ['i', `Christ is risen from the dead!`],
      ['p', `O come, on this auspicious day of the Resurrection, let us partake of the fruit from the new vine of divine gladness, of the kingdom of Christ, in song magnifying him as God forevermore.`],
      ['p', `Cast thine eyes about thee, O Zion, and behold! For lo! from the West and from the North, and from the Sea and from the East, as to a light by God illumined, have thy children assembled unto thee, blessing Christ forevermore.`],
      ['i', `O most Holy Trinity, our God, glory to thee!`],
      ['p', `O Father Almighty, the Word and the Spirit, one Essence in Three Persons, exceeding high and most divine! Into thee have we been baptized, and thee will we bless unto all the ages.`],

      ['r', `Canticle IX`],
      ['i', `My soul doth magnify the Life-giver, who rose again from the grave on the third day.`],
      ['p', `Shine, shine, O New Jerusalem! for the glory of the Lord is risen upon thee. Keep high holiday now and be glad, O Zion! And rejoice thou, O pure Birth-giver of God, in the rising again of him whom thou didst bear!`],
      ['i', `My soul doth magnify him who, of his own good will, suffered and was buried, and rose again on the third day.`],
      ['i', `Christ the New Passover, the living Sacrifice, the Lamb of God, taketh away the sins of the world.`],
      ['p', `O how divine! O how loving-kind! O how most sweet is thy word, O Christ! For thou hast faithfully promised to be with us, even unto the end of the world. Having, therefore, this firm foundation of hope, we faithful do rejoice. (Twice.)`],
      ['i', `The Angel cried unto her who is full of grace: Hail, O Pure Virgin! And again, I say: Hail! Thy Son is risen from his three days' sojourn in the grave, and hath raised up the dead: Rejoice, O ye people!`],
      ['i', `In that thou thyself didst sleep in death, thou hast raised up again the dead of all the ages, roaring royally, like unto the Lion of Judah.`],
      ['i', `Mary Magdalen ran to the sepulchre, and when she beheld Christ, she questioned him, as he had been the gardener.`],
      ['p', `O Christ, the Passover great and most holy! O Wisdom, Word and Power of God! Grant that we may more perfectly partake of thee in the day which knoweth no night of thy kingdom.`],
      ['i', `The Angel, dazzling the Women, cried: Desist from tears, for Christ is risen.`],
      ['i', `Christ is risen, trampling down Death and raising again the dead: Rejoice, O ye people!`],
      ['i', `To-day doth every creature rejoice and shout for joy. For Christ is risen, and Hell is led in captivity.`],
      ['i', `To-day hath the Lord led Hell in captivity, raising up the prisoners which from eternity it had held in bitter bondage.`],
      ['i', `My soul doth magnify the majesty of the Godhead, of Three Persons and undivided.`],
      ['i', `Rejoice, O Virgin! Rejoice, O Blessed One! Rejoice, O greatly glorified One! For thy Son is risen from his three days' sojourn in the grave.`],
      ['r', `Exapostilarion`],
      ['p', `After that thou hadst fallen asleep, as thou wert mortal, O King and Lord, thou didst rise again on the third day, and didst raise up Adam from corruption, and abolish Death: O Passover of incorruption! O Salvation of the world! (Thrice.)`],
    ] },
    { id: 'praises', title: 'The Praises and Paschal Stichera', t: 2, b: [
      ['p', `§Let everything that hath breath^ praise the Lord. O praise the Lord of heaven: praise him in the height. To thee, O God, is due our song. (Tone 1.)`],
      ['i', `Praise him in his noble acts: praise him according to his excellent greatness.`],
      ['p', `We sing thy redeeming Passion, O Christ, and glorify thy Resurrection.`],
      ['i', `Praise him in the sound of the trumpet: praise him upon the lute and harp.`],
      ['p', `O thou who didst endure the Cross, and abolish Death, and didst rise again from the dead, give peace to our life, O Lord: For thou alone art almighty.`],
      ['i', `Praise him in the cymbals and dances, praise him upon the strings and lute.`],
      ['p', `O thou who didst despoil Hell, and raise man again from the dead by thy Resurrection, O Christ, grant that with a pure heart we may hymn and glorify thee.`],
      ['i', `O praise him upon the well-tuned cymbals: praise him upon the loud cymbals.`],
      ['p', `Lauding thy condescension divine, we sing thy praises, O Christ! For thou wast born of a Virgin, yet didst thou remain unseparated from the Father. Thou didst suffer as a man, and of thine own good pleasure didst thou endure the Cross; and thou didst rise again from the tomb, as thou hadst come forth from a lordly chamber, that thou mightest save the world: O Lord, glory to thee!`],
      ['r', `The Easter Stichera, Tone 5`],
      ['i', `Let God arise, and let his enemies be scattered.`],
      ['p', `To-day is the holy Passover revealed unto us: the Passover new and holy: the Passover mystical, the Passover all-august, Christ, the Passover and the Atonement. The spotless Passover, the great Passover, the Passover of the faithful, the Passover which openeth unto us the gates of Paradise; the Passover which sanctifieth all the faithful.`],
      ['i', `Like as the smoke vanisheth, so shalt thou drive them away.`],
      ['p', `O come from the vision, ye Women, heralds of good tidings, and say ye unto Zion: Receive from us the glad tidings of joy of the Resurrection of Christ. Adorn thyself! Leap for joy and rejoice, O Jerusalem, in that thou beholdest Christ the King, like a Bridegroom come forth from the grave.`],
      ['i', `Let the ungodly perish at the presence of God. But let the righteous rejoice.`],
      ['p', `When the Myrrh-bearing Women stood, very early in the morning, before the sepulchre of the Life-giver, they found an Angel sitting upon the stone. And he proclaimed unto them, saying: Why seek ye the living among the dead? Why mourn ye the Incorruptible amid corruption? Go, proclaim the glad tidings to his disciples.`],
      ['i', `This is the day which the Lord hath made: we will rejoice and be glad in it.`],
      ['p', `The Passover joyful, the Passover, the Passover of the Lord, the Passover all-majestic hath shone forth upon us! The Passover! With joy let us embrace one another! O Passover, release from sorrow! For to-day from the tomb, as from a chamber of repose, hath Christ shone forth, and hath filled the Women with joy, saying: Proclaim the glad tidings to the Apostles.`],
      ['i', `Glory to the Father, and to the Son, and to the Holy Spirit, now, and ever, and unto ages of ages. Amen.`],
      ['p', `The Day of Resurrection! Let us be illumined with the solemn Feast! Let us embrace one another. Let us say: Brethren! And because of the Resurrection let us forgive all things to those who hate us, and in this wise exclaim:`],
      ['p', risen],
      ['r', `Sung many times while the people exchange the Paschal greeting: “Christ is risen!” “He is risen indeed!”`],
    ] },
    { id: 'address', title: 'The Catechetical Address of St. John Chrysostom', sub: 'read at Paschal Matins', t: 2, b: [
      ['p', `§If any man be devout^ and loveth God, let him enjoy this fair and radiant triumphal feast. If any man be a wise servant, let him rejoicing enter into the joy of his Lord. If any have laboured long in fasting, let him now receive his recompense. If any have wrought from the first hour, let him to-day receive his just reward. If any have arrived at the sixth hour, let him have no misgivings; because he shall in nowise suffer therefor. If any have delayed until the ninth hour, let him draw near, fearing nothing. If any have tarried even until the eleventh hour let him, also, be not alarmed at his tardiness; for the Lord, who is jealous of his honour, will accept the last even as the first; he giveth rest unto him who cometh at the eleventh hour, even as unto him who hath wrought from the first hour. And he showeth mercy upon the last, and careth for the first; and to the one he giveth, and upon the other he bestoweth gifts. And he both accepteth the deeds, and welcometh the intention, and honoureth the acts and praiseth the offering. Wherefore, enter ye all into the joy of your Lord; and receive ye your reward, both the first, and likewise the second. Ye rich and poor together, hold ye high festival. Ye sober and ye heedless, honour ye the day. Rejoice to-day, both ye who have fasted and ye who have disregarded the fast. The table is full-laden; feast ye all sumptuously. The calf is ample; let no one go hungry away. Enjoy ye all the feast of faith: Receive ye all the riches of loving-kindness. Let no one bewail his poverty, for the universal kingdom hath been revealed. Let no one weep for his iniquities, for pardon hath shone forth from the grave. Let no one fear death, for the Saviour's death hath set us free. Inasmuch as he was held captive of it, he hath annihilated it. By descending into Hell, he made Hell captive. He angered it when it tasted of his flesh. And Isaiah, foretelling this, did cry: Hell, said he, was angered, when it encountered thee in the lower regions. It was angered, for it was abolished. It was angered, for it was mocked. It was angered, for it was slain. It was angered, for it was fettered in chains. It took a body, and met God face to face. It took earth, and encountered Heaven. It took that which was visible, and fell upon the invisible. O Death, where is thy sting? O Hell, where is thy victory? Christ is risen, and thou art overthrown. Christ is risen, and the demons are fallen. Christ is risen, and the Angels rejoice. Christ is risen, and life reigneth. Christ is risen, and not one dead remaineth in the grave. For Christ, being risen from the dead, is become the first-fruits of those who have fallen asleep. To him be glory and dominion unto ages of ages. Amen.`],
    ] },
    { id: 'dismissal', title: 'Paschal Benediction and Closing Hymn', t: 2, b: [
      ['p', `§May Christ who is risen^ from the dead, trampling down Death by death, and upon those in the tomb bestowing life, our true God, through the prayers of his most pure Mother, and of all the Saints, have mercy upon us and bless us, forasmuch as he is good and loveth mankind.`],
      ['r', `Then, elevating the cross, the priest says thrice “Christ is risen!” and the people reply thrice “He is risen indeed!” The closing hymn is sung:`],
      ['p', `Christ is risen from the dead, trampling down Death by death, and upon those in the tomb bestowing life. And unto us hath he given life eternal. Wherefore, let us adore his Resurrection on the third day.`],
    ] },
    { id: 'hours', title: 'The Hours at Easter', sub: 'read in place of the usual Hours until Saturday of Bright Week', t: 2, b: [
      ['r', `Priest`],
      ['p', `§Blessed is our God^ always, now, and ever, and unto ages of ages. Amen.`],
      ['r', `Thrice`],
      ['p', risen],
      ['r', `Thrice`],
      ['p', `In that we have beheld the Resurrection of Christ, let us bow down before our holy Lord Jesus, the only sinless One. Thy Cross do we adore, O Christ, and thy holy Resurrection we laud and glorify. For thou art our God, and we know none other beside thee, we call upon thy Name. O come, all ye faithful, let us adore Christ's holy Resurrection: for lo, through the Cross is joy come into all the world. Ever blessing the Lord, let us sing his Resurrection. For in that he endured the Cross, he hath destroyed Death by death.`],
      ['r', `Ipakoi`],
      ['p', `When they who came with the Marys came, forestalling the dawn, and found the stone rolled away from the sepulchre, they heard from the Angel: Why seek ye among the dead, as he were mortal, him who abideth in everlasting light? Behold the grave-clothes. Go quickly, and proclaim to the world that the Lord is risen, and hath slain Death. For he is the Son of God who saveth mankind.`],
      ['r', `Kontakion`],
      ['p', `Though thou didst descend into the grave, O Deathless One, yet didst thou annihilate the power of Hell, and didst rise again as conqueror, O Christ our God, announcing unto the Myrrh-bearing Women: Rejoice! and giving grace unto thine Apostles, and bestowing Resurrection upon the fallen.`],
      ['r', `The Troparia`],
      ['p', `In the Grave with the body, but in Hell with the soul, in that thou art God; in Paradise with the thief, and on the throne with the Father and the Spirit, wast thou, O Christ, filling all things, in that thou art infinite.`],
      ['i', `Glory to the Father, and to the Son, and to the Holy Spirit.`],
      ['p', `As life-bearing, as of a truth than Paradise more fair, and than every royal palace more bright hath been revealed thy tomb, the source of our Resurrection, O Christ.`],
      ['i', `Now, and ever, and unto ages of ages. Amen.`],
      ['r', `Hymn to the Birth-giver of God`],
      ['p', `Hail, O thou hallowed, divine abode of the Most High! For through thee, O Birth-giver of God, was joy given unto those who cry aloud to thee: Blessed art thou among women, O Lady all-undefiled!`],
      ['r', `Lord, have mercy (forty times). Glory … now, and ever, …`],
      ['p', `More honourable than the Cherubim, and beyond compare more glorious than the Seraphim, thou who without defilement barest God the Word, true Birth-giver of God, we magnify thee.`],
      ['r', `Priest`],
      ['p', `Through the prayers of our holy fathers, O Lord Jesus Christ our God, have mercy upon us.`],
      ['r', `Choir: Amen. “Christ is risen …” (thrice). Glory … now, and ever, … Lord, have mercy (thrice). Bless. And the Benediction:`],
      ['p', `May Christ who is risen from the dead, trampling down Death by death, and upon those in the tomb bestowing life, our true God, through the prayers of his most pure Mother, and of all the Saints, have mercy upon us, and bless us, forasmuch as he is good and loveth mankind.`],
      ['r', `The Third, Sixth and Ninth Hours, and Compline, are read in the same way.`],
    ] },
  ],
};
