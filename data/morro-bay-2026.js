// Morro Bay camping, Sat Dec 19 – Sun Dec 20, 2026: one night at Morro Bay State Park with Greg, Nick and Kollin.
// From Nate's "Morro Bay camping trip" doc (Dec 18), plus NOAA tides checked Dec 18, 2026. Weather is live on Overview.
// See the README for the fields.
window.TRIP = {
id: 'morro-bay-2026',
title: 'Morro Bay camping',
intro: 'One night at Morro Bay State Park with Greg, Nick and Kollin: a coast hike at Montaña de Oro, beers on the bay, sunset on Black Hill, carne asada by the fire.',
startDate: [2026,12,19],
start: 'fresno',
airports: ['fresno'],               // home: the last night is back in your own bed
drive: true,
party: 4,
rooms: 'one campsite',
currency: {sym:'$', perUsd:1, perKm:0.03, round:1},   // perKm: gas per person per km, one car split four ways
tags: [['walks','Hikes & walks'], ['views','Views & sunsets'], ['food','Food & drink'], ['camp','Camp']],
foodTypes: [['lunch','Lunch'], ['bar','Breweries & bars']],
// Must-knows, shown on Overview under the weather (which comes from Open-Meteo, with sunrise and sunset).
know: [
 ['One car:', 'the site covers one vehicle (and up to 8 people), so carpool.'],
 ['Driver:', 'pick one before the brewery: the Black Hill drive and the trip back to camp come after it.'],
 ['Black Hill:', 'the road up closes at 5:30 PM, so head down right after sunset.'],
 ['Fire:', 'ask about restrictions at check-in; the propane stove is the backup.']
],
tipsTitle: 'Before you go',
tips: [
 ['Camp:', 'everyone sleeps in Nick’s big tent. The site has a fire ring and a picnic table, with water spigots, flush toilets and token showers nearby.']
],
foodTips: [
 'Let the fire burn down to coals. Sear the carne asada a few minutes per side, then chop. Warm the beans at the edge of the fire and the tortillas on the grate. Onion, cilantro, lime, salsa and guac get chopped at home.',
 'German beer and ice in the cooler, plus water for the drive and the hike.'
],
budget: {food:[[25,'Lean'],[35,'Normal'],[50,'Treat']], foodDefault:35, local:0, misc:10, defaultRate:11, rate:{morrobay:11}, flights:[],
 note:'Gas assumes ~28 mpg at ~$4.75 a gallon, split four ways. The site is ~$35 a night plus ReserveCalifornia’s $8.25 fee, split four ways. Extras cover firewood, ice and shower tokens.'},
// Places. ll [lon, lat]. Optional: sn short name, why, stay (what to book).
HUB: {
 fresno: {n:'Fresno (home)', sn:'Fresno', ll:[-119.7871,36.7378]},
 mdo: {n:'Montaña de Oro', ll:[-120.8883,35.2744], why:'Wild bluffs, coves and tide pools at the end of the road past Los Osos.'},
 morrobay: {n:'Morro Bay', ll:[-120.839,35.3471], stay:'Morro Bay State Park Campground (reserved)', why:'A fishing harbor under Morro Rock, with sea otters, a bayfront Embarcadero and a state park campground by the marsh.'},
 cayucos: {n:'Cayucos', ll:[-120.9068,35.4479], why:'A small beach town with a pier, 10 minutes up Hwy 1.'},
 paso: {n:'Paso Robles', ll:[-120.691,35.6266], why:'The wine-country town on CA-46, right on the way home.'}
},
// Drives between places, 'a|b' (works both ways). t hours, m mode, fare = gas per person ($), how steps.
LEG: {
 'fresno|mdo': {t:3, m:'Drive', fare:6, how:['CA-41 south past Lemoore and Kettleman City, then CA-46 west to Paso Robles (~110 mi).','US-101 south to Atascadero, CA-41 west to Morro Bay, then South Bay Blvd through Los Osos to Montaña de Oro (~40 mi more).','About 2h45 driving; the 3 hours allows for a coffee and snack stop.']},
 'fresno|morrobay': {t:2.6, m:'Drive', fare:6, how:['CA-41 south and CA-46 west to Paso Robles, US-101 south to Atascadero, then CA-41 west into Morro Bay (~135 mi).']},
 'mdo|morrobay': {t:0.4, m:'Drive', how:['Back out Pecho Valley Rd through Los Osos and up South Bay Blvd to the Embarcadero, ~12 mi.']},
 'morrobay|cayucos': {t:0.25, m:'Drive', how:['Hwy 1 north, ~7 mi.']},
 'cayucos|fresno': {t:2.75, m:'Drive', fare:6, how:['Hwy 1 north to CA-46, east over the hills to Paso Robles, then CA-46 east and CA-41 north home (~145 mi).']},
 'morrobay|paso': {t:0.6, m:'Drive', how:['CA-41 east to Atascadero, then US-101 north, ~30 mi.']},
 'paso|fresno': {t:2.1, m:'Drive', fare:5, how:['CA-46 east to Cholame, then CA-41 north through Kettleman City (~115 mi).']},
 'cayucos|paso': {t:0.6, m:'Drive', how:['Hwy 1 north to CA-46, then east over the hills, ~30 mi.']}
},
// Stops and ideas. n, a (place), h hours, d note, ll [lon, lat], tags, rank (1 must-see, 2 great), open, after, at (fixed start), fee ($ per person), closed (weekdays, 0=Sun), src.
CAT: {
 bluff: {n:'Bluff Trail + Spooner’s Cove tide pools', a:'mdo', h:2, rank:1, tags:['walks','views'], ll:[-120.8883,35.2744], d:'Easy and mostly flat, about 3.4 mi round trip, starting across from the visitor center. Then the tide pools at the cove: low tide is 12:50 PM (0.6 ft), so the timing works. Free.'},
 hofbrau: {n:'Lunch at Hofbrau der Albatross', a:'morrobay', h:1, tags:['food'], food:'hofbrau'},
 morrorock: {n:'Morro Rock', a:'morrobay', h:0.75, rank:1, tags:['walks','views'], ll:[-120.8677,35.3697], d:'Walk the base of the rock and look for sea otters near the harbor mouth. Free.'},
 threestacks: {n:'Three Stacks and a Rock Brewing', a:'morrobay', h:1, rank:2, tags:['food'], food:'threestacks'},
 mbcheckin: {sys:1, n:'Check in + pitch Nick’s tent', a:'morrobay', h:0.5, ll:[-120.839,35.3471], src:'https://www.parks.ca.gov/?page_id=594'},
 blackhill: {n:'Black Hill at sunset', a:'morrobay', h:1, rank:1, tags:['views','walks'], after:16.25, ll:[-120.83162,35.35854], d:'Drive up past the golf course, then a 15-min walk to the top.'},
 campdinner: {n:'Carne asada + s’mores by the fire', a:'morrobay', h:1, rank:1, tags:['camp','food'], after:18, ll:[-120.839,35.3471], d:'Carne asada tacos and beans over the coals, then s’mores (cooking tips are in Food).'},
 mbpack: {sys:1, n:'Pack up camp', a:'morrobay', h:0.75, ll:[-120.839,35.3471]},
 cayucos: {n:'Breakfast in Cayucos', a:'cayucos', h:1, tags:['food'], ll:[-120.9068,35.4479], d:'A beach-town breakfast by the pier, then home over CA-46 through Paso Robles.'},
 paso: {n:'Breakfast in Paso Robles', a:'paso', h:1, tags:['food'], ll:[-120.691,35.6266], d:'The other easy breakfast stop, on the direct way home: downtown is around the town square.'}
},
// Restaurants. a place, type (see foodTypes), price 1-3, cost, book, hours, open [h, h], ll, why, src.
FOOD: [
 {id:'hofbrau', n:'Hofbrau der Albatross', a:'morrobay', area:'901 Embarcadero', type:'lunch', kind:'Fish and chips, French dips, chowder bread bowls', price:1, cost:'$15–25', book:'Walk-in', hours:'Opens 11 AM', open:[11,20], ll:[-120.85395,35.36697], why:'The lunch stop after the hike.'},
 {id:'threestacks', n:'Three Stacks and a Rock Brewing', a:'morrobay', area:'595 Embarcadero', type:'bar', kind:'House beer on a bay patio', price:1, cost:'$7–10 a beer', book:'Walk-in', hours:'Sat from 11 AM or 2 PM (listings disagree) to ~9 PM', open:[14,21], ll:[-120.85279,35.36382], why:'Beers on the bay before camp; ask about German-style guest taps.'}
],
// Book-by checklist. stays:1 stands for the campsite, ticked off in Overview. k shows an item only when that stop is on the plan.
BOOK: [
 {id:'stays', stays:1, when:'Done', what:'Morro Bay State Park campsite, reserved for Sat night: tick it off in Overview.'},
 {id:'shopping', when:'Fri', what:'Claim what you’re bringing on the shopping list: 2–3 lb of pre-marinated carne asada, tortillas, beans, toppings, s’mores, German beer and ice.'},
 {id:'gear', when:'Fri night', what:'Pack a sleeping bag, pad, headlamp and layers each, plus a grill grate (don’t count on the fire ring’s), cast iron, a small pot for the beans, tongs, a lighter, foil and the propane stove.'},
 {id:'firewood', k:'mbcheckin', when:'At check-in', what:'Buy firewood from the campground hosts.'}
],
// The default plan: [place you sleep, [stop ids], start hour].
DEF: [
 ['morrobay',['bluff','hofbrau','morrorock','threestacks','mbcheckin','blackhill','campdinner'],7],
 ['fresno',['mbpack','cayucos'],7.5]
]
};
