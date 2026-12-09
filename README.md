# Prayer Book

A personal, offline prayer app built from *The Ancient Faith Prayer Book* (compiled and edited by Vassilios Papavassiliou, © 2014 Ancient Faith Publishing).

**Personal use only.** The book's ebook licence allows personal, non-commercial use. Keep the deployed site private (see Deploy below), and don't publish this repository with the `app/js/content/` texts in it.

## What it does

- **Today:** the date, any feast or fast, the office for the current hour, St. John Chrysostom's prayer for the hour, and the meal prayers.
- **All 12 sections of the book.** Each daily office and both Communion prayer sections have two views. *My rule* shows only the prayers you've kept, plus whatever the season calls for. *Full text* shows the book as printed, with its red instructions.
- **Seasons, New Calendar:**
  - From Pascha to its Leave-taking (Pascha + 38 days), "Christ is risen" replaces "O Heavenly King".
  - From Clean Monday to Holy Saturday, the Prayer of St. Ephrem is added.
- **Names:** your patron saint and lists of the living, the departed and the sick. These fill the book's *(name)* blanks.
- **Calendar:** feasts and fasts for any year, following the rules on page 168 of the book. Pascha and Latin Easter are calculated, not looked up in a table.
- **Find a prayer:** on the Prayers tab, *Find* jumps straight to a prayer by **Time** (the four offices, the 24 hourly prayers, mealtimes, with the current one marked), **Season** (today's feast or fast, Great Lent, the Paschal season), **Church** (before and after Communion, Confession, the church door) or **Situation** (illness, travel, grief and so on). *Contents* is the book's own chapter list.
- **Search, favourites, text size, and light/dark themes.**

Everything you enter is stored in the browser's `localStorage` on that device only.

## Run locally

The app is plain HTML, CSS and JavaScript with no build step.

```sh
python -m http.server 8123 --directory app
```

Then open http://localhost:8123. The service worker needs `localhost` or HTTPS.

## Deploy privately (Cloudflare Pages + Access)

1. Deploy the `app` folder:
   ```sh
   npx wrangler login
   npx wrangler pages project create prayer-book --production-branch main
   npx wrangler pages deploy app --project-name prayer-book
   ```
2. In the Cloudflare dashboard, go to **Zero Trust → Access → Applications → Add an application → Self-hosted**.
   - Domain: `prayer-book.pages.dev`. Add `*.prayer-book.pages.dev` too, so preview deployments are private as well.
   - Policy: **Allow**, with **Emails** set to your address. Use **One-time PIN** as the login method.
3. On your phone, open `https://prayer-book.pages.dev`, sign in with the emailed PIN, then choose **Add to Home Screen**.

Once installed, the app runs from its offline cache, so an expired Access session doesn't stop you praying. You'll only be asked to sign in again when it fetches an update.

`index.html` loads the manifest with `crossorigin="use-credentials"`. Don't remove that: without it, the browser can't read the manifest behind Access, and the app won't install.

## Updating

The service worker serves every file from its cache. **After any change, raise `VERSION` in `app/sw.js`** and redeploy. Installed copies switch to the new version the next time they're opened online.

## Editing texts

Texts live in `app/js/content/`. Prayers used in several places (Trisagion, Psalm 50, Creed and so on) are defined once in `shared.js`.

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
