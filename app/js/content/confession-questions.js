// Questions for Confession, shown on the Confession tab.
//
// ORIGINAL TO THIS APP, like examination.js: written for it, not translated or
// quoted from any prayer book. They are arranged by relationship (God, others,
// home, work, oneself), then by the eight passions named by St. John Cassian.
// An aid, not a rule. Have this reviewed by a priest before relying on it.

const questions = (id, title, list) => ({ id, title, t: 2, b: list.map((q) => ['p', q]) });

export const confessionQuestions = {
  id: 'confession-questions',
  title: 'Questions for Confession',
  sub: 'original to this app',
  units: [
    questions('last', 'Since My Last Confession', [
      `How long has it been? Have I put confession off, and why?`,
      `Is there a sin I left out last time, from shame, fear or forgetfulness?`,
      `Did I do what my priest asked of me? Did I try to change what I confessed?`,
      `Which sins have I fallen into again? What usually comes just before them?`,
      `Is there anyone I have not forgiven, or whose forgiveness I have not asked?`,
    ]),
    questions('god', 'Toward God', [
      `Do I pray each day, or only when I need something? Do I hurry through my prayers without attention?`,
      `Have I doubted God's mercy, despaired of His help, or blamed Him for my troubles?`,
      `Have I received Holy Communion carelessly, without preparation, or while refusing to be reconciled?`,
      `Have I stayed away from church when I could have gone? Have I neglected the fasts, or kept them with pride?`,
      `Have I trusted in horoscopes, fortune-telling, charms or luck?`,
      `Have I used God's name lightly, or hidden my faith out of embarrassment?`,
      `Do I thank God for what I have been given, or mostly complain?`,
    ]),
    questions('others', 'Toward Others', [
      `Whom have I hurt by what I said, what I did, or what I failed to do?`,
      `Have I lied, exaggerated, flattered, or let someone believe what was not true?`,
      `Have I gossiped, mocked, slandered, or repeated what was told to me in confidence?`,
      `Have I judged others for faults I excuse in myself?`,
      `Do I hold a grudge, wish anyone harm, or take pleasure in another's failure?`,
      `Have I ignored someone who was poor, sick, lonely or in need when I could have helped?`,
      `Have I led anyone into sin by my example, my words or my silence?`,
    ]),
    questions('home', 'At Home', [
      `Have I been impatient, cold, harsh or violent with those I live with?`,
      `If I am married: have I been faithful in body, thought and attention? Have I been honest with my spouse?`,
      `If I am a parent: have I given my children time, patience and an example of prayer? Have I corrected them in anger?`,
      `Have I honoured my parents, and cared for them as far as I was able?`,
      `Have I left to others the work that was mine to do?`,
    ]),
    questions('work', 'Work, Money and Possessions', [
      `Have I taken what was not mine, cheated, or left a debt unpaid?`,
      `Have I done my work honestly, or wasted time I was paid for? Have I treated fairly those who work with me or for me?`,
      `Do I give to the Church and to those in need, or only what costs me nothing?`,
      `Have I spent wastefully, gambled, or bought things to impress others?`,
    ]),
    questions('self', 'My Body, Mind and Time', [
      `Have I misused food, alcohol, drugs or medicine, or put my health at risk?`,
      `Have I looked at pornography, fed impure thoughts, or been intimate outside marriage?`,
      `What do I watch, read and listen to? Does it leave me nearer to God or further from Him?`,
      `How much of my time goes to my phone, to games or to idle talk, while prayer and duty wait?`,
    ]),
    questions('passions', 'The Eight Passions', [
      `Gluttony: Do I eat or drink past what I need, or let my appetite decide my day?`,
      `Lust: Do I treat other people, in thought or in deed, as objects for my pleasure?`,
      `Love of money: Do I look for security in what I own? Do I find it hard to give?`,
      `Anger: Do I lose my temper, nurse resentment, or punish others with silence?`,
      `Sadness: Do I sink into self-pity, or grieve over what I lack more than over my sins?`,
      `Listlessness: Do I avoid prayer and duty because they feel dull? Do I run to distraction?`,
      `Vainglory: Do I do good in order to be seen? Do I need praise, and resent its absence?`,
      `Pride: Do I think myself better than others? Can I accept correction, admit a fault and say that I am sorry?`,
    ]),
  ],
};
