// Source: G. V. Shann, trans., Book of Needs of the Holy Orthodox Church
// (London: David Nutt, 1894), Project Gutenberg eBook #71513,
// https://www.gutenberg.org/ebooks/71513 (public domain). Translated from
// the Russian Trebnik.
//
// Prayers for the sick and healing: the Order of Holy Unction (Chapter XIII) in
// outline, and the Office of Communion of the Sick in urgent need (Chapter XIV).
// Only the opening, the blessing of the oil, the anointing prayer, the seventh
// priest's prayer with the Gospel laid on the head, and the dismissal are given;
// the canon, the six other epistle/gospel/prayer rounds and the psalmody are
// omitted. Epistle and Gospel are given in the source only as incipits and are
// kept as such. The source's cross-reference "Vide page 101" is dropped.
// Shann's wording is unchanged; only line breaks, _italic_ rubrics and the
// bracketed footnote numbers were removed/converted by script.
// NOT included: St Basil's prayer for the sick. Shann does not contain it and no
// other verifiable public-domain source was found for it.

export const healing = {
  id: 'healing',
  title: 'Prayers for the Sick and Healing',
  short: 'Healing and Holy Unction',
  sub: 'from Shann’s Book of Needs (1894)',
  units: [
    { id: 'unction-open', title: 'Holy Unction: The Beginning', t: 2, b: [
      ['r', `A table is prepared, and on this they place the holy gospel and a dish of wheat, and on the wheat an empty oil cruet, and round it in the wheat seven twigs wrapped with cotton wool for the anointing; and they give tapers to all the priests. And, all standing round the table vested in phelonia, the first of the priests taketh the censer with incense, and censeth the table upon which the oil is round about, and all the church, or the house, and the people; and, standing before the table, looking towards the east, he beginneth,`],
      ['p', `§Blessed be our^ God.... *And* Trisagion. O most holy Trinity.... Our Father.... For thine is the kingdom.... Lord, have mercy, *xii*. O come, let us worship.... *thrice*.`],
    ] },
    { id: 'unction-oil', title: 'Holy Unction: The Blessing of the Oil', t: 2, b: [
      ['r', `Then troparion, tone iv.`],
      ['p', `§Thou that alone^ art quick to help, O Christ, make manifest from on high a speedy visitation to thine ailing servant: deliver him from sicknesses and bitter pains, and raise him up, that, without ceasing, he may praise and glorify thee, through the God-bearing one’s entreaties, O thou sole lover of mankind.`],
      ['r', `And after these the deacon, or the first of the priests, saith this ectenia.`],
      ['p', `In peace let us pray to the Lord.`],
      ['p', `For the peace that is from above....`],
      ['p', `For the peace of the whole world....`],
      ['p', `For this holy temple, and for them that with faith....`],
      ['p', `That this oil may be blessed by the might, and operation, and descent of the Holy Ghost, let us pray to the Lord.`],
      ['p', `For the servant of God, *(name)*, and for his visitation by God, and for the coming upon him of the grace of the Holy Ghost, let us pray to the Lord.`],
      ['p', `For his deliverance and ours from every affliction, passion, and want.`],
      ['p', `Help us, save us, have mercy on us, and keep us, O God....`],
      ['p', `Commemorating our most holy, most pure....`],
      ['r', `Then the first of the priests saith the prayer of oil over the cruet.`],
      ['r', `Note. Be it known that in the great church they pour wine instead of water into the cruet of prayer-unction.`],
      ['i', `Let us pray to the Lord.`],
      ['i', `Lord, have mercy.`],
      ['p', `§O Lord^, who, through thy mercy and compassions, healest the infirmities of our souls and bodies; do thou thyself, O Master, sanctify this oil, that it may be to them that are anointed therewith for healing, and for the removal of every passion, of defilement of flesh and spirit, and of every ill, and that thereby may be glorified thy holy name, of the Father, and of the Son, and of the Holy Ghost, now and ever, and to ages of ages. Amen.`],
    ] },
    { id: 'unction-anoint', title: 'Holy Unction: The Prayer and the Anointing', t: 2, b: [
      ['r', `Priest, the prayer.`],
      ['p', `§O thou that art unbeginning^, eternal, and in the holy of holies, who didst send down thine only-begotten Son, who healeth every infirmity and every wound of our souls and bodies; do thou send down thy Holy Ghost, and sanctify this oil, and let it be unto thine anointed servant, *(name)*, for a perfect deliverance from his sins, and for the inheritance of the kingdom of heaven.`],
      ['r', `Be it known that some say this prayer only thus far, with the exclamation,`],
      ['p', `For it is thine to have mercy.....`],
      ['r', `But others say even unto the end,`],
      ['p', `§For thou art^ God great and wonderful, who keepest thy testament and thy mercy unto them that love thee, granting deliverance from sins through thy holy child, Jesus Christ, who regenerateth us from sin, enlighteneth the blind, setteth up them that are cast down, loveth the righteous, and is merciful to sinners, who hath called us out of darkness and the shadow of death, saying unto them that are in bonds, Come forth, and to them that are in darkness, Be ye unveiled. For he hath shined in our hearts the light of the knowledge of his countenance, in that for our sake he was made manifest upon earth, and dwelt among men; and to them that accepted thee gave he power to become the children of God; and hath bestowed upon us a sonship through the laver of regeneration, and made us to have no participation in the domination of the devil. For thou wast not pleased that we should be cleansed through blood, but hast given, through holy oil, an image of his cross, that we may be a flock of Christ, a royal priesthood, a holy nation, cleansing us by water, and sanctifying us by thy holy spirit. Do thou thyself, O Master Lord, give grace unto us in this thy service, as thou didst give unto Moses, thine accepted, and unto Samuel, thy beloved, and unto John, thine elect, and unto all who in every generation have been acceptable unto thee. And so make us to be ministers of thy new testament upon this oil, which thou hast made thine own through the precious blood of thy Christ, that, putting away worldly lusts, we may die unto sin and live unto righteousness, so that we may be led of the proposed oil to be invested in him with the anointing of sanctification. May this oil, O Lord, be an oil of gladness, an oil of sanctification, a royal investiture, a cuirass of power, an averting of every diabolical operation, an inviolable seal, a rejoicing of the heart, an eternal joy, that they that are anointed with this oil of regeneration may be terrible to adversaries, and may shine in the brightness of thy saints, having no spot or wrinkle; and may they attain unto thine eternal rest, and gain the prize of the calling from on high.`],
      ['p', `For it is thine to have mercy, and to save us, O our God, and to thee we ascribe glory, with thine only-begotten Son, and with thy most holy, and good, and life-creating Spirit, now and ever, and to ages of ages, Amen.`],
      ['r', `And after the prayer; the priest taketh a twig, and, dipping it in the holy oil, anointeth the sick person in the form of a cross, on the forehead, on the nostrils, on the cheeks, on the lips, on the breast, on the hands on both sides, saying this prayer.`],
      ['p', `§Holy Father^, physician of souls and bodies, who didst send thine only-begotten Son, our Lord Jesus Christ, who healeth every infirmity, and delivereth from death; do thou heal thy servant, *(name)*, from the bodily and spiritual weakness that presseth upon him, and quicken him by the grace of thy Christ; through the prayers of our most holy Lady, the God-bearing and ever-virgin Mary; through the intercession of the honourable, heavenly bodiless powers; through the power of the precious and life-effecting cross; of the honourable glorious prophet, Forerunner, and Baptist John; of the holy, glorious, and all-praised apostles; of the holy glorious, and excellently victorious martyrs; of our venerable and god-bearing fathers; of the holy and unmercenary physicians, Cosmas and Damian, Cyrus and John, Pantelimon and Hermolaus, Sampson and Diomed, Photius and Anicetas; of the holy and righteous god-progenitors, Joakim and Anna, and of all the Saints.`],
      ['p', `For thou art the fount of healing, O our God, and to thee we ascribe glory, with thine only-begotten Son, and with thy consubstantial Spirit, now and ever, and to ages of ages. Amen.`],
    ] },
    { id: 'unction-end', title: 'Holy Unction: The Seventh Priest, the Laying on of the Gospel, and the Dismissal', t: 2, b: [
      ['p', `§O Master^, Lord our God, physician of souls and bodies, who restorest from long-continued sufferings, healest every sickness and every wound among the people, willest that all men should be saved and come to a knowledge of the truth, and desirest not the death of a sinner, but that he should return and live. For, thou, Lord, in the old testament didst appoint repentance unto sinners, to David, and to the Ninevites, and to them that were before these; but during the course of thine incarnate dispensation, didst not call the righteous but sinners to repentance, even accepting the publican, the harlot, the thief, and the blaspheming persecutor, the great Paul, through repentance. Thou, through repentance, didst accept Peter, the leader and thine apostle, who denied thee thrice, and didst make promise unto him, saying, Thou art Peter, and upon this rock will I build my church, and the gates of hades shall not prevail against it, and I will give to thee the keys of the kingdom of heaven. Wherefore we also, O good one and the lover of mankind, being bold according to thine undeceiving promises, pray unto thee, and supplicate at this hour. Hearken unto our prayer and accept it as incense offered unto thee, and visit thy servant, *(name)*, and if he have sinned by word, or deed, or intention, or in the night, or in the day, if he be under the curse of a priest, or be fallen under his own curse, or be embittered by a curse, and have forsworn himself, we supplicate thee, and to thee we pray, Pardon, forgive, and loosen him, O God, overlooking his transgressions, and the sins which in knowledge and in ignorance have been done by him. And in whatsoever he have transgressed thy commandments, or have sinned, because he beareth flesh and liveth in the world, or because of the operation of the devil, do thou thyself, as the good and man-loving God, loosen him; for there is no man that liveth and sinneth not: thou only art without sin, thy righteousness is an everlasting righteousness, and thy word is the truth. For thou didst not form man for destruction, but for the keeping of thy commandments, and for the inheritance of life incorruptible, and to thee we ascribe glory, with the Father, and with the Holy Ghost, now and ever, and to ages of ages. Amen.`],
      ['r', `And after the prayer the seventh priest taketh a seventh twig, and, dipping it in the holy oil, anointeth the sick person, saying the prayer,`],
      ['p', `Holy Father, physician of souls and bodies....`],
      ['r', `And after this, the sick person that receiveth the sacred unction, if he be able, cometh himself into the midst of the priests, or, held by his own people, standeth, or sitteth. And if he be not able, the priests themselves stand around him lying on the bed. And the president, taking the holy gospel and opening it, layeth the text upon the head of the sick person, the book being held by all the priests. And he that is the leader doth not lay on his hand, but he saith this prayer with a loud voice.`],
      ['p', `§O Holy King^, O loving-kind and most merciful Lord Jesus Christ, Son and Word of the living God, who desirest not the death of a sinner, but that he should return and live; I lay not my sinful hand upon the head of him that cometh to thee in sins, and beseecheth of thee through us remission of sins, but thy strong and mighty hand which is in this holy gospel which my fellow-ministers hold upon the head of thy servant, *(name)*, and I pray with them and entreat thy merciful love to man, which remembereth not evil, O God, our Saviour, who, through thy prophet Nathan, didst grant remission of his iniquities unto the repentant David, and didst accept the prayer of repentance of Manasse; and do thou thyself, in thy wonted love to man, accept thy servant, *(name)*, who bewaileth on account of his own offences, and overlook all his iniquities. For thou art our God, who hast bidden to forgive until seventy times seven them that have fallen into sins; for as is thy greatness, so also is thy mercy, and to thee is due every glory, honour, and worship, now and ever, and to ages of ages. Amen.`],
      ['r', `And taking the gospel from the head of the sick person, they present it to him to kiss.`],
      ['p', `*And the deacon.* Have mercy upon us, O God....`],
      ['p', `Furthermore let us pray for mercy, life....`],
      ['p', `And that to him may be remitted....`],
      ['r', `Exclamation.`],
      ['p', `For a merciful and man-loving....`],
      ['r', `Then they sing, Glory, idiomelon, tone iv.`],
      ['p', `§Having a fountain of remedies^, O holy unmercenary ones, ye bestow healings unto all that are in need, as being counted worthy of mighty gifts from the ever-flowing fountain of our Saviour. For the Lord hath said unto you, as unto co-emulators of the apostles, Behold, I have given unto you power over unclean spirits, so as to cast them out, and to heal every sickness and every wound. Therefore in his commandments having virtuously liv’d, freely ye receiv’d, freely ye bestow, healing the sufferings of our souls and bodies.`],
      ['r', `Both now, tone the same.`],
      ['p', `§Attend unto the^ supplications of thy servants, thou altogether undefiled one, quelling the uprisings of evils against us, and releasing us from every affliction; for thee we have alone a sure and certain confirmation, and we have gain’d thy mediation that we may not be put to shame, O Queen, who call upon thee. Be instant in supplication for them that faithfully exclaim to thee, Hail, Queen, thou aid of all, the joy and safeguard, and salvation of our souls.`],
      ['p', `*Glory. Both now.* Lord, have mercy, *thrice*. Bless.`],
      ['r', `And the dismissal.`],
      ['p', `§Christ our true God^, through the prayers of his most pure Mother, through the power of the honourable and life-effecting cross, of the holy, glorious, and all-praised James, apostle and first highpriest of Jerusalem, the brother of God, and of all the Saints, save us and have mercy upon us, as being good and the lover of mankind.`],
      ['r', `And he that receiveth the prayer oil maketh reverence, saying,`],
      ['p', `Bless me, holy fathers, and forgive me, a sinner.`],
      ['r', `Thrice.`],
      ['r', `And, having received from them blessing and forgiveness, he departeth, thanking God.`],
    ] },
    { id: 'sick-communion', title: 'Communion of a Sick Person in Urgent Need', t: 2, b: [
      ['r', `The priest taketh a particle of the holy mysteries, and placeth it in a chalice, and poureth thereunto a little wine, as much at may be sufficient for the sick person to receive it.`],
      ['p', `*And he beginneth*, Blessed be our God, always, now.... *Then*, Trisagion. *After* Our Father.... Lord, have mercy, *xii*. O come, let us worship.... *thrice*. I believe in one God.... *all to the end*.`],
      ['r', `Then he saith,`],
      ['p', `§Of thy mysterious supper^, Son of God, me a communicant accept to-day; for I thy mystery to thy foes will not betray, nor give to thee a kiss as Judas did; but, as the thief, I will confess thee: Lord, in thy kingdom O remember me.`],
      ['r', `Glory.`],
      ['p', `§O heavenly king^, O comforter, Spirit of truth who art everywhere and fillest all, treasury of blessings and giver of life; come and abide in us, and cleanse us from all stain, and save our souls, O blessed one.`],
      ['r', `Both now. Theotokion.`],
      ['p', `§God-bearing Virgin^, we have understood the God made flesh from thee, whom do thou pray to save our souls.`],
      ['p', `Lord, have mercy, *xl*.`],
      ['r', `Then this prayer.`],
      ['p', `§Master^, Lord Jesus Christ, our Saviour, who alone hast power to forgive sins, as the good and man-loving God, do thou overlook all the iniquities, in knowledge and in ignorance, of thy servant, *(name)*, and count him worthy to partake, without condemnation, of thy most pure mysteries, not to torment, nor to the increase of sins, but to the cleansing of soul and body, and as an earnest of thy kingdom; for thou art his assistance, and firm wall, and bulwark against the adversary, and the cleansing of his iniquities. For thou art a merciful and man-loving God, and to thee we ascribe glory, to the Father, and to the Son, and to the Holy Ghost.`],
      ['r', `Second prayer.`],
      ['p', `§Lord^, I know that I am not worthy that thou shouldest enter under my roof, into the house of my soul; for it is all deserted and in ruins, and thou hast not in me a fitting place where to lay thy head; but since thou wishest to abide with me, trusting in thy compassions, I come unto thee. Bid the doors of mine unworthy lips to open, that I may be satisfied with thee alone; enter into me, and cleanse me from every bodily and spiritual defilement; be thou my helper and defender, and count me worthy to stand at thy right hand, through the prayers and supplications of our most pure Lady, the God-bearing and Ever-virgin Mary, and of all the Saints, who from ages have been acceptable unto thee; for blessed art thou to ages. Amen.`],
      ['r', `Third prayer.`],
      ['p', `§The Lord God^ most merciful have compassion upon thee. The Lord Jesus Christ bestow upon thee every good desire. The Lord Almighty deliver thee from every calamity. The Lord teach thee. The Lord give thee understanding. The Lord help thee. The Lord save thee. The Lord protect thee. The Lord keep thee. The Lord cleanse thee. The Lord fill thee with spiritual joy. The Lord be the defender of thy soul and body. The Lord, as the merciful and good lover of mankind, bestow upon thee forgiveness of sins. The Lord God Jesus Christ have mercy upon thee in the day of judgment, and bless thee all the days of thy life. For to him is due all glory, honour, and worship, with his unbeginning Father, and with his most holy, good, and life-creating Spirit, now and ever, and to ages of ages. Amen.`],
      ['r', `And if the sick person shall have been previously confessed, let him straightway communicate of the holy mysteries. But if not, the priest biddeth them that are there present to retire for a short time, and he interrogateth him concerning offences diverse and of many kinds, being careful that nothing shall be concealed, or unconfessed because of shame. And then, after the confession, the priest saith this prayer.`],
      ['p', `§O Lord our God^, who didst forgive sins unto Peter and unto the harlot through their tears, and didst justify the publican who acknowledged his iniquities; do thou accept the confession of thy servant, *(name)*, and that wherein he hath sinned against thee, his voluntary and involuntary sins, by word, or deed, or intention, as being good, do thou overlook. For thou alone hast power to forgive sins, for thou art God merciful and compassionate, and to thee we ascribe glory, to the Father, and to the Son, and to the Holy Ghost, now and ever, and to ages of ages. Amen.`],
    ] },
  ],
};
