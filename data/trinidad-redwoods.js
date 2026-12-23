// Trinidad & the tall redwoods: three nights from Fresno. The drive is about 9 hours each way, so it needs a holiday weekend.
// Dates are a placeholder: change them on Overview. Weather is live there. Researched Dec 2026. See the README for the fields.
window.TRIP = {
id: 'trinidad-redwoods',
title: 'Trinidad redwoods',
intro: 'Three nights in a cabin by the sea, 40 minutes from the tallest trees on Earth: the Avenue of the Giants, Fern Canyon, elk in the meadows and sunset on Trinidad Head. It’s about 9 hours each way, so save it for a holiday weekend.',
startDate: [2027,1,15],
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
 ['Long drive:', 'about 9 hours each way without traffic. If that’s too much in a day, sleep around Ukiah on the way home.'],
 ['Fern Canyon:', 'you need a free reservation from May 15 to September 15 (recheck for 2027). Expect wet feet in winter, when the footbridges are out.'],
 ['No signal:', 'the redwood parks are mostly dead zones. Download offline maps, and save the Tall Trees gate code before you go.'],
 ['Rain plan:', 'Davison Rd to Fern Canyon gets rough after rain. The Avenue of the Giants and Lady Bird Johnson Grove are fine in a drizzle.']
],
tipsTitle: 'Before you go',
tips: [
 ['Gas:', 'fill up in Ukiah or Willits, and again in Arcata.']
],
foodTips: [
 'Trinidad is tiny. Stock up on groceries in Arcata, 20 minutes south, for dinners at the cabin.'
],
budget: {food:[[45,'Lean'],[65,'Normal'],[95,'Treat']], foodDefault:65, local:5, misc:30, defaultRate:70, rate:{trinidad:80}, flights:[],
 note:'Gas assumes about 28 mpg at about $4.75 a gallon, split two ways. Stays are per person, so half the nightly price. Day-use fees are $8–12 a car.'},
// Places. ll [lon, lat]. Optional: sn short name, why, eats, stay (what to book).
HUB: {
 fresno: {n:'Fresno (home)', sn:'Fresno', ll:[-119.7871,36.7378]},
 avenue: {n:'Avenue of the Giants', ll:[-123.9245,40.3509], why:'31 miles of old highway through Humboldt Redwoods, the largest old-growth redwood forest left.'},
 trinidad: {n:'Trinidad', ll:[-124.144,41.059], stay:'Emerald Forest Cabins', why:'A tiny fishing town on a bluff, 40 min from the tallest redwoods and the elk herds.', eats:'Smoked salmon and albacore, chowder on the pier'},
 goldbluffs: {n:'Fern Canyon & Gold Bluffs Beach', sn:'Fern Canyon', ll:[-124.0635,41.4035], why:'Prairie Creek Redwoods’ wild beach and Fern Canyon at the end of a gravel road.'},
 orick: {n:'Orick & Prairie Creek', sn:'Orick', ll:[-124.0417,41.3206], why:'The front door to Redwood National Park, with Roosevelt elk in the meadows.'}
},
// Drives between places, 'a|b' (works both ways). t hours, m mode, fare = gas per person ($), how steps. Times are no-traffic estimates.
LEG: {
 'fresno|avenue': {t:8.1, m:'Drive', fare:34, how:['CA-99 and CA-152 to I-5, I-580 and I-680 through the East Bay, then US-101 north to the Avenue of the Giants exit at Phillipsville (about 406 mi).']},
 'fresno|trinidad': {t:9.2, m:'Drive', fare:41, how:['US-101 south through Eureka, Willits and Santa Rosa, across the East Bay on I-680 and I-580, then I-5, CA-152 and CA-99 to Fresno (about 481 mi).','Share the driving, and stop for lunch in Willits or Ukiah.']},
 'avenue|trinidad': {t:1.25, m:'Drive', fare:6, how:['Back onto US-101 north through Eureka and Arcata to Trinidad (about 70 mi). Fill up in Arcata.']},
 'trinidad|goldbluffs': {t:1.15, m:'Drive', fare:4, how:['US-101 north past Orick, then Davison Rd (8 mi of gravel with two stream crossings) to the Fern Canyon lot. Pay the day-use fee in cash at the entrance station.']},
 'goldbluffs|orick': {t:0.6, m:'Drive', fare:1, how:['Davison Rd, 8 mi of gravel with two stream crossings, between the Fern Canyon lot and US-101 at Elk Meadow. Pay the day-use fee ($12 a car, cash) at the entrance station.']},
 'orick|trinidad': {t:0.75, m:'Drive', fare:3, how:['Down Bald Hills Rd (slow; storm damage) and US-101 south to Trinidad.']}
},
// Stops and ideas. sun, rise: start this many hours after sunset or sunrise (negative: before). See the README for the rest.
CAT: {
 trcheckin: {sys:1, n:'Check in: Emerald Forest cabin', a:'trinidad', h:0.5, ll:[-124.1439,41.0724], d:'Cabins in the trees just north of Trinidad; stock up on firewood.'},
 founders: {n:'Avenue of the Giants: Founders Grove + Rockefeller Loop', a:'avenue', h:1.5, rank:1, tags:['hikes'], ll:[-123.9245,40.3509], d:'Founders Grove is a flat half-mile loop past a fallen giant; the Rockefeller Loop, across the river, is quieter. Free. The visitor center is open 10–4.', src:'https://www.parks.ca.gov/?page_id=425'},
 ferncanyon: {n:'Fern Canyon', a:'goldbluffs', h:2, rank:1, tags:['hikes'], fee:6, ll:[-124.0635,41.4035], d:'A narrow canyon with 50-ft walls covered in ferns, walked up the creek bed. Bring cash for the $12-a-car day-use fee. Davison Rd’s two stream crossings get rough after rain.', src:'https://www.nps.gov/places/gbbdayuse.htm'},
 elkmeadow: {n:'Elk Meadow: Roosevelt elk', a:'orick', h:0.5, tags:['wildlife'], ll:[-124.0417,41.3206], d:'Herds of Roosevelt elk graze by the Davison Rd turnoff. Watch from the road and stay well back. Free.'},
 ladybird: {n:'Lady Bird Johnson Grove', a:'orick', h:1, rank:2, tags:['hikes'], ll:[-124.0186,41.3031], d:'An easy 1.5-mi loop through old-growth redwoods up on the ridge, off Bald Hills Rd. The road has storm damage, so take it slow.'},
 katys: {n:'Katy’s Smokehouse: smoked fish for dinner', a:'trinidad', h:0.5, tags:['food'], food:'katys'},
 trinidadhead: {n:'Trinidad Head loop at sunset', a:'trinidad', h:1.5, rank:1, tags:['hikes','views','wildlife'], sun:-1, ll:[-124.1519,41.0541], d:'A loop around the headland above the harbor, with the sun going down over the ocean and, in winter and spring, whale spouts offshore.'},
 talltrees: {n:'Tall Trees Grove', a:'orick', h:4, rank:2, tags:['hikes'], ll:[-124.0132,41.2091], d:'Some of the tallest trees on Earth, 4.5 mi round trip with an 800-ft climb back out. Needs a free permit year-round: book at least 24 h ahead, or try for the extra half-day permits released at 8 AM and 1 PM the day before. The gate code comes by email; save it before you lose signal.', src:'https://home.nps.gov/redw/planyourvisit/talltreespermits.htm'},
 suemeg: {n:'Sue-meg State Park: Wedding Rock + Agate Beach', a:'trinidad', h:1.75, rank:2, tags:['hikes','views'], fee:4, ll:[-124.1412,41.1422], d:'A sea-stack overlook, then stairs down to a long beach where agates wash up, best after winter storms. Ten minutes north of Trinidad. Open sunrise to sunset; $8 a car. The Palmers Point trail is closed.', src:'https://www.parks.ca.gov/?page_id=417'},
 chowder: {n:'Breakfast at the Seascape', a:'trinidad', h:0.75, tags:['food'], food:'seascape'}
},
FOOD: [
 {id:'katys', n:'Katy’s Smokehouse', a:'trinidad', area:'Trinidad, by the harbor', type:'seafood', kind:'Smoked salmon + albacore to go', price:2, cost:'$15–30', book:'Walk-in', hours:'9 AM–4 PM', open:[9,16], closed:[2,3], rating:'Katy’s Smokehouse', ll:[-124.1451,41.0585], why:'A small local smokehouse; its fish makes an easy dinner at the cabin.', src:'https://www.katyssmokehouse.com/'},
 {id:'seascape', n:'Seascape Restaurant', a:'trinidad', area:'Trinidad pier', type:'seafood', kind:'Clam chowder, blackberry pancakes', price:2, cost:'$15–30', book:'Walk-in', hours:'Breakfast to dinner (posted hours conflict)', open:[8,20], rating:'Seascape', ll:[-124.1475,41.0565], why:'Right on the pier below Trinidad Head; chowder after the sunset walk, or pancakes before the drive home.', src:'https://seascapetrinidad.squarespace.com'}
],
// Book-by checklist. stays:1 stands for each stay, ticked off in Overview. k hides an item until that stop is on the plan.
BOOK: [
 {id:'stays', stays:1, when:'A month out', what:'Book Emerald Forest Cabins in Trinidad for three nights. It was about $159 a night before discounts in Dec 2026, a bit over your $150 limit; ask about winter specials. Cheaper: an Elk Prairie camper cabin at Prairie Creek ($80 + $8.25 on reservecalifornia.com), heated, but bring your own pads and bags.'},
 {id:'talltrees', k:'talltrees', when:'24 h+ ahead', what:'Get a Tall Trees Grove permit (free) on the NPS site. Extra half-day permits drop at 8 AM and 1 PM the day before; the gate code comes by email.'},
 {id:'cash', when:'Before you leave', what:'Bring cash for Fern Canyon. The Gold Bluffs Beach entrance is $12 a car and doesn’t take cards.'}
],
// The default plan: [place you sleep, [stop ids], start hour].
DEF: [
 ['trinidad',['founders','trcheckin'],6],
 ['trinidad',['ferncanyon','elkmeadow','ladybird','katys','trinidadhead'],7.75],
 ['trinidad',['talltrees','suemeg'],9],
 ['fresno',['chowder'],8]
]
};
