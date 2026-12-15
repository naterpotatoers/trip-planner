# Trip planner

A trip planner that runs entirely in your browser, with no server, no build step and no accounts. It has five tabs:

- **Overview**: the route as numbered bases on a real map, the big moments (date-locked events, must-sees, tickets to book) and what to see in each city.
- **Days**: one line per day. Tap a day for its timeline with times, step-by-step travel legs, opening-hour and pacing warnings, a map of the day, food nearby and ideas that fit. **Edit day** lets you move, add and remove stops.
- **Ideas**: side quests you can filter by city, type, length, evening and no entry fee. Each one shows the day it fits best (closest to a planned stop, lightest load, no new conflicts) and adds there in one tap.
- **Food**: restaurant picks that locals rate well, chosen to skip viral spots with long lines. Each shows price, seating for 4–5, how to book and which day it's near, with a "Been" checkbox.
- **Prep**: book-by checklist, logistics tips, budget calculator, and copy/reset for the plan.

## Run it

Double-click `index.html`, or open it in any browser.

- Edits are saved in that browser's localStorage, one save per trip. **Undo** appears in the header after a change; **Prep → Reset** brings back the trip file's default plan.
- To open a specific trip, use `index.html?trip=seoul-starter` or the picker in the header. Tabs have their own links (`#days`, `#day/4`, `#food`…).
- Maps use Leaflet with Esri street tiles, so they need an internet connection; everything else works offline.
- Optional: `npm start` serves the folder at a local URL.

## Layout

```
index.html        page shell: header, tabs, one <section> per view; loads the trip, then the app
styles.css        all styles
app.js            the planner engine and views (no trip-specific content)
data/trips.js     list of trip ids; the first one opens by default
data/<id>.js      one trip: hubs, legs, stops and ideas, restaurants, bookings, default plan
```

## Trip file

Each section of `data/<id>.js` has a comment explaining its fields. In short:

- `HUB`: towns you sleep in or visit, with `ll` and optional `why`, `buy` and `eats` text for the Overview and Food tabs.
- `LEG`: travel between two hubs: hours, mode, fare and how-to steps.
- `CAT`: every stop and idea, one line each. Fields include name, hub, hours, note, `ll`, `tags`, `rank`, opening hours (`open`), `after`, `at`, `fee`, `closed` days and `dates`.
- `FOOD`: restaurants, with type, price level, seats, how to book, hours and a source link.
- `BOOK`: the book-by checklist. An item's `k` hides it until that stop or hub is on the plan.
- `DEF`: the default plan: `[hub you sleep in, [stop ids], start hour]` per day.

## Start a new trip

1. Copy the starter: `cp data/seoul-starter.js data/my-trip.js`
2. In the new file, set `id: 'my-trip'`, then edit the title, dates, hubs, legs, stops and default plan.
3. Add `'my-trip'` to `data/trips.js` (put it first to make it the default).
4. Open `index.html?trip=my-trip`.

Tips:
- Coordinates are `[longitude, latitude]` everywhere. To get them, right-click a spot in Google Maps; it shows lat, lon, so swap the order.
- Hours are decimals on a 24-hour clock: `17.5` = 5:30 PM.

Map tiles: Esri Light/Dark Gray Canvas (data from Esri, HERE, Garmin, OpenStreetMap contributors), drawn with Leaflet.
