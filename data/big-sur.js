// Big Sur: a two-night weekend from Fresno, in heated tents or with one night in your own (VERSIONS at the bottom).
// Dates are a placeholder: change them on Overview. Weather is live there. Researched Dec 2026. See the README for the fields.
window.TRIP = {
id: 'big-sur',
title: 'Big Sur',
intro: 'Two nights among the redwoods and cliffs: elephant seals on the way in, Pfeiffer Beach at sunset, and Point Lobos at opening time on the way home.',
startDate: [2027,1,22],
tz: 'America/Los_Angeles',          // for sunrise and sunset stops
start: 'fresno',
airports: ['fresno'],               // home: the last night is back in your own bed
drive: true,
party: 2,
rooms: 'one tent or cabin for two',
currency: {sym:'$', perUsd:1, perKm:0.05, round:1},
tags: [['hikes','Hikes & walks'], ['views','Views & sunsets'], ['wildlife','Wildlife'], ['quirky','Quirky & history'], ['cozy','Rainy-day & cozy'], ['food','Food & drink']],
foodTypes: [['pub','Pubs'], ['diner','Diners & breakfast'], ['seafood','Seafood'], ['bakery','Bakeries & cafés'], ['deli','Quick & cheap']],
// Must-knows, shown on Overview under the weather.
know: [
 ['Big Sur road:', 'as of Dec 2026 Hwy 1 is open end to end, with one-way signals (allow up to 10 min at each) and some overnight closures. Storms can close it fast, so check quickmap.dot.ca.gov before you go.'],
 ['No signal:', 'most of Big Sur is a dead zone. Download offline maps.'],
 ['Rain plan:', 'the Pfeiffer Beach road gets bad after rain, and heavy rain can bring debris flows off the burn scars. Move the weekend if a flash-flood watch is out.']
],
tipsTitle: 'Before you go',
tips: [
 ['Gas:', 'fill up in Cambria or Monterey; Big Sur has little gas and it’s pricey.'],
 ['Closed as of Dec 2026:', 'the McWay Falls overlook, Pfeiffer Falls and the Andrew Molera footbridge. Recheck on parks.ca.gov.']
],
foodTips: [
 'Big Sur food is sparse and pricey. Pick up picnic supplies in Cambria on the way in, or at Big Sur Deli.'
],
budget: {food:[[45,'Lean'],[65,'Normal'],[95,'Treat']], foodDefault:65, local:5, misc:30, defaultRate:70, rate:{bigsur:105}, flights:[],
 note:'Gas assumes about 28 mpg at about $4.75 a gallon, split two ways. Stays are per person, so half the nightly price. Pocket money covers firewood and showers.'},
// Places. ll [lon, lat]. Optional: sn short name, why, eats, stay (what to book).
HUB: {
 fresno: {n:'Fresno (home)', sn:'Fresno', ll:[-119.7871,36.7378]},
 sansimeon: {n:'San Simeon & Piedras Blancas', sn:'San Simeon', ll:[-121.2585,35.6635], why:'Where Hwy 1 leaves Cambria and the Big Sur coast begins: elephant seals on the beach.'},
 bigsur: {n:'Big Sur', ll:[-121.7933,36.2609], stay:'Fernwood Resort Adventure Tent (heater, queen bed, linens)', why:'Ninety miles of cliffs and redwood canyons with no real towns; in winter it’s green, quiet and moody.', eats:'Pub dinners and picnic lunches; carry snacks'},
 carmel: {n:'Point Lobos & Carmel Highlands', sn:'Point Lobos', ll:[-121.9428,36.5147], why:'The north end of Big Sur: Point Lobos’ coves and quiet roadside headlands.'}
},
// Drives between places, 'a|b' (works both ways). t hours, m mode, fare = gas per person ($), how steps. Times are no-traffic estimates.
LEG: {
 'fresno|sansimeon': {t:3.33, m:'Drive', fare:13, how:['CA-41 S to CA-46 W through Paso Robles to Hwy 1 at Cambria, then north to the Elephant Seal Vista Point (about 151 mi).','Fill up and grab picnic food in Cambria.']},
 'sansimeon|bigsur': {t:1.6, m:'Drive', fare:5, how:['Hwy 1 north along the Big Sur coast (about 60 mi), with up to 10 min at each one-way traffic signal.','If Caltrans has closed Nepenthe–Ragged Point for a storm, go via Monterey instead: Fresno → CA-152 → US-101 → CA-156 → Hwy 1 south (about 3h 45m from Fresno), and see the seals another time.']},
 'fresno|bigsur': {t:4.9, m:'Drive', fare:18, how:['Via the elephant seals: CA-41, CA-46 to Cambria, then Hwy 1 north (about 211 mi).','If Hwy 1 south of Big Sur is closed: CA-152, US-101, CA-156, Hwy 1 south through Carmel (about 182 mi, about 3h 45m).']},
 'bigsur|carmel': {t:0.9, m:'Drive', fare:2, how:['Hwy 1 north past Bixby Bridge to Point Lobos (about 26 mi), including the one-way signals.']},
 'carmel|fresno': {t:3.35, m:'Drive', fare:14, how:['Hwy 1 north past Monterey, CA-156 to US-101, then CA-152 over Pacheco Pass and CA-99 south (about 161 mi).']}
},
// Stops and ideas. sun, rise: start this many hours after sunset or sunrise (negative: before). See the README for the rest.
CAT: {
 bscheckin: {sys:1, n:'Check in: Fernwood Adventure Tent', a:'bigsur', h:0.5, ll:[-121.7933,36.2609], d:'Heated tent with a queen bed and linens; the bathhouse is shared by only three tents.'},
 pfcamp: {sys:1, n:'Set up camp: Pfeiffer Big Sur', a:'bigsur', h:0.75, after:14, ll:[-121.7814,36.2504], d:'Main Camp, under the redwoods by the river; check-in from 2 PM. Sites P137 and P169 are tent-only. Hot showers take tokens ($1 for 5 min) from the entrance kiosk, which also sells firewood. Food and anything scented go in the site’s metal storage bin; ask at check-in if yours has none. Your camping tag covers day use at the area’s other state parks.', src:'https://www.parks.ca.gov/?page_id=29832'},
 seals: {n:'Piedras Blancas elephant seals', a:'sansimeon', h:1, rank:1, tags:['wildlife','views'], ll:[-121.2585,35.6635], d:'Thousands of elephant seals on the beach below a free boardwalk, open sunrise to sunset every day. There are seals all year; winter is the show, with pups from mid-December and huge males sparring into February. Stay on the boardwalk.', src:'https://www.yahoo.com/news/elephant-seal-pups-back-california-190421726.html'},
 partington: {n:'Partington Cove', a:'bigsur', h:1, rank:2, tags:['hikes','views'], ll:[-121.6977,36.175], d:'A steep 1-mi round trip down a canyon and through a short tunnel to a rocky cove. It stands in for McWay Falls while that overlook is closed. Free; park on the highway shoulder.', src:'https://www.parks.ca.gov/?page_id=578'},
 lobos: {n:'Point Lobos at the 8 AM opening', a:'carmel', h:2.5, rank:1, tags:['hikes','wildlife','views'], open:[8,17], fee:5, ll:[-121.9428,36.5147], d:'Cypress Grove and Sea Lion Point trails, with sea otters, harbor seals and passing whales. Be at the gate at 8, before the small lots fill on a weekend. $10 per car; last entry 4:30.', src:'https://www.parks.ca.gov/?page_id=571'},
 soberanes: {n:'Soberanes Point', a:'carmel', h:1, tags:['hikes','views'], ll:[-121.9292,36.4492], d:'The quiet answer to Point Lobos: a free roadside pullout and an easy loop around a headland. Gray whales pass in winter and spring.'},
 riverpath: {n:'Pfeiffer Big Sur: River Path + Buzzard’s Roost', a:'bigsur', h:1.5, tags:['hikes','cozy'], fee:5, ll:[-121.7848,36.2467], d:'Redwoods along the Big Sur River, and the Buzzard’s Roost loop up to an ocean view. Pfeiffer Falls is closed after fire damage. Day-use fee per car (about $10).', src:'https://www.parks.ca.gov/?Page_id=570'},
 pfeifferbeach: {n:'Pfeiffer Beach at sunset', a:'bigsur', h:1.5, rank:1, tags:['views'], open:[9,20], sun:-1, fee:7.5, ll:[-121.8176,36.2394], d:'Purple-streaked sand and Keyhole Rock, which lines up with the setting sun from late December to mid-January. $15 per car, cash. The narrow 2-mi road in closes after rain, so check before you go.', src:'https://www.fs.usda.gov/r05/lospadres/recreation/pfeiffer-beach-day-use'},
 garrapata: {n:'Garrapata State Park', a:'carmel', h:1.5, tags:['hikes','views'], ll:[-121.9056,36.4736], d:'Bluff trails and a long beach from roadside pullouts between Point Lobos and Soberanes Point. Free.'}
},
FOOD: [
 {id:'big-sur-taphouse', n:'Big Sur Taphouse', a:'bigsur', area:'Big Sur village, a few minutes from Fernwood', type:'pub', kind:'Pub food + local beer', price:2, cost:'$15–30', book:'Walk-in', hours:'12–9 daily', open:[12,21], rating:'Big Sur Taphouse', ll:[-121.77,36.2367], why:'A relaxed local pub rather than a destination restaurant; the easy dinner both Big Sur nights.', src:'https://www.bigsurtaphouse.com/'},
 {id:'big-sur-deli', n:'Big Sur Deli', a:'bigsur', area:'Next door to the Taphouse', type:'deli', kind:'Sandwiches + picnic supplies', price:1, cost:'$10–15', book:'Walk-in', hours:'Unverified', ll:[-121.7703,36.2369], why:'Grab sandwiches for Point Lobos and the beach; food is spread thin in Big Sur.'}
],
// Book-by checklist. stays:1 stands for each stay, ticked off in Overview. k hides an item until that stop is on the plan.
BOOK: [
 {id:'stays', stays:1, k:'bscheckin', when:'3–4 weeks out', what:'The stay in Big Sur. Fernwood’s Adventure Tent (heater, queen bed, linens) has been $175–250, over your $150 limit, but nothing in Big Sur with heat and bedding came in lower in Dec 2026. Backups are Riverside Campground & Cabins (from about $184) and Big Sur Campground & Cabins (831-667-2322), or a Monterey motel about an hour north for less.'},
 {id:'campsite', k:'pfcamp', when:'Up to 6 months out', what:'A Pfeiffer Big Sur campsite for Saturday night on reservecalifornia.com ($50 + $8.25). Weekends go early.'},
 {id:'rain', k:'pfcamp', when:'The day before', what:'Check the forecast before the tent night. Steady light rain is fine under the redwoods with a good tent; with a flash-flood watch, stay a second night at Fernwood instead.'},
 {id:'quickmap', when:'The night before', what:'Check Hwy 1 through Big Sur on quickmap.dot.ca.gov. If it’s closed south of Big Sur, come in through Monterey (see the drive’s steps).'},
 {id:'cash', when:'Before you leave', what:'Bring cash: Pfeiffer Beach ($15 a car) doesn’t take cards.'}
],
// The default plan: [place you sleep, [stop ids], start hour].
DEF: [
 ['bigsur',['seals','bscheckin'],7.5],
 ['bigsur',['riverpath','partington','pfeifferbeach'],9],
 ['fresno',['lobos'],7.1]
],
// Versions, opened with ?v=<id> (the first is the default). Each has its own lodging prices.
VERSIONS: [
 {id:'cozy', name:'Heated tent both nights', budget:{rate:{bigsur:105}}},
 {id:'camp', name:'One night camping',
  intro:'The same weekend for less: a first night in Fernwood’s heated tent, then your own tent under the redwoods at Pfeiffer Big Sur.',
  budget:{rate:{bigsur:67}},
  HUB:{bigsur:{stay:'Fri: Fernwood Adventure Tent. Sat: your tent at Pfeiffer Big Sur State Park ($58)'}},
  DEF: [
  ['bigsur',['seals','bscheckin'],7.5],
  ['bigsur',['riverpath','partington','pfcamp','pfeifferbeach'],9],
  ['fresno',['lobos'],7.1]
  ]}
]
};
