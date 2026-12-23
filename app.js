// Trip planner engine. Generic: everything trip-specific lives in data/<trip>.js (window.TRIP).
// Sections: helpers · state · schedule · maps · views (overview, days, day, ideas, food, prep) · events.
(() => {
'use strict';
const $ = id => document.getElementById(id);
const TRIP = window.TRIP;
if (!TRIP) { document.querySelector('main').innerHTML = '<p>No trip data loaded. Check data/trips.js.</p>'; return; }
// Versions: alternative plans in one trip file, opened with ?v=<id> (the first is the default). A version's fields
// replace the trip's; budget merges one level deep, and HUB per place (so a version can change just where you stay);
// skip drops hubs it never visits, with their stops and restaurants; a stop with only:[version ids] is dropped from
// the other versions. A version with its own budget.rate keeps its own
// lodging prices, so the version cards can compare plans that sleep in the same places for different prices.
const VERS = TRIP.VERSIONS || [];
const VER = VERS.find(v => v.id === new URLSearchParams(location.search).get('v')) || VERS[0];
const BASE = { DEF: TRIP.DEF, budget: TRIP.budget };                 // before any version changes them,
const ALL = { HUB: { ...TRIP.HUB }, CAT: { ...TRIP.CAT } };          // so the other versions can be costed too
if (VER) {
  const { id, name, note, skip, budget, HUB: hubs, ...over } = VER;
  Object.assign(TRIP, over);
  if (budget) TRIP.budget = { ...TRIP.budget, ...budget };
  if (hubs) for (const k in hubs) TRIP.HUB[k] = { ...TRIP.HUB[k], ...hubs[k] };   // new objects: ALL.HUB keeps the originals
  if (skip) {
    skip.forEach(a => { delete TRIP.HUB[a]; });
    for (const k in TRIP.CAT) if (skip.includes(TRIP.CAT[k].a)) delete TRIP.CAT[k];
    TRIP.FOOD = (TRIP.FOOD || []).filter(f => !skip.includes(f.a));
  }
  for (const k in TRIP.CAT) if (TRIP.CAT[k].only && !TRIP.CAT[k].only.includes(id)) delete TRIP.CAT[k];   // stops that belong to other versions
}
const verUrl = v => { const q = new URLSearchParams(location.search); q.set('v', v); return '?' + q; };
const { HUB, LEG, CAT, DEF } = TRIP;
const FOOD = TRIP.FOOD || [], BOOK = TRIP.BOOK || [], TB = TRIP.budget, CUR = TRIP.currency.sym;
const AIR = new Set(TRIP.airports || []);
const hubOk = a => !a || !!HUB[a];   // a tip or must-know tied to a place shows only in versions that go there
// A stop that is also a restaurant (food:'id') takes its pin, hours and description from the restaurant, so they're written once.
for (const c of Object.values(CAT)) {
  const f = c.food && FOOD.find(x => x.id === c.food);
  if (f) { c.ll ??= f.ll; c.open ??= f.open; c.closed ??= f.closed; c.src ??= f.src; c.d ??= [f.kind + (f.area ? ' · ' + f.area : ''), f.why].filter(Boolean).join('. '); }
}
// Road trips (drive:true): "nearby" means a short drive, not a walk, and home is a hub in airports. The wording
// below defaults to a fly-in, train-and-hotel trip; road trips get their own, and any trip can override words.
const DRIVE = !!TRIP.drive, NEAR = DRIVE ? 45 : 30;   // how far "nearby" reaches, in minutes
const W = Object.assign({
  start: '✈ Land Day 1', land: 'Land', home: 'home', homeRow: 'Fly home', homeIcon: '✈', homeOpt: 'Flight home',
  lodging: 'Hotels', lodgingOne: 'Hotel', stay: 'hotel stay', transit: 'Trains & buses', local: 'Local transit', localInput: 'Subways & buses',
  fare: ' per person', transitNote: 'Individual train and bus tickets total about', mode: 'Train', routeApp: 'Google Maps or Navitime', city: 'All cities',
  assume: 'Hotels are per person (two to a twin room). Fares and entry fees follow the plan. Flight prices move fast.',
  foodTips: 'How to eat well without the lines'
}, DRIVE ? {
  start: '🚗 Leave home', land: 'Leave', home: 'home', homeRow: 'Drive home', homeIcon: '🏠', homeOpt: 'Home',
  lodging: 'Stays', lodgingOne: 'Stay', stay: 'stay', transit: 'Gas', local: 'Park fees & parking', localInput: 'Park fees & parking',
  fare: ' in gas per person', transitNote: 'Gas for the drives comes to about', mode: 'Drive', routeApp: 'Google Maps', city: 'All places',
  assume: 'Stays are per person (two to a room). Gas and entry fees follow the plan.', foodTips: 'Eating on the road'
} : {}, TRIP.words || {});

/* ================= helpers ================= */
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const clock = h => { const m = Math.round(h * 60), H = Math.floor(m / 60) % 24; return (H % 12 || 12) + (m % 60 ? ':' + pad(m % 60) : '') + (H < 12 ? ' AM' : ' PM'); };
// Durations and planned times are estimates, so they show to the nearest 5 minutes: 2.85 → '2h 50m', 10.85 → 'about 10:50 AM'.
const dur = h => { const m = Math.round(h * 12) * 5, H = Math.floor(m / 60), M = m % 60; return H ? H + 'h' + (M ? ' ' + M + 'm' : '') : M + 'm'; };
const near5 = h => clock(Math.round(h * 12) / 12), about = h => 'about ' + near5(h);
const slot = h => h < 11 ? 'Morning' : h < 14 ? 'Midday' : h < 17.5 ? 'Afternoon' : 'Evening';
const FILE0 = new Date(TRIP.startDate[0], TRIP.startDate[1] - 1, TRIP.startDate[2]);   // Day 1 in the trip file
const day0 = () => S.start ? fromIso(S.start) : FILE0;                                  // Day 1 now: the date picked in Overview, if any
const plusDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const movedBy = () => Math.round((day0() - FILE0) / 864e5);                              // days from the file's date
const dateOf = i => plusDays(day0(), i);
const closedOn = (x, i) => !!(x.closed && x.closed.includes(dateOf(i).getDay()));
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const fromIso = s => new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8));
const dayName = d => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
const md = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const span = (i, j) => { const a = dateOf(i), b = dateOf(j); return i === j ? md(a) : md(a) + '–' + (a.getMonth() === b.getMonth() ? b.getDate() : md(b)); };
// Sunrise and sunset at a pin, in local hours (NOAA's formulas, good to a couple of minutes, so they work offline).
// Needs the trip's time zone (tz); null without one.
function sunAt(ll, date) {
  if (!TRIP.tz || !ll) return null;
  const R = Math.PI / 180, noon = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 12);
  const g = 2 * Math.PI / 365 * ((noon - Date.UTC(date.getFullYear(), 0, 1, 12)) / 864e5);
  const eq = 229.18 * (.000075 + .001868 * Math.cos(g) - .032077 * Math.sin(g) - .014615 * Math.cos(2 * g) - .040849 * Math.sin(2 * g));
  const dec = .006918 - .399912 * Math.cos(g) + .070257 * Math.sin(g) - .006758 * Math.cos(2 * g) + .000907 * Math.sin(2 * g) - .002697 * Math.cos(3 * g) + .00148 * Math.sin(3 * g);
  const x = Math.cos(90.833 * R) / (Math.cos(ll[1] * R) * Math.cos(dec)) - Math.tan(ll[1] * R) * Math.tan(dec);
  if (Math.abs(x) > 1) return null;   // no sunrise or sunset that day
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: TRIP.tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(noon).map(q => [q.type, +q.value]));
  const off = (Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - noon) / 36e5, ha = Math.acos(x) / R;
  return { rise: (720 - 4 * (ll[0] + ha) - eq) / 60 + off, set: (720 - 4 * (ll[0] - ha) - eq) / 60 + off };
}
// Is a date outside a stop's season, [[month, day], [month, day]]? A season can run over New Year.
const outOf = (se, d) => { const v = (d.getMonth() + 1) * 100 + d.getDate(), a = se[0][0] * 100 + se[0][1], b = se[1][0] * 100 + se[1][1]; return a <= b ? v < a || v > b : v < a && v > b; };
const seasonText = se => se.map(([m, d]) => md(new Date(2027, m - 1, d))).join(' – ');
const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const hubName = a => HUB[a] ? HUB[a].n : a;
const short = a => HUB[a] ? HUB[a].sn || HUB[a].n : a;
const label = n => n.split(/[:(+]/)[0].trim();           // "Ginza: Onitsuka Tiger…" → "Ginza"
const isSys = k => !!(CAT[k] && CAT[k].sys);
const money = v => CUR + Math.round(v).toLocaleString('en-US');
const usd = v => '$' + Math.round(v).toLocaleString('en-US');
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const km = (a, b) => { const r = Math.PI / 180, x = Math.sin((b[1] - a[1]) * r / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin((b[0] - a[0]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
// Minutes between two points, to the nearest 5: a walk (straight line + 25% at 4.8 km/h), or on road trips a
// drive (straight line + 30% at 60 km/h).
const awayMin = (a, b) => Math.round(km(a, b) * (DRIVE ? 1.3 : 1.25 / 4.8 * 60) / 5) * 5 || 5;
const awayText = m => DRIVE ? (m < 60 ? m + ' min' : dur(m / 60)) + ' drive' : m <= 45 ? m + ' min walk' : 'train or taxi';
const ext = (href, text) => '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + text + '</a>';
const mapsUrl = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const photosUrl = q => 'https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(q);
const stopMap = (n, a, ll) => mapsUrl(ll ? ll[1] + ',' + ll[0] : label(n) + ' ' + hubName(a));
const options = (pairs, v) => pairs.map(([val, text]) => '<option value="' + esc(val) + '"' + (String(val) === String(v) ? ' selected' : '') + '>' + esc(text) + '</option>').join('');
const steps = (a, b) => { const o = []; for (let h = a; h <= b; h += .5) o.push(h); return o; };
const hourOpts = v => options(steps(.5, 10).map(h => [h, dur(h)]), v);
const chip = ([cls, text]) => '<span class="chip ' + cls + '">' + esc(text) + '</span>';
const seatsText = f => f.seats == null ? '' : f.seats >= 5 ? 'Tables for 5 or more' : f.seats >= 4 ? 'Tables for 4' : 'Counter seats, so split into pairs';
const closedText = cl => cl && cl.length ? 'closed ' + cl.map(x => WEEK[x]).join('/') : '';
const openMeta = c => [c.open ? (c.open[1] - c.open[0] >= 24 ? 'open all day' : 'open ' + clock(c.open[0]) + '–' + clock(c.open[1])) : '', c.after ? 'best after ' + clock(c.after) : '', c.sun != null ? 'timed for sunset' : c.rise != null ? 'timed for sunrise' : '', c.season ? 'usually open ' + seasonText(c.season) : '', c.fee ? 'about ' + money(c.fee) + ' per person' : '', closedText(c.closed)].filter(Boolean).join(' · ');
// A restaurant's practical facts, for its map popup and its row in Food.
const foodFacts = f => [['Where', f.area], ['Cost', f.cost], ['Hours', [f.hours, closedText(f.closed)].filter(Boolean).join('; ')], ['Seating', seatsText(f)], ['Booking', f.book]]
  .filter(x => x[1]).map(([l, v]) => '<b>' + l + ':</b> ' + esc(v)).join('<br>');
const ideaMeta = c => ['takes ' + dur(c.h), openMeta(c)].filter(Boolean).join(' · ');
// A row that opens on tap: a title, one line of facts, and the rest underneath. Without a body it doesn't open.
// The id keeps it open when the page re-renders.
const fold = (id, title, facts, body) => {
  const head = '<span class="t">' + title + '</span>' + (facts ? '<span class="f">' + facts + '</span>' : '');
  return body ? '<details class="fold" data-id="' + esc(id) + '"><summary>' + head + '</summary><div class="more">' + body + '</div></details>' : '<div class="fold">' + head + '</div>';
};
const badges = c => (c.rank === 1 ? '<span class="b must">Must-see</span>' : c.rank === 2 ? '<span class="b great">Great</span>' : '') + (c.rep ? '<span class="b rep">Been before</span>' : '');

/* ================= state ================= */
// With versions, each version saves its own days; the budget, the checkboxes (booked, tried) and the start date are shared.
const KEY0 = 'trip-planner:' + TRIP.id + ':v1', verKey = id => 'trip-planner:' + TRIP.id + ':' + id + ':v1';
const KEY = VER ? verKey(VER.id) : KEY0, SKEY = VER ? 'trip-planner:' + TRIP.id + ':shared:v1' : '';
const SIG = JSON.stringify(DEF);   // the trip file's plan, to notice when it changes
let uid = 0, hist = [], S = null, replaced = false;
const newStop = k => ({ id: 's' + (++uid), k, n: CAT[k].n, a: CAT[k].a, h: CAT[k].h });
const freshPlan = () => ({ sig: SIG, edited: false, days: DEF.map(([sleep, ks, st]) => ({ sleep, st, stops: ks.filter(k => CAT[k]).map(newStop) })) });
const loadJSON = key => { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } };
const loadSaved = key => { const v = loadJSON(key); return v && v.days ? v : null; };
const keepOf = x => ({ b: x.b, tried: x.tried, booked: x.booked, start: x.start });   // what survives a reset: budget, checkboxes and the date you picked
if (TRIP.was) try {   // the trip had another id before: carry over what was saved under it
  const old = 'trip-planner:' + TRIP.was + ':', now = 'trip-planner:' + TRIP.id + ':';
  Object.keys(localStorage).filter(k => k.startsWith(old)).forEach(k => { const to = now + k.slice(old.length); if (localStorage.getItem(to) == null) localStorage.setItem(to, localStorage.getItem(k)); });
} catch (e) {}
S = loadSaved(KEY);
if (!S) { const old = KEY !== KEY0 && loadSaved(KEY0); S = Object.assign(freshPlan(), old ? keepOf(old) : {}); }   // first open of a version: carry ticks over
else if (!S.sig) S.sig = SIG;   // saved before plans were signed: keep it as is
else if (S.sig !== SIG) {       // the trip file's plan changed since this was saved: show the new one; if you had edited yours, Undo brings it back
  if (S.edited !== false) { hist.push(JSON.stringify({ ...S, sig: SIG })); replaced = true; }
  S = Object.assign(freshPlan(), keepOf(S));
}
const shared = SKEY && loadJSON(SKEY);
if (shared) Object.assign(S, keepOf(shared));
S.days.forEach(d => { d.stops = d.stops.filter(s => s.k === 'custom' || CAT[s.k]); });   // drop stops removed from the trip file
uid = Math.max(uid, ...S.days.flatMap(d => d.stops.map(s => +s.id.slice(1) || 0)));
S.tried = S.tried || {}; S.booked = S.booked || {};
if (S.b && S.b.v !== 2) {   // saved when opening Prep stored every default too: keep what differs, and take today's exchange rate from the trip file
  const { fx, ...b } = S.b, now = { food: TB.foodDefault, local: TB.local, misc: TB.misc };
  for (const k in now) if (b[k] === now[k]) delete b[k];
  S.b = { ...b, v: 2 };
}
for (const k in S.tried) if (/^\d+$/.test(k)) delete S.tried[k];                     // old index-based food ticks
const save = () => {
  try {
    if (!SKEY) return localStorage.setItem(KEY, JSON.stringify(S));
    localStorage.setItem(SKEY, JSON.stringify(keepOf(S)));
    localStorage.setItem(KEY, JSON.stringify({ sig: S.sig, edited: S.edited, days: S.days }));
  } catch (e) {}
};
if (replaced || (SKEY && !shared)) save();
const change = fn => { hist.push(JSON.stringify(S)); if (hist.length > 40) hist.shift(); S.edited = true; fn(); save(); render(); };
const ui = { edit: false, ideaCity: 'all', ideaTag: 'all', foodCity: 'all', foodType: 'all', mapFood: true, mapIdeas: true };

/* ================= schedule ================= */
function leg(a, b) {
  const L = LEG[a + '|' + b] || LEG[b + '|' + a];
  if (L) return L;
  const d = km(ALL.HUB[a].ll, ALL.HUB[b].ll) * 1.3;
  return { t: Math.round((DRIVE ? d / 80 + .2 : d / 140 + .6) * 4) / 4, m: W.mode, est: 1, how: ['No route stored for this pair; this is a rough estimate from distance. Check ' + W.routeApp + '.'] };
}
const ROUND = TRIP.currency.round || 100;   // estimated fares round to this (100 suits yen and won, 1 suits dollars)
const fare = (a, b) => leg(a, b).fare ?? Math.round(km(ALL.HUB[a].ll, ALL.HUB[b].ll) * 1.3 * (TRIP.currency.perKm || 25) / ROUND) * ROUND;
const fromHub = i => i ? S.days[i - 1].sleep : TRIP.start;
const baseOf = i => AIR.has(S.days[i].sleep) ? fromHub(i) : S.days[i].sleep;   // where the day is based (not the airport or home)

// Times, travel legs and warnings for one day. Pass a modified copy as d to test a change.
// Crossing a city by train or on foot, in hours: ~10 min of walking and waiting plus ~4.5 min per km, from 12 to 45 min.
const hop = (a, b) => Math.min(0.75, Math.max(0.2, (10 + 4.5 * km(a, b)) / 60));
function dayInfo(i, d = S.days[i]) {
  let cur = fromHub(i), tr = 0, act = 0;
  const legs = [], tm = [], w = [], t0 = d.st ?? 8.5;
  let t = t0;
  const date = dateOf(i), ds = iso(date), dow = date.getDay();   // w: [severity, text, 1 if the stop is shut then]
  d.stops.forEach((s, j) => {
    const c = CAT[s.k] || {}, H = c.open || [], before = cur;
    act += s.h;
    if (s.a !== cur) { const L = leg(cur, s.a); legs.push({ at: j, from: cur, to: s.a, L, dep: t }); tr += L.t; t += L.t; cur = s.a;
      if (!DRIVE && !L.direct && c.ll && km(HUB[cur].ll, c.ll) > 4) { const x = hop(HUB[cur].ll, c.ll); tr += x; t += x; } }   // the leg ends downtown; this stop is across the city
    else {   // within one place: a short hop, or on road trips the drive from the last stop (or where you slept)
      const p = j ? CAT[d.stops[j - 1].k] : HUB[cur], from = p && p.ll;
      const x = from && c.ll ? (DRIVE ? awayMin(from, c.ll) / 60 : hop(from, c.ll)) : j ? 0.35 : 0.25;
      tr += x; t += x;
    }
    if (c.after != null && t < c.after) t = c.after;
    const sun = (c.sun != null || c.rise != null) && sunAt(c.ll || HUB[s.a].ll, date);   // sun, rise: start this long after sunset or sunrise (minus: before)
    if (sun && c.sun != null) {
      if (t > sun.set) w.push(['', 'You’d reach ' + s.n + ' ' + about(t) + ', after sunset (' + clock(sun.set) + ').']);
      t = Math.max(t, sun.set + c.sun);
    }
    if (sun && c.rise != null) {
      if (t > sun.rise + 1) w.push(['', 'Sunrise is at ' + clock(sun.rise) + ' on this date. Start the day earlier to catch it at ' + label(s.n) + '.']);
      t = Math.max(t, sun.rise + c.rise);
    }
    if (H[0] != null && t < H[0]) t = H[0];
    if (c.at != null) { if (t > c.at + .1) w.push(['bad', 'You’d reach ' + s.n + ' ' + about(t) + ', after it starts at ' + clock(c.at) + '.']); else { if (t < c.at && s.a !== before) legs[legs.length - 1].dep += c.at - t; t = c.at; } }
    const st = t, en = t + s.h;
    tm.push([st, en]);
    if (H[1] != null) {
      if (st >= H[1]) w.push(['bad', s.n + ' closes around ' + clock(H[1]) + ' but you’d get there ' + about(st) + '. Move it earlier.', 1]);
      else if (en > H[1] + .05) w.push(['', s.n + ' closes around ' + clock(H[1]) + ', so you’d only get ' + dur(H[1] - st) + ' there.']);
    }
    t = en;
  });
  if (d.sleep !== cur) { const L = leg(cur, d.sleep); legs.push({ at: d.stops.length, from: cur, to: d.sleep, L, dep: t }); tr += L.t; t += L.t; }
  d.stops.forEach(s => {
    const c = CAT[s.k];
    if (!c) return;
    if (c.dates && !c.dates.includes(ds)) w.push(['bad', s.n + ' only happens on ' + c.dates.map(x => dayName(fromIso(x))).join(' or ') + '.', 1]);
    if (c.season && outOf(c.season, date)) w.push(['', s.n + ' usually runs ' + seasonText(c.season) + ', so it may be closed on your dates.']);
    if (c.closed && c.closed.includes(dow)) w.push(['bad', s.n + ' is closed on ' + date.toLocaleDateString('en-US', { weekday: 'long' }) + 's.', 1]);
  });
  if (legs.some(l => l.L.m === 'Bus')) w.push(['', 'This day includes a long-distance bus that needs a reserved seat. Open it below for the steps.']);
  if (legs.some(l => l.L.est)) w.push(['', 'One travel time here is a rough guess. Check it in ' + W.routeApp + '.']);
  legs.forEach(l => { if (l.L.warn) w.push(['', l.L.warn]); });
  const tot = act + tr;
  if (tot > 11.5) w.push(['bad', 'This day adds up to about ' + dur(tot) + ' of plans and travel. Consider moving something to an easier day.']);
  if (t > 23) w.push(['', 'You’d finish around ' + near5(t) + ', a late night.']);
  return { legs, tr, act, tot, w, tm, t0, end: t };
}
const pace = tot => tot > 11.5 ? ['Rushed day', 'p-bad'] : tot > 9.5 ? ['Full day', 'p-warn'] : [tot > 7 ? 'Moderate day' : 'Easy day', 'p-ok'];
const dayWith = tot => 'That day would add up to ' + dur(tot) + ' of plans and travel (' + pace(tot)[0].toLowerCase() + ').';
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
  const d = S.days[i], from = fromHub(i), nm = k => AIR.has(k) && !DRIVE && (i || k !== from) ? W.home : short(k);   // road trips name home ("Fresno")
  if (d.sleep !== from) return nm(from) + ' → ' + nm(d.sleep);
  const x = [...new Set(d.stops.map(s => s.a).filter(a => a !== from))];
  return nm(from) + (x.length ? ' + ' + x.map(nm).join(', ') + ' day trip' : '');
}
const dayOpts = v => options(S.days.map((_, j) => [j, 'Day ' + (j + 1) + ' · ' + dayName(dateOf(j)) + ' · ' + place(j)]), v);
const routeUrl = stops => { const p = stops.map(s => CAT[s.k] && CAT[s.k].ll).filter(Boolean).map(ll => ll[1] + ',' + ll[0]); return p.length > 1 ? 'https://www.google.com/maps/dir/' + p.join('/') : ''; };

// Where an idea would go in a day: after the stop it's quickest to reach from (nearest walk in the
// same hub, else shortest ride). Never before landing or after the flight home.
function insertAt(i, d, c) {
  const n = d.stops.length, sysAt = j => d.stops[j] && isSys(d.stops[j].k), flight = j => (i || j) && sysAt(j) && AIR.has(d.stops[j].a);   // the first stop of Day 1 is landing
  let best = null;
  for (let p = sysAt(0) && !flight(0) ? 1 : 0; p <= n - (flight(n - 1) ? 1 : 0); p++) {
    const prev = p ? d.stops[p - 1] : null, hub = prev ? prev.a : fromHub(i), pc = prev && CAT[prev.k];
    const walk = hub === c.a && c.ll && pc && pc.ll ? awayMin(pc.ll, c.ll) : null;
    const cost = hub === c.a ? (walk ?? 30) / 60 : leg(hub, c.a).t;
    if (!best || cost < best.cost) best = { at: p, near: walk != null ? prev : null, walk, cost };
  }
  return best || { at: n, near: null, walk: null };
}
function tryAdd(i, k) {
  const d = S.days[i], c = CAT[k], p = insertAt(i, d, c), stops = d.stops.slice();
  stops.splice(p.at, 0, { k, n: c.n, a: c.a, h: c.h });
  const before = dayInfo(i), after = dayInfo(i, { ...d, stops }), count = (I, sev) => I.w.filter(x => x[0] === sev).length;
  const late = after.end > Math.max(23, before.end);
  return { i, ...p, tot: after.tot, ok: !late && count(after, 'bad') <= count(before, 'bad'), soft: count(after, '') - count(before, ''), shut: after.w.filter(x => x[2]).length + late };
}
// The day an idea fits best: lightest resulting day, close to a planned stop, no new conflicts.
// Ideas off the route are tried as day trips from the nearest base.
function bestFit(k) {
  const c = CAT[k];
  const all = S.days.map((_, i) => i).filter(i => DRIVE || !AIR.has(S.days[i].sleep));   // not on fly-home days (a road trip's drive home is fine)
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
  // Nothing fits: offer the day where it's open and doesn't end past 11 PM, then the lightest one.
  const shut = i => { const f = tryAdd(i, k); return f.shut * 100 + f.tot; };
  return { best, base, fallback: best || !days.length ? days[0] ?? 0 : days.reduce((a, b) => shut(b) < shut(a) ? b : a) };
}
const ideaKeys = () => Object.keys(CAT).filter(k => !isSys(k) && !onPlan(k));

// Hotel stays in trip order, each with a booking id: 'stay-kyoto', or 'stay-kyoto-2' for a second stay there.
function stays() {
  const seen = {};
  return segments().filter(s => !AIR.has(s.hub)).map(s => { seen[s.hub] = (seen[s.hub] || 0) + 1; return { ...s, nth: seen[s.hub], id: 'stay-' + s.hub + (seen[s.hub] > 1 ? '-' + seen[s.hub] : '') }; });
}
// The book-by list for this plan. An item with stays stands for every hotel stay, ticked off one by one in Overview.
const bookings = () => { const st = stays(); return BOOK.filter(relevant).map(b => b.stays ? { ...b, st, left: st.filter(s => !S.booked[s.id]).length } : { ...b, left: S.booked[b.id] ? 0 : 1 }); };
// Time off for a plan of n days: weekdays from leaving home through the flight back (flights home land the same
// day), and the next workday.
function away(n) {
  if (!TRIP.leaveHome) return null;
  const [y, m, d] = TRIP.leaveHome, x = plusDays(new Date(y, m - 1, d), movedBy()), end = dateOf(n - 1), back = dateOf(n);
  let pto = 0;
  for (; x <= end; x.setDate(x.getDate() + 1)) if (x.getDay() % 6) pto++;
  while (!(back.getDay() % 6)) back.setDate(back.getDate() + 1);
  return { pto, back };
}
// Another version's days: its saved plan if that is still for the plan in the trip file, else that plan.
function verDays(v) {
  const def = v.DEF || BASE.DEF, saved = loadSaved(verKey(v.id));
  if (saved && (!saved.sig || saved.sig === JSON.stringify(def))) return saved.days;
  return def.map(([sleep, ks]) => ({ sleep, stops: ks.filter(k => ALL.CAT[k]).map(k => ({ k, a: ALL.CAT[k].a })) }));
}

/* ================= maps ================= */
// Basemap: OpenFreeMap's Liberty style, from OpenStreetMap data, with stations, temples, shops and parks labeled in
// romanized + local script. MapLibre draws it inside Leaflet; no API key. Without MapLibre or WebGL: Esri street tiles.
// (Esri's Gray Canvas has blank tiles at zoom 11-12 in parts of Japan, and its street map stops at zoom 13 in Korea.)
const STYLE = 'https://tiles.openfreemap.org/styles/liberty';
const OFM_ATTR = '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> &copy; <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> Data from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
const ESRI_ATTR = 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors';
function base(map) {
  let gl = null;
  try { if (L.maplibreGL && window.maplibregl) { gl = L.maplibreGL({ style: STYLE, attribution: OFM_ATTR }).addTo(map); return; } }
  catch (e) { if (gl) try { map.removeLayer(gl); } catch (x) {} }
  L.tileLayer(ESRI, { attribution: ESRI_ATTR, maxNativeZoom: 16, maxZoom: 17 }).addTo(map);
}
const maps = {};
const LL = ll => [ll[1], ll[0]];   // our [lon, lat] → Leaflet [lat, lon]
function mapIn(id) {
  const el = $(id);
  if (!window.L) { el.innerHTML = '<p class="nomap">The map needs an internet connection.</p>'; return null; }
  if (!maps[id]) {
    const map = L.map(el, { scrollWheelZoom: false, zoomSnap: .5, zoomControl: false });
    L.control.zoom({ position: 'bottomright' }).addTo(map);   // top corners: the legend, and room for popups
    base(map);
    map.on('zoomend', () => el.classList.toggle('near', map.getZoom() >= 15));   // pin names show when zoomed in
    // Popup buttons are handled here, and stopped so the page's click handler doesn't run them a second time.
    map.on('popupopen', e => e.popup.getElement().querySelectorAll('button[data-act]').forEach(b => { b.onclick = ev => { ev.stopPropagation(); act(b); }; }));
    maps[id] = { map, layer: L.layerGroup().addTo(map), food: L.layerGroup(), ideas: L.layerGroup() };
  }
  const m = maps[id];
  [m.layer, m.food, m.ideas].forEach(g => g.clearLayers());
  m.map.invalidateSize();   // the view may just have been unhidden
  return m;
}
// A marker. o: to (layer group), label (name shown when zoomed in or hovered), popup (html), z (stack above others).
function pin(m, ll, cls, html, tip, o = {}) {
  const size = cls === 'num' ? 26 : 16;
  const mk = L.marker(LL(ll), { icon: L.divIcon({ className: 'pin ' + cls, html: html == null ? '' : String(html), iconSize: [size, size] }), keyboard: false, zIndexOffset: o.z || 0 }).addTo(o.to || m.layer);
  if (o.label) {
    mk.bindTooltip(o.label, { permanent: true, direction: 'right', offset: [size / 2, 0], className: 'lbl' });
    const show = on => () => { const t = mk.getTooltip() && mk.getTooltip().getElement(); if (t) t.classList.toggle('on', on); };
    mk.on('mouseover', show(true)).on('mouseout', show(false));
  } else if (tip) mk.bindTooltip(tip, { direction: 'top', offset: [0, -size / 2] });
  if (o.popup) mk.bindPopup(o.popup, { maxWidth: 300, minWidth: 220, autoPanPaddingTopLeft: [12, 56], autoPanPaddingBottomRight: [56, 24] });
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
  if (!DRIVE) segs.forEach((s, n) => {
    if (n) { const a = segs[n - 1].hub; line(m, [HUB[a].ll, HUB[s.hub].ll], leg(a, s.hub).m === 'Flight' ? 'route fly' : 'route'); }
  });
  // Day trips: a dashed spur from where you set off that day (Nagoya for Toyota City, even on the day you move from Tokyo).
  // Road trips draw every drive instead, home included, and pin the places you stop on the way.
  const pinned = new Set();
  S.days.forEach((d, i) => dayInfo(i).legs.forEach(({ from, to }) => {
    if (DRIVE) {
      const k = [from, to].sort().join('|');
      if (!spurs.has(k)) { spurs.add(k); line(m, [HUB[from].ll, HUB[to].ll], 'route'); }
      [from, to].forEach(a => {
        if (bases.has(a) || pinned.has(a)) return;
        pinned.add(a); pts.push(HUB[a].ll);
        pin(m, HUB[a].ll, 'trip', '', esc(short(a)) + (AIR.has(a) ? ' · home' : '')).on('click', () => { location.hash = '#day/' + i; });
      });
      return;
    }
    if (bases.has(to) || AIR.has(to) || AIR.has(from) || spurs.has(from + '|' + to)) return;
    spurs.add(from + '|' + to);
    line(m, [HUB[from].ll, HUB[to].ll], 'spur');
    if (pinned.has(to)) return;
    pinned.add(to);
    pts.push(HUB[to].ll);
    pin(m, HUB[to].ll, 'trip', '', esc(short(to)) + ' · day trip').on('click', () => { location.hash = '#day/' + i; });
  }));
  segs.forEach((s, n) => {
    pts.push(HUB[s.hub].ll);
    pin(m, HUB[s.hub].ll, 'num', n + 1, esc(short(s.hub)) + ' · ' + plural(s.to - s.from + 1, 'night')).on('click', () => { location.hash = '#day/' + s.from; });
  });
  fit(m, pts, 9);
}

// Popups for the day map.
const stopPop = (s, c, j, at) => '<b>' + (j + 1) + '. ' + esc(s.n) + '</b>' + badges(c) + '<p class="meta">' + (c.at != null ? clock(at) + ' sharp' : about(at)) + ' · ' + dur(s.h) + '</p>' +
  (c.d ? '<p>' + esc(c.d) + '</p>' : '') + '<p class="meta">' + ext(stopMap(s.n, s.a, c.ll), 'map') + ' · ' + ext(photosUrl(s.n + ' ' + hubName(s.a)), 'photos') + '</p>';
const foodPop = f => '<b>' + esc(f.n) + '</b>' + (f.jp ? ' <span class="meta">' + esc(f.jp) + '</span>' : '') +
  '<p>' + esc(f.kind) + '</p>' + (f.why ? '<p class="meta">' + esc(f.why) + '</p>' : '') +
  '<p class="meta">' + foodFacts(f) + '</p>' +
  '<p class="meta">' + (f.dist != null ? awayText(f.dist) + ' from your stops · ' : '') + ext(mapsUrl((f.jp || f.n) + ' ' + hubName(f.a)), 'Google Maps') + (S.tried[f.id] ? ' · ✓ Been' : '') + '</p>';
const ideaPop = (i, x) => {
  const c = CAT[x.k];
  return '<b>' + esc(c.n) + '</b>' + badges(c) + (c.d ? '<p>' + esc(c.d) + '</p>' : '') + '<p class="meta">' + ideaMeta(c) + '</p>' +
    '<p class="fit">' + (x.ok ? awayText(x.dist) + ' from your stops. ' + dayWith(x.tot) : 'This doesn’t fit the day as planned. If you add it, check the times.') + '</p>' +
    '<p class="pbtn"><button type="button" data-act="addk" data-k="' + x.k + '" data-d="' + i + '">Add to Day ' + (i + 1) + '</button>' + ext(stopMap(c.n, c.a, c.ll), 'map') + ext(photosUrl(c.n + ' ' + hubName(c.a)), 'photos') + '</p>';
};

function drawDayMap(i, I, picks) {
  const m = mapIn('day-map');
  if (!m) return;
  const d = S.days[i], pts = [];
  let prev = null;
  d.stops.forEach(s => {
    const c = CAT[s.k];
    if (!c || !c.ll) { prev = null; return; }
    if (prev && prev.a === s.a) { const w = awayMin(prev.ll, c.ll); line(m, [prev.ll, c.ll], !DRIVE && w <= 45 ? 'walk' : 'hop', awayText(w)); }
    pts.push(c.ll);
    prev = { a: s.a, ll: c.ll };
  });
  picks.food.forEach(f => pin(m, f.ll, 'food', '', '', { to: m.food, label: esc(f.n), popup: foodPop(f) }));
  picks.ideas.forEach(x => pin(m, CAT[x.k].ll, 'idea', '<i></i>', '', { to: m.ideas, label: esc(label(CAT[x.k].n)), popup: ideaPop(i, x) }));
  d.stops.forEach((s, j) => { const c = CAT[s.k]; if (c && c.ll) pin(m, c.ll, 'num', j + 1, '', { label: esc(label(s.n)), popup: stopPop(s, c, j, I.tm[j][0]), z: 1000 }); });
  const show = () => [['food', 'mapFood'], ['ideas', 'mapIdeas']].forEach(([g, f]) => { if (ui[f]) m[g].addTo(m.map); else m.map.removeLayer(m[g]); });
  show();
  // Legend with Food / Ideas toggles, top right of the map.
  if (!m.legend) {
    m.legend = L.control({ position: 'topright' });
    m.legend.onAdd = () => {
      const el = L.DomUtil.create('div', 'legend');
      L.DomEvent.disableClickPropagation(el);
      el.addEventListener('click', e => {
        const b = e.target.closest('button[data-g]');
        if (!b) return;
        const f = b.dataset.g === 'food' ? 'mapFood' : 'mapIdeas';
        ui[f] = !ui[f]; b.setAttribute('aria-pressed', ui[f]); show();
      });
      return el;
    };
    m.legend.addTo(m.map);
  }
  const btn = (g, f, name, n, sw) => '<button type="button" data-g="' + g + '" aria-pressed="' + ui[f] + '"' + (n ? '' : ' disabled') + '>' + sw + name + ' ' + n + '</button>';
  m.legend.getContainer().innerHTML = '<span><i class="pin num"></i>Stops</span>' +
    btn('food', 'mapFood', 'Food', picks.food.length, '<i class="pin food"></i>') + btn('ideas', 'mapIdeas', 'Ideas', picks.ideas.length, '<i class="pin idea"><i></i></i>');
  fit(m, pts.length ? pts : [HUB[baseOf(i)].ll], pts.length ? 15 : 13);
}

/* ================= weather ================= */
// From Open-Meteo (free, no key, open to any site, so it works from file:// and the deployed site alike): the forecast
// for days in the next 16, else the same dates averaged over the last 10 years. One request covers every place. Answers
// are kept in localStorage (forecasts 3 hours, history 30 days) and reused when offline. US places also get the National
// Weather Service's active watches, warnings and advisories (open to any site too), which it issues a day or two ahead.
const WX = 'trip-planner:wx:' + TRIP.id, HOUR = 36e5, WX_DAYS = 16, wxMem = {};
let wxTok = 0;
const WMO = [[0, '☀️', 'Sunny'], [1, '🌤️', 'Mostly sunny'], [2, '⛅', 'Partly cloudy'], [3, '☁️', 'Cloudy'], [48, '🌫️', 'Fog'], [57, '🌦️', 'Drizzle'],
  [67, '🌧️', 'Rain'], [77, '🌨️', 'Snow'], [82, '🌦️', 'Showers'], [86, '🌨️', 'Snow showers'], [99, '⛈️', 'Thunderstorms']];
const FOG = [45, 48], inUS = ll => ll[0] > -125 && ll[0] < -66 && ll[1] > 24 && ll[1] < 50;
const deg = v => Math.round(v) + '°';
const hm = t => +t.slice(11, 13) + t.slice(14, 16) / 60;   // '2026-12-19T16:52' (local) → 16.87
// Our own sun times where the trip has a time zone: Open-Meteo gives every date today's UTC offset, so summer dates looked up
// in winter would be an hour off. Its times (rise, set) are the fallback.
const chance = (p, what, more = '') => (p ? p + '% chance of ' + what : 'little chance of ' + what) + more;
const highLow = (hi, lo) => 'high ' + deg(hi) + ', low ' + deg(lo);
const daylight = (x, rise, set) => { const s = sunAt(HUB[x.hub].ll, dateOf(x.i)) || (rise && set && { rise: hm(rise), set: hm(set) }); return s ? 'sunrise ' + clock(s.rise) + ', sunset ' + clock(s.set) : ''; };
function getJSON(url, ttl) {
  const hit = (loadJSON(WX) || {})[url];
  if (hit && Date.now() - hit.t < ttl) return Promise.resolve(hit);
  return wxMem[url] ||= fetch(url).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(data => {
    const all = loadJSON(WX) || {}, now = Date.now();
    for (const k in all) if (now - all[k].t > 30 * 24 * HOUR) delete all[k];
    all[url] = { t: now, data };
    try { localStorage.setItem(WX, JSON.stringify(all)); } catch (e) {}
    return all[url];
  }).catch(() => hit || null).finally(() => { delete wxMem[url]; });   // offline: the last copy, however old; the next look tries again
}
// Trip days from today on, with the place each one is based in and the place it starts from.
function weatherDays() {
  const t0 = new Date(); t0.setHours(0, 0, 0, 0);
  return S.days.map((d, i) => ({ i, hub: baseOf(i), from: fromHub(i), st: d.st || 0, date: iso(dateOf(i)), ahead: Math.round((dateOf(i) - t0) / (24 * HOUR)) }))
    .filter(x => x.ahead >= 0 && HUB[x.hub] && HUB[x.hub].ll);
}
async function weather(days) {
  const q = hs => 'latitude=' + hs.map(h => HUB[h].ll[1]).join(',') + '&longitude=' + hs.map(h => HUB[h].ll[0]).join(',') + '&temperature_unit=fahrenheit&timezone=auto';
  const loc = (res, hs, h) => [].concat(res.data)[hs.indexOf(h)];   // one place answers with an object, several with a list
  const fc = days.filter(x => x.ahead < WX_DAYS), ty = days.filter(x => x.ahead >= WX_DAYS), rows = [], notes = [];
  if (fc.length) {
    // Where each day starts counts too: on a drive day, morning fog at home is what you set out into.
    const fh = [...new Set(fc.flatMap(x => [x.hub, x.from]))].filter(h => HUB[h] && HUB[h].ll), near = h => fc.some(x => x.ahead <= 7 && (x.hub === h || x.from === h));
    const ah = fh.filter(h => inUS(HUB[h].ll) && near(h)), now = Date.now(), alerts = [];
    let nws = false;
    const [res, ...al] = await Promise.all([getJSON('https://api.open-meteo.com/v1/forecast?' + q(fh) + '&wind_speed_unit=mph&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,sunrise,sunset' +
      '&hourly=precipitation_probability,weather_code&start_date=' + fc[0].date + '&end_date=' + fc[fc.length - 1].date, 3 * HOUR),
      ...ah.map(h => getJSON('https://api.weather.gov/alerts/active?point=' + HUB[h].ll[1].toFixed(4) + ',' + HUB[h].ll[0].toFixed(4), HOUR))]);
    al.forEach((r, k) => r && (r.data.features || []).forEach(({ properties: p }) => {
      const b = new Date(p.ends || p.expires);
      if (b > now) alerts.push({ h: ah[k], id: p.id, ev: p.event, a: new Date(p.onset || p.effective), b });
    }));
    // "until 11:00 AM" for fog between 6 AM and noon at a place, else ''.
    const fogTill = (H, date) => { let e = 0; H.time.forEach((t, k) => { if (t.startsWith(date) && hm(t) >= 6 && hm(t) < 12 && FOG.includes(H.weather_code[k])) e = hm(t) + 1; }); return e; };
    if (res) {
      fc.forEach(x => {
        const L = loc(res, fh, x.hub), D = L.daily, H = L.hourly, j = D.time.indexOf(x.date);
        if (j < 0 || D.temperature_2m_max[j] == null) return;
        // The sky in daylight (8 AM–5 PM): the wettest hour if any brings rain, snow or storms, else the usual one. The daily
        // code is the worst hour of all 24, so a clear day with a cloudy night would read "Cloudy".
        const day = H.time.flatMap((t, k) => t.startsWith(x.date) && hm(t) >= 8 && hm(t) <= 17 ? [H.weather_code[k]] : []);
        const often = c => day.filter(v => v === c).length, code = !day.length ? D.weather_code[j] : Math.max(...day) >= 51 ? Math.max(...day) : day.reduce((a, c) => often(c) > often(a) || (often(c) === often(a) && c > a) ? c : a);
        const [, icon, sky] = WMO.find(([c]) => code <= c) || WMO[WMO.length - 1], snow = (code >= 71 && code <= 77) || code === 85 || code === 86;
        const rain = D.precipitation_probability_max[j], wet = H.time.findIndex((t, k) => t.startsWith(x.date) && H.precipitation_probability[k] >= 50);
        const after = wet >= 0 && hm(H.time[wet]) >= 10 ? ' after ' + clock(hm(H.time[wet])) : '';   // a dry morning, then rain
        // NWS alerts in force that day, from when it starts, where you set out or stay (one alert can cover both), soonest
        // to end first; then model fog the alerts don't already name. The row already names where you stay.
        const d0 = new Date(x.date + 'T00:00'), go = new Date(d0.getTime() + x.st * HOUR), d1 = new Date(d0.getTime() + 24 * HOUR);
        const here = alerts.filter(a => (a.h === x.hub || a.h === x.from) && a.a < d1 && a.b > go).sort((a, b) => a.b - b.b);
        const warn = [...new Set(here.map(a => a.id))].map(id => {
          const hs = here.filter(a => a.id === id), b = hs[0].b, at = hs.some(a => a.h === x.hub) ? '' : ' in ' + esc(short(hs[0].h));
          return '<span class="p-bad">⚠️ ' + esc(hs[0].ev) + at + ' until ' + clock(b.getHours() + b.getMinutes() / 60) + (iso(b) === x.date ? '' : ' ' + b.toLocaleDateString('en-US', { weekday: 'short' })) + '</span>';
        });
        if (warn.length) nws = true;
        const fogged = h => here.some(a => a.h === h && /fog/i.test(a.ev)), fog = [];
        if (x.from !== x.hub && fh.includes(x.from) && !fogged(x.from)) { const e = fogTill(loc(res, fh, x.from).hourly, x.date); if (e > x.st) fog.push('🌫️ fog in ' + esc(short(x.from)) + ' until ' + clock(e)); }
        if (!fogged(x.hub)) { const e = fogTill(H, x.date); if (e) fog.push('🌫️ fog until ' + clock(e)); }
        rows.push({ from: x.i, to: x.i, hub: x.hub, text: [icon + ' ' + sky + ', ' + highLow(D.temperature_2m_max[j], D.temperature_2m_min[j]), ...warn, ...fog,
          rain >= 30 ? chance(rain, snow ? 'snow' : 'rain', after) : '', D.wind_speed_10m_max[j] >= 15 ? 'wind ' + Math.round(D.wind_speed_10m_max[j]) + ' mph' : '', daylight(x, D.sunrise[j], D.sunset[j])] });
      });
      notes.push('Forecast as of ' + new Date(res.t).toLocaleString('en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit' }));
      if (nws) notes.push('Alerts from the ' + ext('https://www.weather.gov/', 'National Weather Service'));
    }
  }
  if (ty.length) {   // too far out for a forecast: the same dates in each of the last 10 years with data (about a week behind)
    const shift = (d, k) => { const y = +d.slice(0, 4) - k, md = d.slice(4); return y + (md === '-02-29' && (y % 4 || (y % 100 === 0 && y % 400)) ? '-02-28' : md); };
    const cutoff = iso(new Date(Date.now() - 7 * 24 * HOUR)), ks = [];
    for (let k = 1; ks.length < 10 && k < 16; k++) if (shift(ty[ty.length - 1].date, k) <= cutoff) ks.push(k);
    const th = [...new Set(ty.map(x => x.hub))];
    const years = (await Promise.all(ks.map(k => getJSON('https://archive-api.open-meteo.com/v1/archive?' + q(th) + '&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,sunrise,sunset' +
      '&start_date=' + shift(ty[0].date, k) + '&end_date=' + shift(ty[ty.length - 1].date, k), 30 * 24 * HOUR)))).filter(Boolean);
    const groups = [];   // back-to-back days in one place share a row
    ty.forEach(x => { const g = groups[groups.length - 1]; if (g && g.hub === x.hub && g.to === x.i - 1) { g.to = x.i; g.days.push(x); } else groups.push({ hub: x.hub, from: x.i, to: x.i, days: [x] }); });
    groups.forEach(g => {
      let hi = 0, lo = 0, wet = 0, n = 0, sun = null;
      years.forEach(res => {
        const D = loc(res, th, g.hub).daily;
        g.days.forEach(x => {
          const j = D.time.findIndex(t => t.slice(4) === x.date.slice(4));
          if (j < 0 || D.temperature_2m_max[j] == null) return;
          hi += D.temperature_2m_max[j]; lo += D.temperature_2m_min[j]; wet += D.precipitation_sum[j] >= 1; n++; sun = sun || [D.sunrise[j], D.sunset[j]];
        });
      });
      if (n) rows.push({ from: g.from, to: g.to, hub: g.hub, text: ['usually ' + highLow(hi / n, lo / n), chance(Math.round(10 * wet / n) * 10, 'rain', g.days.length > 1 ? ' each day' : ''), sun ? daylight(g.days[0], ...sun) : ''] });
    });
    if (years.length) notes.push('It’s too early for a forecast, so this is what these dates were like over the last ' + years.length + ' years. A 40% chance of rain means it rained on 4 out of 10 of those days');
  }
  return { rows, notes };
}
// Overview's "Know before you go": the weather, one line per day, then the trip's must-knows (TRIP.know).
const labeled = ([h, t]) => '<b>' + esc(h) + '</b> ' + esc(t);
function knowBlock() {
  const know = (TRIP.know || []).filter(([, , a]) => hubOk(a)), wx = weatherDays().length > 0;
  if (!know.length && !wx) return '';
  return '<section class="know"><h2>Know before you go</h2><div class="kcols' + (wx && know.length ? ' two' : '') + '">' +
    (wx ? '<div><ul class="panel klist" id="ov-wx"><li class="meta">Checking the weather…</li></ul><p class="meta" id="ov-wxnote"></p></div>' : '') +
    (know.length ? '<ul class="panel klist">' + know.map(k => '<li>' + labeled(k) + '</li>').join('') + '</ul>' : '') + '</div></section>';
}
function paintWeather() {
  const days = weatherDays(), tok = ++wxTok;
  if (days.length) weather(days).then(({ rows, notes }) => {
    const el = $('ov-wx');
    if (!el || tok !== wxTok) return;   // the page moved on, or a newer plan is being fetched
    el.innerHTML = rows.length ? rows.map(r => '<li><b>' + (r.from === r.to ? dayName(dateOf(r.from)) : span(r.from, r.to)) + '</b> ' + esc(short(r.hub)) + ' · ' + r.text.filter(Boolean).join(' · ') + '</li>').join('')
      : '<li class="meta">No weather yet: it loads when you’re online.</li>';
    $('ov-wxnote').innerHTML = rows.length ? notes.join('. ') + '. Weather data by ' + ext('https://open-meteo.com/', 'Open-Meteo') + '.' : '';
  });
}

/* ================= views ================= */
const VIEWS = { overview: renderOverview, days: renderDays, day: renderDay, ideas: renderIdeas, food: renderFood, prep: renderPrep };

function renderOverview() {
  const st = stays(), N = S.days.length, nights = S.days.filter(d => !AIR.has(d.sleep)).length;
  const C = costOf(S.days, TB.flights), A = away(N), left = bookings().filter(b => b.left);
  const toBook = left.reduce((t, b) => t + b.left, 0), hotelsLeft = left.filter(b => b.stays).reduce((t, b) => t + b.left, 0);
  let travel = 0;
  S.days.forEach((_, i) => { travel += dayInfo(i).tr; });

  const versions = VERS.length > 1 ? '<nav class="versions" aria-label="Plan versions">' + VERS.map(v => {
    const days = v === VER ? S.days : verDays(v), c = v === VER ? C : costOf(days, (v.budget && v.budget.flights) || BASE.budget.flights, v), a = away(days.length);
    return '<a href="' + esc(verUrl(v.id)) + '#overview"' + (v === VER ? ' aria-current="true"' : '') + '><b>' + esc(v.name || v.id) + '</b>' +
      '<small>' + span(0, days.length - 1) + ' · ' + plural(days.length, 'day') + ' · ~' + usd(c.total) + ' each</small>' + (a ? '<small>' + plural(a.pto, 'PTO day') + ' · back ' + dayName(a.back) + '</small>' : '') + '</a>';
  }).join('') + '</nav>' : '';
  // The start date can be changed here; past dates offer the next one on the same weekday, but nothing moves by itself.
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let next = day0(); while (next <= today) next = plusDays(next, 7);
  const past = dateOf(N - 1) < today ? '<p class="warn past">These dates have passed. <button type="button" data-act="setstart" data-v="' + iso(next) + '">Move to ' + dayName(next) + '</button></p>' : '';
  const starts = '<label class="starts">Starts <input type="date" id="t-start" value="' + iso(day0()) + '"></label>' + (S.start ? '<button type="button" class="defdate" data-act="setstart" data-v="">Default dates (' + md(FILE0) + ')</button>' : '');
  const tile = (label, value, sub, href, more) => (href ? '<a class="tile" href="' + href + '">' : '<div class="tile">') + '<span>' + label + '</span><b>' + value + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + (more || '') + (href ? '</a>' : '</div>');
  $('ov-top').innerHTML = versions + (TRIP.intro ? '<p class="lede">' + esc(TRIP.intro) + '</p>' : '') + past + '<div class="glance">' +
    tile('Trip', plural(N, 'day'), plural(nights, 'night') + ' in ' + plural(new Set(st.map(s => s.hub)).size, 'place'), '', starts) +
    (A ? tile('Time off', plural(A.pto, 'PTO day'), 'Back at work ' + dayName(A.back)) : '') +
    tile('Cost per person', '~' + usd(C.total), TB.flights.length ? 'Everything, including flights' : 'Everything included', '#prep') +
    tile('Still to do', toBook ? String(toBook) : 'Done', toBook ? (hotelsLeft ? plural(hotelsLeft, W.stay) + (toBook > hotelsLeft ? ' to book, ' + plural(toBook - hotelsLeft, 'other to-do') : '') : 'Listed in Prep') : 'Everything is ticked off', '#prep') + '</div>' + knowBlock();
  paintWeather();

  // Where you sleep: one row per stay (numbered like the map), then the flight home.
  const rooms = TRIP.rooms ? ' · ' + esc(TRIP.rooms) + ' a night' : '';
  const stayRow = (s, j) => {
    const h = HUB[s.hub], n = s.to - s.from + 1, from = j ? st[j - 1].hub : TRIP.start, L = from !== s.hub && leg(from, s.hub);
    const stayAt = [].concat(h.stay || '')[Math.min(s.nth, [].concat(h.stay || '').length) - 1];   // a list has one entry per visit
    const how = j || L ? esc(L.m) + ' from ' + esc(short(from)) + ', ' + dur(L.t) : W.start;
    const where = h.hotel ? '🏨 ' + (h.hotelUrl ? ext(h.hotelUrl, esc(h.hotel)) : esc(h.hotel)) : stayAt ? 'Where to stay: ' + esc(stayAt) : '';
    const done = !!S.booked[s.id];
    return '<li class="stay' + (done ? ' done' : '') + '"><span class="num">' + (j + 1) + '</span>' +
      '<div class="sw"><a href="#day/' + s.from + '">' + esc(hubName(s.hub)) + '</a> <span class="meta">' + span(s.from, s.to) + ' · ' + plural(n, 'night') + '</span>' +
      '<small>' + how + (h.rooms ? ' · ' + esc(h.rooms) : '') + '</small>' + (where ? '<small>' + where + '</small>' : '') + '</div>' +
      '<span class="pp" title="' + W.lodgingOne + ', per person">~' + usd(n * rateOf(s.hub)) + '<small>per person</small></span>' +
      '<label class="bk"><input type="checkbox" data-book="' + s.id + '"' + (done ? ' checked' : '') + '> Booked</label></li>';
  };
  const last = S.days.length - 1, out = AIR.has(S.days[last].sleep) ? S.days[last].sleep : null;
  const lastLeg = st.length ? esc(leg(st[st.length - 1].hub, out).m) + ' from ' + esc(short(st[st.length - 1].hub)) + ', ' + dur(leg(st[st.length - 1].hub, out).t) : '';
  const flyRow = out ? '<li class="stay fly"><span class="num">' + W.homeIcon + '</span><div class="sw"><a href="#day/' + last + '">' + esc(W.homeRow) + '</a> <span class="meta">' + dayName(dateOf(last)) + '</span>' +
    '<small>' + (DRIVE ? lastLeg : 'From ' + esc(hubName(out)) + (lastLeg ? ' · ' + lastLeg : '')) + '</small></div></li>' : '';
  $('ov-stays').innerHTML = '<h2>Where you sleep</h2><p class="meta sub">' + (TRIP.party ? TRIP.party + ' of you' : plural(st.length, 'stay')) + rooms + ' · about ' + Math.round(travel) + ' hours of travel in all</p>' +
    '<ol class="panel stays">' + st.map(stayRow).join('') + flyRow + '</ol>';
  drawRouteMap();

  // What it costs, and the must-sees with their dates and bookings.
  const musts = [];
  S.days.forEach((d, i) => d.stops.forEach(s => { const c = CAT[s.k]; if (c && c.rank === 1 && !c.sys) musts.push({ s, c, i }); }));
  const must = ({ s, c, i }) => {
    const chips = [];
    if (c.dates) chips.push(['hot', 'Only ' + c.dates.map(x => md(fromIso(x))).join(' & ')]);
    if (c.at != null) chips.push(['', 'Starts ' + clock(c.at)]);
    BOOK.filter(b => b.k === s.k).forEach(b => chips.push(S.booked[b.id] ? ['ok', 'Booked ✓'] : ['warn', 'Book ' + b.when.replace(/^(About|The|When|As|Up|In|On|At|Soon|Now)\b/, x => x.toLowerCase())]));
    return '<li><a href="#day/' + i + '"><span class="when">' + dayName(dateOf(i)) + '</span><span><b>' + esc(s.n) + '</b> <span class="meta">' + esc(short(s.a)) + '</span></span>' +
      (chips.length ? '<span class="chips">' + chips.map(chip).join('') + '</span>' : '') + '</a></li>';
  };
  $('ov-body').innerHTML = '<div class="ovcols"><section><h2>What it costs</h2><div class="panel"><p class="sum"><b>~' + usd(C.total) + '</b> per person, ' + landed(C) + '</p>' + costBars(C.rows) +
    '<p class="meta">' + W.lodging + ' assume ' + (TRIP.rooms ? esc(TRIP.rooms) : 'shared rooms') + '. <a href="#prep">Change the assumptions in Prep →</a></p></div></section>' +
    (musts.length ? '<section><h2>Don’t miss</h2><ul class="panel musts">' + musts.map(must).join('') + '</ul></section>' : '') + '</div>';
}

function renderDays() {
  const row = i => {
    const d = S.days[i], I = dayInfo(i), [pl, pc] = pace(I.tot);
    const stops = d.stops.filter(s => !isSys(s.k)).sort((a, b) => ((CAT[a.k] || {}).rank || 3) - ((CAT[b.k] || {}).rank || 3));
    const top = stops.slice(0, 3).map(s => ((CAT[s.k] || {}).rank === 1 ? '★ ' : '') + esc(label(s.n))).join(' · ') + (stops.length > 3 ? ' · +' + (stops.length - 3) + ' more' : '');
    const sysOnly = d.stops.filter(s => isSys(s.k)).map(s => esc(s.n)).join(' · ');
        return '<a class="dayrow" href="#day/' + i + '"><span class="dd">' + dayName(dateOf(i)) + '<small>Day ' + (i + 1) + '</small></span>' +
      '<span class="what"><b>' + esc(place(i)) + '</b><span>' + (top || sysOnly) + '</span></span>' +
      '<span class="pace ' + pc + '" title="' + pl + ' · ' + dur(I.tot) + '">' + pl + (I.w.length ? '<small>' + plural(I.w.length, 'note') + '</small>' : '') + '</span></a>';
  };
  $('v-days').innerHTML = segments().map(seg => {
    let html = '<h2 class="seg">' + (AIR.has(seg.hub) ? W.homeRow : esc(hubName(seg.hub)) + '<small>' + span(seg.from, seg.to) + ' · ' + plural(seg.to - seg.from + 1, 'night') + '</small>') + '</h2>';
    for (let i = seg.from; i <= seg.to; i++) html += row(i);
    return html;
  }).join('') +
  '<p class="textbtns"><button type="button" data-act="addday">+ Add a day</button>' + (S.days.length > 1 ? '<button type="button" data-act="delday">Remove the last day</button>' : '') + '</p>';
}

function nearbyFood(i) {
  const d = S.days[i], hubs = dayHubs(i), pts = d.stops.map(s => CAT[s.k] && CAT[s.k].ll).filter(Boolean);
  const open = FOOD.filter(f => f.ll && !closedOn(f, i));
  const near = open.filter(f => hubs.has(f.a) && pts.length).map(f => ({ ...f, walk: Math.min(...pts.map(p => awayMin(p, f.ll))) })).filter(f => f.walk <= NEAR).sort((a, b) => a.walk - b.walk);
  const home = baseOf(i);
  return near.length ? near.slice(0, 4) : open.filter(f => f.a === home).slice(0, 4);
}
// For the day map: every idea not on the plan and every restaurant within NEAR minutes (a walk, or a drive on road trips) of the day's stops, skipping
// what's closed (or not on) that day. With no mapped stops, the restaurants where you sleep.
function nearbyPicks(i) {
  const d = S.days[i], hubs = dayHubs(i), ds = iso(dateOf(i)), pts = d.stops.map(s => CAT[s.k] && CAT[s.k].ll).filter(Boolean);
  if (!pts.length) return { food: nearbyFood(i), ideas: [] };
  const dist = ll => Math.min(...pts.map(p => awayMin(p, ll)));
  const food = FOOD.filter(f => f.ll && hubs.has(f.a) && !closedOn(f, i)).map(f => ({ ...f, dist: dist(f.ll) })).filter(f => f.dist <= NEAR);
  const ideas = ideaKeys().filter(k => { const c = CAT[k]; return c.ll && hubs.has(c.a) && !closedOn(c, i) && (!c.dates || c.dates.includes(ds)); })
    .map(k => ({ k, dist: dist(CAT[k].ll) })).filter(x => x.dist <= NEAR).map(x => ({ ...tryAdd(i, x.k), ...x }));
  return { food, ideas };
}

function renderDay(i) {
  i = Math.min(Math.max(0, i), S.days.length - 1);
  const d = S.days[i], I = dayInfo(i), [pl, pc] = pace(I.tot), N = S.days.length;
  const food = nearbyFood(i).slice(0, 3), picks = nearbyPicks(i);
  $('day-head').innerHTML = '<nav class="daynav"><a href="#days">← All days</a><span>' +
    (i > 0 ? '<a href="#day/' + (i - 1) + '">‹ Day ' + i + '</a>' : '') + (i < N - 1 ? '<a href="#day/' + (i + 1) + '">Day ' + (i + 2) + ' ›</a>' : '') + '</span></nav>' +
    '<div class="dtitle"><h2>' + dayName(dateOf(i)) + '<span>Day ' + (i + 1) + ' · ' + esc(place(i)) + '</span></h2>' +
    '<button type="button" id="edit" data-act="edit" aria-pressed="' + ui.edit + '">' + (ui.edit ? 'Done editing' : 'Edit day') + '</button></div>' +
    '<p class="dmeta">' + near5(I.t0) + ' to ' + near5(I.end) + ', with ' + dur(I.tr) + ' of travel <span class="pace ' + pc + '" title="' + dur(I.act) + ' of plans + ' + dur(I.tr) + ' of travel">' + pl + '</span></p>' +
    I.w.map(([c, t]) => '<p class="warn ' + c + '">' + esc(t) + '</p>').join('');
  drawDayMap(i, I, picks);

  const legRow = l => '<li class="leg' + (l.L.m === 'Bus' ? ' bus' : '') + '">' + fold('leg-' + i + '-' + l.at + '-' + l.to,
    '<b>' + esc(l.L.m) + ' to ' + esc(short(l.to)) + '</b> <small>' + dur(l.L.t) + ', leave ' + about(l.dep) + '</small>', '',
    '<ol>' + l.L.how.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol><p class="meta">' + [esc(hubName(l.from)) + ' → ' + esc(hubName(l.to)),
      l.L.fare && l.L.m !== 'Flight' ? 'about ' + money(l.L.fare) + W.fare : '', l.L.est ? '<span class="est">rough estimate</span>' : ''].filter(Boolean).join(' · ') + '</p>') + '</li>';
  const stopRow = (s, j) => {
    const c = CAT[s.k] || {}, at = I.tm[j][0], om = openMeta(c);
    const body = (c.d ? '<p>' + esc(c.d) + '</p>' : '') + (om && !c.sys ? '<p class="meta">' + cap(om) + '</p>' : '') +
      (c.sys ? '' : '<p class="meta">' + ext(stopMap(s.n, s.a, c.ll), 'Map') + ' · ' + ext(photosUrl(s.n + ' ' + hubName(s.a)), 'Photos') + '</p>');
    const ctl = !ui.edit ? '' : '<div class="ctl"><select data-act="hrs" data-d="' + i + '" data-s="' + j + '" aria-label="Hours">' + hourOpts(s.h) + '</select>' +
      '<button type="button" data-act="up" data-d="' + i + '" data-s="' + j + '" aria-label="Move earlier">↑</button>' +
      '<button type="button" data-act="dn" data-d="' + i + '" data-s="' + j + '" aria-label="Move later">↓</button>' +
      '<select data-act="mv" data-d="' + i + '" data-s="' + j + '" aria-label="Move to day">' + dayOpts(i) + '</select>' +
      '<button type="button" data-act="rm" data-d="' + i + '" data-s="' + j + '" aria-label="Remove">✕</button></div>';
    return '<li class="stop"><span class="num">' + (j + 1) + '</span>' +
      fold('stop-' + s.id, esc(s.n) + (c.rank === 1 ? ' <span class="star" title="Must-see">★</span>' : ''), '<span class="tm">' + (c.at != null ? clock(at) : cap(about(at))) + '</span> · ' + dur(s.h), body) + ctl + '</li>';
  };
  let rows = '';
  d.stops.forEach((s, j) => { I.legs.filter(l => l.at === j).forEach(l => { rows += legRow(l); }); rows += stopRow(s, j); });
  I.legs.filter(l => l.at === d.stops.length).forEach(l => { rows += legRow(l); });

  const hubOpts = v => options(Object.keys(HUB).map(k => [k, AIR.has(k) ? W.homeOpt : hubName(k)]), v);
  const ideaOpts = '<option value="">Add from ideas…</option>' + hubOrder().map(a => { const ks = ideaKeys().filter(k => CAT[k].a === a); return ks.length ? '<optgroup label="' + esc(hubName(a)) + '">' + options(ks.map(k => [k, CAT[k].n])) + '</optgroup>' : ''; }).join('');
  const home = baseOf(i);
  const editTop = !ui.edit ? '' : '<div class="editbar"><label>' + (i ? 'Start' : W.land) + ' <select data-act="st" data-d="' + i + '">' + options(steps(5, 20).map(h => [h, clock(h)]), d.st ?? 8.5) + '</select></label>' +
      '<label>Sleep in <select data-act="sleep" data-d="' + i + '">' + hubOpts(d.sleep) + '</select></label></div>';
  const editAdd = !ui.edit ? '' : '<div class="addrow"><select data-act="add" data-d="' + i + '" aria-label="Add a stop to this day">' + ideaOpts + '</select>' +
      '<input id="cname" placeholder="Or add your own stop (name)" aria-label="Custom stop name">' +
      '<select id="carea" aria-label="Where">' + options(Object.keys(HUB).filter(k => !AIR.has(k)).map(k => [k, hubName(k)]), home) + '</select>' +
      '<select id="chrs" aria-label="Hours">' + hourOpts(2) + '</select><button type="button" data-act="custom" data-d="' + i + '">Add my stop</button></div>';
  const route = routeUrl(d.stops);
  $('day-body').innerHTML = editTop + '<ol class="tl">' + rows + '</ol>' + editAdd +
    (route ? '<p class="meta">' + ext(route, 'Route in Google Maps ↗') + '</p>' : '') +
    (food.length ? '<div class="side"><h3>Eat nearby</h3><ul>' + food.map(f => '<li>' + ext(mapsUrl((f.jp || f.n) + ' ' + hubName(f.a)), esc(f.n)) +
      ' <span class="meta">' + esc(f.kind) + (f.walk != null ? ' · ' + awayText(f.walk) : '') + '</span></li>').join('') + '</ul><p class="meta"><a href="#food">All food →</a></p></div>' : '');
}

// Filters: a City and a Type dropdown, with a count.
const TAGS = TRIP.tags ? [['all', 'All types'], ...TRIP.tags] : [['all', 'All types'], ['anime', 'Games & anime'], ['tech', 'Tech'], ['culture', 'Shrines & castles'], ['shopping', 'Shopping & flagships'], ['night', 'Nightlife'], ['local', 'Local & quirky'], ['craft', 'Crafts & workshops'], ['food', 'Food & drink'], ['views', 'Views & nature']];
const TAG_NAME = Object.fromEntries(TAGS.slice(1));
const filterRow = (cityKey, hubs, typeKey, types, count) => '<div class="filters">' +
  '<select data-act="pick" data-g="' + cityKey + '" aria-label="City">' + options([['all', W.city], ...hubs.map(a => [a, short(a)])], ui[cityKey]) + '</select>' +
  '<select data-act="pick" data-g="' + typeKey + '" aria-label="Type">' + options(types, ui[typeKey]) + '</select><span class="meta">' + count + '</span></div>';

function renderIdeas() {
  const all = ideaKeys(), hubs = hubOrder().filter(a => all.some(k => CAT[k].a === a));
  const types = TAGS.filter(([t]) => t === 'all' || all.some(k => (CAT[k].tags || []).includes(t)));
  const ks = all.filter(k => (ui.ideaCity === 'all' || CAT[k].a === ui.ideaCity) && (ui.ideaTag === 'all' || (CAT[k].tags || []).includes(ui.ideaTag)));
  const row = k => {
    const c = CAT[k], { best, base, fallback } = bestFit(k), to = best ? best.i : fallback;
    const ride = base ? 'day trip from ' + esc(short(base)) + ', ' + dur(leg(base, c.a).t) + ' each way' : '';
    const fitText = best
      ? 'Fits best on <b>Day ' + (best.i + 1) + '</b> (' + dayName(dateOf(best.i)) + '): ' + (ride || (best.near ? awayText(best.walk) + ' from ' + esc(label(best.near.n)) : best.at === S.days[best.i].stops.findIndex(s => !isSys(s.k)) ? 'first thing that day' : 'at the end of the day')) + '. ' + dayWith(best.tot)
      : (ride ? cap(ride) + ', but no day has room for it as planned.' : 'No day has room for this as planned. You can still add it; Day ' + (to + 1) + ' is the closest fit.');
    const type = (c.tags || []).map(t => TAG_NAME[t]).find(Boolean);
    const facts = [dur(c.h), type, c.fee ? 'about ' + money(c.fee) : '', base ? 'day trip' : '', c.after >= 17 || (c.open && c.open[1] >= 21) ? 'evening' : ''].filter(Boolean).join(' · ');
    const body = (c.d ? '<p>' + esc(c.d) + '</p>' : '') + (openMeta(c) ? '<p class="meta">' + cap(openMeta(c)) + '</p>' : '') + '<p class="fit">' + fitText + '</p>' +
      '<div class="add"><select id="pick-' + k + '" aria-label="Day for ' + esc(c.n) + '">' + dayOpts(to) + '</select><button type="button" data-act="addk" data-k="' + k + '">Add</button></div>' +
      '<p class="meta">' + ext(stopMap(c.n, c.a, c.ll), 'Map') + ' · ' + ext(photosUrl(c.n + ' ' + hubName(c.a)), 'Photos') + (c.src ? ' · ' + ext(c.src, 'Info') : '') + '</p>';
    return '<li>' + fold('idea-' + k, esc(c.n) + (c.rank === 1 ? ' <span class="star" title="Must-see">★</span>' : ''), facts, body) +
      '<button type="button" class="addday" data-act="addk" data-k="' + k + '" data-d="' + to + '" title="Add to ' + esc(dayName(dateOf(to))) + '">+ Day ' + (to + 1) + '</button></li>';
  };
  const order = (a, b) => ((CAT[a].rank || 3) - (CAT[b].rank || 3)) || CAT[a].h - CAT[b].h;
  const about = a => {
    const h = HUB[a];
    if (!h.why && !h.buy) return '';
    return h.buy ? '<details class="about" data-id="about-' + a + '"><summary>' + esc(h.why || 'Only here') + '</summary><p><b>Only here:</b> ' + esc(h.buy) + '</p></details>' : '<p class="about">' + esc(h.why) + '</p>';
  };
  $('v-ideas').innerHTML = '<p class="lede">Side quests to add to a day. Tap one for details; the button adds it to the day it fits best.</p>' +
    filterRow('ideaCity', hubs, 'ideaTag', types, ks.length === all.length ? plural(all.length, 'idea') : ks.length + ' of ' + all.length) +
    (ks.length ? hubs.filter(a => ks.some(k => CAT[k].a === a)).map(a => '<h2 class="hub">' + esc(hubName(a)) + '<small>' + (daysText(daysIn(a)) || 'not on the route') + '</small></h2>' + about(a) +
      '<ul class="list">' + ks.filter(k => CAT[k].a === a).sort(order).map(row).join('') + '</ul>').join('') : '<p class="meta">No ideas match. Try All cities or All types.</p>');
}

const FOOD_TYPES = TRIP.foodTypes ? [['all', 'All types'], ...TRIP.foodTypes] : [['all', 'All types'], ['noodles', 'Ramen & noodles'], ['seafood', 'Sushi & seafood'], ['izakaya', 'Izakaya & bars'], ['meat', 'Beef, BBQ & katsu'], ['local', 'Local specialties'], ['casual', 'Casual & quick'], ['sweets', 'Sweets & cafés']];
function nearestStop(f) {
  let best = null;
  if (f.ll) S.days.forEach((d, i) => !closedOn(f, i) && d.stops.forEach(s => { const c = CAT[s.k]; if (c && c.ll && s.a === f.a) { const w = awayMin(c.ll, f.ll); if (!best || w < best.walk) best = { i, s, walk: w }; } }));
  return best && best.walk <= NEAR ? best : null;
}
function renderFood() {
  const hubs = hubOrder().filter(a => FOOD.some(f => f.a === a));
  const types = FOOD_TYPES.filter(([t]) => t === 'all' || FOOD.some(f => f.type === t));
  const list = FOOD.filter(f => (ui.foodCity === 'all' || f.a === ui.foodCity) && (ui.foodType === 'all' || f.type === ui.foodType));
  const been = FOOD.filter(f => S.tried[f.id]).length;
  const row = f => {
    const near = nearestStop(f), done = !!S.tried[f.id];
    const facts = [esc(f.kind), CUR.repeat(f.price || 1), near ? 'near Day ' + (near.i + 1) : ''].filter(Boolean).join(' · ');
    const body = (f.why ? '<p>' + esc(f.why) + '</p>' : '') +
      '<p>' + foodFacts(f) + '</p>' +
      (near ? '<p class="meta">Near <a href="#day/' + near.i + '">Day ' + (near.i + 1) + '</a>: ' + esc(label(near.s.n)) + ', ' + awayText(near.walk) + '</p>' : '') +
      '<p class="meta">' + ext(mapsUrl((f.jp || f.n) + ' ' + hubName(f.a)), 'Google Maps') + (f.src ? ' · ' + ext(f.src, esc(f.rating || 'Reviews')) : '') + '</p>';
    return '<li' + (done ? ' class="done"' : '') + '>' + fold('food-' + f.id, esc(f.n) + (f.jp ? '<small>' + esc(f.jp) + '</small>' : ''), facts, body) +
      '<label class="tick"><input type="checkbox" data-tried="' + esc(f.id) + '"' + (done ? ' checked' : '') + '> Been</label></li>';
  };
  const tips = TRIP.foodTips ? TRIP.foodTips.map(t => [].concat(t)).filter(([, a]) => hubOk(a)).map(([t]) => t) : [];
  $('v-food').innerHTML = (tips.length ? '<details class="tipsbox" data-id="foodtips"><summary>' + esc(W.foodTips) + ' <span class="meta">· ' + plural(tips.length, 'tip') + '</span></summary><ul>' +
      tips.map(t => '<li>' + esc(t) + '</li>').join('') + '<li>Hours and closed days change; check Google Maps the day before.</li></ul></details>' : '') +
    filterRow('foodCity', hubs, 'foodType', types, 'Been to ' + been + ' of ' + FOOD.length) +
    (list.length ? hubs.filter(a => list.some(f => f.a === a)).map(a => '<h2 class="hub">' + esc(hubName(a)) + '<small>' + daysText(daysIn(a)) + '</small></h2>' +
      (HUB[a].eats ? '<p class="about">Try here: ' + esc(HUB[a].eats) + '</p>' : '') +
      '<ul class="list">' + list.filter(f => f.a === a).map(row).join('') + '</ul>').join('') : '<p class="meta">No restaurants match. Try All cities or All types.</p>');
}

function renderPrep() {
  const items = bookings().sort((a, b) => !a.left - !b.left);
  const split = t => { const m = String(t).match(/^(.+?[.!?])\s+(.+)$/s); return m ? [m[1], m[2]] : [t, '']; };
  const row = b => {
    const [first, rest] = split(b.what), title = '<span class="when">' + esc(b.when) + '</span> ' + esc(first);
    if (b.stays) return '<li' + (b.left ? '' : ' class="done"') + '><a class="ct" href="#overview" title="Tick each stay off in Overview">' + (b.st.length - b.left) + '/' + b.st.length + '</a>' +
      fold('book-' + b.id, title, b.left ? plural(b.left, 'stay') + ' left to book' : 'All booked', (rest ? '<p>' + esc(rest) + '</p>' : '') + '<p><a href="#overview">Tick each stay off in Overview →</a></p>') + '</li>';
    return '<li' + (b.left ? '' : ' class="done"') + '><input type="checkbox" class="ck" data-book="' + esc(b.id) + '"' + (b.left ? '' : ' checked') + ' aria-label="Done: ' + esc(b.when) + '">' +
      fold('book-' + b.id, title, '', rest ? '<p>' + esc(rest) + '</p>' : '') + '</li>';
  };
  const tips = TRIP.tips ? TRIP.tips.filter(([, , a]) => hubOk(a)) : [];
  $('v-prep').innerHTML =
    (items.length ? '<h2>To do before you go</h2>' + (TRIP.dated && movedBy() ? '<p class="warn">The dates in this list were worked out for a ' + dayName(FILE0) + ' start. You’ve moved the trip to ' + dayName(day0()) + ', so check each one.</p>' : '') + '<ul class="list book">' + items.map(row).join('') + '</ul>' : '') +
    '<h2>Budget per person</h2><div class="panel budget"><p class="tot" id="btot"></p><div id="brows"></div><p class="note" id="bnote"></p>' +
    '<details class="assume" data-id="assume"><summary>Change the assumptions</summary><p class="meta">' + esc(W.assume) + '</p><div class="in" id="bin"></div></details></div>' +
    (tips.length ? '<details class="tipsbox" data-id="tips"><summary>' + esc(TRIP.tipsTitle || 'Logistics') + ' <span class="meta">· ' + plural(tips.length, 'tip') + '</span></summary><div class="tips">' +
      tips.map(t => '<p>' + labeled(t) + '</p>').join('') + '</div></details>' : '') +
    '<div class="foot"><p class="meta">Edits are saved in this browser only. Reset keeps your dates, budget and checkboxes.</p><p class="textbtns"><button type="button" data-act="copy">Copy plan as text</button><button type="button" data-act="reset">Reset to the default plan</button></p></div>' +
    '<textarea id="out" hidden rows="10" aria-label="Plan text"></textarea>';
  renderBudgetInputs();
}

/* ----- budget ----- */
// S.b holds only the numbers you typed, so the trip file's prices keep updating the rest.
const BDEF = { fx: TRIP.currency.perUsd, food: TB.foodDefault, local: TB.local, misc: TB.misc, rate: {}, fl: {} };   // rate: only prices you change
const budget = () => ({ ...BDEF, ...S.b });
function renderBudgetInputs() {
  const b = budget(), n = nightsBy();
  const row = (id, l, v, step) => '<label for="' + id + '">' + l + '</label><input id="' + id + '" type="number" inputmode="decimal" min="0" step="' + (step || 1) + '" value="' + v + '">';
  $('bin').innerHTML = (TB.flights.length ? '<h3>Flights</h3>' + TB.flights.map(f => row('b-f-' + f.id, esc(f.label) + ' ($)', b.fl && b.fl[f.id] != null ? b.fl[f.id] : f.usd, 10)).join('') : '') +
    '<h3>' + W.lodgingOne + ' per person per night ($)</h3>' + Object.keys(n).map(k => row('b-r-' + k, esc(hubName(k)) + ' × ' + plural(n[k], 'night'), rateOf(k), 5)).join('') +
    '<h3>Each day</h3><label for="b-food">Food per day</label><select id="b-food">' + TB.food.map(([v, t]) => '<option value="' + v + '"' + (+b.food === v ? ' selected' : '') + '>' + t + ' ' + money(v) + '</option>').join('') + '</select>' +
    row('b-local', W.localInput + ' (' + CUR + '/day)', b.local, ROUND) + row('b-misc', 'Souvenirs & extras ($)', b.misc, 25) + (TRIP.currency.perUsd === 1 ? '' : row('b-fx', CUR + ' per $1', b.fx, 1));
  calcBudget();
}
// Lodging per person per night at a place in a version: the price you typed, else the trip file's. A version with its
// own budget.rate saves your prices under 'version:place'; the others share plain keys.
const ownRate = v => v && v.budget && v.budget.rate;
const rateKey = (k, v = VER) => ownRate(v) ? v.id + ':' + k : k;
const rateOf = (k, v = VER) => +((budget().rate || {})[rateKey(k, v)] ?? (ownRate(v) || BASE.budget.rate || {})[k] ??
  (v && v.budget && v.budget.defaultRate) ?? BASE.budget.defaultRate);
// Per-person cost in dollars of a plan ([{sleep, stops:[{k, a}]}]) in version v with these flights, from the budget
// assumptions. Train fares follow the same legs as dayInfo(), so it works for versions that aren't open too.
function costOf(days, flights, v = VER) {
  const b = budget(), fx = +b.fx || TRIP.currency.perUsd, n = days.length;
  let cur = TRIP.start, rail = 0, fees = 0, hotel = 0;
  days.forEach(d => {
    d.stops.forEach(s => { if (s.a !== cur) { rail += fare(cur, s.a); cur = s.a; } fees += (ALL.CAT[s.k] && ALL.CAT[s.k].fee) || 0; });
    if (d.sleep !== cur) { rail += fare(cur, d.sleep); cur = d.sleep; }
    if (!AIR.has(d.sleep)) hotel += rateOf(d.sleep, v);
  });
  const fl = flights.reduce((t, f) => t + +(b.fl && b.fl[f.id] != null ? b.fl[f.id] : f.usd), 0);
  const rows = [['Flights', fl], [W.lodging, hotel], ['Food', b.food * n / fx], [W.transit, rail / fx], [W.local, b.local * n / fx], ['Tickets & entry', fees / fx], ['Souvenirs & extras', +b.misc]].filter(r => r[0] !== 'Flights' || flights.length);
  return { rows, total: rows.reduce((t, r) => t + r[1], 0), flights: fl, rail, days: n };
}
const landed = C => TB.flights.length ? usd(C.total - C.flights) + ' without flights (about ' + usd((C.total - C.flights) / C.days) + ' a day)' : 'about ' + usd(C.total / C.days) + ' a day';
// Cost categories as bars, largest first.
const costBars = rows => {
  const mx = Math.max(...rows.map(r => r[1]));
  return '<div class="rows">' + rows.filter(r => r[1] > 0).sort((a, b) => b[1] - a[1]).map(([l, v]) => '<div class="r' + (v === mx ? ' hl' : '') + '" title="' + l + ': ' + usd(v) + '"><span>' + l + '</span><div class="tr"><div style="width:' + (v / mx * 100).toFixed(1) + '%"></div></div><b>' + usd(v) + '</b></div>').join('') + '</div>';
};
function calcBudget() {
  const C = costOf(S.days, TB.flights);
  $('btot').innerHTML = usd(C.total) + '<small>per person for ' + C.days + ' days, ' + landed(C) + '</small>';
  $('brows').innerHTML = costBars(C.rows);
  $('bnote').textContent = W.transitNote + ' ' + money(C.rail) + '. ' + (TB.note || '');
}

/* ----- share ----- */
async function copyPlan(btn) {
  const txt = S.days.map((d, i) => {
    const I = dayInfo(i);
    return dayName(dateOf(i)) + ' — sleep: ' + (AIR.has(d.sleep) ? W.home : hubName(d.sleep)) + '\n' +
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
  const open = new Set([...document.querySelectorAll('details[data-id][open]')].map(x => x.dataset.id));   // rows you had open stay open
  VIEWS[v](+n || 0);
  document.querySelectorAll('details[data-id]').forEach(x => { if (open.has(x.dataset.id)) x.open = true; });
}
function toast(html) {
  const t = $('toast');
  t.innerHTML = html; t.hidden = false;
  clearTimeout(toast.timer); toast.timer = setTimeout(() => { t.hidden = true; }, 5000);
}

// Move the whole trip to a new first day ('2027-01-09'; '' goes back to the trip file's date).
function setStart(v) {
  if (v && !/^20\d\d-\d\d-\d\d$/.test(v)) return;
  const start = v && v !== iso(FILE0) ? v : undefined;
  if (start === S.start) return;
  hist.push(JSON.stringify(S)); if (hist.length > 40) hist.shift();
  S.start = start; save(); render();
  toast('Moved to ' + span(0, S.days.length - 1) + '.' + (Object.values(S.booked).some(Boolean) ? ' Anything you’ve already booked needs changing too.' : ''));
}

// Where a stop goes at the end of a day: before the flight home, if that day has one.
const endOf = i => { const x = S.days[i].stops, l = x[x.length - 1]; return l && isSys(l.k) && AIR.has(l.a) && (i || x.length > 1) ? x.length - 1 : x.length; };
function act(t) {
  const a = t.dataset.act, i = +t.dataset.d, j = +t.dataset.s, D = S.days;
  switch (a) {
    case 'pick': ui[t.dataset.g] = t.value; return render();
    case 'edit': ui.edit = !ui.edit; return render();
    case 'setstart': return setStart(t.dataset.v);
    case 'undo': if (hist.length) { const { b, tried, booked } = S; S = Object.assign(JSON.parse(hist.pop()), { b, tried, booked }); save(); render(); } return;   // undoes the plan, not ticks or budget
    case 'copy': return copyPlan(t);
    case 'reset': return change(() => { const keep = keepOf(S); uid = 0; S = Object.assign(freshPlan(), keep); });
    case 'up': return change(() => { const x = D[i].stops; if (j > 0) [x[j - 1], x[j]] = [x[j], x[j - 1]]; else if (i > 0) D[i - 1].stops.push(x.shift()); });
    case 'dn': return change(() => { const x = D[i].stops; if (j < x.length - 1) [x[j + 1], x[j]] = [x[j], x[j + 1]]; else if (i < D.length - 1) D[i + 1].stops.unshift(x.pop()); });
    case 'mv': { const to = +t.value; if (to !== i) change(() => { D[to].stops.splice(endOf(to), 0, D[i].stops.splice(j, 1)[0]); }); return; }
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
      if (n) change(() => { D[i].stops.splice(endOf(i), 0, { id: 's' + (++uid), k: 'custom', n, a: area, h }); });
      return;
    }
    case 'addday': return change(() => {   // before the trip home, if the plan ends with it
      const n = D.length, out = AIR.has(D[n - 1].sleep) && n > 1;
      D.splice(out ? n - 1 : n, 0, { sleep: D[out ? n - 2 : n - 1].sleep, st: 9, stops: [] });
    });
    case 'delday': return change(() => { const last = D.pop(); if (D.length) D[D.length - 1].stops.push(...last.stops.filter(s => !CAT[s.k])); });
  }
}
document.addEventListener('click', e => { const t = e.target.closest('[data-act]'); if (t && t.tagName !== 'SELECT') act(t); });
// Picking a start date in the calendar applies at once; typing one waits for Enter or for leaving the field, because the
// browser reports every half-typed date.
let typing = false;
const pickStart = v => v ? setStart(v) : render();   // an emptied field keeps the date you had
document.addEventListener('keydown', e => { if (e.target.id !== 't-start') return; typing = e.key !== 'Enter'; if (!typing) pickStart(e.target.value); });
document.addEventListener('pointerdown', () => { typing = false; });
document.addEventListener('focusout', e => { if (e.target.id === 't-start' && e.target.isConnected && typing) { typing = false; pickStart(e.target.value); } });
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 't-start') { if (!typing) pickStart(t.value); }
  else if (t.tagName === 'SELECT' && t.dataset.act) act(t);
  else if (t.dataset.tried) { S.tried[t.dataset.tried] = t.checked; save(); render(); }
  else if (t.dataset.book) { S.booked[t.dataset.book] = t.checked; save(); render(); }
  else if (t.id === 'b-food') { (S.b ||= { v: 2 }).food = +t.value; calcBudget(); save(); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (!t.id || !t.id.startsWith('b-') || t.id === 'b-food') return;
  const b = S.b ||= { v: 2 }, set = (o, k) => { if (t.value === '') delete o[k]; else o[k] = +t.value; };   // emptied: back to the trip file's number
  if (t.id.startsWith('b-f-')) set(b.fl ||= {}, t.id.slice(4));
  else if (t.id.startsWith('b-r-')) set(b.rate ||= {}, rateKey(t.id.slice(4)));
  else set(b, { 'b-local': 'local', 'b-misc': 'misc', 'b-fx': 'fx' }[t.id]);
  calcBudget(); save();
});
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
if (VERS.length > 1) {
  const pick = $('verPick');
  if (pick) {
    pick.hidden = false;
    pick.innerHTML = options(VERS.map(v => [v.id, v.name || v.id]), VER.id);
    pick.onchange = () => { location.href = verUrl(pick.value) + location.hash; };
  }
}
render();
if (replaced) toast('The plan in the trip file changed, so this is the new one. <button type="button" data-act="undo">Undo</button> to keep your edited version.');
})();
