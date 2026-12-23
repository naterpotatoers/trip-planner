// Yosemite Camp 4: one night at the Valley's walk-in climbers' campground, from Fresno, with friends. For any
// weekend: change the dates on Overview (the default is a winter one, when sites are first-come). Researched Dec 2026
// (NPS Camp 4, campground and Yosemite Falls Trail pages). Weather is live on Overview. See the README for the fields.
window.TRIP = {
id: 'yosemite-camp4',
title: 'Yosemite Camp 4',
intro: 'One night at Camp 4, the walk-in campground where Yosemite climbing grew up. Hike to Columbia Rock straight from camp, watch the boulderers, cook over the fire, then Tunnel View on the way home.',
startDate: [2027,1,9],
tz: 'America/Los_Angeles',          // for sunrise and sunset stops
start: 'fresno',
airports: ['fresno'],               // home: the last night is back in your own bed
drive: true,
party: 4,
rooms: 'one shared walk-in site',
currency: {sym:'$', perUsd:1, perKm:0.03, round:1},   // perKm: gas per person per km, one car split four ways
tags: [['walks','Hikes & walks'], ['views','Views & sunsets'], ['climb','Climbing'], ['food','Food & drink'], ['camp','Camp']],
foodTypes: [['cafe','Cafés & quick bites'], ['bar','Brewpubs']],
// Must-knows, shown on Overview under the weather (which comes from Open-Meteo, with sunrise and sunset).
know: [
 ['Getting a site:', 'in winter (about December to mid-April) it’s first-come: register at the campground, $10 each a night, and get there by morning on weekends and holidays, when it fills. The rest of the year, reserve on Recreation.gov one week ahead. Each site takes 6 people, so a smaller group shares with strangers. Tents only; no sleeping in the car.'],
 ['Chains:', 'in winter carry them even with AWD; CA-41 near Fish Camp gets chain controls. Check quickmap.dot.ca.gov the night before, or call park roads at 209-372-0200 (press 1, then 1).'],
 ['Bears:', 'all food and anything with a scent goes in the camp’s bear lockers, never in the car.'],
 ['Storms:', 'the park closes Camp 4 at short notice when the forecast calls for winds over 30 mph or more than a foot of snow in a day.']
],
tipsTitle: 'Before you go',
tips: [
 ['Camp:', 'park in the lot on Northside Drive and carry your gear in. Fires go in the site’s ring only (May–September, 5–10 PM). Showers are at Curry Village, for a fee.'],
 ['Gas:', 'fill up in Oakhurst; there’s none in the Valley.']
],
foodTips: [
 'Dinner is over the fire, with a camp stove as the backup. If it pours, Base Camp Eatery is a 5-minute walk from camp.'
],
budget: {food:[[25,'Lean'],[35,'Normal'],[50,'Treat']], foodDefault:35, local:4, misc:10, defaultRate:10, rate:{valley:10}, flights:[],
 note:'Gas assumes about 28 mpg at about $4.75 a gallon, split four ways. Park fees cover the park pass (see Book by), split four ways. Extras cover firewood and showers.'},
// Places. ll [lon, lat]. Optional: sn short name, why, eats, stay (what to book).
HUB: {
 fresno: {n:'Fresno (home)', sn:'Fresno', ll:[-119.7871,36.7378]},
 oakhurst: {n:'Oakhurst', ll:[-119.6572,37.3332], why:'The gateway town on CA-41: the last gas, firewood and a brewpub.'},
 valley: {n:'Yosemite Valley', ll:[-119.6016,37.7423], stay:'Camp 4, a walk-in site', why:'Granite walls on every side, and Camp 4 under Yosemite Falls, the climbers’ camp of the 1950s and ’60s.', eats:'Base Camp Eatery at Yosemite Valley Lodge, next to camp, and Degnan’s in the Village'}
},
// Drives between places, 'a|b' (works both ways). t hours, m mode, fare = gas per person ($), how steps.
LEG: {
 'fresno|valley': {t:2.5, m:'Drive', fare:4, how:['CA-41 north through Oakhurst and Fish Camp, in the South Entrance and down Wawona Rd to the Valley (about 94 mi). Camp 4 is on Northside Dr, just west of Yosemite Valley Lodge.']},
 'fresno|oakhurst': {t:1, m:'Drive', fare:2, how:['CA-41 north (about 47 mi).']},
 'valley|oakhurst': {t:1.5, m:'Drive', fare:3, how:['Wawona Rd and CA-41 south, out the South Entrance (about 67 mi).']}
},
// Stops and ideas. n, a (place), h hours, d note, ll [lon, lat], tags, rank (1 must-see, 2 great), open, after, at (fixed start), fee ($ per person), closed (weekdays, 0=Sun), src.
CAT: {
 c4claim: {sys:1, n:'Claim a site at Camp 4', a:'valley', h:0.5, ll:[-119.6016,37.7423], src:'https://www.nps.gov/yose/planyourvisit/camp4.htm'},
 columbia: {n:'Columbia Rock', a:'valley', h:2.5, rank:1, tags:['walks','views'], ll:[-119.6028,37.7466], d:'The Upper Yosemite Fall Trail starts beside camp: 2 mi round trip and 1,000 ft of switchbacks to an overlook of the Valley and Half Dome. The lower trail gets the winter sun, so it’s often clear when others are icy; past Columbia Rock it stays icy all winter, so turn around there.', src:'https://www.nps.gov/yose/planyourvisit/yosemitefallstrail.htm'},
 basecamp: {n:'Lunch at Base Camp Eatery', a:'valley', h:0.75, tags:['food'], food:'basecamp'},
 boulder: {n:'Columbia Boulder', a:'valley', h:0.5, tags:['climb'], ll:[-119.6036,37.7417], d:'Camp 4 is on the National Register of Historic Places for its part in the rise of rock climbing. Look for the chalk lightning bolt of Midnight Lightning, the Valley’s famous boulder problem, and watch people try it.'},
 loweryf: {n:'Lower Yosemite Fall loop', a:'valley', h:1, tags:['walks'], ll:[-119.5936,37.7457], d:'An easy 1-mile loop to the foot of the falls; in a cold snap an ice cone builds at the base. Free.'},
 sentinel: {n:'Sentinel Bridge at sunset', a:'valley', h:0.5, rank:1, tags:['views'], sun:-0.6, ll:[-119.5897,37.7434], d:'Half Dome turning pink above the Merced. Be there half an hour before sunset.'},
 campdinner: {n:'Dinner + s’mores by the fire', a:'valley', h:1, rank:1, tags:['camp','food'], after:18, ll:[-119.6016,37.7423], d:'Cook on a grill grate over the ring, then s’mores.'},
 cooks: {n:'Cook’s Meadow at sunrise', a:'valley', h:1, rank:2, tags:['walks','views'], rise:-0.1, ll:[-119.5906,37.745], d:'A flat 1-mile loop on boardwalks, with Half Dome one way and Yosemite Falls the other, and almost nobody around.'},
 degnans: {n:'Breakfast at Degnan’s Kitchen', a:'valley', h:0.75, tags:['food'], food:'degnans'},
 c4pack: {sys:1, n:'Pack up camp', a:'valley', h:0.75, ll:[-119.6016,37.7423]},
 tunnelview: {n:'Tunnel View', a:'valley', h:0.5, rank:1, tags:['views'], ll:[-119.6769,37.7156], d:'The classic view of El Capitan, Half Dome and Bridalveil Fall, where Wawona Rd comes out of the tunnel. Free; big lot.'},
 elcap: {n:'El Capitan Meadow', a:'valley', h:0.5, tags:['views','climb'], ll:[-119.6307,37.7238], d:'Lie in the meadow under the 3,000-ft wall and look for climbers with binoculars; after dark, the headlamps of parties sleeping on the wall.'},
 southgate: {n:'Late lunch at South Gate Brewing', a:'oakhurst', h:1, tags:['food'], food:'southgate'}
},
// Restaurants. a place, type (see foodTypes), price 1-3, cost, book, hours, open [h, h], closed weekdays, ll, why, src.
FOOD: [
 {id:'basecamp', n:'Base Camp Eatery', a:'valley', area:'Yosemite Valley Lodge', type:'cafe', kind:'Burgers, pasta + breakfast (food court)', price:1, cost:'$12–20', book:'Walk-in', hours:'7–10:30 AM, 11 AM–8 PM', open:[7,20], rating:'Yosemite Guide', ll:[-119.599,37.7432], why:'The quick, cheap meal next to camp.', src:'https://www.nps.gov/yose/planyourvisit/upload/Yosemite-Guide-52-1-508V4.pdf'},
 {id:'degnans', n:'Degnan’s Kitchen', a:'valley', area:'Yosemite Village', type:'cafe', kind:'Peet’s coffee, sandwiches + a fireplace', price:1, cost:'$10–15', book:'Walk-in', hours:'7 AM–6 PM', open:[7,18], rating:'Yosemite Guide', ll:[-119.5855,37.748], why:'The warm, cheap breakfast stop, with WiFi.', src:'https://www.nps.gov/yose/planyourvisit/upload/Yosemite-Guide-52-1-508V4.pdf'},
 {id:'southgate', n:'South Gate Brewing Co.', a:'oakhurst', area:'Oakhurst, on CA-41', type:'bar', kind:'Burgers, fish tacos + house beer', price:2, cost:'$15–30', book:'Walk-in', hours:'About 12–8:30 PM; listings conflict, may close Tue', open:[12,20.5], closed:[2], rating:'Yosemite This Year', ll:[-119.6603,37.3331], why:'A local brewpub for a late lunch before the last hour home.', src:'https://www.yosemitethisyear.com/account/south-gate-brewing-company'}
],
// Book-by checklist. stays:1 stands for the campsite, ticked off in Overview. k shows an item only when that stop is on the plan.
BOOK: [
 {id:'stays', stays:1, when:'A week out, or on arrival in winter', what:'A Camp 4 site; how to get one is on Overview.'},
 {id:'pass', when:'At the gate', what:'Pay the $35 park entry at the South Entrance. One fee covers the car and everyone in it for 7 days. Cards only, no cash.'},
 {id:'gear', when:'Night before', what:'Pack the camping gear. Each person: sleeping bag, pad, headlamp, warm layers and microspikes for the trail. To share: a grill grate, a lighter and a camp stove.'},
 {id:'firewood', k:'campdinner', when:'On the way', what:'Buy firewood in Oakhurst or at the Village Store. Gathering wood isn’t allowed in the Valley.'}
],
// The default plan: [place you sleep, [stop ids], start hour].
DEF: [
 ['valley',['c4claim','columbia','basecamp','boulder','loweryf','sentinel','campdinner'],6.5],
 ['fresno',['cooks','degnans','c4pack','tunnelview'],7]
]
};
