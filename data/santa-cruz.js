// Santa Cruz: one night from Fresno, about 3 hours each way.
// Dates are a placeholder: change them on Overview. Weather is live there. Researched Dec 2026. See the README for the fields.
window.TRIP = {
id: 'santa-cruz',
title: 'Santa Cruz',
intro: 'An easy overnight: old-growth redwoods on the way in, surfers off West Cliff, sunset at Natural Bridges, then a bluff walk, the old Boardwalk and Capitola before the drive home.',
startDate: [2027,1,9],
tz: 'America/Los_Angeles',          // for sunrise and sunset stops
start: 'fresno',
airports: ['fresno'],               // home: the last night is back in your own bed
drive: true,
party: 2,
rooms: 'one motel room for two',
currency: {sym:'$', perUsd:1, perKm:0.05, round:1},
tags: [['hikes','Hikes & walks'], ['views','Views & sunsets'], ['wildlife','Wildlife'], ['quirky','Quirky & history'], ['cozy','Rainy-day & cozy'], ['food','Food & drink']],
foodTypes: [['pub','Pubs'], ['diner','Diners & breakfast'], ['seafood','Seafood'], ['bakery','Bakeries & cafés'], ['deli','Quick & cheap']],
// Must-knows, shown on Overview under the weather.
know: [
 ['Boardwalk:', 'rides run on weekends only in the off-season, often from noon to 5. Check beachboardwalk.com the week before.'],
 ['West Cliff:', 'as of Dec 2026 a short piece of the path at Lighthouse Point is closed over sea caves, and part of the road is due to be rebuilt from June 2027. The rest is open.'],
 ['Rain plan:', 'the redwood loop is fine in a drizzle, and the Seymour Marine Discovery Center is indoors. Wilder Ranch’s inland trails close after rain; the bluff trail usually doesn’t.']
],
tipsTitle: 'Before you go',
tips: [
 ['State parks:', '$10 a car at each one. Ask whether your day pass covers a second park the same day.'],
 ['Summer:', 'beach traffic on Hwy 1 is heavy and motel prices can double. September and October are warmer and calmer.']
],
foodTips: [
 'Skip the wharf and Boardwalk food and eat on Mission St or in Seabright, where locals do.'
],
budget: {food:[[45,'Lean'],[65,'Normal'],[95,'Treat']], foodDefault:65, local:5, misc:30, defaultRate:70, rate:{santacruz:50}, flights:[],
 note:'Gas assumes about 28 mpg at about $4.75 a gallon, split two ways. Stays are per person, so half the nightly price. Day-use fees are $10 a car at each state park.'},
// Places. ll [lon, lat]. Optional: sn short name, why, eats, stay (what to book).
HUB: {
 fresno: {n:'Fresno (home)', sn:'Fresno', ll:[-119.7871,36.7378]},
 felton: {n:'Felton', ll:[-122.0732,37.0513], why:'A mountain town 15 minutes above Santa Cruz, with a grove of old-growth redwoods and a steam train.'},
 santacruz: {n:'Santa Cruz', ll:[-122.0308,36.9741], stay:'Capri Motel or Motel Santa Cruz, both near the Boardwalk', why:'California’s old surf town: a 1907 amusement park on the sand, sea cliffs, and redwoods up the road.', eats:'Mission-style burritos, bakery breakfasts, local beer'},
 capitola: {n:'Capitola', ll:[-121.9521,36.9727], why:'A tiny beach village of painted cottages, ten minutes east and on the way home.'}
},
// Drives between places, 'a|b' (works both ways). t hours, m mode, fare = gas per person ($), how steps. Times are no-traffic estimates.
LEG: {
 'fresno|felton': {t:3.4, m:'Drive', fare:14, how:['CA-99 north and CA-152 over Pacheco Pass to Gilroy and Watsonville, Hwy 1 north to Santa Cruz, then CA-9 to Felton (about 160 mi).']},
 'fresno|santacruz': {t:3.2, m:'Drive', fare:13, how:['CA-99 north and CA-152 over Pacheco Pass to Gilroy and Watsonville, then Hwy 1 north (about 154 mi).']},
 'felton|santacruz': {t:0.25, m:'Drive', fare:1, how:['CA-9 down through the redwoods (about 7 mi).']},
 'santacruz|capitola': {t:0.2, m:'Drive', fare:1, how:['Hwy 1 south to Bay Ave (about 5 mi).']},
 'capitola|fresno': {t:3.1, m:'Drive', fare:13, how:['Hwy 1 south to Watsonville, CA-152 over Pacheco Pass, then CA-99 south (about 150 mi).']}
},
// Stops and ideas. sun, rise: start this many hours after sunset or sunrise (negative: before). See the README for the rest.
CAT: {
 sccheckin: {sys:1, n:'Check in: Santa Cruz motel', a:'santacruz', h:0.5, ll:[-122.019,36.9675], d:'Capri Motel, Motel Santa Cruz or wherever you booked.'},
 cowell: {n:'Henry Cowell: old-growth redwood loop', a:'felton', h:1.25, rank:1, tags:['hikes'], fee:5, ll:[-122.0631,37.0392], d:'A flat 0.8-mile loop through old-growth redwoods, including a burned-out tree you can stand inside. Open sunrise to sunset; $10 a car. The lot fills on nice weekends, so come before noon.', src:'https://www.parks.ca.gov/?page_id=546'},
 pericos: {n:'Lunch at Taqueria Los Pericos', a:'santacruz', h:0.75, tags:['food'], food:'pericos'},
 westcliff: {n:'West Cliff Drive + Steamer Lane surfers', a:'santacruz', h:1.5, rank:1, tags:['hikes','views'], ll:[-122.0267,36.9515], d:'Walk the clifftop path and watch surfers right below you at Steamer Lane. The little lighthouse holds a surfing museum (free; about noon–4, closed Tue and Wed). Free.'},
 natbridges: {n:'Natural Bridges at sunset', a:'santacruz', h:1, rank:1, tags:['views','wildlife'], sun:-0.9, fee:5, ll:[-122.0571,36.9521], d:'A rock arch just off the beach, with tide pools when the tide is under 2 ft. Monarch butterflies cluster in the eucalyptus grove from mid-October into January. The park closes at sunset; $10 a car.', src:'https://www.parks.ca.gov/?page_id=541'},
 companion: {n:'Breakfast at Companion Bakeshop', a:'santacruz', h:0.75, tags:['food'], food:'companion'},
 wilder: {n:'Wilder Ranch: Old Cove Landing bluffs', a:'santacruz', h:1.5, rank:1, tags:['hikes','views','wildlife'], fee:5, ll:[-122.0864,36.9947], d:'A flat 2.4-mile loop past a dairy ranch, sea caves and a hidden fern grotto, with seals on the rocks. Opens at 8; $10 a car, no dogs.', src:'https://www.parks.ca.gov/?page_id=549'},
 boardwalk: {n:'Santa Cruz Beach Boardwalk', a:'santacruz', h:1.5, rank:2, tags:['quirky'], open:[12,17], fee:15, ll:[-122.0154,36.9646], d:'Free to walk in. Ride the Giant Dipper, a wooden coaster from 1924, and the 1911 carousel. The hours here are the usual winter-weekend ones; summer runs much later.', src:'https://beachboardwalk.com/'},
 capitolavillage: {n:'Capitola Village + Gayle’s for the road', a:'capitola', h:1, tags:['views','food'], ll:[-121.9525,36.9742], d:'Painted beach cottages and a short wharf; then pick up dinner from the counter at Gayle’s, five minutes up Bay Ave.'},
 seabright: {n:'Seabright Beach + Walton Lighthouse', a:'santacruz', h:1, tags:['views','hikes'], ll:[-122.0059,36.9628], d:'A wide locals’ beach with a walk out along the jetty to the harbor lighthouse. Skip the jetty in big surf. Free.'},
 seymour: {n:'Seymour Marine Discovery Center', a:'santacruz', h:1.25, tags:['wildlife','cozy'], open:[10,16], closed:[1], ll:[-122.0649,36.9492], d:'A university marine lab with a shark touch tank and a blue-whale skeleton outside. Good in the rain; ticket prices are on the site.', src:'https://seymourcenter.ucsc.edu/visit/tickets/'},
 arboretum: {n:'UCSC Arboretum', a:'santacruz', h:1, tags:['hikes'], open:[9,17], fee:13, ll:[-122.0651,36.9837], d:'Australian and South African gardens full of hummingbirds, on the hill above town.', src:'https://arboretum.ucsc.edu/visit/'},
 steamtrain: {n:'Roaring Camp redwood steam train', a:'felton', h:1.5, tags:['quirky'], ll:[-122.0581,37.0422], d:'A 75-minute ride up through the redwoods behind an old steam engine, next door to Henry Cowell. Check the days and prices.', src:'https://www.roaringcamp.com/'}
},
FOOD: [
 {id:'pericos', n:'Taqueria Los Pericos', a:'santacruz', area:'Water St, near downtown', type:'deli', kind:'Burritos + tacos', price:1, cost:'$10–15', book:'Walk-in', hours:'Unverified', rating:'The Infatuation', ll:[-122.0257,36.9778], why:'A plain, cheap taqueria that locals have liked since 2008.', src:'https://www.theinfatuation.com/san-francisco/guides/best-restaurants-santa-cruz'},
 {id:'vallarta', n:'Taqueria Vallarta', a:'santacruz', area:'Mission St', type:'deli', kind:'Burritos', price:1, cost:'$10–15', book:'Walk-in', hours:'9 AM–10 PM or later (third-party listing)', open:[9,22], rating:'Lookout readers’ runner-up', ll:[-122.0375,36.9688], why:'Fast and cheap, and open late after the sunset.', src:'https://lookout.co/the-2026-lookout-list-restaurants/story'},
 {id:'companion', n:'Companion Bakeshop', a:'santacruz', area:'Mission St, Westside', type:'bakery', kind:'Sourdough, pastries + coffee', price:1, cost:'$8–15', book:'Walk-in', hours:'Mon 8–1, Tue–Fri 7–3, Sat–Sun 8–3', open:[8,15], rating:'Bakery site', ll:[-122.0475,36.9609], why:'A neighborhood sourdough bakery on the way to Wilder Ranch.', src:'https://companionbakeshop.com/'},
 {id:'seabreeze', n:'Linda’s Seabreeze Cafe', a:'santacruz', area:'Seabright Ave', type:'diner', kind:'Diner breakfasts', price:1, cost:'$12–20', book:'Walk-in', hours:'6 AM–2 PM, Sun 7–1 (third-party listing)', open:[7,13], rating:'Wanderlog', ll:[-122.0078,36.9683], why:'The sit-down breakfast, a few blocks from Seabright Beach.'},
 {id:'humblesea', n:'Humble Sea Brewing', a:'santacruz', area:'Swift St, Westside', type:'pub', kind:'Local beer', price:2, cost:'$8–20', book:'Walk-in', hours:'From 11 AM weekends, to 9 or 10 PM (third-party listing)', open:[11,21], rating:'OpenStreetMap', ll:[-122.049,36.9596], why:'A beer five minutes from Natural Bridges, right after sunset.', src:'https://humblesea.com/'},
 {id:'gayles', n:'Gayle’s Bakery & Rosticceria', a:'capitola', area:'Bay Ave, Capitola', type:'bakery', kind:'Rotisserie, salads + pastries to go', price:2, cost:'$12–20', book:'Walk-in', hours:'6:30 AM–7:30 PM daily', open:[6.5,19.5], rating:'Lookout readers’ favorite bakery', ll:[-121.9525,36.9784], why:'Lunch or dinner to go for the drive home.', src:'https://www.gaylesbakery.com/'}
],
// Book-by checklist. stays:1 stands for each stay, ticked off in Overview. k hides an item until that stop is on the plan.
BOOK: [
 {id:'stays', stays:1, when:'2 weeks out', what:'A motel near the Boardwalk. In Dec 2026 the Capri Motel ran about $69–86 a night and Motel Santa Cruz $86–97 before taxes; Motel 6 on Ocean St is the backup. Ask for the full total and check recent reviews.'},
 {id:'boardwalk', k:'boardwalk', when:'The week before', what:'Check that the rides run on your day at beachboardwalk.com.'},
 {id:'tides', k:'natbridges', when:'The week before', what:'Look up Santa Cruz low tide on tidesandcurrents.noaa.gov. If it falls in the morning, see Natural Bridges’ tide pools then.'}
],
// The default plan: [place you sleep, [stop ids], start hour].
DEF: [
 ['santacruz',['cowell','pericos','westcliff','sccheckin','natbridges'],7],
 ['fresno',['companion','wilder','boardwalk','capitolavillage'],8]
]
};
