# Trip planner

A map-based trip planner that runs entirely in your browser. You get a day-by-day timeline with opening-hour and pacing warnings, a route map, zoomed walking maps for each city, an idea bank, a food list and a budget calculator. It has no server, no build step and no accounts.

## Run it

Double-click `index.html`, or open it in any browser. That's it.

- Your edits are saved in that browser's localStorage, one save per trip. **Reset** brings back the trip file's default plan.
- To open a specific trip, use `index.html?trip=seoul-starter` or the picker in the header.
- Optional: `npm start` serves the folder at a local URL if you prefer one.

## Layout

```
index.html              page + styles; loads the trip, its map, then the app
app.js                  the planner engine (no trip-specific content)
data/trips.js           list of trip ids; the first one opens by default
data/<id>.js            one trip: places, legs, hours, plan, budget, food...
data/<id>.geo.js        generated coastline outlines for that trip (don't hand-edit)
tools/make-map.js       generates <id>.geo.js from Natural Earth land data
```

## Start a new trip

1. Copy the starter: `cp data/seoul-starter.js data/my-trip.js`
2. In the new file, set `id: 'my-trip'`, then edit the title, dates, hubs, legs, stops (`CAT`) and the default plan (`DEF`). Every section has a comment saying what it holds.
3. Add `'my-trip'` to `data/trips.js` (put it first to make it the default).
4. Generate its map (one-time install, needs Node 18+):
   ```
   npm install
   npm run map -- my-trip
   ```
5. Open `index.html?trip=my-trip`.

Tips:
- Coordinates are `[longitude, latitude]` everywhere. To get them, right-click a spot in Google Maps; it shows lat, lon, so swap the order.
- `map` in the trip file sets the overview box. Raise `k` to zoom in on a small region. Rerun `npm run map` after changing it.
- Hours are decimals on a 24-hour clock: `17.5` = 5:30 PM.
- Without a `.geo.js` file the app still works, just with blank map backgrounds.

## Ideas for building on it

- Add a field to `CAT` entries (e.g. a booking URL) and render it in `app.js` where the stop rows are built (search for `photos</a>`).
- Export or import plans as JSON so friends can swap versions (the **Copy plan** button is a starting point).
- Put it on GitHub Pages: push the repo and enable Pages; `index.html` works as-is.

Map data: Natural Earth via the `world-atlas` package (public domain).
