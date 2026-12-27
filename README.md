# Prayer Book

A personal, offline prayer app built from *The Ancient Faith Prayer Book* (compiled and edited by Vassilios Papavassiliou, © 2014 Ancient Faith Publishing).

**Personal use only.** The book's ebook licence allows personal, non-commercial use. Keep the deployed site private (see Deploy below), and don't publish this repository with the `app/js/content/` texts in it.

## What it does

- **Today:** the date, any feast or fast, the office for the current hour, St. John Chrysostom's prayer for the hour, the prayer for the time of day from Hapgood's *Service Book*, the meal prayers, and the day's fasting rule, saints and readings from [orthocal.info](https://orthocal.info) (OCA, New Calendar). The saints and readings are the only part that needs a connection: when you open Today online, the app also fetches the next seven days, so they keep working offline for about a week. If a load fails, it tries again when you're back online or return to the app.
- **All 12 sections of the book**, plus *A Service for the Increase of Love*, which is not in the book (see [Editing texts](#editing-texts)). Each daily office and both Communion prayer sections have two views. *My rule* shows only the prayers you've kept, plus whatever the season calls for. *Full text* shows the book as printed, with its red instructions.
- **Seasons, New Calendar:**
  - From Pascha to its Leave-taking (Pascha + 38 days), "Christ is risen" replaces "O Heavenly King".
  - From Clean Monday to Holy Saturday, the Prayer of St. Ephrem is added.
- **Names:** your patron saint and lists of the living, the departed and the sick. These fill the book's *(name)* blanks.
- **Calendar:** feasts and fasts for any year, following the rules on page 168 of the book, plus one common practice the book doesn't state: fish is permitted on a Great Feast that falls within a fast (the Annunciation in Lent, Palm Sunday, the Transfiguration, the Entry of the Mother of God). Pascha and Latin Easter are calculated, not looked up in a table. A *Coming up* card counts down, in whole days, to the next three feasts and fast beginnings, and each fast period is drawn as one unbroken bar across the month.
- **Find a prayer:** on the Prayers tab, *Find* jumps straight to a prayer by **Time** (the four offices, the prayers added in Great Lent and the Paschal season, the 24 hourly prayers, mealtimes, with the current one marked), **Season** (today's feast or fast, which season it is, the calendar), **Church** (before and after Communion, Confession, the church door) or **Situation** (illness, travel, grief and so on). *Contents* is the book's own chapter list.
- **Confession:** its own tab, with the prayers before and after confession from the book and, between them, questions for examining your conscience, folded by topic, with buttons to expand or collapse them all. Nothing you read or open there is recorded.
- **Listen:** three episodes of the *Orthodox Christian Reads* podcast play in an embedded Spotify player. Morning Prayers shows on Today from 4 a.m. to noon, Evening Prayers from 5 p.m. to 4 a.m., and Small Compline from 9 p.m. to 4 a.m. Each episode is also folded under *Listen* at the top of its chapter (Morning, Early Evening, Late Evening), and Prayers › Find › *Listen* lists them all. The player loads only when you tap **Play**, so nothing is fetched from Spotify until then, and it needs a connection.
- **Search, favourites, text size, and light/dark themes.**

Everything you enter is stored in the browser's `localStorage` on that device only.

## Run locally

The app is plain HTML, CSS and JavaScript with no build step.

```sh
npm run serve
```

Then open http://localhost:8123. To use another port, run `PORT=9000 npm run serve`. The service worker needs `localhost` or HTTPS.

## Deploy privately (Cloudflare Workers + Access)

The site is a Cloudflare Worker that serves the `app` folder; `wrangler.jsonc` holds its name (`orthodoxpray`) and settings.

1. Deploy:
   ```sh
   npx wrangler login
   npm run deploy
   ```
   `npm run deploy` stamps the service worker (see [Updating](#updating)) and then runs `npx wrangler deploy`. Wrangler prints the site's address, `https://orthodoxpray.<your-subdomain>.workers.dev`.
2. Put Cloudflare Access in front of it. In the Cloudflare dashboard, open **Workers & Pages → orthodoxpray → Settings → Domains & Routes** and choose **Enable Cloudflare Access** for the `workers.dev` address and for **Preview URLs**, so previews are private as well. Then, under **Zero Trust → Access → Policies**, edit the policy that was created so it is **Allow** with **Emails** set to your address, and check that **One-time PIN** is switched on under **Settings → Authentication**. Cloudflare's own steps are at <https://developers.cloudflare.com/workers/configuration/cloudflare-access/>.
3. Open the site on your phone, sign in with the emailed PIN, then [install the app](#install-the-app).

If you deploy from Git with Workers Builds instead, set its build command to `npm run stamp`: it does not read a build step from `wrangler.jsonc`.

Once installed, the app runs from its offline cache, so an expired Access session doesn't stop you praying. You'll only be asked to sign in again when it fetches an update.

`index.html` loads the manifest with `crossorigin="use-credentials"`. Don't remove that: without it, the browser can't read the manifest behind Access, and the app won't install.

## Install the app

Installing puts Prayer Book on your home screen, opens it full-screen without browser controls, and keeps it available offline.

**Before you start:** open the site once while online and wait for it to finish loading. That first visit saves every page to the device. If you're using the private deployment, sign in first.

**iPhone or iPad (Safari)**

1. Open the site in Safari.
2. Tap the **Share** button.
3. Choose **Add to Home Screen**, then tap **Add**.

**Android (Chrome)**

1. Open the site in Chrome.
2. Tap the **⋮** menu.
3. Choose **Install app** (on some versions, **Add to Home screen**), then tap **Install**.

**Computer (Chrome or Edge)**

1. Open the site.
2. Click the install icon at the right end of the address bar. If there isn't one, open the browser menu and choose **Install Prayer Book** (Chrome: *Cast, save and share → Install page as app*).

After installing, open Prayer Book from its icon and add your names there. Your names and settings are saved on the device, and a browser tab and the installed app may not share them.

To check it works offline, switch on airplane mode and open the app. It should load as normal.

## Updating

The service worker serves every file from its cache. **After any change, run `npm run deploy`**, which runs `npm run stamp` first. The stamp writes a content-hash `VERSION` and the list of files to cache into `app/sw.js`, so there is nothing to bump or list by hand. Installed copies switch to the new version the next time they're opened online (the first open fetches it; the second shows it).

## Tests

```sh
npm test
```

Needs Node 22 or later and has no dependencies. It checks Pascha and the fasting rules, that every `Find` entry and `go` link in the content points at something, that the orthocal cache behaves, and that `app/sw.js` is stamped for the current files. If that last test fails, run `npm run stamp`.

## Editing texts

Texts live in `app/js/content/`. Prayers used in several places (Trisagion, Psalm 50, Creed and so on) are defined once in `shared.js`.

`hapgood.js` is not from the book. It holds six prayers from Isabel Hapgood's *Service Book of the Holy Orthodox-Catholic Apostolic Church* (1906, public domain): the First, Third, Sixth and Ninth Hours, Vespers and Compline. Today shows one at a time, in three-hour blocks from 6 a.m., with Compline from 9 p.m. to 6 a.m. These times are separate from the book's four offices, so the two cards on Today don't always change together.

`love.js` is not from the book either. It holds *A Service for the Increase of Love and the Uprooting of Hatred and All Animosity* from the Book of Needs, as posted by Silouan Thompson at <https://silouanthompson.net/2020/06/service-for-increase-of-love/>: the Proskomedia prayer, the added litany petitions, the troparion, kontakion, readings and Communion hymn. It follows the twelve chapters in the contents, without a page number, and Find lists it under *Situation → Love, hatred and enmity*. The post's Thee/Thy wording is kept; two typing errors are corrected ("bum out" to "burn out", "Wither I go" to "Whither I go"). The translation's copyright is not stated, so the personal-use note above applies to it too.

`tones.js` holds the Sunday troparion and kontakion for each of the Eight Tones, from Appendix A of the same book. On Sundays, Today shows the pair for that week's tone, which `calendar.js` calculates, so it works offline. They are left out on Palm Sunday, Pascha, Pentecost and a Great Feast of the Lord.

`confession-questions.js` holds the questions on the Confession tab: life in the Church, the Ten Commandments, the Nine Beatitudes, the eight passions and the reader's place in life. They are compiled from the Orthodox guides listed in its `sources` (Antiochian, Greek and Ukrainian Orthodox parishes, St. Ignatius Brianchaninov, Archimandrite John Krestiankin and others), reworded and not quoted. Each set names the sources it draws on, and the tab links to them. Have a priest review them before relying on them. `examination.js`, a shorter examination before Communion, was written for this app.

`podcast.js` is not from the book either. It lists the podcast episodes: each has its Spotify episode id, the chapters it is linked from and the hours it shows on Today. To add an episode, paste the id from its link (`open.spotify.com/episode/<id>`). The readings use other translations, so the app still shows the book's text.

The *Find* lists (situations, church life, seasonal prayers) are editorial choices, not the book's structure. They live in `jump.js` as `'section/prayer'` references; an entry that names nothing is skipped with a warning in the browser console.

Markup used in the texts:

| Markup | Meaning |
| --- | --- |
| `§` | Drop-cap initial at the start of a paragraph |
| `^…^` | Opening words (semi-bold) |
| `*…*` | Emphasis (semi-bold) |
| `{living\|names of the living}` | Filled from a Names list |

Units with an `id` can be switched on and off in *My rule*. Units without one are red instructions, which show only in *Full text*.

## Differences from the printed book

- Page 132: "Life-living Spirit" is corrected to "Life-giving Spirit".
- Page 70, Ode 5: "by Your prayers … Your Son" is corrected to "your", since the verse addresses the Mother of God.
- The Pascha table on page 172 ends in 2025. The app calculates Pascha for any year instead.
