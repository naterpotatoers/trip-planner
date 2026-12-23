// Russian River & the Sonoma coast: two nights in Guerneville from Fresno, about 5 hours each way.
// Dates are a placeholder: change them on Overview. Weather is live there. Researched Dec 2026. See the README for the fields.
window.TRIP = {
id: 'russian-river',
title: 'Russian River',
intro: 'Two nights in a river town in the redwoods: old-growth trees on arrival, a day of sea stacks, bluff trails and whale-watching on the Sonoma coast, then a back-road bakery breakfast before the drive home.',
startDate: [2027,1,29],
tz: 'America/Los_Angeles',          // for sunrise and sunset stops
start: 'fresno',
airports: ['fresno'],               // home: the last night is back in your own bed
drive: true,
party: 2,
rooms: 'one cottage for two',
currency: {sym:'$', perUsd:1, perKm:0.05, round:1},
tags: [['hikes','Hikes & walks'], ['views','Views & sunsets'], ['wildlife','Wildlife'], ['quirky','Quirky & history'], ['cozy','Rainy-day & cozy'], ['food','Food & drink']],
foodTypes: [['pub','Pubs'], ['diner','Diners & breakfast'], ['seafood','Seafood'], ['bakery','Bakeries & cafés'], ['deli','Quick & cheap']],
// Must-knows, shown on Overview under the weather.
know: [
 ['Ocean safety:', 'Sonoma Coast beaches are not for swimming: strong rip currents and sudden swells. Stay well back from the water, and never turn your back on it.'],
 ['River:', 'low roads around Guerneville can flood in a big storm. Move the weekend if a flood watch is out.'],
 ['Goat Rock:', 'the gate closes to cars when the surf is dangerous. Kortum Trail is the easy swap.']
],
tipsTitle: 'Before you go',
tips: [
 ['Gas:', 'fill up in Santa Rosa or Guerneville; the coast has little.']
],
foodTips: [
 'Hours shorten in winter, so check Google Maps or call the day before.'
],
budget: {food:[[45,'Lean'],[65,'Normal'],[95,'Treat']], foodDefault:65, local:5, misc:30, defaultRate:70, rate:{guerneville:58}, flights:[],
 note:'Gas assumes about 28 mpg at about $4.75 a gallon, split two ways. Stays are per person, so half the nightly price. Day-use fees are $10 a car at Armstrong and the state beaches.'},
// Places. ll [lon, lat]. Optional: sn short name, why, eats, stay (what to book).
HUB: {
 fresno: {n:'Fresno (home)', sn:'Fresno', ll:[-119.7871,36.7378]},
 guerneville: {n:'Guerneville (Russian River)', sn:'Guerneville', ll:[-122.9962,38.5019], stay:'Cottages on River Road, just east of town', why:'A river town in the Sonoma redwoods half an hour from the ocean.'},
 jenner: {n:'Jenner & Goat Rock', sn:'Jenner', ll:[-123.1199,38.4505], why:'Where the Russian River meets the sea, with harbor seals on the sandbar and sea stacks offshore.'},
 bodega: {n:'Bodega Bay', ll:[-123.0588,38.3295], why:'A fishing harbor under Bodega Head, one of the best whale-watching bluffs in the state.', eats:'Crab sandwiches and chowder by the docks'},
 occidental: {n:'Occidental & Freestone', sn:'Occidental', ll:[-122.9473,38.4067], why:'Two tiny towns on the wooded Bohemian Highway, known for breakfast and bread.'}
},
// Drives between places, 'a|b' (works both ways). t hours, m mode, fare = gas per person ($), how steps. Times are no-traffic estimates.
LEG: {
 'guerneville|fresno': {t:5, m:'Drive', fare:21, how:['US-101 south, across the East Bay on I-680 and I-580, then I-5, CA-152 and CA-99 to Fresno (about 247 mi). Let Google Maps pick the route by traffic.']},
 'guerneville|jenner': {t:0.35, m:'Drive', fare:1, how:['River Rd and CA-116 west along the river to Hwy 1 (about 13 mi).']},
 'jenner|bodega': {t:0.35, m:'Drive', fare:1, how:['Hwy 1 south along the bluffs (about 11 mi), with pullouts the whole way.']},
 'bodega|guerneville': {t:0.6, m:'Drive', fare:2, how:['Hwy 1 north to CA-116, then east along the river (about 22 mi).']},
 'guerneville|occidental': {t:0.4, m:'Drive', fare:1, how:['CA-116 to Monte Rio, then the Bohemian Highway south through the redwoods (about 11 mi).']},
 'occidental|fresno': {t:4.9, m:'Drive', fare:21, how:['Bohemian Highway to Freestone and CA-12 to US-101 south, across the East Bay on I-680 and I-580, then I-5, CA-152 and CA-99 (about 244 mi).']},
 'occidental|bodega': {t:0.45, m:'Drive', fare:1, how:['Bohemian Highway to Freestone, then Bodega Hwy west (about 16 mi).']}
},
// Stops and ideas. sun, rise: start this many hours after sunset or sunrise (negative: before). See the README for the rest.
CAT: {
 gvcheckin: {sys:1, n:'Check in: Guerneville', a:'guerneville', h:0.5, ll:[-122.9831,38.5158], d:'Cottages on River Road or wherever you booked.'},
 armstrong: {n:'Armstrong Redwoods', a:'guerneville', h:1.25, tags:['hikes'], fee:5, ll:[-123.0088,38.54], d:'Flat trails through old-growth redwoods just north of town, including the roughly 1,400-year-old Colonel Armstrong Tree. $10 per car; open 8 AM to about an hour after sunset. The East Ridge connector was closed as of Dec 2026.', src:'https://www.parks.ca.gov/?page_id=450'},
 pats: {n:'Late breakfast at Pat’s', a:'guerneville', h:0.75, tags:['food'], food:'pats'},
 aquatica: {n:'Breakfast at Café Aquatica', a:'jenner', h:0.75, tags:['food'], food:'aquatica'},
 goatrock: {n:'Goat Rock Beach + river-mouth seals', a:'jenner', h:1, rank:1, tags:['views','wildlife'], fee:5, ll:[-123.127,38.4458], d:'Harbor seals haul out where the Russian River meets the ocean, below big sea stacks. Stay at least 50 yards from them; pups are born March to August. No dogs. $10 a car covers the other state beaches that day.', src:'https://www.parks.ca.gov/?page_id=451'},
 kortum: {n:'Kortum Trail bluffs', a:'jenner', h:1.5, rank:2, tags:['hikes','views'], ll:[-123.0966,38.4067], d:'A mostly level path along the grassy bluffs above Shell Beach; walk as far as you like and turn around. Shell Beach below has tide pools at low tide.'},
 spudpoint: {n:'Crab sandwich at Spud Point', a:'bodega', h:0.75, tags:['food'], food:'spudpoint'},
 bodegahead: {n:'Bodega Head', a:'bodega', h:1.5, rank:1, tags:['hikes','views','wildlife'], ll:[-123.0661,38.311], d:'A short loop around a granite headland, with cliffs on both sides. Gray whales pass from January into May, closest in spring, and volunteers help spot them on weekends from late winter to Mother’s Day.', src:'https://parks.sonomacounty.gov/learn/blog/whale-watching-in-sonoma-county-parks'},
 portuguese: {n:'Portuguese Beach at sunset', a:'bodega', h:0.75, tags:['views'], sun:-0.5, ll:[-123.0812,38.3809], d:'A sandy cove between rocky points, right off Hwy 1. Watch from well up the beach.'},
 howard: {n:'Breakfast at Howard Station Cafe', a:'occidental', h:1, tags:['food'], food:'howard'},
 wildflour: {n:'Wild Flour Bread for the road', a:'occidental', h:0.5, rank:2, tags:['food'], food:'wildflour'}
},
FOOD: [
 {id:'pats', n:'Pat’s International', a:'guerneville', area:'Main St, Guerneville', type:'diner', kind:'Made-to-order doughnuts + breakfast', price:1, cost:'$10–20', book:'Walk-in', hours:'9 AM–3 PM daily', open:[9,15], rating:'Sonoma Magazine', ll:[-122.9983,38.5021], why:'A long-running Guerneville diner that locals still fill on weekend mornings.', src:'https://www.sonomamag.com/fried-chicken-with-a-side-of-history-at-pats-international-in-guerneville/'},
 {id:'aquatica', n:'Café Aquatica', a:'jenner', area:'On the river mouth, Jenner', type:'bakery', kind:'Coffee, pastries + sandwiches', price:1, cost:'$10–20', book:'Walk-in', hours:'8 AM–4 PM daily', open:[8,16], rating:'Café site', ll:[-123.1149,38.449], why:'Coffee on a deck over the river, with live music on weekends.', src:'https://www.cafeaquatica.com/'},
 {id:'spudpoint', n:'Spud Point Crab Company', a:'bodega', area:'Westshore Rd, by the marina', type:'seafood', kind:'Crab sandwiches + chowder', price:2, cost:'$15–25', book:'Walk-in; go before noon to miss the line', hours:'9 AM–5 PM daily', open:[9,17], rating:'Restaurant site', ll:[-123.0588,38.3295], why:'A fishing family’s counter across from the docks, on the way out to Bodega Head.', src:'https://www.spudpointcrabco.com/'},
 {id:'howard', n:'Howard Station Cafe', a:'occidental', area:'Bohemian Hwy, Occidental', type:'diner', kind:'Big country breakfasts', price:2, cost:'$15–25', book:'Walk-in; bring cash in case', hours:'7:30 AM–3 PM daily', open:[7.5,15], rating:'Café site', ll:[-122.9473,38.4067], why:'The neighborhood breakfast spot in an old Victorian; early beats the weekend wait.', src:'https://www.howardstationcafe.com/'},
 {id:'wildflour', n:'Wild Flour Bread', a:'occidental', area:'Freestone, 10 min south of Occidental', type:'bakery', kind:'Wood-fired bread, sticky buns + scones', price:1, cost:'$8–15', book:'Walk-in', hours:'Fri–Mon 8 AM–6 PM (winter break until Jan 8, 2027)', open:[8,18], closed:[2,3,4], rating:'Bakery site', ll:[-122.9125,38.3728], why:'Bread from a brick oven, eaten in the garden or on the drive home.', src:'https://www.wildflourbread.com/'},
 {id:'stumptown', n:'Stumptown Brewery', a:'guerneville', area:'River Rd, a short walk from the cottages', type:'pub', kind:'Smoked meats, burgers + house beer', price:2, cost:'$15–30', book:'Walk-in', hours:'From 11 AM (kitchen hours unverified)', open:[11,22], rating:'OpenStreetMap', ll:[-122.9834,38.5138], why:'The easy dinner both nights: a local roadhouse with a deck over the river in warm months.'}
],
// Book-by checklist. stays:1 stands for each stay, ticked off in Overview. k hides an item until that stop is on the plan.
BOOK: [
 {id:'stays', stays:1, when:'2–3 weeks out', what:'A room at Cottages on River Road, about $95–130 a night in the off-season and more in summer. Ask whether yours has a heater. The Highlands Resort (adults only) is the step up, around $169 and over your $150 limit.'},
 {id:'roads', when:'The night before', what:'After heavy rain, check River Rd, CA-116 and Hwy 1 on quickmap.dot.ca.gov.'}
],
// The default plan: [place you sleep, [stop ids], start hour].
DEF: [
 ['guerneville',['armstrong','gvcheckin'],8],
 ['guerneville',['aquatica','goatrock','kortum','spudpoint','bodegahead','portuguese'],8.5],
 ['fresno',['howard','wildflour'],8.5]
]
};
