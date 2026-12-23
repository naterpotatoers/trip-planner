// Mendocino: two nights on the coast from Fresno. The drive is about 7 hours each way, so it suits a long weekend.
// Dates are a placeholder: change them on Overview. Weather is live there. Researched Dec 2026. See the README for the fields.
window.TRIP = {
id: 'mendocino',
title: 'Mendocino',
intro: 'Two nights in a wood-stove cabin on the Mendocino coast: bluff trails at sunset, a 1909 lighthouse, a fern-canyon waterfall and old redwoods on the way in. It’s about 7 hours each way, so take the Friday off.',
startDate: [2027,2,5],
tz: 'America/Los_Angeles',          // for sunrise and sunset stops
start: 'fresno',
airports: ['fresno'],               // home: the last night is back in your own bed
drive: true,
party: 2,
rooms: 'one cabin for two',
currency: {sym:'$', perUsd:1, perKm:0.05, round:1},
tags: [['hikes','Hikes & walks'], ['views','Views & sunsets'], ['wildlife','Wildlife'], ['quirky','Quirky & history'], ['cozy','Rainy-day & cozy'], ['food','Food & drink']],
foodTypes: [['pub','Pubs'], ['diner','Diners & breakfast'], ['seafood','Seafood'], ['bakery','Bakeries & cafés'], ['deli','Quick & cheap']],
// Must-knows, shown on Overview under the weather.
know: [
 ['Long drive:', 'about 7 hours each way without traffic. Leave by 7 on Friday to clear the Bay Area and see the sunset.'],
 ['Rain plan:', 'Mendocino village and Point Cabrillo’s lighthouse are fine in a drizzle. If CA-128 floods, take CA-253 or CA-20 to the coast.']
],
tipsTitle: 'Before you go',
tips: [
 ['Gas:', 'fill up in Cloverdale, or in Fort Bragg before heading home.'],
 ['Whales:', 'gray whales pass close to the headlands from mid-December into spring.']
],
foodTips: [
 'Hours change with the season, so check Google Maps or call the day before.'
],
budget: {food:[[45,'Lean'],[65,'Normal'],[95,'Treat']], foodDefault:65, local:5, misc:30, defaultRate:70, rate:{mendocino:105}, flights:[],
 note:'Gas assumes about 28 mpg at about $4.75 a gallon, split two ways. Stays are per person, so half the nightly price. Day-use fees are about $10 a car.'},
// Places. ll [lon, lat]. Optional: sn short name, why, eats, stay (what to book).
HUB: {
 fresno: {n:'Fresno (home)', sn:'Fresno', ll:[-119.7871,36.7378]},
 anderson: {n:'Anderson Valley', ll:[-123.4695,39.0707], why:'Apple orchards, Pinot Noir wineries and redwoods along CA-128, the pretty way to the Mendocino coast.'},
 mendocino: {n:'Mendocino', ll:[-123.7985,39.3067], stay:'Andiron Seaside Inn & Cabins in Little River, 3 mi south (wood-stove cabins)', why:'An 1850s logging village on a headland, now galleries and inns, with gray whales offshore all winter.', eats:'Bakery breakfasts, harbor fish and chips'},
 fortbragg: {n:'Fort Bragg', ll:[-123.8053,39.4457], why:'Mendocino’s working-harbor neighbor: Glass Beach, the Skunk Train and Noyo Harbor.'}
},
// Drives between places, 'a|b' (works both ways). t hours, m mode, fare = gas per person ($), how steps. Times are no-traffic estimates.
LEG: {
 'fresno|anderson': {t:6.2, m:'Drive', fare:26, how:['CA-99 and CA-152 to I-5, then I-580 and I-680 through the East Bay to US-101 north, and CA-128 west from Cloverdale (about 302 mi).','Stop around Santa Rosa for lunch.']},
 'fresno|mendocino': {t:6.9, m:'Drive', fare:28, how:['CA-128 east to Cloverdale, US-101 south, I-680 and I-580 through the East Bay, then I-5, CA-152 and CA-99 to Fresno (about 332 mi).']},
 'anderson|mendocino': {t:1, m:'Drive', fare:3, how:['CA-128 west along the Navarro River to Hwy 1, then north to Mendocino (about 40 mi). If CA-128 floods at the Navarro, use CA-253 or CA-20.']},
 'mendocino|fortbragg': {t:0.3, m:'Drive', fare:1, how:['Hwy 1 north (about 10 mi).']}
},
// Stops and ideas. sun, rise: start this many hours after sunset or sunrise (negative: before). See the README for the rest.
CAT: {
 mdcheckin: {sys:1, n:'Check in: Mendocino cabin', a:'mendocino', h:0.5, ll:[-123.779,39.2512], d:'Andiron Seaside Inn & Cabins in Little River, or wherever you booked.'},
 hendy: {n:'Hendy Woods: Big Hendy Grove', a:'anderson', h:1, tags:['hikes'], ll:[-123.4695,39.0707], d:'Old-growth redwoods on a flat loop just off CA-128; the stretch break on the long drive north. Day-use fee per car.'},
 headlands: {n:'Mendocino Headlands at sunset', a:'mendocino', h:1, rank:1, tags:['views','hikes','wildlife'], sun:-0.75, ll:[-123.8025,39.3041], d:'Free bluff trails wrapped around the village, with sea arches, blowholes and, in winter and spring, gray whales offshore.'},
 cabrillo: {n:'Point Cabrillo Light Station', a:'mendocino', h:1.5, rank:1, tags:['views','wildlife','quirky'], open:[8,17], ll:[-123.8202,39.3486], d:'A restored 1909 lighthouse at the end of a half-mile walk over the headland. The grounds are open sunrise to sunset and the lighthouse 11–4. Gray whales pass close from mid-December through February.', src:'https://pointcabrillo.org/'},
 russiangulch: {n:'Russian Gulch: Devil’s Punch Bowl + waterfall', a:'mendocino', h:2.5, rank:2, tags:['hikes'], ll:[-123.8048,39.3292], d:'A collapsed sea cave on the headland, then a flat fern-canyon trail to a waterfall; the first stretch is paved and you can turn back anytime. Day-use fee per car.'},
 village: {n:'Mendocino village wander + lunch', a:'mendocino', h:1.5, tags:['cozy','quirky','food'], ll:[-123.7985,39.3067], d:'Old water towers, wooden storefronts, a bookstore and galleries; GoodLife Cafe for soup and pastries (closes at 2). The rainy-day fallback.'},
 glass: {n:'Glass Beach', a:'fortbragg', h:0.75, tags:['views','quirky'], ll:[-123.8129,39.4537], d:'Coves of sea-polished glass from old town dumps. It’s popular and the glass is thinning, so look but don’t take any (it’s illegal). Best near low tide; look up Fort Bragg on tidesandcurrents.noaa.gov. The Laguna Point stairs are closed.', src:'https://www.parks.ca.gov/?page_id=436'},
 noyo: {n:'Fish & chips lunch in Noyo Harbor', a:'fortbragg', h:0.75, tags:['food'], after:11, food:'noyo-fish'},
 skunk: {n:'Skunk Train: Pudding Creek Express', a:'fortbragg', h:1.25, tags:['quirky','cozy'], ll:[-123.8069,39.4455], d:'A 75-min vintage train ride up redwood-lined Pudding Creek from Fort Bragg. It runs year-round; check the site for days and times.', src:'https://www.skunktrain.com'},
 bigriver: {n:'Big River Beach at dusk', a:'mendocino', h:0.75, tags:['views'], ll:[-123.7943,39.3031], d:'A sheltered beach at the river mouth just below the village; an easy evening stroll.'}
},
FOOD: [
 {id:'goodlife', n:'GoodLife Cafe & Bakery', a:'mendocino', area:'Mendocino village', type:'bakery', kind:'Pastries, soup + coffee', price:1, cost:'$10–20', book:'Walk-in', hours:'7:30 AM–2 PM (third-party listing)', open:[7.5,14], rating:'Casago listing', ll:[-123.7985,39.3067], why:'A village bakery-café for breakfast or a soup lunch between walks.', src:'https://casago.com/mendocino-coast/restaurants/goodlife-cafe-bakery'},
 {id:'noyo-fish', n:'Noyo Fish Company', a:'fortbragg', area:'Noyo Harbor, Fort Bragg', type:'seafood', kind:'Fish & chips, chowder', price:2, cost:'$15–25', book:'Walk-in', hours:'Lunch', open:[11,17], closed:[1,2], rating:'Tripadvisor', ll:[-123.8034,39.4238], why:'Fish and chips on the working harbor, where the boats come in.', src:'https://www.tripadvisor.co.nz/Restaurant_Review-g32400-d18835614-Reviews-Noyo_Fish_Company-Fort_Bragg_Mendocino_County_California.html'}
],
// Book-by checklist. stays:1 stands for each stay, ticked off in Overview. k hides an item until that stop is on the plan.
BOOK: [
 {id:'stays', stays:1, when:'3–4 weeks out', what:'The cabin. Andiron Seaside Inn & Cabins in Little River (wood stoves, hot tub) was about $200–215 a night in Dec 2026, over your $150 limit. Under it: the Mendocino Hotel’s economy room (about $118, shared bath) or Motel 6 Fort Bragg (about $45–110).'},
 {id:'roads', when:'The night before', what:'After heavy rain, check CA-128 on quickmap.dot.ca.gov; it floods at the Navarro River.'}
],
// The default plan: [place you sleep, [stop ids], start hour].
DEF: [
 ['mendocino',['hendy','mdcheckin','headlands'],7],
 ['mendocino',['cabrillo','russiangulch','noyo','glass'],9],
 ['fresno',['village'],8.5]
]
};
