# Read this first if you are an AI working on this code

This is the web app of **Mukoto** (shops, errands, rides, hire and a map for Zimbabwe), with its server in `server/`. The Android and iPhone apps live in the repo `siwenisolutions/mukoto`.

## The rules, in order

1. **Change only what was asked.** Do not restyle, rename, move, tidy or "improve" anything else. Working code, content, data and screens stay exactly as they are.
2. **Read before you write.** Find the code that already does the job and extend it. If a helper exists, use it. Never add a second copy of something.
3. **When you replace something, delete the old version in the same commit**: markup, styles, scripts, settings, routes. No commented-out code, no `old`/`v2` files, no overrides stacked on top of old rules. An old rule left behind comes back later, and that has already happened here.
4. **Search the whole repo for a colour, class, label or function before and after changing it.** Every place that shows it must match.
5. **One design.** Use the colours, fonts, spacing, buttons, tags, pop-ups and icons that are already there. Do not bring in a new library or a second style of the same component.
6. **Never mix databases.** Each project has its own (see below). Never point one project at another's database, copy tables across, or create a second database because the first is hard to reach.
7. **Never delete or overwrite live data** (rows, tables, photos, tickets, orders) unless the owner names exactly what must go. Database changes only add: `ADD COLUMN IF NOT EXISTS`, `CREATE TABLE IF NOT EXISTS`.
8. **No fake things.** No sample data, test tickets, pretend payments, invented numbers or reviews, and no "coming soon". If something cannot work yet, leave it out and tell the owner.
9. **No secrets in the code.** Keys, passwords and tokens live in the hosting dashboard. Never print, commit or paste one. Card numbers never touch our servers.
10. **Test before you publish**, on a phone size (390 wide) and a computer (1440 wide), and look at the pictures. Then check that the publish itself succeeded: a push is not live until the build is green.

## How it must look and read

- No shadows, except on buttons and pop-ups. Rounded button edges. No emojis: line icons only, and real company logos.
- Real photos of the brand only. Never stock pictures.
- Plain words. Short labels. No technical words on any screen, and no hints or subheadings that nobody needs.
- Messages slide in at the top and go away. Important questions open in the middle.
- People stay inside the product: outside pages open in the in-app browser.
- Every tap target is at least 44 pixels high. Nothing may scroll sideways on a phone.

## Seasonal themes

`season.js` picks the theme from the date in Zimbabwe (New Year, Christmas, Valentine's, Easter, Independence Day, Halloween). It only adds decoration; it never changes layout or brand colours. The same file is used in the website, the R&B app and Mukoto. Change it in one place and copy it to the others. Preview any season with `?season=christmas`.

## This project

| | |
|---|---|
| Database | Its own Neon project, set up by `server/migrations/`. It never shares a database with R&B Dancehall Lovers or any other project. New changes are a new numbered file; never edit an old one. |
| Code | Plain JavaScript in `js/`, loaded in the order of the file numbers. A later file extends a function from an earlier one, so check the later files before you change one. |
| Version | Three places, together: `?v=` in `index.html`, the `version` line in `index.html`, and `VER` in `js/05-profiles.js`. Phones keep the old app if one is missed. |
| Who uses it | Shoppers, businesses and errand runners. Each has its own first pages (`js/20-screens.js`), home page and bottom bar. |
| Looking around | Anyone can use the shopper side without an account (`ACC.guest()`). Only what needs a name asks for a log in: the list is `NEED` in `js/20-screens.js`. Add a new order, request, message or post button to that list. Apple asks for this; do not put a log in page in front of browsing. |
| Plans | `PLANL` in `js/04-business-hub.js` must match `server/migrations/` (last change: 007). One package page (`packPage`) for shops and runners. Never add a second design. |
| Messages | The list, people and contacts are in `js/19c-messages.js`, the chat screen in `js/19d-chat.js` and `css/chat.css`. Shop chats live in `S.msgs`, person to person in `S.dms`; everything besides words is in `e` (migrations 008 and 009), and pictures and recordings are in the phone's own store. Contacts stay on the phone; only numbers are checked. Never add a second inbox or send people to another app to talk. |
| Prices | `js/18h-prices.js` shows them. Fuel comes from ZERA every six hours (`jobs/prices.py`); prices that places publish themselves are in `jobs/prices.json` with the page and the day they were read; a shop types its own in its profile. Never guess a price and never copy one from a booking site. Directions is always the small round button (`dirB`). |
| Places to stay | Booking sites and B&Bs are in `jobs/travel.json` (kinds `Booking sites` and `B&Bs and guest houses`) and reach the web and both phone apps. Every address there must be different. Open a page before adding it. |
| Store rules | `privacy.html`, `terms.html` and Delete my account and data (`js/22-guard.js`, `me/delete` on the server) are asked for by Google and Apple. Keep them true when what the app keeps changes. |
| Phone apps | The Android and iPhone apps show this app itself, packed inside them (`web.sh` in `siwenisolutions/mukoto` takes it from `main`). Make a change here, publish it, then build the phones again: the same change reaches all three. |
| Publish | Work on the branch `source`. `node publish.mjs "what changed"` shrinks the code and pushes it to `main`, which Render serves. Never edit `js/` or `css/` on `main`: they are overwritten. |

### Things that must stay as they are

- The logo and brand icons. Never redraw them.
- Black, white and light grey. The chosen button in the bottom bar is a white circle with a black icon.
- Order on a shop page and on a product page are laid out the same way everywhere.
- A runner's plate and ID are checked before the first errand.
- Import needs proof that the shop owns the page or website.
