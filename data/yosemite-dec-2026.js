// Yosemite, Mon Dec 21 – Wed Dec 23, 2026: two nights from Fresno, in a heated tent cabin or your own tent (VERSIONS
// at the bottom). Researched Dec 17, 2026 (NWS forecast, Caltrans, Yosemite Guide Nov 25 – Jan 26, Recreation.gov).
// See the README for the fields.
window.TRIP = {
id: 'yosemite-dec-2026',
title: 'Yosemite',
intro: 'Two nights in Yosemite Valley the week before Christmas, in a heated canvas tent cabin at Curry Village: snowy meadows at sunrise, the Ahwahnee’s fireplaces and skating under Half Dome, then the giant sequoias on the way home. Nights will drop into the teens, so this version keeps the camping feel with a heater and real beds.',
startDate: [2026,12,21],
start: 'fresno',
airports: ['fresno'],               // home: the last night is back in your own bed
drive: true,
party: 2,
rooms: 'one tent cabin or tent for two',
currency: {sym:'$', perUsd:1, perKm:0.05, round:1},
tags: [['walks','Walks & hikes'], ['views','Views & sunsets'], ['snow','Snow & ice'], ['cozy','Cozy & indoors'], ['quirky','History'], ['food','Food & drink']],
foodTypes: [['cafe','Cafés & quick bites'], ['dinner','Dinner'], ['bar','Bars & brewpubs']],
tipsTitle: 'Before you go',
tips: [
 ['Cold:', 'the Dec 17 forecast has highs in the mid-30s and lows of 13–16°F Mon and Tue nights, then sunny and 43°F on Wednesday. Pack layers, hats, gloves and waterproof boots.'],
 ['Chains:', 'on Dec 17 Caltrans had chain controls (R2) on CA-41 from just south of Fish Camp. Carry chains even with AWD; you’re exempt only with snow tires on all four wheels. CA-140 had none. Park roads: 209-372-0200 (press 1, then 1).'],
 ['Snow Monday:', 'a 50% chance of about an inch before 4 PM, after Sunday’s storm. Paths and bridges will be icy, so bring microspikes.'],
 ['Short days:', 'sunrise 7:10 AM, sunset 4:44 PM. The moon is nearly full (full on Wednesday): the snowy walls glow at night, but stargazing is out.'],
 ['Entry:', 'your $35 pass from Sat Dec 19 is good for 7 days, through Fri Dec 25, if you bring the same car. Keep the receipt.'],
 ['Bears:', 'at campsites and at Curry Village, all food and anything with a scent goes in the bear locker, never in the car, even in winter.'],
 ['Gas and signal:', 'there’s no gas in the Valley, so fill up in Oakhurst. Cell service works around Curry Village and the Valley campgrounds but is patchy elsewhere.'],
 ['Crowds:', 'the park is busiest from Christmas into early January; these weekdays come just before. Expect short delays at El Capitan Bridge.']
],
foodTips: [
 'Closed for winter: the Pizza Deck, Village Grill, Meadow Grill and the Wawona Hotel dining room.',
 'Valley food is pricey. Bring breakfast and snacks from Fresno; you can cook at a campsite but not at Curry Village.'
],
budget: {food:[[40,'Lean'],[60,'Normal'],[90,'Treat']], foodDefault:60, local:0, misc:40, defaultRate:70, rate:{valley:70}, flights:[],
 note:'Gas assumes ~28 mpg at ~$4.75 a gallon, split two ways. No entry fee: your Dec 19 pass covers it. Extras cover firewood, showers and cocoa.'},
// Places. ll [lon, lat]. Optional: sn short name, why, eats, stay (what to book).
HUB: {
 fresno: {n:'Fresno (home)', sn:'Fresno', ll:[-119.7871,36.7378]},
 oakhurst: {n:'Oakhurst', ll:[-119.6572,37.3332], why:'The gateway town on CA-41: the last gas and groceries, and a brewpub lunch on the way home.'},
 wawona: {n:'Wawona & Mariposa Grove', sn:'Wawona', ll:[-119.6549,37.5369], stay:'Wawona Campground, Loop A (first-come, $28)', why:'The park’s quiet south end, just inside the South Entrance, where the giant sequoias grow.'},
 valley: {n:'Yosemite Valley', ll:[-119.5869,37.7482], stay:'Curry Village heated canvas tent cabin (heater, sheets, blankets and towels; shared 24-h bathhouse; ~$140, price unconfirmed)', why:'Granite walls, frozen waterfalls and snowy meadows, on the quiet weekdays before the holiday rush.', eats:'Cafeteria breakfasts, pizza, and one steakhouse'}
},
// Drives between places, 'a|b' (works both ways). t hours, m mode, fare = gas per person ($), how steps. Times allow for chain checks.
LEG: {
 'fresno|valley': {t:2.4, m:'Drive', fare:8, how:['CA-41 north through Oakhurst and Fish Camp, in the South Entrance and down Wawona Rd to the Valley (~94 mi).','Expect a chain check near Fish Camp. Fill up in Oakhurst; there’s no gas in the Valley.']},
 'fresno|wawona': {t:1.75, m:'Drive', fare:6, how:['CA-41 north through Oakhurst and Fish Camp to the South Entrance (~66 mi). Chains may be required from Fish Camp.','Buy firewood in Oakhurst: it’s within 50 miles of camp, and you can’t gather wood in the park.']},
 'fresno|oakhurst': {t:1, m:'Drive', fare:4, how:['CA-41 north (~47 mi).']},
 'oakhurst|wawona': {t:0.75, m:'Drive', fare:2, how:['CA-41 past Fish Camp (chain checkpoint) to the South Entrance (~20 mi). The Mariposa Grove Welcome Plaza is just inside the gate.']},
 'wawona|valley': {t:0.9, m:'Drive', fare:2, how:['Wawona Rd north (~27 mi) through the Wawona Tunnel to Tunnel View. Shady curves stay icy after a storm, so take it slow.']},
 'valley|oakhurst': {t:1.5, m:'Drive', fare:6, how:['Wawona Rd and CA-41 south, out the South Entrance (~67 mi).']}
},
// Stops and ideas. n, a (place), h hours, d note, ll [lon, lat], tags, rank (1 must-see, 2 great), open, after, at (fixed start), fee ($ per person), closed (weekdays, 0=Sun), src.
CAT: {
 cvcheckin: {sys:1, n:'Check in: Curry Village tent cabin', a:'valley', h:0.5, after:16, ll:[-119.5734,37.7381], d:'Check-in is at 4 PM, check-out 11 AM. Ask the front desk for extra blankets. Each cabin has a bear locker: everything with a scent goes in it, not the car. No cooking anywhere in Curry Village.', src:'https://www.travelyosemite.com/lodging/curry-village'},
 wwcamp: {sys:1, n:'Claim a site: Wawona Campground', a:'wawona', h:0.75, ll:[-119.679,37.5474], d:'Loop A stays open in winter: first-come, $28 a night at the self-registration board. Get there by late morning, pitch the tent, then go see the trees. No food service at Wawona in winter, so bring dinner for the campfire; fires are allowed at any hour Oct–Apr.', src:'https://www.nps.gov/yose/planyourvisit/campgrounds.htm'},
 upcamp: {sys:1, n:'Set up camp: Upper Pines', a:'valley', h:0.75, after:12, ll:[-119.5638,37.7365], d:'Your reserved site. Flush toilets and water; hot showers are at Curry Village’s 24-h shower house, a 10-minute walk, for a small fee. Buy firewood at the Curry Village or Village Store.', src:'https://www.recreation.gov/camping/campgrounds/232447'},
 uppack: {sys:1, n:'Pack up camp (out by noon)', a:'valley', h:0.75, ll:[-119.5638,37.7365], d:'Shake the frost off the tent; pack it wet and dry it at home.'},
 tunnelview: {n:'Tunnel View', a:'valley', h:0.5, rank:1, tags:['views'], ll:[-119.6769,37.7156], d:'The classic view of El Capitan, Half Dome and Bridalveil Fall, where Wawona Rd comes out of the tunnel. Best as a storm clears and the clouds lift off the walls. Free; big lot.'},
 bridalveil: {n:'Bridalveil Fall', a:'valley', h:0.5, tags:['walks'], ll:[-119.6468,37.7168], d:'A short paved path to the base of the fall. It can be icy, so wear traction. Free.'},
 valleyview: {n:'Valley View', a:'valley', h:0.5, tags:['views'], ll:[-119.6619,37.7173], d:'A riverside pullout on the road out of the Valley, looking up the Merced at El Capitan and Bridalveil Fall. Best in late-afternoon light.'},
 loweryf: {n:'Lower Yosemite Fall loop', a:'valley', h:1, rank:1, tags:['walks'], ll:[-119.5936,37.7457], d:'An easy 1-mile loop to the foot of the falls; in a cold snap an ice cone builds at the base. Icy in places. Free.'},
 cooks: {n:'Cook’s Meadow at sunrise', a:'valley', h:1, rank:1, tags:['walks','views'], ll:[-119.5906,37.745], d:'A flat 1-mile loop on boardwalks, with Half Dome one way and Yosemite Falls the other. Sunrise is 7:10: frost on the meadow and almost nobody around.'},
 degnans: {n:'Breakfast by the fire at Degnan’s Kitchen', a:'valley', h:0.75, tags:['cozy','food'], open:[7,18], ll:[-119.5855,37.748], d:'Peet’s coffee and breakfast sandwiches by the fireplace in Yosemite Village. Open 7–6.'},
 mirror: {n:'Mirror Lake walk', a:'valley', h:2, rank:2, tags:['walks'], ll:[-119.5493,37.7484], d:'A quiet 2-mile round trip from shuttle stop 17 up Tenaya Creek to a small lake under Half Dome. The lake is low in winter, but you’ll have the trail nearly to yourselves. Free.'},
 ahwahnee: {n:'The Ahwahnee: 2 PM tour, then the bar', a:'valley', h:1.5, rank:2, tags:['cozy','quirky'], at:14, ll:[-119.5743,37.7462], d:'A free tour of the 1927 lodge daily at 2 PM: stone fireplaces, beams and stained glass. Then a drink in the bar. Whether non-guests can sit in the Great Lounge isn’t confirmed; the tour is the sure way in.', src:'https://www.nps.gov/yose/planyourvisit/upload/Yosemite-Guide-52-1-508V4.pdf'},
 sentinel: {n:'Sentinel Bridge at sunset', a:'valley', h:0.5, rank:1, tags:['views'], after:16, ll:[-119.5897,37.7434], d:'Half Dome turning pink above the Merced. Sunset is 4:44; be there by 4:15.'},
 rink: {n:'Curry Village ice rink: 7 PM session', a:'valley', h:1.5, rank:1, tags:['snow','cozy'], at:19, fee:24.5, ll:[-119.5735,37.7385], d:'Outdoor skating with Half Dome above, open Nov 13 – Mar 1. Weekday sessions at 12, 3:30 and 7 PM. Last season it was $17.50 plus $7 for skates; this season’s prices aren’t posted. It closes in rain or snow.', src:'https://www.travelyosemite.com/winter/curry-village-ice-skating-rink'},
 gallery: {n:'Ansel Adams Gallery', a:'valley', h:0.75, tags:['cozy','quirky'], open:[10,16], ll:[-119.5869,37.7486], d:'Prints, photo books and a warm room in Yosemite Village, open 10–4. Free. It also runs a free photo walk Tuesdays at 9 AM (register ahead).'},
 swinging: {n:'Swinging Bridge', a:'valley', h:0.5, tags:['views'], ll:[-119.6003,37.737], d:'A footbridge over the Merced, with Yosemite Falls reflected in the river on a still morning. Free.'},
 mariposa: {n:'Mariposa Grove of Giant Sequoias', a:'wawona', h:3.5, rank:1, tags:['walks','snow'], ll:[-119.6303,37.5066], d:'In winter the road is closed to cars and the shuttle stops, so you walk up from the Welcome Plaza: 4 mi round trip with about 500 ft of climb to the grove, plus about 2 mi more to the Grizzly Giant. Snowy, silent and nearly empty. Bring microspikes. Free with park entry.', src:'https://www.nps.gov/yose/planyourvisit/upload/Yosemite-Guide-52-1-508V4.pdf'},
 southgate: {n:'Late lunch at South Gate Brewing', a:'oakhurst', h:1, tags:['food'], open:[12,20.5], closed:[2], ll:[-119.6603,37.3331], d:'Burgers, fish tacos and house beer in Oakhurst (see Food). Listings disagree on its hours and it may close Tuesdays; Wednesday is fine.'},
 coveredbridge: {n:'Wawona Covered Bridge', a:'wawona', h:0.5, tags:['quirky','walks'], ll:[-119.6559,37.5386], d:'A 19th-century covered bridge over the South Fork of the Merced, by the old cabins of the Pioneer Yosemite History Center. Walk the grounds anytime. Free.'},
 badger: {n:'Badger Pass: snowshoe walk or tubing', a:'valley', h:3, tags:['snow'], ll:[-119.6635,37.6623], d:'Only if it has opened for the season, which wasn’t confirmed on Dec 17. The park guide lists guided snowshoe walks Mon/Tue at 9 AM and 1 PM (~$85) and tubing at 11 and 2. About 45 min from the Valley. Snow Phone: 209-372-1000.', src:'https://www.nps.gov/yose/planyourvisit/upload/Yosemite-Guide-52-1-508V4.pdf'},
 craneflat: {n:'Crane Flat snow play', a:'valley', h:1.5, tags:['snow'], ll:[-119.7973,37.7527], d:'Where the park sends you to sled (Badger Pass doesn’t allow it). Bring a sled and snow boots, and check there’s enough snow. About 30 min from the Valley on Big Oak Flat Rd; the pin is approximate.'}
},
// Restaurants. a place, type (see foodTypes), price 1-3, cost, book, hours, open [h, h], closed weekdays, ll, why, src.
FOOD: [
 {id:'degnans', n:'Degnan’s Kitchen', a:'valley', area:'Yosemite Village', type:'cafe', kind:'Peet’s coffee, sandwiches + a fireplace', price:1, cost:'$10–15', book:'Walk-in', hours:'7 AM–6 PM', open:[7,18], rating:'Yosemite Guide', ll:[-119.5855,37.748], why:'The warm, cheap breakfast or lunch stop, with a fireplace and WiFi.', src:'https://www.nps.gov/yose/planyourvisit/upload/Yosemite-Guide-52-1-508V4.pdf'},
 {id:'basecamp', n:'Base Camp Eatery', a:'valley', area:'Yosemite Valley Lodge', type:'cafe', kind:'Burgers, pasta + breakfast (food court)', price:1, cost:'$12–20', book:'Walk-in', hours:'7–10:30 AM, 11 AM–8 PM', open:[7,20], rating:'Yosemite Guide', ll:[-119.599,37.7432], why:'The quick, inexpensive dinner; take it back to camp or eat by the window.', src:'https://www.nps.gov/yose/planyourvisit/upload/Yosemite-Guide-52-1-508V4.pdf'},
 {id:'mountainroom', n:'Mountain Room', a:'valley', area:'Yosemite Valley Lodge', type:'dinner', kind:'Steaks + trout, facing Yosemite Falls', price:3, cost:'$40–70', book:'OpenTable', hours:'5–9 PM', open:[17,21], rating:'Yosemite Guide', ll:[-119.599,37.7437], why:'The splurge dinner. Or just have a drink in its lounge, which has a fireplace.', src:'https://www.nps.gov/yose/planyourvisit/upload/Yosemite-Guide-52-1-508V4.pdf'},
 {id:'ahwahneebar', n:'The Ahwahnee Bar', a:'valley', area:'The Ahwahnee hotel', type:'bar', kind:'Cocktails + appetizers', price:2, cost:'$20–40', book:'Walk-in', hours:'11:30 AM–10 PM', open:[11.5,22], rating:'Yosemite Guide', ll:[-119.5739,37.7463], why:'The grand old lodge for the price of a drink and a snack.', src:'https://www.nps.gov/yose/planyourvisit/upload/Yosemite-Guide-52-1-508V4.pdf'},
 {id:'seventents', n:'Seven Tents + Bar 1899', a:'valley', area:'Curry Village, by the rink', type:'dinner', kind:'Breakfast; pizza + dinner; a bar', price:2, cost:'$15–30', book:'Walk-in', hours:'Breakfast 7–10, dinner 5:30–8:30; bar 4–9', open:[7,21], rating:'Yosemite Guide', ll:[-119.5713,37.7371], why:'Steps from the tent cabins and the rink: pizza, then skate.', src:'https://www.nps.gov/yose/planyourvisit/upload/Yosemite-Guide-52-1-508V4.pdf'},
 {id:'southgate', n:'South Gate Brewing Co.', a:'oakhurst', area:'Oakhurst, on CA-41', type:'bar', kind:'Burgers, fish tacos + house beer', price:2, cost:'$15–30', book:'Walk-in', hours:'About 12–8:30 PM; listings conflict, may close Tue', open:[12,20.5], closed:[2], rating:'Yosemite This Year', ll:[-119.6603,37.3331], why:'A local brewpub for a late lunch before the last hour home.', src:'https://www.yosemitethisyear.com/account/south-gate-brewing-company'}
],
// Book-by checklist. stays:1 stands for each night's lodging, ticked off in Overview. k shows an item only when that stop is on the plan.
BOOK: [
 {id:'stays', stays:1, k:'cvcheckin', when:'Today', what:'A Curry Village heated tent cabin for Mon + Tue nights at travelyosemite.com (Curry Village is open Dec 11 – Jan 3). It’s been about $140 a night, but this season’s price and availability weren’t visible online. If it’s full: Yosemite Bug in Midpines (cabins from ~$65; its tent cabins aren’t heated), about an hour from the Valley on CA-140.'},
 {id:'stays-camp', stays:1, k:'upcamp', when:'Today', what:'Upper Pines for Tue night on recreation.gov ($36). On Dec 17 it had 7 sites open for Tue (including 008, 016, 029 and 044) and none for Mon. Wawona on Mon is first-come, so there’s nothing to book; just arrive by late morning. If it’s too cold, a Curry Village tent cabin (~$140) is the fallback.'},
 {id:'warm', k:'wwcamp', when:'Before you leave', what:'Pack for 13–16°F, about 15° colder than your 30°F bags: a blanket or second bag each, dry base layers and a hat to bed, a hot water bottle in the bag, and a closed-cell pad under each air pad.'},
 {id:'chains', when:'Before you leave', what:'Put chains in the car, plus microspikes for icy paths. Check CA-41 on quickmap.dot.ca.gov Sunday night.'},
 {id:'firewood', k:'wwcamp', when:'On the way', what:'Buy firewood in Oakhurst (within 50 miles of camp) or at the Village Store or Curry Village store. Gathering wood isn’t allowed in the Valley.'},
 {id:'pass', when:'Before you leave', what:'Keep the entry receipt from your Sat Dec 19 Camp 4 trip: $35 per car, good through Fri Dec 25.'},
 {id:'maps', when:'Before you leave', what:'Download offline maps and the NPS app’s offline content; signal is patchy outside the Valley.'}
],
// The default plan: [place you sleep, [stop ids], start hour].
DEF: [
 ['valley',['tunnelview','bridalveil','loweryf','gallery','sentinel','cvcheckin'],9],
 ['valley',['cooks','degnans','mirror','ahwahnee','valleyview','rink'],7],
 ['fresno',['swinging','mariposa','southgate'],8.5]
],
// Versions, opened with ?v=<id> (the first is the default). Each has its own lodging prices.
VERSIONS: [
 {id:'cabin', name:'Heated tent cabin', budget:{rate:{valley:70}}},
 {id:'camp', name:'Tent camping',
  intro:'The same trip in your own tent: a first-come site at Wawona by the giant sequoias, then a reserved site at Upper Pines in the Valley. Nights are forecast at 13–16°F, well below your 30°F bags, so pack extra blankets, or switch to the tent-cabin version if it looks too cold.',
  budget:{rate:{wawona:14, valley:18}},
  HUB:{valley:{stay:'Upper Pines Campground, Tue ($36; reserve on Recreation.gov)'}},
  DEF: [
  ['wawona',['wwcamp','mariposa','coveredbridge'],8.5],
  ['valley',['tunnelview','bridalveil','valleyview','loweryf','upcamp','ahwahnee','sentinel','rink'],8.5],
  ['fresno',['cooks','degnans','mirror','uppack','southgate'],7]
  ]}
]
};
