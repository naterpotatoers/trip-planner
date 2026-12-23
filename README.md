# Trip planner

A trip planner that runs entirely in your browser, with no server, no build step and no accounts. It has five tabs:

- **Overview**: the trip at a glance: days and nights, PTO and the back-at-work date, cost per person and what's left to book. Then Know before you go: the weather, one line per day (sky, high and low, chance of rain, wind, sunrise and sunset), next to the trip's must-knows. Then where you sleep (one row per stay, numbered like the route map, with the area to book, est. hotel cost and a Booked checkbox), a cost breakdown, and the must-sees by date. With versions, cards at the top compare them.
- **Days**: one line per day: where you are, the top 3 stops, a pace (easy, moderate, full or rushed) and how many notes the day has. Tap a day for its timeline: each stop is one line (time, length) and opens for its description, hours and links; travel legs open for step-by-step directions. Below it, 3 places to eat nearby. The day map also shows every idea and restaurant within a 30-minute walk (toggle them in its legend; click one for details, or to add an idea to the day), plus stations, temples, shops and parks from the street map. Names show when you zoom in. **Edit day** lets you move, add and remove stops.
- **Ideas**: side quests as one-line rows, filtered by City and Type dropdowns. **+ Day N** adds one to the day it fits best (closest to a planned stop, lightest load, no new conflicts); tap the row for details or to pick another day. Each city's why-go line opens for its only-here shopping.
- **Food**: restaurant picks that locals rate well, chosen to skip viral spots with long lines. One line each (dish, price, which day it's near) with a "Been" checkbox; tap for seating, booking, hours and links. Same City and Type dropdowns; the eating tips are folded up at the top.
- **Prep**: to-do checklist (tap an item for the details), the per-person budget with its assumptions folded away, logistics tips (folded), and copy/reset for the plan.

## Run it

Double-click `index.html`, or open it in any browser.

- **Change the dates** with the Starts field on Overview. The whole trip moves: days, weather, closed days, PTO, and stops timed for sunrise or sunset. All versions of a trip share the date, and Default dates goes back to the trip file's. Past trips offer the next date on the same weekday; nothing moves by itself.
- Edits are saved in that browser's localStorage, one save per trip. **Undo** appears in the header after a change; **Prep → Reset** brings back the trip file's default plan.
- To open a specific trip, use `index.html?trip=seoul-starter` or the picker in the header. Tabs have their own links (`#days`, `#day/4`, `#food`…).
- A trip can have several versions of its plan (say a short and a long one). Switch with the second picker in the header or the cards at the top of Overview, or link one with `?v=<id>`. Each version keeps its own saved days; the start date, the budget and the checkboxes (booked, been) are shared by all of them, except lodging prices in a version that sets its own (see `VERSIONS`). When a version's plan changes in the trip file, the app shows the new plan, with an Undo if you had edited yours.
- Maps use Leaflet with an OpenFreeMap street map (OpenStreetMap data, drawn by MapLibre; no API key), so they need an internet connection; everything else works offline.
- Weather comes from Open-Meteo (free, no key, open to any site, so it works from file:// and on the deployed site). Days in the next 16 get the forecast; days further out show what the same dates were like over the last 10 years: the average high and low, and the share of those days with at least 1 mm of rain. Answers are kept in localStorage (forecasts for 3 hours, history for 30 days), so the last ones still show offline. Forecast days also flag morning fog where the day starts (say, home before a drive) and, for US places, the National Weather Service's active watches, warnings and advisories (fog, surf, winter storms…), which it issues a day or two ahead. If MapLibre can't run, the maps fall back to Esri street tiles.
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

- Dates can be moved in the app, so write for any weekend: "the night before", not "Friday Dec 18", and conditions as "as of Dec 2026". `startDate` is only the default. Set `tz` (`'America/Los_Angeles'`) for sunrise and sunset stops, `dated: true` if the trip's book-by dates are real (Prep then warns when it's moved), and `was: 'old-id'` when you rename a trip, so saved edits carry over.
- Top level: `startDate`, `start` (the hub you land in), `airports` (fly-home hubs), and optionally `leaveHome` (the day you fly out, for PTO counts), `party` and `rooms` (the nightly room setup), and `know`: the must-knows shown on Overview, as `[label, text]` (an optional third item, a hub, shows it only when that hub is in the version). Put a fact in one place: weather and sunrise/sunset come from the weather lines, so don't write them into tips or notes, and leave booking steps to `BOOK`.
- `HUB`: towns you sleep in or visit, with `ll` and optional `why`, `buy` (Ideas) and `eats` (Food) text, `stay` (the area to book in; a list gives one per visit), `hotel`/`hotelUrl` once booked, and `rooms` to override the trip's.
- `LEG`: travel between two hubs: hours, mode, fare and how-to steps. Add `direct: 1` if the ride ends beside the next stop, so no extra time is added to cross the city.
- `CAT`: every stop and idea, one line each. Fields include name, hub, hours, note, `ll`, `tags`, `rank`, opening hours (`open`), `after`, `at`, `sun` and `rise` (start this many hours after sunset or sunrise; negative for before), `season` (`[[11,13],[3,1]]`: warns outside those dates), `fee`, `closed` days (shown for you, so don't repeat them in the note), `dates`, `food` (the id of a restaurant in `FOOD`: the stop then takes its pin, hours, closed days and description from there), and `only` (the version ids a stop belongs to; the other versions leave it out).
- `FOOD`: restaurants, with type, price level, seats, how to book, hours and a source link.
- `BOOK`: the to-do checklist, in date order. The first sentence of `what` is the headline and the rest opens on tap, so keep that sentence short. An item's `k` hides it until that stop or hub is on the plan. One item with `stays:1` stands for all hotel stays, which are ticked off in Overview.
- `DEF`: the default plan: `[hub you sleep in, [stop ids], start hour]` per day.
- `VERSIONS` (optional): alternative plans, the first being the default. Each has an `id` and a `name` (its dates, PTO and cost are computed), and can replace any top-level field (`title`, `intro`, `DEF`…). `budget` merges one level deep, so `budget:{flights:[…]}` is enough, and `skip:[hub ids]` leaves out hubs that version never visits, with their stops and restaurants (a trip with several fly-home airports has each version skip the ones it doesn't use). `HUB` merges per place, so `HUB:{bigsur:{stay:'…'}}` changes only where you stay there. A version with its own `budget.rate` keeps its own lodging prices (and the ones you type in Prep), so the cards can compare a cozy and a camping plan that sleep in the same places; give every version its own `rate` then. Booked ticks for stays are still shared.
- `tips` entries take an optional third item, and `foodTips` entries can be `[text, hub]`: either one is shown only when that hub is in the version.
- Time between two stops in the same city is estimated from their coordinates (about 10 min plus 4.5 min per km, from 12 to 45 min), so give each stop its real `ll`. A trip can `start` at the airport you land at; its `LEG` then counts the ride into town.
- Road trips: set `drive: true` and put home in both `start` and `airports` (so the last night is home, with no lodging cost). "Nearby" then means a drive of up to 45 min instead of a 30-min walk; time between stops in the same place is estimated from their coordinates; and the wording switches to stays, gas, park fees and "Drive home". Give every drive a `LEG` with `m:'Drive'`, and use its `fare` for gas per person. With `budget.flights: []` the flight inputs and cost row disappear. `currency.round` sets how estimated fares round (default 100; use 1 for dollars), and with `perUsd: 1` the exchange-rate input is hidden.
- `tags` and `foodTypes` (lists of `[id, label]`) replace the default Ideas and Food type filters, which fit Japan and Korea. `words` overrides any interface wording (see `W` near the top of `app.js`).
- Restaurants without `seats` don't show a seating line.

## Start a new trip

1. Copy the starter: `cp data/seoul-starter.js data/my-trip.js` (for a road trip, copy `data/santa-cruz.js`; for one in versions, `data/big-sur.js`)
2. In the new file, set `id: 'my-trip'`, then edit the title, dates, hubs, legs, stops and default plan.
3. Add `'my-trip'` to `data/trips.js` (put it first to make it the default).
4. Open `index.html?trip=my-trip`.

Tips:
- Write times as `5 PM`, durations as `1h 15m` and estimates as `about 20 min`, to match what the app shows.
- Coordinates are `[longitude, latitude]` everywhere. To get them, right-click a spot in Google Maps; it shows lat, lon, so swap the order.
- Hours are decimals on a 24-hour clock: `17.5` = 5:30 PM.

Maps: OpenFreeMap's Liberty style (© OpenMapTiles, data © OpenStreetMap contributors), drawn by MapLibre GL inside Leaflet; fallback tiles © Esri.
