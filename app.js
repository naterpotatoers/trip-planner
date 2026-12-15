// Trip planner engine. Generic: everything trip-specific lives in data/<trip>.js (window.TRIP).
// Sections: helpers · state · schedule · maps · views (overview, days, day, ideas, food, prep) · events.
(() => {
'use strict';
const $ = id => document.getElementById(id);
const TRIP = window.TRIP;
if (!TRIP) { document.querySelector('main').innerHTML = '<p>No trip data loaded. Check data/trips.js.</p>'; return; }
const { HUB, LEG, CAT, DEF } = TRIP;
const FOOD = TRIP.FOOD || [], BOOK = TRIP.BOOK || [], TB = TRIP.budget, CUR = TRIP.currency.sym;
const AIR = new Set(TRIP.airports || []);

/* ================= helpers ================= */
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const clock = h => { const m = Math.round(h * 60), H = Math.floor(m / 60) % 24; return (H % 12 || 12) + ':' + pad(m % 60) + (H < 12 ? ' AM' : ' PM'); };
const dur = h => { const m = Math.round(h * 60), H = Math.floor(m / 60), M = m % 60; return H ? H + 'h' + (M ? pad(M) : '') : M + 'm'; };
const slot = h => h < 11 ? 'Morning' : h < 14 ? 'Midday' : h < 17.5 ? 'Afternoon' : 'Evening';
const D0 = new Date(TRIP.startDate[0], TRIP.startDate[1] - 1, TRIP.startDate[2]);
const dateOf = i => new Date(D0.getFullYear(), D0.getMonth(), D0.getDate() + i);
const closedOn = (x, i) => !!(x.closed && x.closed.includes(dateOf(i).getDay()));
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const fromIso = s => new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8));
const dayName = d => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
const md = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const span = (i, j) => { const a = dateOf(i), b = dateOf(j); return i === j ? md(a) : md(a) + '–' + (a.getMonth() === b.getMonth() ? b.getDate() : md(b)); };
const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const hubName = a => HUB[a] ? HUB[a].n : a;
const short = a => HUB[a] ? HUB[a].sn || HUB[a].n : a;
const label = n => n.split(/[:(+]/)[0].trim();           // "Ginza: Onitsuka Tiger…" → "Ginza"
const isSys = k => !!(CAT[k] && CAT[k].sys);
const money = v => CUR + Math.round(v).toLocaleString('en-US');
const usd = v => '$' + Math.round(v).toLocaleString('en-US');
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const km = (a, b) => { const r = Math.PI / 180, x = Math.sin((b[1] - a[1]) * r / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin((b[0] - a[0]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
const walkMin = (a, b) => Math.round(km(a, b) * 1.25 / 4.8 * 60 / 5) * 5 || 5;   // straight line + 25%
const walkText = m => m <= 45 ? m + ' min walk' : 'train or taxi';
const ext = (href, text) => '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + text + '</a>';
const mapsUrl = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const photosUrl = q => 'https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(q);
const stopMap = (n, a, ll) => mapsUrl(ll ? ll[1] + ',' + ll[0] : label(n) + ' ' + hubName(a));
const options = (pairs, v) => pairs.map(([val, text]) => '<option value="' + esc(val) + '"' + (String(val) === String(v) ? ' selected' : '') + '>' + esc(text) + '</option>').join('');
const steps = (a, b) => { const o = []; for (let h = a; h <= b; h += .5) o.push(h); return o; };
const hourOpts = v => options(steps(.5, 10).map(h => [h, dur(h)]), v);
const chip = ([cls, text]) => '<span class="chip ' + cls + '">' + esc(text) + '</span>';
const badges = c => (c.rank === 1 ? '<span class="b must">Must-see</span>' : c.rank === 2 ? '<span class="b great">Great</span>' : '') + (c.rep ? '<span class="b rep">repeat</span>' : '');

/* ================= state ================= */
const KEY = 'trip-planner:' + TRIP.id + ':v1';
let uid = 0, hist = [], S = null;
const newStop = k => ({ id: 's' + (++uid), k, n: CAT[k].n, a: CAT[k].a, h: CAT[k].h });
const freshPlan = () => ({ days: DEF.map(([sleep, ks, st]) => ({ sleep, st, stops: ks.filter(k => CAT[k]).map(newStop) })) });
try { const saved = JSON.parse(localStorage.getItem(KEY)); if (saved && saved.days) S = saved; } catch (e) {}
if (!S) S = freshPlan();
S.days.forEach(d => { d.stops = d.stops.filter(s => s.k === 'custom' || CAT[s.k]); });   // drop stops removed from the trip file
uid = Math.max(uid, ...S.days.flatMap(d => d.stops.map(s => +s.id.slice(1) || 0)));
S.tried = S.tried || {}; S.booked = S.booked || {};
for (const k in S.tried) if (/^\d+$/.test(k)) delete S.tried[k];                     // old index-based food ticks
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const change = fn => { hist.push(JSON.stringify(S)); if (hist.length > 40) hist.shift(); fn(); save(); render(); };
const ui = { edit: false, ideaCity: 'all', ideaTag: 'all', ideaFlags: new Set(), foodCity: 'all', foodType: 'all', foodFlags: new Set() };

/* ================= schedule ================= */
function leg(a, b) {
  const L = LEG[a + '|' + b] || LEG[b + '|' + a];
  if (L) return L;
  const d = km(HUB[a].ll, HUB[b].ll) * 1.3;
  return { t: Math.round((d / 140 + .6) * 4) / 4, m: 'Train', est: 1, how: ['No route stored for this pair; this is a rough estimate from distance. Check Google Maps or Navitime.'] };
}
const fare = (a, b) => leg(a, b).fare ?? Math.round(km(HUB[a].ll, HUB[b].ll) * 1.3 * (TRIP.currency.perKm || 25) / 100) * 100;
const fromHub = i => i ? S.days[i - 1].sleep : TRIP.start;

// Times, travel legs and warnings for one day. Pass a modified copy as d to test a change.
function dayInfo(i, d = S.days[i]) {
  let cur = fromHub(i), tr = 0, act = 0;
  const legs = [], tm = [], w = [], t0 = d.st ?? 8.5;
  let t = t0;
  const date = dateOf(i), ds = iso(date), dow = date.getDay();
  d.stops.forEach((s, j) => {
    const c = CAT[s.k] || {}, H = c.open || [];
    act += s.h;
    if (s.a !== cur) { const L = leg(cur, s.a); legs.push({ at: j, from: cur, to: s.a, L, dep: t }); tr += L.t; t += L.t; cur = s.a; }
    else { const x = j ? 0.35 : 0.25; tr += x; t += x; }
    if (c.after != null && t < c.after) t = c.after;
    if (H[0] != null && t < H[0]) t = H[0];
    if (c.at != null) { if (t > c.at + .1) w.push(['bad', 'You’d reach ' + s.n + ' at ' + clock(t) + ', after its ' + clock(c.at) + ' start.']); else t = c.at; }
    const st = t, en = t + s.h;
    tm.push([st, en]);
    if (H[1] != null) {
      if (st >= H[1]) w.push(['bad', s.n + ' closes around ' + clock(H[1]) + ' but you’d get there at ' + clock(st) + '. Move it earlier.']);
      else if (en > H[1] + .05) w.push(['', s.n + ' closes around ' + clock(H[1]) + ', so you’d only get ' + dur(H[1] - st) + ' there.']);
    }
    t = en;
  });
  if (d.sleep !== cur) { const L = leg(cur, d.sleep); legs.push({ at: d.stops.length, from: cur, to: d.sleep, L, dep: t }); tr += L.t; t += L.t; }
  d.stops.forEach(s => {
    const c = CAT[s.k];
    if (!c) return;
    if (c.dates && !c.dates.includes(ds)) w.push(['bad', s.n + ' only happens on ' + c.dates.map(x => dayName(fromIso(x))).join(' or ') + '.']);
    if (c.closed && c.closed.includes(dow)) w.push(['bad', s.n + ' is closed on ' + date.toLocaleDateString('en-US', { weekday: 'long' }) + 's.']);
  });
  if (legs.some(l => l.L.m === 'Bus')) w.push(['', 'Includes a bus leg: a reserved long-distance coach. Open the leg below for step-by-step details.']);
  if (legs.some(l => l.L.est)) w.push(['', 'One leg is a rough estimate; check it in a route app.']);
  legs.forEach(l => { if (l.L.warn) w.push(['', l.L.warn]); });
  const tot = act + tr;
  if (tot > 11.5) w.push(['bad', 'About ' + dur(tot) + ' of activity plus travel. This day is rushed; move something to a lighter day.']);
  if (t > 23) w.push(['', 'You’d finish around ' + clock(t) + '. That’s a late night.']);
  return { legs, tr, act, tot, w, tm, t0, end: t };
}
const pace = tot => tot > 11.5 ? ['Rushed', 'p-bad'] : tot > 9.5 ? ['Full', 'p-warn'] : ['Comfortable', 'p-ok'];
const nightsBy = () => { const n = {}; S.days.forEach(d => { if (!AIR.has(d.sleep)) n[d.sleep] = (n[d.sleep] || 0) + 1; }); return n; };
// Runs of consecutive nights in one place: [{hub, from, to}] (day indexes).
const segments = () => S.days.reduce((out, d, i) => { const last = out[out.length - 1]; if (last && last.hub === d.sleep) last.to = i; else out.push({ hub: d.sleep, from: i, to: i }); return out; }, []);
const onPlan = k => S.days.some(d => d.stops.some(s => s.k === k));
const visits = a => S.days.some((d, i) => d.sleep === a || fromHub(i) === a || d.stops.some(s => s.a === a));
const relevant = b => !b.k || onPlan(b.k) || (HUB[b.k] && visits(b.k));
const dayHubs = i => new Set([fromHub(i), S.days[i].sleep, ...S.days[i].stops.map(s => s.a)].filter(a => !AIR.has(a)));
const daysIn = a => S.days.map((_, i) => i).filter(i => S.days[i].stops.some(s => s.a === a) || (S.days[i].sleep === a && fromHub(i) === a));
const daysText = list => list.length ? (list[list.length - 1] - list[0] === list.length - 1 ? span(list[0], list[list.length - 1]) : list.map(i => md(dateOf(i))).join(', ')) : '';
// Hubs in the order the trip reaches them, then the rest.
const hubOrder = () => { const o = []; const add = a => { if (!AIR.has(a) && !o.includes(a)) o.push(a); }; S.days.forEach((d, i) => [fromHub(i), ...d.stops.map(s => s.a), d.sleep].forEach(add)); Object.keys(HUB).forEach(add); return o; };
function place(i) {
  const d = S.days[i], from = fromHub(i), nm = k => AIR.has(k) ? 'flight home' : short(k);
  if (d.sleep !== from) return nm(from) + ' → ' + nm(d.sleep);
  const x = [...new Set(d.stops.map(s => s.a).filter(a => a !== from))];
  return nm(from) + (x.length ? ' + ' + x.map(nm).join(', ') + ' day trip' : '');
}
const dayOpts = v => options(S.days.map((_, j) => [j, 'Day ' + (j + 1) + ' · ' + dayName(dateOf(j)) + ' · ' + place(j)]), v);
const routeUrl = stops => { const p = stops.map(s => CAT[s.k] && CAT[s.k].ll).filter(Boolean).map(ll => ll[1] + ',' + ll[0]); return p.length > 1 ? 'https://www.google.com/maps/dir/' + p.join('/') : ''; };

// Where an idea would go in a day: after the stop it's quickest to reach from (nearest walk in the
// same hub, else shortest ride). Never before landing or after the flight home.
function insertAt(i, d, c) {
  const n = d.stops.length, sysAt = j => d.stops[j] && isSys(d.stops[j].k), flight = j => sysAt(j) && AIR.has(d.stops[j].a);
  let best = null;
  for (let p = sysAt(0) && !flight(0) ? 1 : 0; p <= n - (flight(n - 1) ? 1 : 0); p++) {
    const prev = p ? d.stops[p - 1] : null, hub = prev ? prev.a : fromHub(i), pc = prev && CAT[prev.k];
    const walk = hub === c.a && c.ll && pc && pc.ll ? walkMin(pc.ll, c.ll) : null;
    const cost = hub === c.a ? (walk ?? 30) / 60 : leg(hub, c.a).t;
    if (!best || cost < best.cost) best = { at: p, near: walk != null ? prev : null, walk, cost };
  }
  return best || { at: n, near: null, walk: null };
}
function tryAdd(i, k) {
  const d = S.days[i], c = CAT[k], p = insertAt(i, d, c), stops = d.stops.slice();
  stops.splice(p.at, 0, { k, n: c.n, a: c.a, h: c.h });
  const before = dayInfo(i), after = dayInfo(i, { ...d, stops }), count = (I, sev) => I.w.filter(x => x[0] === sev).length;
  return { i, ...p, tot: after.tot, ok: count(after, 'bad') <= count(before, 'bad'), soft: count(after, '') - count(before, '') };
}
// The day an idea fits best: lightest resulting day, close to a planned stop, no new conflicts.
// Ideas off the route are tried as day trips from the nearest base.
function bestFit(k) {
  const c = CAT[k];
  const all = S.days.map((_, i) => i).filter(i => !AIR.has(S.days[i].sleep));   // not on fly-home days
  let days = all.filter(i => dayHubs(i).has(c.a)), base = null;
  if (!days.length) {
    const bases = [...new Set(S.days.map(d => d.sleep).filter(a => !AIR.has(a)))];
    if (!bases.length) return { best: null, base };
    base = bases.sort((x, y) => leg(x, c.a).t - leg(y, c.a).t)[0];
    days = all.filter(i => S.days[i].sleep === base || fromHub(i) === base);
  }
  const score = f => f.tot + (f.walk ?? 60) / 60 + f.soft / 2;
  let best = null;
  for (const i of days) { const f = tryAdd(i, k); if (f.ok && (!best || score(f) < score(best))) best = f; }
  return { best, base, fallback: days[0] ?? 0 };
}
const ideaKeys = () => Object.keys(CAT).filter(k => !isSys(k) && !onPlan(k));

/* ================= maps ================= */
// Esri Light/Dark Gray Canvas: quiet basemap + a separate label layer, English labels, no API key.
const TONE = matchMedia('(prefers-color-scheme: dark)').matches ? 'Dark' : 'Light';
const TILES = ['Base', 'Reference'].map(l => 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_' + TONE + '_Gray_' + l + '/MapServer/tile/{z}/{y}/{x}');
const TILE_ATTR = 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors';
const maps = {};
const LL = ll => [ll[1], ll[0]];   // our [lon, lat] → Leaflet [lat, lon]
function mapIn(id) {
  const el = $(id);
  if (!window.L) { el.innerHTML = '<p class="nomap">The map needs an internet connection.</p>'; return null; }
  if (!maps[id]) {
    const map = L.map(el, { scrollWheelZoom: false, zoomSnap: .5 });
    TILES.forEach((url, i) => L.tileLayer(url, { attribution: i ? '' : TILE_ATTR, maxNativeZoom: 16, maxZoom: 17 }).addTo(map));
    maps[id] = { map, layer: L.layerGroup().addTo(map) };
  }
  const m = maps[id];
  m.layer.clearLayers();
  m.map.invalidateSize();   // the view may just have been unhidden
  return m;
}
function pin(m, ll, cls, html, tip) {
  const size = cls === 'num' ? 26 : 14;
  const mk = L.marker(LL(ll), { icon: L.divIcon({ className: 'pin ' + cls, html: html == null ? '' : String(html), iconSize: [size, size] }), keyboard: false }).addTo(m.layer);
  if (tip) mk.bindTooltip(tip, { direction: 'top', offset: [0, -size / 2] });
  return mk;
}
function line(m, pts, cls, tip) {
  const l = L.polyline(pts.map(LL), { className: cls, interactive: !!tip }).addTo(m.layer);
  if (tip) l.bindTooltip(tip, { sticky: true });
}
function fit(m, pts, zoom) {
  if (pts.length > 1) m.map.fitBounds(L.latLngBounds(pts.map(LL)), { padding: [40, 40], maxZoom: 15 });
  else if (pts.length) m.map.setView(LL(pts[0]), zoom);
}

function drawRouteMap() {
  const m = mapIn('ov-map');
  if (!m) return;
  const segs = segments().filter(s => !AIR.has(s.hub)), bases = new Set(segs.map(s => s.hub)), pts = [], spurs = new Set();
  segs.forEach((s, n) => {
    if (n) { const a = segs[n - 1].hub; line(m, [HUB[a].ll, HUB[s.hub].ll], leg(a, s.hub).m === 'Flight' ? 'route fly' : 'route'); }
  });
  S.days.forEach((d, i) => d.stops.forEach(s => {
    if (bases.has(s.a) || AIR.has(s.a)) return;
    const from = fromHub(i), key = from + '|' + s.a;
    if (spurs.has(key) || AIR.has(from)) return;
    spurs.add(key);
    line(m, [HUB[from].ll, HUB[s.a].ll], 'spur');
    pts.push(HUB[s.a].ll);
    pin(m, HUB[s.a].ll, 'trip', '', esc(short(s.a)) + ' · day trip').on('click', () => { location.hash = '#day/' + i; });
  }));
  segs.forEach((s, n) => {
    pts.push(HUB[s.hub].ll);
    pin(m, HUB[s.hub].ll, 'num', n + 1, esc(short(s.hub)) + ' · ' + plural(s.to - s.from + 1, 'night')).on('click', () => { location.hash = '#day/' + s.from; });
  });
  fit(m, pts, 9);
}

function drawDayMap(i, food, ideas) {
  const m = mapIn('day-map');
  if (!m) return;
  const d = S.days[i], pts = [];
  let prev = null;
  d.stops.forEach((s, j) => {
    const c = CAT[s.k];
    if (!c || !c.ll) { prev = null; return; }
    if (prev && prev.a === s.a) { const w = walkMin(prev.ll, c.ll); line(m, [prev.ll, c.ll], w <= 45 ? 'walk' : 'hop', walkText(w)); }
    pts.push(c.ll);
    prev = { a: s.a, ll: c.ll };
  });
  food.forEach(f => pin(m, f.ll, 'food', '', esc(f.n)));
  ideas.forEach(x => pin(m, CAT[x.k].ll, 'idea', '', esc(CAT[x.k].n) + ' (idea)'));
  d.stops.forEach((s, j) => { const c = CAT[s.k]; if (c && c.ll) pin(m, c.ll, 'num', j + 1, esc(s.n)); });
  fit(m, pts.length ? pts : [HUB[AIR.has(d.sleep) ? fromHub(i) : d.sleep].ll], pts.length ? 15 : 11);
}

/* ================= views ================= */
const VIEWS = { overview: renderOverview, days: renderDays, day: renderDay, ideas: renderIdeas, food: renderFood, prep: renderPrep };

function renderOverview() {
  const segs = segments(), stays = segs.filter(s => !AIR.has(s.hub));
  let travel = 0;
  S.days.forEach((_, i) => { travel += dayInfo(i).tr; });
  const plan = [];
  S.days.forEach((d, i) => d.stops.forEach(s => { if (CAT[s.k] && !isSys(s.k)) plan.push({ s, c: CAT[s.k], i }); }));
  const hubs = hubOrder().filter(a => plan.some(p => p.s.a === a));
  const due = BOOK.filter(b => relevant(b) && !S.booked[b.id]).length;
  let n = 0;
  const route = '<ol class="route">' + segs.map(s => AIR.has(s.hub)
    ? '<li class="fly"><a href="#day/' + s.from + '">✈ Fly home <small>' + md(dateOf(s.from)) + '</small></a></li>'
    : '<li><a href="#day/' + s.from + '"><b>' + (++n) + '</b>' + esc(short(s.hub)) + ' <small>' + span(s.from, s.to) + ' · ' + plural(s.to - s.from + 1, 'night') + '</small></a></li>').join('') + '</ol>';
  $('ov-top').innerHTML = (TRIP.intro ? '<p class="lede">' + esc(TRIP.intro) + '</p>' : '') +
    '<p class="stats">' + [[S.days.length, 'day'], [new Set(stays.map(s => s.hub)).size, 'base'], [hubs.length, 'place']].map(([v, w]) => '<span><b>' + v + '</b>' + (v === 1 ? w : w + 's') + '</span>').join('') + '<span><b>~' + Math.round(travel) + 'h</b>getting around</span></p>' + route;
  drawRouteMap();

  const moments = plan.filter(p => p.c.rank === 1).map(({ s, c, i }) => {
    const chips = [];
    if (c.dates) chips.push(['hot', 'Only ' + c.dates.map(x => md(fromIso(x))).join(' & ')]);
    if (c.at != null) chips.push(['', 'Starts ' + clock(c.at)]);
    BOOK.filter(b => b.k === s.k).forEach(b => chips.push(S.booked[b.id] ? ['ok', 'Booked ✓'] : ['warn', 'Book: ' + b.when]));
    return '<a class="card moment" href="#day/' + i + '"><span class="when">' + dayName(dateOf(i)) + ' · Day ' + (i + 1) + ' · ' + esc(short(s.a)) + '</span><b>' + esc(s.n) + '</b>' +
      (c.d ? '<p>' + esc(c.d) + '</p>' : '') + (chips.length ? '<span class="chips">' + chips.map(chip).join('') + '</span>' : '') + '</a>';
  });
  const cities = hubs.map(a => {
    const h = HUB[a], ps = plan.filter(p => p.s.a === a && p.c.rank !== 1);
    const great = ps.filter(p => p.c.rank === 2), rest = ps.filter(p => !p.c.rank);
    return '<div class="card city"><h3>' + esc(h.n) + '<small>' + daysText(daysIn(a)) + '</small></h3>' + (h.why ? '<p>' + esc(h.why) + '</p>' : '') +
      (great.length ? '<ul>' + great.map(p => '<li><a href="#day/' + p.i + '">' + esc(p.s.n) + '</a></li>').join('') + '</ul>' : '') +
      (rest.length ? '<p class="also">Also: ' + rest.map(p => esc(label(p.s.n))).join(', ') + '</p>' : '') +
      (h.buy ? '<p class="buy"><b>Only here:</b> ' + esc(h.buy) + '</p>' : '') + '</div>';
  });
  $('ov-body').innerHTML = (due ? '<p class="duebar"><a href="#prep">' + plural(due, 'booking') + ' still to make →</a></p>' : '') +
    (moments.length ? '<h2>Big moments</h2><div class="grid">' + moments.join('') + '</div>' : '') +
    '<h2>Places to see</h2><div class="grid">' + cities.join('') + '</div>';
}

function renderDays() {
  const row = i => {
    const d = S.days[i], I = dayInfo(i), [pl, pc] = pace(I.tot);
    const stops = d.stops.filter(s => !isSys(s.k)).sort((a, b) => ((CAT[a.k] || {}).rank || 3) - ((CAT[b.k] || {}).rank || 3));
    const top = stops.slice(0, 3).map(s => (CAT[s.k] || {}).rank === 1 ? '<b>★ ' + esc(label(s.n)) + '</b>' : esc(label(s.n))).join(' · ') + (stops.length > 3 ? ' · +' + (stops.length - 3) + ' more' : '');
    const big = I.legs.slice().sort((a, b) => b.L.t - a.L.t)[0];
    const move = big && big.L.t >= .75 ? '<span class="mv">' + esc(big.L.m) + ' ' + dur(big.L.t) + ' → ' + esc(short(big.to)) + '</span>' : '';
    const sysOnly = d.stops.filter(s => isSys(s.k)).map(s => esc(s.n)).join(' · ');
    return '<a class="dayrow" href="#day/' + i + '"><span class="dd">' + dayName(dateOf(i)) + '<small>Day ' + (i + 1) + '</small></span>' +
      '<span class="what"><b>' + esc(place(i)) + '</b><span>' + (top || sysOnly) + '</span>' + move + '</span>' +
      '<span class="pace ' + pc + '">' + pl + (I.w.length ? ' · ⚠ ' + I.w.length : '') + '</span></a>';
  };
  $('v-days').innerHTML = segments().map(seg => {
    let html = '<h2 class="seg">' + (AIR.has(seg.hub) ? 'Fly home' : esc(hubName(seg.hub)) + '<small>' + span(seg.from, seg.to) + ' · ' + plural(seg.to - seg.from + 1, 'night') + '</small>') + '</h2>';
    for (let i = seg.from; i <= seg.to; i++) html += row(i);
    return html;
  }).join('') +
  '<div class="rowbtns"><button type="button" data-act="addday">+ Add a day</button>' + (S.days.length > 1 ? '<button type="button" data-act="delday">Remove the last day</button>' : '') + '</div>';
}

function nearbyFood(i) {
  const d = S.days[i], hubs = dayHubs(i), pts = d.stops.map(s => CAT[s.k] && CAT[s.k].ll).filter(Boolean);
  const open = FOOD.filter(f => f.ll && !closedOn(f, i));
  const near = open.filter(f => hubs.has(f.a) && pts.length).map(f => ({ ...f, walk: Math.min(...pts.map(p => walkMin(p, f.ll))) })).filter(f => f.walk <= 30).sort((a, b) => a.walk - b.walk);
  const home = AIR.has(d.sleep) ? fromHub(i) : d.sleep;
  return near.length ? near.slice(0, 4) : open.filter(f => f.a === home).slice(0, 4);
}
function couldAdd(i) {
  const hubs = dayHubs(i);
  return ideaKeys().filter(k => CAT[k].ll && hubs.has(CAT[k].a)).map(k => ({ k, ...tryAdd(i, k) }))
    .filter(x => x.ok && x.walk != null && x.walk <= 30).sort((a, b) => a.walk - b.walk).slice(0, 4);
}

function renderDay(i) {
  i = Math.min(Math.max(0, i), S.days.length - 1);
  const d = S.days[i], I = dayInfo(i), [pl, pc] = pace(I.tot), N = S.days.length;
  const pa = Math.min(100, I.act / 14 * 100), pt = Math.min(100 - pa, I.tr / 14 * 100);
  const food = nearbyFood(i), ideas = couldAdd(i);
  $('day-head').innerHTML = '<nav class="daynav"><a href="#days">← All days</a><span>' +
    (i > 0 ? '<a href="#day/' + (i - 1) + '">‹ Day ' + i + '</a>' : '') + (i < N - 1 ? '<a href="#day/' + (i + 1) + '">Day ' + (i + 2) + ' ›</a>' : '') + '</span></nav>' +
    '<div class="dtitle"><h2>' + dayName(dateOf(i)) + '<span>Day ' + (i + 1) + ' of ' + N + ' · ' + esc(place(i)) + '</span></h2>' +
    '<button type="button" id="edit" data-act="edit" aria-pressed="' + ui.edit + '">' + (ui.edit ? 'Done editing' : 'Edit day') + '</button></div>' +
    '<div class="load"><div class="tr"><div class="a" style="width:' + pa + '%"></div><div class="t" style="width:' + pt + '%"></div></div><b class="pace ' + pc + '">' + pl + ' · ' + dur(I.tot) + '</b></div>' +
    '<p class="meta">' + clock(I.t0) + ' – ' + clock(I.end) + ' · ' + dur(I.act) + ' doing things · ' + dur(I.tr) + ' getting around</p>' +
    I.w.map(([c, t]) => '<p class="warn ' + c + '">' + esc(t) + '</p>').join('');
  drawDayMap(i, food, ideas);

  const legRow = l => '<li class="leg' + (l.L.m === 'Bus' ? ' bus' : '') + '"><details><summary><b>' + esc(l.L.m) + ' ' + dur(l.L.t) + '</b><span>leave ~' + clock(l.dep) + '</span><span>' + esc(hubName(l.from)) + ' → ' + esc(hubName(l.to)) + '</span>' +
    (l.L.fare && l.L.m !== 'Flight' ? '<span>~' + money(l.L.fare) + '</span>' : '') + (l.L.est ? '<span class="est">estimate</span>' : '') + '<span class="more">how</span></summary><ol>' + l.L.how.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol></details></li>';
  const stopRow = (s, j) => {
    const c = CAT[s.k] || {}, at = I.tm[j][0];
    const time = c.at != null || c.sys ? clock(at) + ' sharp' : '~' + clock(at);
    const links = c.sys ? '' : ' · ' + ext(stopMap(s.n, s.a, c.ll), 'map') + ' · ' + ext(photosUrl(s.n + ' ' + hubName(s.a)), 'photos');
    const ctl = !ui.edit ? '' : '<div class="ctl"><select data-act="hrs" data-d="' + i + '" data-s="' + j + '" aria-label="Hours">' + hourOpts(s.h) + '</select>' +
      '<button type="button" data-act="up" data-d="' + i + '" data-s="' + j + '" aria-label="Move earlier">↑</button>' +
      '<button type="button" data-act="dn" data-d="' + i + '" data-s="' + j + '" aria-label="Move later">↓</button>' +
      '<select data-act="mv" data-d="' + i + '" data-s="' + j + '" aria-label="Move to day">' + dayOpts(i) + '</select>' +
      '<button type="button" data-act="rm" data-d="' + i + '" data-s="' + j + '" aria-label="Remove">✕</button></div>';
    return '<li class="stop"><span class="num">' + (j + 1) + '</span><div class="nm"><span class="tm">' + time + ' · ' + dur(s.h) + '</span>' + esc(s.n) + badges(c) +
      '<small>' + esc(c.d || hubName(s.a)) + links + '</small></div>' + ctl + '</li>';
  };
  let rows = '';
  d.stops.forEach((s, j) => { I.legs.filter(l => l.at === j).forEach(l => { rows += legRow(l); }); rows += stopRow(s, j); });
  I.legs.filter(l => l.at === d.stops.length).forEach(l => { rows += legRow(l); });

  const hubOpts = v => options(Object.keys(HUB).map(k => [k, AIR.has(k) ? 'Flight home' : hubName(k)]), v);
  const ideaOpts = '<option value="">Add from ideas…</option>' + hubOrder().map(a => { const ks = ideaKeys().filter(k => CAT[k].a === a); return ks.length ? '<optgroup label="' + esc(hubName(a)) + '">' + options(ks.map(k => [k, CAT[k].n])) + '</optgroup>' : ''; }).join('');
  const home = AIR.has(d.sleep) ? fromHub(i) : d.sleep;
  const editTop = !ui.edit ? '' : '<div class="editbar"><label>' + (i ? 'Start' : 'Land') + ' <select data-act="st" data-d="' + i + '">' + options(steps(5, 20).map(h => [h, clock(h)]), d.st ?? 8.5) + '</select></label>' +
      '<label>Sleep in <select data-act="sleep" data-d="' + i + '">' + hubOpts(d.sleep) + '</select></label></div>';
  const editAdd = !ui.edit ? '' : '<div class="addrow"><select data-act="add" data-d="' + i + '" aria-label="Add a stop to this day">' + ideaOpts + '</select>' +
      '<input id="cname" placeholder="Or add your own stop (name)" aria-label="Custom stop name">' +
      '<select id="carea" aria-label="Where">' + options(Object.keys(HUB).filter(k => !AIR.has(k)).map(k => [k, hubName(k)]), home) + '</select>' +
      '<select id="chrs" aria-label="Hours">' + hourOpts(2) + '</select><button type="button" data-act="custom" data-d="' + i + '">Add my stop</button></div>';
  const route = routeUrl(d.stops);
  $('day-body').innerHTML = editTop + '<ol class="tl">' + rows + '</ol>' + editAdd +
    (route ? '<p>' + ext(route, 'Today’s route in Google Maps') + '</p>' : '') +
    '<div class="side">' +
    (food.length ? '<h3>Eat nearby</h3><ul>' + food.map(f => '<li><span><b>' + esc(f.n) + '</b> · ' + esc(f.kind) + ' · ' + esc(f.cost || '') +
      '<small>' + (f.walk != null ? walkText(f.walk) + ' from your stops · ' : '') + esc(f.area || '') + ' · ' + ext(mapsUrl((f.jp || f.n) + ' ' + hubName(f.a)), 'map') + '</small></span></li>').join('') + '</ul><p class="meta"><a href="#food">All food picks →</a></p>' : '') +
    (ideas.length ? '<h3>Could add</h3><ul>' + ideas.map(x => { const c = CAT[x.k]; return '<li><span><b>' + esc(c.n) + '</b><small>+' + dur(c.h) + ' · ' + walkText(x.walk) + ' from ' + esc(label(x.near.n)) + ' · day becomes ' + dur(x.tot) + ' (' + pace(x.tot)[0] + ')</small></span>' +
      '<button type="button" data-act="addk" data-k="' + x.k + '" data-d="' + i + '">Add</button></li>'; }).join('') + '</ul><p class="meta"><a href="#ideas">More ideas →</a></p>' : '') +
    '</div>';
}

const TAGS = [['all', 'All'], ['anime', 'Games & anime'], ['tech', 'Tech'], ['culture', 'Shrines & castles'], ['shopping', 'Shopping & flagships'], ['night', 'Nightlife'], ['local', 'Local & quirky'], ['craft', 'Crafts & workshops'], ['food', 'Food & drink'], ['views', 'Views & nature']];
const IDEA_FLAGS = [['quick', '≤ 1.5 h', c => c.h <= 1.5], ['evening', 'Evening', c => (c.after || 0) >= 17 || (c.open && c.open[1] >= 21)], ['free', 'No entry fee', c => !c.fee]];
const chipRow = (group, pairs, multi) => '<div class="chiprow' + (multi ? ' flags' : '') + '">' + pairs.map(([v, t]) =>
  '<button type="button" data-act="' + (multi ? 'flag' : 'pick') + '" data-g="' + group + '" data-v="' + v + '" aria-pressed="' + (multi ? ui[group].has(v) : ui[group] === v) + '">' + esc(t) + '</button>').join('') + '</div>';

function renderIdeas() {
  const all = ideaKeys(), hubs = hubOrder().filter(a => all.some(k => CAT[k].a === a));
  const ks = all.filter(k => (ui.ideaCity === 'all' || CAT[k].a === ui.ideaCity) && (ui.ideaTag === 'all' || (CAT[k].tags || []).includes(ui.ideaTag)) &&
    IDEA_FLAGS.every(([f, , test]) => !ui.ideaFlags.has(f) || test(CAT[k])));
  const card = k => {
    const c = CAT[k], { best, base, fallback } = bestFit(k);
    const ride = base ? 'day trip from ' + esc(short(base)) + ', ' + dur(leg(base, c.a).t) + ' each way' : '';
    const meta = [dur(c.h), c.open ? clock(c.open[0]) + '–' + clock(c.open[1]) : '', c.after ? 'best after ' + clock(c.after) : '', c.fee ? '~' + money(c.fee) : '', c.closed ? 'closed ' + c.closed.map(x => WEEK[x]).join('/') : ''].filter(Boolean).join(' · ');
    const fitText = best
      ? 'Fits <b>Day ' + (best.i + 1) + '</b> (' + dayName(dateOf(best.i)) + ')' + ' · ' + (ride || (best.near ? walkText(best.walk) + ' from ' + esc(label(best.near.n)) : best.at === S.days[best.i].stops.findIndex(s => !isSys(s.k)) ? 'first thing that day' : 'end of the day')) + ' · day becomes ' + dur(best.tot) + ' (' + pace(best.tot)[0] + ')'
      : (ride ? 'A ' + ride + ', but no day has room as planned.' : 'No day has room as planned; pick one anyway.');
    return '<article class="card"><h3>' + esc(c.n) + badges(c) + '</h3>' + (c.d ? '<p>' + esc(c.d) + '</p>' : '') + '<p class="meta">' + meta + '</p>' +
      '<p class="fit">' + fitText + '</p><div class="add"><select id="pick-' + k + '" aria-label="Day for ' + esc(c.n) + '">' + dayOpts(best ? best.i : fallback) + '</select>' +
      '<button type="button" data-act="addk" data-k="' + k + '">Add</button></div>' +
      '<p class="meta">' + ext(stopMap(c.n, c.a, c.ll), 'map') + ' · ' + ext(photosUrl(c.n + ' ' + hubName(c.a)), 'photos') + (c.src ? ' · ' + ext(c.src, 'info') : '') + '</p></article>';
  };
  const order = (a, b) => ((CAT[a].rank || 3) - (CAT[b].rank || 3)) || CAT[a].h - CAT[b].h;
  $('v-ideas').innerHTML = '<p class="lede">Side quests to tack onto a day. Each one shows the day it fits best: nearest to a planned stop, with the lightest load and no new conflicts. ' + (all.length - ks.length ? ks.length + ' of ' + all.length + ' shown.' : '') + '</p>' +
    '<div class="filters">' + chipRow('ideaCity', [['all', 'Everywhere'], ...hubs.map(a => [a, short(a)])]) + chipRow('ideaTag', TAGS) + chipRow('ideaFlags', IDEA_FLAGS, true) + '</div>' +
    (ks.length ? hubs.filter(a => ks.some(k => CAT[k].a === a)).map(a => '<h2 class="hub">' + esc(hubName(a)) + '<small>' + (daysText(daysIn(a)) || 'not on the route yet') + '</small></h2><div class="grid">' +
      ks.filter(k => CAT[k].a === a).sort(order).map(card).join('') + '</div>').join('') : '<p>No ideas match those filters.</p>');
}

const FOOD_TYPES = [['all', 'All'], ['noodles', 'Ramen & noodles'], ['seafood', 'Sushi & seafood'], ['izakaya', 'Izakaya & bars'], ['meat', 'Beef, BBQ & katsu'], ['local', 'Local specialties'], ['casual', 'Casual & quick'], ['sweets', 'Sweets & cafés']];
const FOOD_FLAGS = [['group', 'Seats 4+', f => f.seats >= 4], ['walkin', 'No reservation needed', f => /^walk/i.test(f.book || '')]];
function nearestStop(f) {
  let best = null;
  if (f.ll) S.days.forEach((d, i) => !closedOn(f, i) && d.stops.forEach(s => { const c = CAT[s.k]; if (c && c.ll && s.a === f.a) { const w = walkMin(c.ll, f.ll); if (!best || w < best.walk) best = { i, s, walk: w }; } }));
  return best && best.walk <= 30 ? best : null;
}
function renderFood() {
  const hubs = hubOrder().filter(a => FOOD.some(f => f.a === a));
  const types = FOOD_TYPES.filter(([t]) => t === 'all' || FOOD.some(f => f.type === t));
  const list = FOOD.filter(f => (ui.foodCity === 'all' || f.a === ui.foodCity) && (ui.foodType === 'all' || f.type === ui.foodType) && FOOD_FLAGS.every(([g, , test]) => !ui.foodFlags.has(g) || test(f)));
  const been = FOOD.filter(f => S.tried[f.id]).length;
  const card = f => {
    const near = nearestStop(f), sym = (f.cost || CUR)[0];
    const seats = f.seats >= 5 ? 'Seats 5+' : f.seats >= 4 ? 'Seats 4' : 'Counter seats: split into pairs';
    return '<article class="card fd' + (S.tried[f.id] ? ' done' : '') + '"><h3><span>' + esc(f.n) + (f.jp ? '<small>' + esc(f.jp) + '</small>' : '') + '</span>' +
      '<label><input type="checkbox" data-tried="' + esc(f.id) + '"' + (S.tried[f.id] ? ' checked' : '') + '> Been</label></h3>' +
      '<p class="kind">' + esc(f.kind) + ' · ' + sym.repeat(f.price || 1) + (f.cost ? ' <span class="meta">' + esc(f.cost) + '</span>' : '') + '</p>' +
      (f.why ? '<p>' + esc(f.why) + '</p>' : '') +
      '<p class="meta">' + [esc(f.area), seats, esc(f.book), esc(f.hours), f.closed && f.closed.length ? 'closed ' + f.closed.map(x => WEEK[x]).join('/') : ''].filter(Boolean).join(' · ') + '</p>' +
      (near ? '<p class="near">Near <a href="#day/' + near.i + '">Day ' + (near.i + 1) + '</a>: ' + esc(label(near.s.n)) + ', ' + walkText(near.walk) + '</p>' : '') +
      '<p class="meta">' + ext(mapsUrl((f.jp || f.n) + ' ' + hubName(f.a)), 'Google Maps') + (f.src ? ' · ' + ext(f.src, esc(f.rating || 'Reviews')) : '') + '</p></article>';
  };
  $('v-food').innerHTML = (TRIP.foodTips ? '<details class="panel tipsbox" open><summary>How to eat well without the lines</summary><ul>' + TRIP.foodTips.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul></details>' : '') +
    '<div class="filters">' + chipRow('foodCity', [['all', 'Everywhere'], ...hubs.map(a => [a, short(a)])]) + chipRow('foodType', types) + chipRow('foodFlags', FOOD_FLAGS, true) + '</div>' +
    '<p class="meta">' + been + ' of ' + FOOD.length + ' tried. Hours and closed days change; check Google Maps the day before.</p>' +
    (list.length ? hubs.filter(a => list.some(f => f.a === a)).map(a => '<h2 class="hub">' + esc(hubName(a)) + '<small>' + daysText(daysIn(a)) + '</small></h2>' +
      (HUB[a].eats ? '<p class="eats"><b>Try here:</b> ' + esc(HUB[a].eats) + '</p>' : '') +
      '<div class="grid">' + list.filter(f => f.a === a).map(card).join('') + '</div>').join('') : '<p>No restaurants match those filters.</p>');
}

function renderPrep() {
  const items = BOOK.filter(relevant).sort((a, b) => !!S.booked[a.id] - !!S.booked[b.id]);
  $('v-prep').innerHTML =
    (items.length ? '<h2>Book by</h2><ul class="panel book">' + items.map(b => '<li' + (S.booked[b.id] ? ' class="done"' : '') + '><label><input type="checkbox" data-book="' + esc(b.id) + '"' + (S.booked[b.id] ? ' checked' : '') + '><span><b>' + esc(b.when) + '</b> ' + esc(b.what) + '</span></label></li>').join('') + '</ul>' : '') +
    (TRIP.tips ? '<h2>' + esc(TRIP.tipsTitle || 'Logistics') + '</h2><div class="panel tips">' + TRIP.tips.map(([h, t]) => '<p><b>' + esc(h) + '</b> ' + esc(t) + '</p>').join('') + '</div>' : '') +
    '<h2>Budget per person</h2><p class="lede">Hotels assume two people per twin room. Train fares and entry fees come from the plan, so they change when you move stops. These are recent typical prices, and flight prices change quickly.</p>' +
    '<div class="bud"><div class="panel in" id="bin"></div><div class="panel"><p class="tot" id="btot"></p><div class="rows" id="brows"></div><p class="note" id="bnote"></p></div></div>' +
    '<h2>Share or start over</h2><p class="lede">Your edits are saved in this browser only. Copy the plan as text for the group chat, or go back to the plan in the trip file (budget and checkboxes are kept).</p>' +
    '<div class="rowbtns"><button type="button" data-act="copy">Copy plan as text</button><button type="button" data-act="reset">Reset to the default plan</button></div><textarea id="out" hidden rows="10" aria-label="Plan text"></textarea>';
  renderBudgetInputs();
}

/* ----- budget ----- */
const BDEF = { fx: TRIP.currency.perUsd, food: TB.foodDefault, local: TB.local, misc: TB.misc, rate: { ...TB.rate }, fl: {} };
function renderBudgetInputs() {
  if (!S.b) S.b = JSON.parse(JSON.stringify(BDEF));
  const b = S.b, n = nightsBy();
  const row = (id, l, v, step) => '<label for="' + id + '">' + l + '</label><input id="' + id + '" type="number" inputmode="decimal" min="0" step="' + (step || 1) + '" value="' + v + '">';
  $('bin').innerHTML = '<h3>Flights</h3>' + TB.flights.map(f => row('b-f-' + f.id, esc(f.label) + ' ($)', b.fl && b.fl[f.id] != null ? b.fl[f.id] : f.usd, 10)).join('') +
    '<h3>Hotel per person per night ($)</h3>' + Object.keys(n).map(k => row('b-r-' + k, esc(hubName(k)) + ' × ' + plural(n[k], 'night'), b.rate[k] ?? TB.defaultRate, 5)).join('') +
    '<h3>Each day</h3><label for="b-food">Food per day</label><select id="b-food">' + TB.food.map(([v, t]) => '<option value="' + v + '"' + (+b.food === v ? ' selected' : '') + '>' + t + ' ' + money(v) + '</option>').join('') + '</select>' +
    row('b-local', 'Subways & buses (' + CUR + '/day)', b.local, 100) + row('b-misc', 'Souvenirs & extras ($)', b.misc, 25) + row('b-fx', CUR + ' per $1', b.fx, 1);
  calcBudget();
}
function calcBudget() {
  const b = S.b, n = nightsBy(), fx = +b.fx || TRIP.currency.perUsd, days = S.days.length;
  let rail = 0, fees = 0;
  S.days.forEach((d, i) => { dayInfo(i).legs.forEach(l => { rail += fare(l.from, l.to); }); d.stops.forEach(s => { fees += (CAT[s.k] && CAT[s.k].fee) || 0; }); });
  const hotel = Object.keys(n).reduce((t, k) => t + n[k] * +(b.rate[k] ?? TB.defaultRate), 0);
  const flights = TB.flights.reduce((t, f) => t + +(b.fl && b.fl[f.id] != null ? b.fl[f.id] : f.usd), 0);
  const R = [['Flights', flights], ['Hotels', hotel], ['Food', b.food * days / fx], ['Trains & buses', rail / fx], ['Local transit', b.local * days / fx], ['Tickets & entry', fees / fx], ['Souvenirs & extras', +b.misc]];
  const tot = R.reduce((t, r) => t + r[1], 0), mx = Math.max(...R.map(r => r[1]));
  $('btot').innerHTML = usd(tot) + '<small>per person for ' + days + ' days · ' + usd(tot - flights) + ' once you land (~' + usd((tot - flights) / days) + '/day)</small>';
  $('brows').innerHTML = R.map(([l, v]) => '<div class="r' + (v === mx ? ' hl' : '') + '"><span>' + l + '</span><div class="tr"><div style="width:' + (v / mx * 100).toFixed(1) + '%"></div></div><b>' + usd(v) + '</b></div>').join('');
  $('bnote').textContent = 'Individual train and bus tickets total about ' + money(rail) + '. ' + (TB.note || '');
}

/* ----- share ----- */
async function copyPlan(btn) {
  const txt = S.days.map((d, i) => {
    const I = dayInfo(i);
    return dayName(dateOf(i)) + ' — sleep: ' + (AIR.has(d.sleep) ? 'flight home' : hubName(d.sleep)) + '\n' +
      d.stops.map((s, j) => '  • ' + (CAT[s.k] && CAT[s.k].at != null ? clock(I.tm[j][0]) : slot(I.tm[j][0])) + ': ' + s.n + ' (' + hubName(s.a) + ')').join('\n') +
      (I.legs.length ? '\n  Travel: ' + I.legs.map(l => hubName(l.from) + '→' + hubName(l.to) + ' ' + l.L.m + ' ' + dur(l.L.t)).join('; ') : '');
  }).join('\n\n');
  const out = $('out');
  try { await navigator.clipboard.writeText(txt); btn.textContent = 'Copied'; out.hidden = true; }
  catch (e) { out.hidden = false; out.value = txt; out.focus(); out.select(); btn.textContent = 'Select + copy below'; }
  setTimeout(() => { btn.textContent = 'Copy plan as text'; }, 1800);
}

/* ================= router + events ================= */
function render() {
  const [v0, n] = location.hash.slice(1).split('/'), v = VIEWS[v0] ? v0 : 'overview';
  for (const k in VIEWS) $('v-' + k).hidden = k !== v;
  const tab = '#' + (v === 'day' ? 'days' : v);
  document.querySelectorAll('.tabs a').forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === tab ? 'page' : 'false'));
  $('undo').hidden = !hist.length;
  $('title').textContent = TRIP.title + ', ' + span(0, S.days.length - 1);
  document.title = TRIP.title + ' trip planner';
  VIEWS[v](+n || 0);
}
function toast(html) {
  const t = $('toast');
  t.innerHTML = html; t.hidden = false;
  clearTimeout(toast.timer); toast.timer = setTimeout(() => { t.hidden = true; }, 5000);
}

function act(t) {
  const a = t.dataset.act, i = +t.dataset.d, j = +t.dataset.s, D = S.days;
  switch (a) {
    case 'pick': ui[t.dataset.g] = t.dataset.v; return render();
    case 'flag': { const set = ui[t.dataset.g], v = t.dataset.v; if (set.has(v)) set.delete(v); else set.add(v); return render(); }
    case 'edit': ui.edit = !ui.edit; return render();
    case 'undo': if (hist.length) { S = JSON.parse(hist.pop()); save(); render(); } return;
    case 'copy': return copyPlan(t);
    case 'reset': return change(() => { const keep = { b: S.b, tried: S.tried, booked: S.booked }; uid = 0; S = Object.assign(freshPlan(), keep); });
    case 'up': return change(() => { const x = D[i].stops; if (j > 0) [x[j - 1], x[j]] = [x[j], x[j - 1]]; else if (i > 0) D[i - 1].stops.push(x.shift()); });
    case 'dn': return change(() => { const x = D[i].stops; if (j < x.length - 1) [x[j + 1], x[j]] = [x[j], x[j + 1]]; else if (i < D.length - 1) D[i + 1].stops.unshift(x.pop()); });
    case 'mv': { const to = +t.value; if (to !== i) change(() => { D[to].stops.push(D[i].stops.splice(j, 1)[0]); }); return; }
    case 'rm': return change(() => { D[i].stops.splice(j, 1); });
    case 'hrs': return change(() => { D[i].stops[j].h = +t.value; });
    case 'sleep': return change(() => { D[i].sleep = t.value; });
    case 'st': return change(() => { D[i].st = +t.value; });
    case 'add': case 'addk': {
      const k = a === 'add' ? t.value : t.dataset.k;
      if (!k) return;
      const to = t.dataset.d != null ? i : +$('pick-' + k).value;
      change(() => { D[to].stops.splice(insertAt(to, D[to], CAT[k]).at, 0, newStop(k)); });
      if (location.hash.slice(1) !== 'day/' + to) toast('Added ' + esc(CAT[k].n) + ' to <a href="#day/' + to + '">Day ' + (to + 1) + '</a>.');
      return;
    }
    case 'custom': {
      const n = $('cname').value.trim(), area = $('carea').value, h = +$('chrs').value;
      if (n) change(() => { D[i].stops.push({ id: 's' + (++uid), k: 'custom', n, a: area, h }); });
      return;
    }
    case 'addday': return change(() => { const last = D[D.length - 1]; D.push({ sleep: AIR.has(last.sleep) ? (D.length > 1 ? D[D.length - 2].sleep : TRIP.start) : last.sleep, st: 9, stops: [] }); });
    case 'delday': return change(() => { const last = D.pop(); if (D.length) D[D.length - 1].stops.push(...last.stops.filter(s => !CAT[s.k])); });
  }
}
document.addEventListener('click', e => { const t = e.target.closest('[data-act]'); if (t && t.tagName !== 'SELECT') act(t); });
document.addEventListener('change', e => {
  const t = e.target;
  if (t.tagName === 'SELECT' && t.dataset.act) act(t);
  else if (t.dataset.tried) { S.tried[t.dataset.tried] = t.checked; save(); render(); }
  else if (t.dataset.book) { S.booked[t.dataset.book] = t.checked; save(); render(); }
  else if (t.id === 'b-food') { S.b.food = +t.value; calcBudget(); save(); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (!t.id || !t.id.startsWith('b-') || t.id === 'b-food') return;
  const b = S.b, v = +t.value;
  if (t.id.startsWith('b-f-')) { b.fl = b.fl || {}; b.fl[t.id.slice(4)] = v; }
  else if (t.id.startsWith('b-r-')) b.rate[t.id.slice(4)] = v;
  else b[{ 'b-local': 'local', 'b-misc': 'misc', 'b-fx': 'fx' }[t.id]] = v;
  calcBudget(); save();
});
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
render();
})();
