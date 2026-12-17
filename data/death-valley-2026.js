// Death Valley: a 2-night road trip from Fresno, planned for Mon Dec 21 – Wed Dec 23, 2026, then saved as a someday trip.
// Researched Dec 17, 2026 (NPS conditions page of Dec 10, Caltrans, NWS). See the README for the fields.
window.TRIP = {
id: 'death-valley-2026',
title: 'Death Valley',
intro: 'Someday trip: researched for Dec 2026, so recheck closures and dates before you go. Two nights in Death Valley’s quietest week of the year, in a heated cabin at Panamint Springs. The Dec 1–2 floods closed Artists Drive, Dante’s View and Ubehebe Crater, so this plan sticks to what’s open.',
startDate: [2026,12,21],
start: 'fresno',
airports: ['fresno'],               // home: the last night is back in your own bed
drive: true,
party: 2,
rooms: 'one cabin for two',
currency: {sym:'$', perUsd:1, perKm:0.05, round:1},
tags: [['hikes','Hikes & walks'], ['views','Views & sunsets'], ['quirky','Quirky & history'], ['food','Food & drink']],
foodTypes: [['diner','Diners & grills'], ['saloon','Saloons'], ['sweets','Treats']],
tipsTitle: 'Before you go',
tips: [
 ['Gas:', 'fill up in Ridgecrest. The park has only three stations and they’ve charged $8+ a gallon; Stovepipe Wells sells regular only.'],
 ['No signal:', 'there’s no cell service on most park roads. Download offline maps and tell someone your plan for the day.'],
 ['Cold nights:', 'days reach about 60–65°F, but nights drop into the 30s at Panamint Springs. Bring beanies, gloves and a warm layer for the dunes at dawn.'],
 ['Short days:', 'Mon Dec 21 is the solstice: sunrise 6:55 AM, sunset 4:36 PM. Hike at midday and be at your sunset spot by 4:15.'],
 ['After the floods:', 'park only in lots, watch for soft shoulders and debris, and never drive into standing water or a flooded dip.'],
 ['Moon:', 'it’s nearly full (full on Dec 23), so stargazing is washed out. Watch it rise over the badlands instead.'],
 ['Crowds:', 'NPS calls the weeks between Thanksgiving and Christmas the least crowded of the year; the holiday rush starts Dec 26.']
],
foodTips: [
 'Inside the park, food is resort food at resort prices. A cooler of breakfast and lunch from Ridgecrest saves money and driving.',
 'None of these places has posted holiday hours, so call before you drive out for dinner.'
],
budget: {food:[[40,'Lean'],[60,'Normal'],[90,'Treat']], foodDefault:60, local:5, misc:30, defaultRate:85, rate:{panamint:85}, flights:[],
 note:'Gas assumes ~28 mpg at ~$4.75 a gallon, split two ways. Park fees include the $30-per-car park pass.'},
// Places. ll [lon, lat]. Optional: sn short name, why, eats, stay (what to book).
HUB: {
 fresno: {n:'Fresno (home)', sn:'Fresno', ll:[-119.7871,36.7378]},
 ridgecrest: {n:'Ridgecrest & Trona', sn:'Ridgecrest', ll:[-117.6679,35.6351], why:'The last town before the park, for cheap gas and groceries, then the Trona Pinnacles on the back road in.'},
 panamint: {n:'Panamint Springs', ll:[-117.4681,36.3393], stay:'Panamint Springs Resort: a queen cabin with private bath and heat', why:'A tiny resort at the quiet west edge of the park, on the Fresno side, 45 min from the dunes.', eats:'Burgers and craft beer on the porch'},
 stovepipe: {n:'Stovepipe Wells', ll:[-117.1469,36.6066], why:'The north-central park: sand dunes, Mosaic Canyon and old mining ruins.'},
 furnace: {n:'Furnace Creek & Badwater', sn:'Furnace Creek', ll:[-116.867,36.4614], why:'The heart of the park: the visitor center, badlands canyons and the Badwater salt flats.', eats:'Date shakes, and saloon dinners at The Ranch'},
 olancha: {n:'Olancha & US-395', sn:'Olancha', ll:[-118.0022,36.2746], why:'The way home down the Owens Valley, with the Sierra wall beside you.'}
},
// Drives between places, 'a|b' (works both ways). t hours, m mode, fare = gas per person ($), how steps.
LEG: {
 'fresno|ridgecrest': {t:3.85, m:'Drive', fare:19, how:['CA-99 S to Bakersfield, CA-58 E over Tehachapi Pass, CA-14 N, then CA-178 E into Ridgecrest (~225 mi).','Stater Bros on N China Lake Blvd is the last cheap gas and groceries.']},
 'ridgecrest|panamint': {t:1.25, m:'Drive', fare:5, how:['From the Trona Pinnacles: CA-178 north through Trona, then Panamint Valley Rd to CA-190 and west to Panamint Springs (~60 mi).','If Panamint Valley Rd is closed after rain, go back to US-395 north and take CA-190 east from Olancha.']},
 'fresno|panamint': {t:5.75, m:'Drive', fare:26, how:['Out: CA-99 S, CA-58 E, CA-14 N, CA-178 through Ridgecrest and Trona, Panamint Valley Rd, CA-190 W (~306 mi, ~6 h).','Back: CA-190 W, US-395 S, CA-14 S, CA-58 W, CA-99 N (~300 mi, ~5.5 h).']},
 'panamint|stovepipe': {t:0.6, m:'Drive', fare:3, how:['CA-190 east over Towne Pass, down to Stovepipe Wells (~30 mi). The dunes are 2 mi past the village.']},
 'stovepipe|furnace': {t:0.45, m:'Drive', fare:2, how:['CA-190 east and south to Furnace Creek (~25 mi).']},
 'panamint|furnace': {t:1.2, m:'Drive', fare:5, how:['CA-190 west through Stovepipe Wells and over Towne Pass (~55 mi). Watch for burros and debris after dark.']},
 'panamint|olancha': {t:0.9, m:'Drive', fare:4, how:['CA-190 west to US-395 at Olancha (~45 mi).']},
 'olancha|fresno': {t:4.25, m:'Drive', fare:22, how:['US-395 S, CA-14 S to Mojave, CA-58 W over Tehachapi Pass, CA-99 N to Fresno (~260 mi).','Check chain controls on CA-58 at Tehachapi if a storm is coming.']}
},
// Stops and ideas. n, a (place), h hours, d note, ll [lon, lat], tags, rank (1 must-see, 2 great), open, after, fee ($ per person), src.
CAT: {
 dvcheckin: {sys:1, n:'Check in: Panamint Springs cabin', a:'panamint', h:0.5, ll:[-117.4681,36.3393], d:'Check in at the store and restaurant building. Unload the cooler; the restaurant is next door for dinner.'},
 ridgecrest: {n:'Ridgecrest: gas, groceries + lunch', a:'ridgecrest', h:0.75, tags:['food'], ll:[-117.6679,35.6351], d:'The last cheap gas and groceries before the park. Grab water, snacks and two breakfasts for the cabin, and download offline maps while you still have signal.'},
 trona: {n:'Trona Pinnacles', a:'ridgecrest', h:1, rank:2, tags:['hikes','quirky'], ll:[-117.3722,35.617], d:'Hundreds of tufa spires rising out of a dry lakebed, a sci-fi film set many times over. The last 5 mi is BLM dirt road RM143, usually fine for 2WD and easy with AWD, but skip it if it has just rained.', src:'https://www.blm.gov/visit/trona-pinnacles'},
 crowley: {n:'Father Crowley Point at sunset', a:'panamint', h:0.75, rank:1, tags:['views'], after:15.9, ll:[-117.5511,36.352], d:'A paved overlook 15 min west of Panamint Springs, where Rainbow Canyon and the Panamint Valley glow at sunset (4:36 PM). Walk a few minutes out to the canyon rim for the drop-off view.'},
 dunes: {n:'Mesquite Flat Sand Dunes at sunrise', a:'stovepipe', h:1.25, rank:1, tags:['views','hikes'], ll:[-117.1154,36.6063], d:'Sunrise is 6:55 AM. Walk past the first ridge (about 15 min) and the footprints thin out, with long shadows across the ripples. It’s in the 30s at dawn, and if Tuesday’s wind is blowing sand, go later.'},
 mosaic: {n:'Mosaic Canyon', a:'stovepipe', h:1.5, rank:1, tags:['hikes'], ll:[-117.1442,36.5718], d:'Polished marble narrows start a few minutes in; go about 1.3 mi to the dry fall and back. Much quieter than Golden Canyon. The 2-mi gravel road from Stovepipe Wells is fine with AWD.', src:'https://www.nps.gov/deva/planyourvisit/mosaic-canyon.htm'},
 fcvc: {n:'Furnace Creek Visitor Center + date shake', a:'furnace', h:0.75, tags:['food','quirky'], open:[8,17], ll:[-116.867,36.4614], d:'Pay the $30 park entry here (cards only, physical cards, no phone wallets) and ask the rangers what has reopened since the floods. Then walk to The Ranch for a hand-spun date shake at the ice cream parlor.', src:'https://www.nps.gov/deva/learn/news/2026-flooding.htm'},
 desolation: {n:'Desolation Canyon', a:'furnace', h:1.25, rank:2, tags:['hikes'], ll:[-116.8431,36.3963], d:'Colorful badlands like Artists Palette (closed this winter), without the people. About 2 mi round trip up a wash with one easy scramble; its short dirt road is open.', src:'https://www.nps.gov/deva/planyourvisit/conditions.htm'},
 natbridge: {n:'Natural Bridge Canyon', a:'furnace', h:0.75, tags:['hikes'], ll:[-116.7697,36.2813], d:'A huge natural rock arch over the canyon, a 10-min walk from the trailhead. The 1.5-mi gravel road is open and fine with AWD.'},
 badwater: {n:'Badwater Basin', a:'furnace', h:1, rank:1, tags:['views','hikes'], ll:[-116.7679,36.2297], d:'282 ft below sea level, the lowest point in North America. Walk about 1 mi out across the salt flat, past the trampled part, to the clean hexagon salt polygons. The road is open to here but closed farther south.'},
 zabriskie: {n:'Zabriskie Point at sunset + moonrise', a:'furnace', h:0.75, rank:1, tags:['views'], after:15.9, ll:[-116.8123,36.42], d:'Golden badlands a short paved walk from the lot. Sunrise here is the park’s busiest moment, sunset is calmer. The nearly full moon rises around 3 PM, so after the sun sets (4:36), turn around and watch it light up the badlands.'},
 darwin: {n:'Darwin Falls hike', a:'panamint', h:1.5, rank:2, tags:['hikes'], ll:[-117.5147,36.3276], d:'A spring-fed waterfall in the desert, about 2 mi round trip up a narrow canyon with a few easy scrambles near the end. Its 2.5-mi gravel road starts 1 mi west of Panamint Springs; ask at the resort whether it’s passable after the floods.', src:'https://www.nps.gov/deva/planyourvisit/darwin-falls.htm'},
 gus: {n:'Gus’s Fresh Jerky', a:'olancha', h:0.25, tags:['food','quirky'], ll:[-118.0022,36.2746], d:'A roadside stand on US-395 selling jerky in lots of flavors plus dried fruit for the drive home. Hours unverified.'},
 fossil: {n:'Fossil Falls', a:'olancha', h:0.75, rank:2, tags:['hikes','quirky'], ll:[-117.9091,35.9698], d:'A dry waterfall of black lava carved smooth by an ice-age river, a 0.6-mi round-trip walk from a short dirt road off US-395. The leg-stretch on the way home.', src:'https://ridgecrestguide.com/outdoors/fossil-falls'},
 golden: {n:'Golden Canyon to Red Cathedral', a:'furnace', h:2, tags:['hikes'], ll:[-116.8466,36.4208], d:'The classic badlands hike was closed by the floods and may have reopened around Dec 11. Check at the visitor center first, and go early; it’s the park’s busiest canyon.', src:'https://www.nps.gov/deva/planyourvisit/conditions.htm'},
 harmony: {n:'Harmony Borax Works', a:'furnace', h:0.5, tags:['quirky'], ll:[-116.8757,36.48], d:'Ruins of the 1880s borax works and a 20-mule-team wagon on a short paved loop, 2 mi north of Furnace Creek.'},
 keane: {n:'Keane Wonder Mine', a:'stovepipe', h:1.5, tags:['hikes','quirky'], ll:[-116.909,36.6697], d:'Gold-mine ruins and an aerial tramway climbing the mountainside, with few people. The dirt access road is open; stay out of the mine openings.'},
 saltcreek: {n:'Salt Creek boardwalk', a:'stovepipe', h:0.5, tags:['hikes'], ll:[-116.9949,36.5919], d:'A short boardwalk along a salty desert stream that’s home to tiny pupfish (they’re most active in spring). Its gravel road isn’t on the conditions page, so check first.'},
 devilsgolf: {n:'Devil’s Golf Course', a:'furnace', h:0.25, tags:['views','quirky'], ll:[-116.8262,36.2858], d:'Jagged rock-salt spires that tick and crackle as they warm up. Short gravel road; not listed on the conditions page, so check first.'},
 alabama: {n:'Alabama Hills + Mobius Arch', a:'olancha', h:1.25, tags:['hikes','views'], ll:[-118.1258,36.6136], d:'Rounded boulders below Mt. Whitney where countless Westerns were filmed. A 0.6-mi loop goes to Mobius Arch, which frames Whitney. It’s a 20-min detour north from Olancha on the way home.'}
},
// Restaurants. a place, type (see foodTypes), price 1-3, cost, book, hours, open [h, h], ll, why, src.
FOOD: [
 {id:'panamint-restaurant', n:'Panamint Springs Resort restaurant', a:'panamint', area:'Next to your cabin', type:'diner', kind:'Burgers, ribs + craft beer', price:2, cost:'$15–30', book:'Walk-in', hours:'7 AM–9 PM daily Oct–May (holiday hours unconfirmed)', open:[7,21], rating:'Resort restaurant', ll:[-117.4681,36.3393], why:'The only food for miles, with a porch looking across the Panamint Valley. It’s the easy dinner after both long days.', src:'https://www.panamintsprings.com/services/dining-bar/'},
 {id:'toll-road', n:'Toll Road Restaurant + Badwater Saloon', a:'stovepipe', area:'Stovepipe Wells Village', type:'saloon', kind:'Breakfast to dinner; saloon with beer', price:2, cost:'$15–35', book:'Walk-in; posted hours conflict, so call 760-786-7090', hours:'Breakfast through dinner', open:[7,21], rating:'NPS where-to-eat list', ll:[-117.1463,36.606], why:'On your way back west from the dunes and Mosaic Canyon; the saloon is a relaxed spot for a beer at the end of the day.', src:'https://www.nps.gov/deva/planyourvisit/where-to-eat.htm'},
 {id:'last-kind-words', n:'Last Kind Words Saloon', a:'furnace', area:'The Ranch at Death Valley, Furnace Creek', type:'saloon', kind:'Bison burger or ribs', price:3, cost:'$30–60', book:'Call (760) 786-2345 for hours', hours:'Lunch and dinner (unverified)', open:[11,21], rating:'The Oasis at Death Valley', ll:[-116.8658,36.4565], why:'The splurge: an Old West saloon dining room at The Ranch. Eating here after Zabriskie means a 75-min drive back in the dark.', src:'https://www.oasisatdeathvalley.com/dining/'},
 {id:'ranch-ice-cream', n:'Ice cream parlor at The Ranch', a:'furnace', area:'The Ranch at Death Valley, Furnace Creek', type:'sweets', kind:'Hand-spun date shake', price:1, cost:'$8–12', book:'Walk-in', hours:'Daytime (unverified)', open:[10,17], rating:'The Oasis at Death Valley', ll:[-116.8662,36.457], why:'Dates grow in the oasis here, and a date shake is the Furnace Creek ritual.', src:'https://www.oasisatdeathvalley.com/dining/'}
],
// Book-by checklist. stays:1 stands for each night's lodging, ticked off in Overview.
BOOK: [
 {id:'stays', stays:1, when:'When you pick dates', what:'Panamint Springs cabin for Mon + Tue nights. Ask for a queen cabin with private bath and heat; skip the tent cabins (no heat, 32°F nights). Book at panamintsprings.com/lodging or (775) 482-7680, ~$129–209 a night. Backups: Stovepipe Wells Village (central, 15% off in December, ~$170–230) or the Amargosa Opera House Hotel (phone only, (760) 852-4441).'},
 {id:'flood', when:'Sun night', what:'Check the NPS conditions page. Golden Canyon and the Darwin Falls road weren’t confirmed open after the Dec 1–2 floods: nps.gov/deva/planyourvisit/conditions.htm, or call the visitor center.'},
 {id:'maps', when:'Before you leave', what:'Download offline maps. There’s no cell service on most park roads, so save Google Maps offline areas for Death Valley and Ridgecrest and get the NPS app’s offline content.'},
 {id:'calls', when:'Mon morning', what:'Call ahead about holiday hours. None of the restaurants have posted December hours: Stovepipe Wells 760-786-7090, The Ranch (760) 786-2345.'},
 {id:'pass', k:'fcvc', when:'At the park', what:'Pay the park entry: $30 per car, good 7 days. It’s cashless and takes physical cards only (no phone wallets).'}
],
// The default plan: [place you sleep, [stop ids], start hour].
DEF: [
 ['panamint',['ridgecrest','trona','dvcheckin','crowley'],7],
 ['panamint',['dunes','mosaic','fcvc','desolation','natbridge','badwater','zabriskie'],6.25],
 ['fresno',['darwin','gus','fossil'],8.5]
],
};
