// STARTER TRIP: a 4-night Seoul trip built from the Seoul part of japan-2027.
// Copy this file to start a new trip:  cp data/seoul-starter.js data/my-trip.js
// then change id below, add 'my-trip' to data/trips.js, and run:  npm run map -- my-trip
//
// Keys are short ids you make up (e.g. 'gyeongbok'). Stops point at hubs with a:, legs join hubs.
window.TRIP = {
id: 'seoul-starter',                 // must match the file name
title: 'Seoul',
intro: 'A starter trip. Edit data/seoul-starter.js, or tap Edit plan to move, add or remove stops.',
startDate: [2027, 10, 1],            // year, month (1-12), day of Day 1
start: 'seoul',                      // hub where Day 1 begins (where you land)
airports: ['icn'],                   // hubs that mean "flying home" (no hotel night counted)
currency: { sym: '₩', perUsd: 1400, perKm: 150 },  // perKm: rough fare/km used when FARE has no entry
map: { lon0: 126.3, lon1: 127.3, lat0: 37.25, lat1: 37.75, k: 450,   // overview box; k = zoom
       cityMaps: {} },               // optional [lon0,lat0,lon1,lat1] per hub; otherwise auto-fit
tipsTitle: 'Getting around',
tips: [["Seoul:","buy a WOWPASS or T-money card at Incheon for subways and buses, and use Naver Map or KakaoMap; Google Maps walking directions are weak in Korea."]],
budget: {
  food: [[30000,'Lean'],[50000,'Normal'],[80000,'Treat']], foodDefault: 50000,
  local: 8000, misc: 200, defaultRate: 70,   // local transit per day (local currency); misc in $
  rate: { seoul: 70 },                        // hotel $ per person per night, by hub
  flights: [
    { id: 'out',  label: 'SFO → Seoul (ICN), one-way', usd: 550 },
    { id: 'home', label: 'Seoul (ICN) → SFO, one-way', usd: 500 }
  ],
  note: 'Seoul is cheap to get around: subway rides are about ₩1,500.'
},
// Hubs = towns/cities you sleep in or visit. ll: [lon, lat]. lb: label offset [dx, dy, anchor].
// Optional: hide:1 (don't draw), ml: map label, sn: short name.
HUB: {
 seoul: {n:'Seoul',ll:[126.98,37.56],lb:[10,-8,'start']},
 icn: {n:'Incheon Airport',ll:[126.45,37.46],lb:[0,16,'middle'],ml:'ICN'}
},
// Travel between hubs, 'a|b' (either direction). t: hours, m: mode, y: price text, how: steps.
// Optional warn: shown when the plan uses this leg.
LEG: {
 'seoul|icn': {"t":1.3,"m":"Train","y":"","how":["AREX express from Seoul Station to Incheon Airport, ~45–60 min.","Arrive 3 hrs before an international flight."]}
},
// Every stop and idea. n name, a hub, h hours, g tags (classic/anime/tech/new), d note.
// Optional closed: [weekday numbers 0=Sun] it's shut. sys:1 marks arrive/fly-home stops.
CAT: {
 arrive: {"sys":1,"n":"Land at Incheon + get to the hotel","a":"seoul","h":2,"g":[],"d":"AREX train to Seoul Station (~45–60 min). Buy a WOWPASS or T-money card at the airport."},
 myeongdong: {"n":"Myeongdong street food night","a":"seoul","h":2,"g":["new"],"d":"Stall after stall of tteokbokki, egg bread and skewers, plus Korean skincare shops."},
 gyeongbok: {"n":"Gyeongbokgung Palace","a":"seoul","h":2,"g":["new"],"d":"The main royal palace; rent a hanbok nearby and you get in free. Closed Tuesdays.","closed":[2]},
 bukchon: {"n":"Bukchon Hanok Village","a":"seoul","h":1.5,"g":["new"],"d":"Hillside lanes of traditional wooden houses between the palaces; people live here, so keep it quiet."},
 gwangjang: {"n":"Gwangjang Market","a":"seoul","h":1.5,"g":["new"],"d":"Seoul’s best food market: mung bean pancakes, knife-cut noodles, raw beef yukhoe."},
 hongdae: {"n":"Hongdae nightlife + karaoke","a":"seoul","h":2.5,"g":["new"],"d":"University district with buskers, bars, arcades and noraebang (karaoke) rooms."},
 coex: {"n":"COEX Starfield Library + Gangnam","a":"seoul","h":1.5,"g":["new"],"d":"The two-story wall of books inside COEX Mall."},
 lottetower: {"n":"Lotte World Tower Seoul Sky","a":"seoul","h":1.5,"g":["tech","new"],"d":"555 m tower with a glass-floor observatory."},
 kbbq: {"n":"Korean BBQ dinner","a":"seoul","h":2,"g":["new"],"d":"Grill-it-yourself pork belly and beef with endless side dishes; perfect for four."},
 lolpark: {"n":"LoL Park esports arena","a":"seoul","h":2.5,"g":["anime","tech","new"],"d":"Watch a live League of Legends pro match downtown. Check the match schedule; tickets go fast."},
 pcbang: {"n":"PC bang gaming session","a":"seoul","h":1.5,"g":["anime","new"],"d":"24-hour gaming cafés with top-spec rigs and food delivered to your seat."},
 nseoul: {"n":"N Seoul Tower at night","a":"seoul","h":1.5,"g":["new"],"d":"Cable car up Namsan for the city-lights view."},
 yongsan: {"n":"Yongsan Electronics Market","a":"seoul","h":1.5,"g":["tech","new"],"d":"Seoul’s old electronics bazaar: parts, gadgets, retro games."},
 hyundai: {"n":"Hyundai Motorstudio Seoul","a":"seoul","h":1,"g":["tech","new"],"d":"Hyundai/Genesis showroom-gallery in Gangnam; a counterpoint to your Toyota day."},
 dmz: {"n":"DMZ day tour","a":"seoul","h":8,"g":["new"],"d":"Full-day tour to the North Korean border and an infiltration tunnel. Book a tour ahead; bring your passport."},
 chimaek: {"n":"Chimaek: fried chicken + beer","a":"seoul","h":1.5,"g":["new"],"d":"Korea’s favorite late-night meal."},
 flyhome: {"sys":1,"n":"Fly home from Incheon","a":"icn","h":3,"g":[],"d":"Check-in and security; arrive 3 hrs early."}
},
LL: {"myeongdong":[126.985,37.561],"gyeongbok":[126.977,37.58],"bukchon":[126.985,37.582],"gwangjang":[126.999,37.57],"hongdae":[126.924,37.556],"coex":[127.059,37.51],"lottetower":[127.103,37.513],"kbbq":[126.951,37.545],"lolpark":[126.982,37.571],"pcbang":[126.925,37.557],"nseoul":[126.988,37.551],"yongsan":[126.963,37.531],"hyundai":[127.033,37.522],"chimaek":[126.923,37.555]},                         // stop locations for the city walking maps
LM: {"seoul":[["Seoul Sta",126.972,37.555],["Hongik Univ Sta",126.924,37.557],["Samseong Sta",127.063,37.509]]},                    // stations/landmarks per hub: [name, lon, lat]
FLL: {"Korean BBQ (samgyeopsal)":[126.951,37.545],"Bindaetteok":[126.999,37.57],"Kalguksu":[126.9995,37.5703],"Tteokbokki":[126.985,37.5605],"Chimaek":[126.923,37.555],"Hotteok":[126.986,37.562]},  // food spot locations, by dish name
FARE: {'seoul|icn': 11000},                      // fares between hubs, local currency
FEE: {gyeongbok:3000,lottetower:31000,nseoul:21000,dmz:80000,lolpark:13000},  // entry fees, local currency
RANK: {"myeongdong":2,"gyeongbok":1,"bukchon":2,"gwangjang":1,"hongdae":2,"coex":3,"lottetower":3,"kbbq":2,"lolpark":2,"dmz":2},                     // 1 must-see, 2 great, 3 optional
REP: {},                                          // stops you've done before (not highlighted as new)
SHR: {},                                          // stops that are shrines/temples
TH: {"myeongdong":[12,23],"gyeongbok":[9,18],"bukchon":[10,17],"gwangjang":[9,23],"coex":[10.5,22],"lottetower":[10,22],"lolpark":[12,22],"nseoul":[10,23],"yongsan":[10,19],"hyundai":[10,20]},                         // opening hours [open, close], 24h decimals
NB: {"myeongdong":17,"hongdae":18,"kbbq":18,"nseoul":18.5,"chimaek":20},                         // "not before" hour (e.g. night views)
AT: {},                                           // fixed start times (events), 24h decimals
CITY: { seoul: ["Korea’s capital: palaces beside skyscrapers, esports, and food until 2 AM.","Korean skincare from Olive Young, K-pop and esports merch, and photos in a rented hanbok.","A quick first look at Korea.","Gwangjang Market’s mung bean pancakes and knife-cut noodles, featured on Netflix’s Street Food: Asia."] },  // [why go, only here, why on this trip, famous eats]
DEADL: [ ['2 months out','Book hotels; check K-ETA / e-Arrival Card rules for your dates.',null] ],  // [when, what, stop id or null]
// The default plan: [hub you sleep in, [stop ids], start hour]
DEF: [
 ['seoul',['arrive','myeongdong'],14],
 ['seoul',['gyeongbok','bukchon','gwangjang','nseoul'],9],
 ['seoul',['coex','lottetower','kbbq'],10],
 ['seoul',['yongsan','lolpark','hongdae'],10],
 ['icn',['flyhome'],8]
],
// [dish, hub or 'any', what it is, where to get it]
FOODS: [["Korean BBQ (samgyeopsal)","seoul","Thick pork belly grilled at the table, wrapped in lettuce with garlic and ssamjang.","Mapo and Hongdae have whole streets of BBQ spots."],["Bindaetteok","seoul","Crispy mung bean pancakes, fried in front of you.","Gwangjang Market."],["Kalguksu","seoul","Knife-cut noodles in a light broth.","Gwangjang Market, the stall from Street Food: Asia."],["Tteokbokki","seoul","Chewy rice cakes in sweet-spicy red sauce.","Myeongdong street stalls."],["Chimaek","seoul","Korean fried chicken and beer, the classic night out.","Hongdae."],["Hotteok","seoul","Sweet pancake filled with brown sugar and nuts.","Myeongdong or Insadong stalls."]]
};
