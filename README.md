# Ritual Fields — ritualfields.com

One static page. No build step. Deploys from `main` via Vercel.

## Adding a project

Edit the `ITEMS` array at the top of `script.js` — the comment there explains each field. Drop the image in
`assets/items/` cropped to **758×1036** (2× of the 379×518 card). Commit and push.

- YouTube: `media: { youtube: "<video id>" }` — opens in the overlay
- Bandcamp: `media: { bandcamp: "<album id>" }` or `{ bandcampTrack: "<track id>" }` — opens the large player in the overlay. The id is in the page source as `album=` / `track=` (releases live on artist subdomains, e.g. stardemon / je00 / jamesreeves, not on the ritualfields label page)
- Anything else: `media: { href: "<url>" }` — opens in a new tab
- Nothing yet: `media: null` — card shows without an arrow

## Fonts

Loaded from Typekit kit `ums8war` — it must include **Richmond Text** (Regular, Italic, Medium) and
**Alternate Gothic ATF** (Demi). Falls back to Georgia / DIN 2014 Narrow until they're added.
