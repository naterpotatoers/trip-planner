// Coast & redwoods, Sat Dec 26, 2026 – Sat Jan 2, 2027: a 7-night road trip from Fresno, with New Year's Eve in Trinidad,
// in two versions (VERSIONS at the bottom): cozy stays, or a budget plan with two camp nights.
// Researched Dec 17, 2026 (Caltrans, CA State Parks, NPS Redwood conditions of Dec 13, NOAA tides, ReserveCalifornia
// availability). See the README for the fields.
window.TRIP = {
id: 'coast-redwoods-2026',
title: 'Coast & redwoods',
intro: 'Seven nights up the coast while the deserts fill up: elephant seal pups, Big Sur, whale-watching bluffs in Mendocino and the biggest redwoods, with New Year’s Eve in a Trinidad cabin. About 25 hours of driving in all; the long day is Big Sur to Mendocino.',
startDate: [2026,12,26],
start: 'fresno',
airports: ['fresno'],               // home: the last night is back in your own bed
drive: true,
party: 2,
rooms: 'one room or tent for two',
currency: {sym:'$', perUsd:1, perKm:0.05, round:1},
tags: [['hikes','Hikes & walks'], ['views','Views & sunsets'], ['wildlife','Wildlife'], ['quirky','Quirky & history'], ['cozy','Rainy-day & cozy'], ['food','Food & drink']],
foodTypes: [['pub','Pubs'], ['diner','Diners & breakfast'], ['seafood','Seafood'], ['bakery','Bakeries & cafés'], ['deli','Delis & picnic food']],
tipsTitle: 'Before you go',
tips: [
 ['Big Sur road:', 'Hwy 1 is open end to end, with one-way traffic signals at Regent’s Point–Fernwood, Rocky Creek Bridge, near Point Sur and at Mud Creek (Mon–Sat 7–5). Allow up to 10 min at each. Storms can close Nepenthe–Ragged Point at short notice.', 'bigsur'],
 ['Short days:', 'sunrise is 7:15–7:45 AM and sunset about 5 PM, so drive in daylight where you can.'],
 ['Rain plan:', 'the Pfeiffer Beach road and Davison Rd (Fern Canyon) get bad after rain. Swap in Mendocino village, Point Cabrillo’s lighthouse or the Avenue of the Giants, which are fine in a drizzle. If CA-128 floods, take CA-253 or CA-20 to the coast.'],
 ['Gas:', 'fill up in Cambria or Monterey, Fort Bragg and Arcata; Big Sur has little gas and it’s pricey.'],
 ['No signal:', 'Big Sur and the redwood parks are mostly dead zones. Download offline maps, and save the Tall Trees gate code if you get a permit.'],
 ['Tides:', 'Glass Beach is best at a morning low tide: 2.1 ft at 10:48 AM on Dec 30. The lowest tides of the week fall after dark.', 'fortbragg'],
 ['Closed this winter:', 'the McWay Falls overlook (since Dec 14), Pfeiffer Falls and the Andrew Molera footbridge.', 'bigsur']
],
foodTips: [
 'None of these places has posted holiday hours; check Google Maps or call the day before.',
 ['Big Sur food is sparse and pricey. Pick up picnic supplies in Cambria on the way in, or at Big Sur Deli.', 'bigsur'],
 ['Noyo Fish Company is closed Mon–Tue, so Wednesday on the way out is the day.', 'fortbragg']
],
budget: {food:[[45,'Lean'],[65,'Normal'],[95,'Treat']], foodDefault:65, local:3, misc:80, defaultRate:75, rate:{bigsur:105, mendocino:105, trinidad:63, guerneville:75}, flights:[],
 note:'Gas assumes ~28 mpg at ~$4.75 a gallon, split two ways. Stays are per person, so half the nightly price.'},
// Places. ll [lon, lat]. Optional: sn short name, why, eats, stay (what to book).
HUB: {
 fresno: {n:'Fresno (home)', sn:'Fresno', ll:[-119.7871,36.7378]},
 sansimeon: {n:'San Simeon & Piedras Blancas', sn:'San Simeon', ll:[-121.2585,35.6635], why:'Where Hwy 1 leaves Cambria and the Big Sur coast begins: elephant seals on the beach.'},
 bigsur: {n:'Big Sur', ll:[-121.7933,36.2609], stay:'Fernwood Resort Adventure Tent (heater, queen bed, linens)', why:'Ninety miles of cliffs and redwood canyons with no real towns; in winter it’s green, quiet and moody.', eats:'Pub dinners and picnic lunches; carry snacks'},
 carmel: {n:'Point Lobos & Carmel Highlands', sn:'Point Lobos', ll:[-121.9428,36.5147], why:'The north end of Big Sur: Point Lobos’ coves and quiet roadside headlands.'},
 anderson: {n:'Anderson Valley', ll:[-123.4695,39.0707], why:'Apple orchards, Pinot Noir wineries and redwoods along CA-128, the pretty way to the Mendocino coast.'},
 mendocino: {n:'Mendocino', ll:[-123.7985,39.3067], stay:'Andiron Seaside Inn & Cabins in Little River, 3 mi south (wood-stove cabins)', why:'An 1850s logging village on a headland, now galleries and inns, with gray whales offshore all winter.', eats:'Bakery breakfasts, harbor fish and chips'},
 fortbragg: {n:'Fort Bragg', ll:[-123.8053,39.4457], why:'Mendocino’s working-harbor neighbor: Glass Beach, the Skunk Train and Noyo Harbor.'},
 avenue: {n:'Avenue of the Giants', ll:[-123.9245,40.3509], why:'31 miles of old highway through Humboldt Redwoods, the largest old-growth redwood forest left.'},
 trinidad: {n:'Trinidad', ll:[-124.144,41.059], stay:'Emerald Forest Cabins (code Winter25 for 25% off through 12/31)', why:'A tiny fishing town on a bluff, 40 min from the tallest redwoods and the elk herds.', eats:'Smoked salmon and albacore, chowder on the pier'},
 goldbluffs: {n:'Fern Canyon & Gold Bluffs Beach', sn:'Fern Canyon', ll:[-124.0635,41.4035], why:'Prairie Creek Redwoods’ wild beach and Fern Canyon at the end of a gravel road.'},
 orick: {n:'Orick & Prairie Creek', sn:'Orick', ll:[-124.0417,41.3206], why:'The front door to Redwood National Park, with Roosevelt elk in the meadows.'},
 guerneville: {n:'Guerneville (Russian River)', sn:'Guerneville', ll:[-122.9962,38.5019], stay:'Highlands Resort (adults only; call for rates) or another cabin in town', why:'A river town in the Sonoma redwoods that splits the long drive home.'}
},
// Drives between places, 'a|b' (works both ways). t hours, m mode, fare = gas per person ($), how steps. Times are no-traffic estimates.
LEG: {
 'fresno|sansimeon': {t:3.33, m:'Drive', fare:13, how:['CA-41 S to CA-46 W through Paso Robles to Hwy 1 at Cambria, then north to the Elephant Seal Vista Point (~151 mi).','Fill up and grab picnic food in Cambria.']},
 'sansimeon|bigsur': {t:1.6, m:'Drive', fare:5, how:['Hwy 1 north along the Big Sur coast (~60 mi), with up to 10 min at each one-way traffic signal.','If Caltrans has closed Nepenthe–Ragged Point for a storm, go via Monterey instead: Fresno → CA-152 → US-101 → CA-156 → Hwy 1 south (~3h45 from Fresno).']},
 'fresno|bigsur': {t:4.9, m:'Drive', fare:18, how:['Via the elephant seals: CA-41, CA-46 to Cambria, then Hwy 1 north (~211 mi).','If Hwy 1 south of Big Sur is closed: CA-152, US-101, CA-156, Hwy 1 south through Carmel (~182 mi, ~3h45).']},
 'bigsur|carmel': {t:0.9, m:'Drive', fare:2, how:['Hwy 1 north past Bixby Bridge to Point Lobos (~26 mi), including the one-way signals.']},
 'bigsur|anderson': {t:5.4, m:'Drive', fare:22, how:['Hwy 1 north to Carmel, CA-68 to US-101, then north through the Bay Area to Cloverdale and CA-128 west into Anderson Valley (~255 mi).','Leave by 8 AM to beat Bay Area traffic and get to the coast before dark.']},
 'anderson|mendocino': {t:1, m:'Drive', fare:3, how:['CA-128 west along the Navarro River to Hwy 1, then north to Mendocino (~40 mi). If CA-128 floods at the Navarro, use CA-253 or CA-20.']},
 'bigsur|mendocino': {t:6.4, m:'Drive', fare:25, how:['US-101 north and CA-128 west (~296 mi).']},
 'mendocino|fortbragg': {t:0.3, m:'Drive', fare:1, how:['Hwy 1 north (~10 mi).']},
 'fortbragg|avenue': {t:2.3, m:'Drive', fare:10, how:['CA-20 east to Willits, then US-101 north to the Avenue of the Giants exit at Phillipsville (~115 mi).']},
 'avenue|trinidad': {t:1.25, m:'Drive', fare:6, how:['Back onto US-101 north through Eureka and Arcata to Trinidad (~70 mi). Fill up in Arcata.']},
 'mendocino|trinidad': {t:3.75, m:'Drive', fare:14, how:['CA-20 to Willits, then US-101 north (~167 mi).']},
 'trinidad|goldbluffs': {t:1.15, m:'Drive', fare:4, how:['US-101 north past Orick, then Davison Rd (8 mi of gravel with two stream crossings) to the Fern Canyon lot. Pay the day-use fee in cash at the entrance station.']},
 'goldbluffs|orick': {t:0.6, m:'Drive', fare:1, how:['Davison Rd, 8 mi of gravel with two stream crossings, between the Fern Canyon lot and US-101 at Elk Meadow. Pay the day-use fee ($12 a car, cash) at the entrance station.']},
 'fortbragg|orick': {t:4, m:'Drive', fare:16, how:['CA-20 east to Willits, then US-101 north to Orick and Elk Prairie (~180 mi).']},
 'avenue|orick': {t:1.9, m:'Drive', fare:8, how:['Back onto US-101 north through Eureka and Arcata, past Orick to the Newton B. Drury Scenic Parkway and Elk Prairie (~95 mi). Fill up in Arcata.']},
 'orick|trinidad': {t:0.75, m:'Drive', fare:3, how:['Down Bald Hills Rd (slow; storm damage) and US-101 south to Trinidad.']},
 'trinidad|guerneville': {t:5.2, m:'Drive', fare:21, how:['US-101 south to Healdsburg, then Westside Rd or CA-116 to Guerneville (~243 mi).']},
 'guerneville|fresno': {t:5, m:'Drive', fare:21, how:['US-101 south, across the East Bay on I-680 and I-580, then I-5, CA-152 and CA-99 to Fresno (~247 mi). It’s a holiday Saturday, so let Google Maps pick the route by traffic.']}
},
// Stops and ideas. n, a (place), h hours, d note, ll [lon, lat], tags, rank (1 must-see, 2 great), open, after, fee ($ per person), closed (weekdays, 0=Sun), dates, src.
CAT: {
 bscheckin: {sys:1, n:'Check in: Fernwood Adventure Tent', a:'bigsur', h:0.5, ll:[-121.7933,36.2609], d:'Heated tent with a queen bed and linens; the bathhouse is shared by only three tents.'},
 mdcheckin: {sys:1, n:'Check in: Mendocino cabin', a:'mendocino', h:0.5, ll:[-123.779,39.2512], d:'Andiron Seaside Inn & Cabins in Little River, or wherever you booked.'},
 trcheckin: {sys:1, n:'Check in: Emerald Forest cabin', a:'trinidad', h:0.5, ll:[-124.1439,41.0724], d:'Cabins in the trees just north of Trinidad; stock up on firewood for New Year’s Eve.'},
 pfcamp: {sys:1, n:'Set up camp: Pfeiffer Big Sur', a:'bigsur', h:0.75, after:14, ll:[-121.7814,36.2504], d:'Main Camp, site P137 or P169: tent-only, under the redwoods by the river; check-in from 2 PM. Hot showers take tokens ($1 for 5 min) from the entrance kiosk, which also sells firewood. Food and anything scented go in the site’s metal storage bin; ask at check-in if yours has none. Your camping tag covers day use at the area’s other state parks.', src:'https://www.parks.ca.gov/?page_id=29832'},
 fbcheckin: {sys:1, n:'Check in: Motel 6 Fort Bragg', a:'fortbragg', h:0.5, ll:[-123.8053,39.4377], d:'Basic and cheap, 15 min from Mendocino village; any Fort Bragg motel under ~$110 works. Want a third camp night? On Dec 17 Van Damme State Park, 12 mi south, still had site #3 free for Mon Dec 28 ($45 + $8.25; coin showers). Only if the forecast is dry.'},
 epcheckin: {sys:1, n:'Check in: Elk Prairie cabin', a:'orick', h:0.5, ll:[-124.0291,41.3599], d:'A heated one-room cabin with electricity and four beds but no mattresses or bedding, so bring your pads and sleeping bags. Food goes in the locker. Roosevelt elk often graze in the prairie out front at dusk and dawn. You’ll arrive after dark, so save the confirmation with your cabin number offline.', src:'https://www.nps.gov/redw/cabins.htm'},
 gvcheckin: {sys:1, n:'Check in: Guerneville', a:'guerneville', h:0.5, ll:[-122.9962,38.5019], d:'Highlands Resort or wherever you booked.'},
 seals: {n:'Piedras Blancas elephant seals', a:'sansimeon', h:1, rank:1, tags:['wildlife','views'], ll:[-121.2585,35.6635], d:'Thousands of elephant seals on the beach below a free boardwalk, open sunrise to sunset every day. Late December is pupping season: pups are born from mid-December, and the huge males spar over the beach. Stay on the boardwalk.', src:'https://www.yahoo.com/news/elephant-seal-pups-back-california-190421726.html'},
 partington: {n:'Partington Cove', a:'bigsur', h:1, rank:2, tags:['hikes','views'], ll:[-121.6977,36.175], d:'A steep 1-mi round trip down a canyon and through a short tunnel to a rocky cove. It stands in for McWay Falls, whose overlook has been closed since Dec 14. Free; park on the highway shoulder.', src:'https://www.parks.ca.gov/?page_id=578'},
 lobos: {n:'Point Lobos at the 8 AM opening', a:'carmel', h:2.5, rank:1, tags:['hikes','wildlife','views'], open:[8,17], fee:5, ll:[-121.9428,36.5147], d:'Cypress Grove and Sea Lion Point trails, with sea otters, harbor seals and passing whales. Be at the gate at 8, before the small lots fill on a weekend. $10 per car; last entry 4:30.', src:'https://www.parks.ca.gov/?page_id=571'},
 soberanes: {n:'Soberanes Point', a:'carmel', h:1, tags:['hikes','views'], ll:[-121.9292,36.4492], d:'The quiet answer to Point Lobos: a free roadside pullout and an easy loop around a headland. Watch for gray whales heading south.'},
 riverpath: {n:'Pfeiffer Big Sur: River Path + Buzzard’s Roost', a:'bigsur', h:1.5, tags:['hikes','cozy'], fee:5, ll:[-121.7848,36.2467], d:'Redwoods along the Big Sur River, and the Buzzard’s Roost loop up to an ocean view. Pfeiffer Falls is closed after fire damage. Day-use fee per car (about $10).', src:'https://www.parks.ca.gov/?Page_id=570'},
 pfeifferbeach: {n:'Pfeiffer Beach at sunset', a:'bigsur', h:1.5, rank:1, tags:['views'], open:[9,20], after:15.5, fee:7.5, ll:[-121.8176,36.2394], d:'Purple-streaked sand and Keyhole Rock, which lines up with the setting sun around the winter solstice. $15 per car, cash. The narrow 2-mi road in closes after rain, so check before you go.', src:'https://www.fs.usda.gov/r05/lospadres/recreation/pfeiffer-beach-day-use'},
 hendy: {n:'Hendy Woods: Big Hendy Grove', a:'anderson', h:1, tags:['hikes'], ll:[-123.4695,39.0707], d:'Old-growth redwoods on a flat loop just off CA-128; the stretch break on the long drive north. Day-use fee per car.'},
 headlands: {n:'Mendocino Headlands at sunset', a:'mendocino', h:1, rank:1, tags:['views','hikes','wildlife'], after:16, ll:[-123.8025,39.3041], d:'Free bluff trails wrapped around the village, with sea arches, blowholes and gray whales spouting offshore. Sunset is around 5 PM.'},
 cabrillo: {n:'Point Cabrillo Light Station', a:'mendocino', h:1.5, rank:1, tags:['views','wildlife','quirky'], open:[8,17], ll:[-123.8202,39.3486], d:'A restored 1909 lighthouse at the end of a half-mile walk over the headland. The grounds are open sunrise to sunset and the lighthouse 11–4. Gray whales pass close from mid-December through February.', src:'https://pointcabrillo.org/'},
 russiangulch: {n:'Russian Gulch: Devil’s Punch Bowl + waterfall', a:'mendocino', h:2.5, rank:2, tags:['hikes'], ll:[-123.8048,39.3292], d:'A collapsed sea cave on the headland, then a flat fern-canyon trail to a waterfall; the first stretch is paved and you can turn back anytime. Day-use fee per car.'},
 village: {n:'Mendocino village wander + lunch', a:'mendocino', h:1.5, tags:['cozy','quirky','food'], ll:[-123.7985,39.3067], d:'Old water towers, wooden storefronts, a bookstore and galleries; GoodLife Cafe for soup and pastries (closes at 2). The rainy-day fallback.'},
 glass: {n:'Glass Beach', a:'fortbragg', h:0.75, tags:['views','quirky'], ll:[-123.8129,39.4537], d:'Coves of sea-polished glass from old town dumps. It’s popular and the glass is thinning, so look but don’t take any (it’s illegal). Low tide is 2.1 ft at 10:48 AM on Dec 30. The Laguna Point stairs are closed.', src:'https://www.parks.ca.gov/?page_id=436'},
 noyo: {n:'Fish & chips lunch in Noyo Harbor', a:'fortbragg', h:0.75, tags:['food'], after:11, closed:[1,2], ll:[-123.8034,39.4238], d:'Noyo Fish Company on the working harbor (see Food). It’s closed Mon–Tue, so Wednesday on the way out is the day.'},
 founders: {n:'Avenue of the Giants: Founders Grove + Rockefeller Loop', a:'avenue', h:1.5, rank:1, tags:['hikes'], ll:[-123.9245,40.3509], d:'Founders Grove is a flat half-mile loop past a fallen giant; the Rockefeller Loop, across the river, is quieter. Free. The visitor center is open 10–4 (closed only on Christmas).', src:'https://www.parks.ca.gov/?page_id=425'},
 ferncanyon: {n:'Fern Canyon', a:'goldbluffs', h:2, rank:1, tags:['hikes'], fee:6, ll:[-124.0635,41.4035], d:'A narrow canyon with 50-ft walls covered in ferns, walked up the creek bed. No permit in winter, but bring cash for the $12-a-car day-use fee and expect wet feet: the footbridges are out for the season. Davison Rd’s two stream crossings get rough after rain.', src:'https://www.nps.gov/places/gbbdayuse.htm'},
 elkmeadow: {n:'Elk Meadow: Roosevelt elk', a:'orick', h:0.5, tags:['wildlife'], ll:[-124.0417,41.3206], d:'Herds of Roosevelt elk graze by the Davison Rd turnoff. Watch from the road and stay well back. Free.'},
 ladybird: {n:'Lady Bird Johnson Grove', a:'orick', h:1, rank:2, tags:['hikes'], ll:[-124.0186,41.3031], d:'An easy 1.5-mi loop through old-growth redwoods up on the ridge, off Bald Hills Rd. The road has storm damage, so take it slow.'},
 katys: {n:'Katy’s Smokehouse: smoked fish for NYE', a:'trinidad', h:0.5, tags:['food'], open:[9,16], closed:[2,3], ll:[-124.1451,41.0585], d:'Pick up smoked salmon and albacore for a New Year’s Eve spread at the cabin. Open Thu–Mon 9–4, so get there before 4.', src:'https://www.katyssmokehouse.com/'},
 trinidadhead: {n:'Trinidad Head loop at sunset', a:'trinidad', h:1.5, rank:1, tags:['hikes','views','wildlife'], after:15.75, ll:[-124.1519,41.0541], d:'A loop around the headland above the harbor, with whale spouts offshore and the 4:58 PM sunset over the ocean. Then a fire back at the cabin to ring in the new year.'},
 armstrong: {n:'Armstrong Redwoods', a:'guerneville', h:1.25, tags:['hikes'], open:[8,18], fee:5, ll:[-123.0088,38.54], d:'Flat trails through old-growth redwoods just north of town, including the roughly 1,400-year-old Colonel Armstrong Tree. $10 per car; open 8 AM to about an hour after sunset. Holiday hours unverified: (707) 869-2015.', src:'https://www.parks.ca.gov/?page_id=450'},
 pats: {n:'Doughnut breakfast at Pat’s', a:'guerneville', h:0.75, tags:['food'], open:[8,14], closed:[1,2], ll:[-122.9983,38.5021], d:'Made-to-order doughnuts and a diner breakfast before the drive home. Breakfast Wed–Sun 8–2.', src:'https://www.sonomamag.com/fried-chicken-with-a-side-of-history-at-pats-international-in-guerneville/'},
 talltrees: {n:'Tall Trees Grove', a:'orick', h:4, rank:2, tags:['hikes'], ll:[-124.0132,41.2091], d:'Some of the tallest trees on Earth, 4.5 mi round trip with an 800-ft climb back out. Needs a free permit year-round: book at least 24 h ahead, or try for the extra half-day permits released at 8 AM and 1 PM the day before. The gate code comes by email; save it before you lose signal.', src:'https://home.nps.gov/redw/planyourvisit/talltreespermits.htm'},
 skunk: {n:'Skunk Train: Pudding Creek Express', a:'fortbragg', h:1.25, tags:['quirky','cozy'], ll:[-123.8069,39.4455], d:'A 75-min vintage train ride up redwood-lined Pudding Creek from Fort Bragg. It runs year-round, but the late-December schedule wasn’t posted; check the site.', src:'https://www.skunktrain.com'},
 garrapata: {n:'Garrapata State Park', a:'carmel', h:1.5, tags:['hikes','views'], ll:[-121.9056,36.4736], d:'Bluff trails and a long beach from roadside pullouts between Point Lobos and Soberanes Point. Free.'},
 bigriver: {n:'Big River Beach at dusk', a:'mendocino', h:0.75, tags:['views'], ll:[-123.7943,39.3031], d:'A sheltered beach at the river mouth just below the village; an easy evening stroll.'},
 firstday: {n:'First Day Hike, Humboldt Redwoods', a:'avenue', h:2, tags:['hikes'], dates:['2027-01-01'], ll:[-123.9245,40.3509], d:'State Parks lists a ranger-led New Year’s Day hike here, right on your drive south. The start time wasn’t posted yet; check parks.ca.gov.'}
},
// Restaurants. a place, type (see foodTypes), price 1-3, cost, book, hours, open [h, h], closed weekdays, ll, why, src.
FOOD: [
 {id:'big-sur-taphouse', n:'Big Sur Taphouse', a:'bigsur', area:'Big Sur village, a few minutes from Fernwood', type:'pub', kind:'Pub food + local beer', price:2, cost:'$15–30', book:'Walk-in', hours:'12–9 daily (holiday hours unposted)', open:[12,21], rating:'Big Sur Taphouse', ll:[-121.77,36.2367], why:'A relaxed local pub rather than a destination restaurant; the easy dinner both Big Sur nights.', src:'https://www.bigsurtaphouse.com/'},
 {id:'big-sur-deli', n:'Big Sur Deli', a:'bigsur', area:'Next door to the Taphouse', type:'deli', kind:'Sandwiches + picnic supplies', price:1, cost:'$10–15', book:'Walk-in', hours:'Unverified', ll:[-121.7703,36.2369], why:'Grab sandwiches for Point Lobos and the beach; food is spread thin in Big Sur.'},
 {id:'goodlife', n:'GoodLife Cafe & Bakery', a:'mendocino', area:'Mendocino village', type:'bakery', kind:'Pastries, soup + coffee', price:1, cost:'$10–20', book:'Walk-in', hours:'7:30 AM–2 PM (third-party listing)', open:[7.5,14], rating:'Casago listing', ll:[-123.7985,39.3067], why:'A village bakery-café for breakfast or a soup lunch between walks.', src:'https://casago.com/mendocino-coast/restaurants/goodlife-cafe-bakery'},
 {id:'noyo-fish', n:'Noyo Fish Company', a:'fortbragg', area:'Noyo Harbor, Fort Bragg', type:'seafood', kind:'Fish & chips, chowder', price:2, cost:'$15–25', book:'Walk-in', hours:'Lunch; closed Mon–Tue', open:[11,17], closed:[1,2], rating:'Tripadvisor', ll:[-123.8034,39.4238], why:'Fish and chips on the working harbor, where the boats come in.', src:'https://www.tripadvisor.co.nz/Restaurant_Review-g32400-d18835614-Reviews-Noyo_Fish_Company-Fort_Bragg_Mendocino_County_California.html'},
 {id:'katys', n:'Katy’s Smokehouse', a:'trinidad', area:'Trinidad, by the harbor', type:'seafood', kind:'Smoked salmon + albacore to go', price:2, cost:'$15–30', book:'Walk-in', hours:'Thu–Mon 9–4', open:[9,16], closed:[2,3], rating:'Katy’s Smokehouse', ll:[-124.1451,41.0585], why:'A small local smokehouse; its fish makes the New Year’s Eve dinner at the cabin.', src:'https://www.katyssmokehouse.com/'},
 {id:'seascape', n:'Seascape Restaurant', a:'trinidad', area:'Trinidad pier', type:'seafood', kind:'Clam chowder, blackberry pancakes', price:2, cost:'$15–30', book:'Walk-in', hours:'Breakfast to dinner (posted hours conflict)', open:[8,20], rating:'Seascape', ll:[-124.1475,41.0565], why:'Right on the pier below Trinidad Head; chowder after the sunset walk, or pancakes on New Year’s morning.', src:'https://seascapetrinidad.squarespace.com'},
 {id:'pats', n:'Pat’s International', a:'guerneville', area:'Main St, Guerneville', type:'diner', kind:'Made-to-order doughnuts + breakfast', price:1, cost:'$10–20', book:'Walk-in', hours:'Breakfast Wed–Sun 8–2', open:[8,14], closed:[1,2], rating:'Sonoma Magazine', ll:[-122.9983,38.5021], why:'A long-running Guerneville diner that locals still fill on weekend mornings.', src:'https://www.sonomamag.com/fried-chicken-with-a-side-of-history-at-pats-international-in-guerneville/'}
],
// Book-by checklist. stays:1 stands for each stay, ticked off in Overview. k hides an item until that stop is on the plan.
BOOK: [
 {id:'stays', stays:1, k:'mdcheckin', when:'Today', what:'All four stays, since New Year’s Eve sells out. Big Sur: the Fernwood Adventure Tent (heater, queen bed, linens) is $175–250, over budget, but nothing in Big Sur with heat and bedding came in under $150; backups are Riverside Campground & Cabins (from ~$184) or Big Sur Campground & Cabins (831-667-2322). Mendocino: Andiron Seaside Inn & Cabins (wood-stove cabins, hot tub; ~$200–215 a night lately), or the Mendocino Hotel’s economy room (~$118, shared bath). Trinidad: Emerald Forest Cabins with code Winter25 for 25% off through 12/31 (~$119). Guerneville: Highlands Resort (adults only; call) or another cabin in town.'},
 {id:'stays-budget', stays:1, k:'pfcamp', when:'Today', what:'On reservecalifornia.com: Pfeiffer Big Sur for Sun Dec 27 (only 4 sites were left on Dec 17; tent-only P137 or P169, $50 + $8.25) and an Elk Prairie camper cabin for Wed Dec 30 (#1 or #3, the last two; $80 + $8.25). Then Fernwood’s Adventure Tent for Sat Dec 26, Motel 6 Fort Bragg for Mon–Tue, Emerald Forest Cabins for New Year’s Eve (code Winter25, ~$119) and Cottages on River Road in Guerneville for Fri (~$115).'},
 {id:'rain', k:'pfcamp', when:'Sat Dec 26', what:'Check the Big Sur forecast before the tent night. If a flash-flood watch is out for the burn scars, skip Pfeiffer and stay a second night at Fernwood or a Monterey motel; the park warns of debris flows in heavy rain. Steady light rain is fine under the redwoods with a good tent. Late December averages ~11 rain days in Big Sur and ~17 up north.'},
 {id:'quickmap', when:'Fri Dec 25 night', what:'Check Hwy 1 through Big Sur on quickmap.dot.ca.gov. Caltrans closes Nepenthe to Ragged Point when a storm threatens the burn scars; if it’s closed, reach Big Sur via Monterey instead (~3h45 from Fresno) and see the seals another time.'},
 {id:'cash', when:'Before you leave', what:'Bring cash. Pfeiffer Beach ($15 a car) and the Gold Bluffs Beach entrance for Fern Canyon don’t take cards.'},
 {id:'maps', when:'Before you leave', what:'Download offline maps. Much of Big Sur and the redwood parks have no cell service.'},
 {id:'calls', when:'Day before each', what:'Check restaurant hours. None has posted holiday hours; Google Maps or a call the day before.'},
 {id:'talltrees', k:'talltrees', when:'24 h+ ahead', what:'Get a Tall Trees Grove permit (free) on the NPS site. Extra half-day permits drop at 8 AM and 1 PM the day before; the gate code comes by email.'}
],
// The default plan: [place you sleep, [stop ids], start hour].
DEF: [
 ['bigsur',['seals','partington','bscheckin'],7.5],
 ['bigsur',['lobos','soberanes','riverpath','pfeifferbeach'],7.1],
 ['mendocino',['hendy','mdcheckin','headlands'],8],
 ['mendocino',['cabrillo','russiangulch','village'],9],
 ['trinidad',['glass','noyo','founders','trcheckin'],9.5],
 ['trinidad',['ferncanyon','elkmeadow','ladybird','katys','trinidadhead'],7.75],
 ['guerneville',['gvcheckin','armstrong'],9],
 ['fresno',['pats'],8]
],
// Versions, opened with ?v=<id> (the first is the default). Each has its own lodging prices.
VERSIONS: [
 {id:'cozy', name:'Cozy stays', budget:{rate:{bigsur:105, mendocino:105, trinidad:63, guerneville:75}}},
 {id:'budget', name:'Budget, 2 camp nights',
  intro:'The same coast trip for less: a night in your own tent under the Big Sur redwoods at Pfeiffer, a heated camper cabin at Elk Prairie with elk outside (bring your pads and bags), and simple motels in Fort Bragg and Guerneville. The first Big Sur night stays in Fernwood’s heated tent, and New Year’s Eve stays in the Trinidad cabin.',
  budget:{rate:{bigsur:67, fortbragg:45, orick:44, trinidad:63, guerneville:58}},
  HUB:{
   bigsur:{stay:'Sat: Fernwood Adventure Tent. Sun: your tent at Pfeiffer Big Sur State Park, site P137 or P169 ($58)'},
   fortbragg:{stay:'Motel 6 Fort Bragg (~$45–110)', eats:'Harbor fish and chips, bakery breakfasts in Mendocino'},
   orick:{stay:'Elk Prairie heated camper cabin, #1 or #3 ($88; bring pads and bags)'},
   guerneville:{stay:'Cottages on River Road (~$115 with fees)'}
  },
  DEF: [
  ['bigsur',['seals','partington','bscheckin'],7.5],
  ['bigsur',['lobos','soberanes','riverpath','pfcamp','pfeifferbeach'],7.1],
  ['fortbragg',['hendy','headlands','fbcheckin'],8],
  ['fortbragg',['cabrillo','russiangulch','village'],9],
  ['orick',['glass','noyo','founders','epcheckin'],9.5],
  ['trinidad',['ferncanyon','elkmeadow','ladybird','katys','trcheckin','trinidadhead'],8.5],
  ['guerneville',['gvcheckin','armstrong'],9],
  ['fresno',['pats'],8]
  ]}
]
};
