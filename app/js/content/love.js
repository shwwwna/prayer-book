// A Service for the Increase of Love and the Uprooting of Hatred and All
// Animosity, from the Book of Needs, as posted at
// https://silouanthompson.net/2020/06/service-for-increase-of-love/ (June 2, 2020).
// Not from The Ancient Faith Prayer Book, so it has no page number.
//
// The post's wording and Thee/Thy forms are kept. Two typing errors are
// corrected: "bum out" → "burn out" (Great Litany) and "Wither I go" →
// "Whither I go" (Gospel). The group "At Communion" is added so the
// Communion Hymn does not sit under "After the Gospel".

const group = (title) => ({ group: title });

export const love = {
  id: 'love',
  title: 'A Service for the Increase of Love and the Uprooting of Hatred and All Animosity',
  short: 'For the Increase of Love',
  sub: 'from the Book of Needs',
  units: [
    group('At the Proskomedia'),
    { id: 'proskomedia', title: 'Prayer at the Proskomedia', t: 2, b: [
      ['p', `§O Lord Jesus Christ^, our God, Who gavest a new commandment to Thy disciples, that they should love one another: Accept this offering for the remission of all the sins of Thy right-believing servants. And by Thy Holy Spirit renew love for Thy goodness and for neighbor, which has waxed cold in us. Do Thou establish this with strength in our hearts, that, fulfilling Thy commandments, we seek not on earth our own ends, but that which is to Thy glory, the building up of our neighbor, and for salvation.`],
    ] },

    group('At the Beginning of the Divine Liturgy'),
    { id: 'great-litany', title: 'Petitions at the Great Litany', t: 2, b: [
      ['r', `At the Great Litany, after the petition “For travelers by land, by sea, and by air …”, the following are added:`],
      ['p', `§That we may be cleansed^ of our sins and transgressions which have dried up in us love for Him and for our neighbor, and that it may be established by the power, action and grace of His Most-holy Spirit, and rooted in all our hearts, earnestly let us pray to the Lord.`],
      ['p', `That there may be planted and rooted in us by the grace of His Most-holy Spirit the new commandment of His New Testament: that we love one another, and not merely satisfy ourselves, but rather always strive for His glory and the building-up of our neighbor, let us pray to the Lord.`],
      ['p', `That there may be uprooted in us hatred, envy and jealousy and all other passions which destroy brotherly love, and that there may be planted unfeigned love, fervently let us pray to the Lord.`],
      ['p', `That there may be kindled in us the fervent love of God and our neighbor by the grace of His Most-holy Spirit, and thus burn out to the very roots the passions of all our souls and bodies, let us pray to the Lord.`],
      ['p', `That there may be uprooted in us the passions of self-love, and rooted instead the virtue of brotherly love by the power of His Most-holy Spirit, with broken and contrite hearts let us pray to the Lord.`],
      ['p', `That we may not love the world and that which is in the world, but rather have true love for God and His glory, and that we may love that which is profitable and for the salvation of our neighbor, so that we may ever gaze on the good things prepared in heaven, and that we may seek these with all our souls, let us pray to the Lord.`],
      ['p', `That truly we may love, not just our friends and brothers, but also our enemies, and do that which is good to those who hate us, with the power, action and grace of His Most-holy Spirit moving us, let us pray to the Lord.`],
      ['p', `That we may examine ourselves, condemn ourselves, and ever looking upon our own transgressions, humble ourselves before God and before everyone, never judging our brother, but loving him as our very self, by the power, action and grace of His Most-holy Spirit, let us pray to the Lord.`],
      ['p', `That we may imitate the burning love of the Christians in ancient times for God and neighbor, and that we may be their heirs and successors, not only in image, but in true action, by the power, action and grace of the Most-holy Spirit, let us pray to the Lord.`],
      ['p', `That He may keep us immovable in the True Faith, in peace and the unity of burning love, increasing in all virtues, and preserve us unharmed from all soul-corrupting passions, by the power, action and grace of the Most-holy Spirit, let us pray to the Lord.`],
    ] },

    group('After the Entrance'),
    { b: [['r', `These are sung to established order together with the appointed Troparia and Kontakia.`]] },
    { id: 'troparion', title: 'Troparion, Tone 4', t: 2, b: [
      ['p', `Thou didst bind Thine Apostles in the bonds of love, O Christ, and hast firmly bound us, Thy faithful servants, to Thyself, that we may fulfil Thy commandments and have unfeigned love for one another, through the prayers of the Theotokos, O Only Lover of Mankind.`],
    ] },
    { id: 'kontakion', title: 'Kontakion, Tone 5', t: 2, b: [
      ['p', `Kindle our hearts with the flames of love for Thee, O Christ God, that being inflamed by this, in heart, mind and soul, we may love Thee with all our strength, and our neighbor as ourselves, and that keeping Thy commandments, we may glorify Thee the Giver of all good.`],
    ] },
    { id: 'prokeimenon', title: 'Prokeimenon, Tone 7', t: 2, b: [
      ['p', `I will love Thee, O Lord, my Strength; the Lord is my Foundation. (Ps. 17:2–3)`],
      ['i', `℣. My God is my Helper, and I will hope in Him. (Ps. 17:3)`],
    ] },
    { id: 'epistle', title: 'A Reading from the First Catholic Epistle of John', t: 2, b: [
      ['r', `§72 & 73 (1 John 3:10–24)`],
      ['p', `§Beloved^, whosoever does not righteousness is not of God, neither is he that loves not his brother. For this is the message that you heard from the beginning: that we should love one another. Be not as Cain, who was of the evil one and slew his brother. And why did he slay him? Because his own works were evil, and his brother’s righteous. Marvel not, my brethren, if the world hates you. We know that we have passed from death unto life, because we love the brethren. He that loves not his brother abides in death. Whosoever hates his brother is a murderer, and you know that no murderer has eternal life abiding in him. Hereby we perceive the love of God: because He laid down His life for us. And we ought to lay down our lives for the brethren. He, therefore, that has this world’s goods and sees his brother in need, and shuts up the compassion of his heart from him, how does the love of God dwell in him? My little children, let us not love in word, neither in tongue, but in deed and in truth. And hereby we know that we are of the truth, and shall assure our hearts before Him. For if our heart condemns us, God is greater than our heart and knows all things.`],
      ['p', `Beloved, if our heart condemns us not, then we have confidence toward God. And whatsoever we ask we receive of Him, because we keep His commandment and do those things that are pleasing in His sight. And this is His commandment: that we should believe in the Name of His Son Jesus Christ and love one another, as He gave us commandment. And he that keeps His commandments dwells in Him, and He in him. And hereby we know that He abides in us: by the Spirit Whom He has given us.`],
    ] },
    { id: 'alleluia', title: 'Alleluia, Tone 8', t: 2, b: [
      ['p', `O love the Lord, all you His saints. (Ps. 30:24)`],
      ['i', `℣. For the Lord requires truth; and unto them that act proudly, He will repay abundantly. (Ps. 30:24)`],
    ] },
    { id: 'gospel', title: 'A Reading from the Holy Gospel According to Saint John', t: 2, b: [
      ['r', `§46 (John 13:31–35)`],
      ['p', `§The Lord said^ unto His Disciples, “Now is the Son of Man glorified, and God is glorified in Him. If God be glorified in Him, God shall also glorify Him in Himself, and shall immediately glorify Him. Little children, yet a little while I am with you. You shall seek Me; and as I said unto the Jews, ‘Whither I go you cannot come,’ so now say I unto you. A new commandment I give unto you: that you love one another; as I have loved you, that you also love one another. By this shall all men know that you are My disciples, if you have love one for another.”`],
    ] },

    group('After the Gospel'),
    { id: 'augmented-litany', title: 'Petitions at the Augmented Litany', t: 2, b: [
      ['r', `At the Augmented Litany the following petitions are added:`],
      ['p', `§O Lord our God^, in Thy mercy, as Thou art good, look down upon the ground of our heart in which love has dried up, cruelly overgrown with the thorns of hatred, self-love, and innumerable transgressions. And as Thou art the Source of all good, fervently we entreat Thee: having released a drop of the grace of Thy Most-holy Spirit, richly bedew it that it may bear fruit, and make it increase, out of burning love for Thee, the root of all virtues—the fear of Thee—as also vigilant solicitude for the salvation of our neighbor, and the uprooting of all passions, evils of various forms, and hypocrisy, and as the Lover of Mankind quickly hearken and have mercy.`],
      ['p', `O Master Who gavest a new commandment to Thy disciples that they should love one another, renew this by the grace of Thy Most-holy Spirit acting in our souls and hearts, that we will never become selfish, but always endeavor to please Thee and strive for the salvation of our neighbor and pay close attention to that which is beneficial, we pray Thee, the merciful Giver of all that is good, hearken and mercifully have mercy.`],
      ['p', `Thou gavest the first and greatest commandment, that we should love Thee, our God and Creator, with all our soul, with all our mind, and with all our strength, and a second, like it, that we should love our neighbor as ourselves, and that on both of these hangs the Law and the Prophets. Having taught us to fulfil these commandments in deed, convince all of us by the grace of Thy Most-holy Spirit, that pleasing Thee, our Savior, through the salvation of our neighbor, we may receive Thy promised blessings, for, fervently falling down before Thee, our Master and Savior, we beseech Thee, quickly hearken and mercifully have mercy.`],
      ['p', `That we may be perfected in Thy love, O our God, constrain us, by the grace of Thy Spirit, O Master, to have sincerely love for our neighbor. For, to suppose that we have love for Thee, but hate our brother, is a lie and to walk in darkness. Therefore, O Merciful One, that there be kindled in our souls and hearts love for Thee and our brother, we pray Thee, as Thou art merciful, quickly hearken, and as Thou art compassionate, have mercy.`],
      ['p', `O All-compassionate Lord, by the Grace of Thy Most-holy Spirit, establish in us Thy love, that we may truly love, not only our brothers and friends, but, according to Thy divine command, our enemies, as well, and do good to those who hate us, striving sincerely for their salvation, we pray Thee, O Wellspring of Good and Abyss of Love for Mankind, quickly hearken, and, as Thou art tenderhearted, have mercy.`],
    ] },

    group('At Communion'),
    { id: 'communion-hymn', title: 'Communion Hymn', t: 2, b: [
      ['p', `The Lord said, A new commandment I give you, that you love one another as I have loved you.`],
    ] },
  ],
};
