// Trip planner app. Generic: everything trip-specific lives in data/<trip>.js (window.TRIP).
(()=>{
const T0=window.TRIP;if(!T0){document.body.insertAdjacentHTML('afterbegin','<p style="padding:20px">No trip data loaded. Check data/trips.js.</p>');return}
const TRIP=T0;
const {HUB,LEG,CAT,LL,LM,FLL,FARE,FEE,RANK,REP,SHR,TH,NB,AT,CITY,DEADL,DEF,FOODS}=TRIP;
const GEO=window.TRIP_GEO||{},COAST={poly:GEO.coast||{}};
const TB=TRIP.budget,CUR=TRIP.currency.sym;
const AIR=new Set(TRIP.airports||[]);
const SYS=k=>!!(CAT[k]&&CAT[k].sys);
const sn=k=>HUB[k]?(HUB[k].sn||HUB[k].n):k;
// overview map projection, from TRIP.map
const M=TRIP.map,K=M.k||100,L0=M.lon0,T=M.lat1,C=Math.cos((M.lat0+M.lat1)/2*Math.PI/180);
const MW=Math.round((M.lon1-M.lon0)*K*C),MH=Math.round((M.lat1-M.lat0)*K);
const P=([lon,lat])=>[Math.min(MW-14,Math.max(14,(lon-L0)*K*C)),Math.min(MH-14,Math.max(14,(T-lat)*K))];
{const svg=document.getElementById('map');svg.setAttribute('viewBox','0 0 '+MW+' '+MH);document.getElementById('land').setAttribute('d',GEO.land||'');}
const D0=new Date(TRIP.startDate[0],TRIP.startDate[1]-1,TRIP.startDate[2]);
document.title=TRIP.title+' trip planner';
document.getElementById('intro').textContent=TRIP.intro||'';
document.getElementById('tipsh').textContent=TRIP.tipsTitle||'Logistics';
document.getElementById('tips').innerHTML=(TRIP.tips||[]).map(([h,t])=>'<p><b>'+String(h).replace(/[&<>]/g,'')+'</b> '+String(t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))+'</p>').join('');
const TAGN={classic:'first-timer classic',anime:'anime/games',tech:'engineering',new:''};
const RK=['','Must-see','Great','Optional'];
const slot=h=>h<11?'Morning':h<14?'Midday':h<17.5?'Afternoon':'Evening';
const ft=h=>{const m=Math.round(h*60),H=Math.floor(m/60)%24,M=m%60;return (H%12||12)+':'+String(M).padStart(2,'0')+(H<12?' AM':' PM')};
const STO=v=>{let o='';for(let h=5;h<=20;h+=.5)o+='<option value="'+h+'"'+(h===v?' selected':'')+'>'+ft(h)+'</option>';return o};
const fare=(a,b)=>FARE[a+'|'+b]??FARE[b+'|'+a]??(()=>{const [x1,y1]=HUB[a].ll,[x2,y2]=HUB[b].ll;return Math.round(Math.hypot((x2-x1)*91,(y2-y1)*111)*1.3*(TRIP.currency.perKm||25)/100)*100})();
const range=()=>{const a=dt(0),b=dt(S.days.length-1),o={month:'long',day:'numeric'};return a.toLocaleDateString('en-US',o)+'–'+(a.getMonth()===b.getMonth()?b.getDate():b.toLocaleDateString('en-US',o))};
let uid=0;
const mk=k=>({id:'s'+(++uid),k,n:CAT[k].n,a:CAT[k].a,h:CAT[k].h});
const fresh=()=>({days:DEF.map(([s,ks,st])=>({sleep:s,st,stops:ks.map(mk)}))});
const KEY='trip-planner:'+TRIP.id+':v1';
let S,hist=[],sel=-1;
try{const r=JSON.parse(localStorage.getItem(KEY));if(r&&r.days){S=r;uid=Math.max(0,...S.days.flatMap(d=>d.stops.map(s=>+s.id.slice(1)||0)))}}catch(e){}
if(!S)S=fresh();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const push=()=>{hist.push(JSON.stringify(S));if(hist.length>40)hist.shift()};
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dt=i=>new Date(D0.getFullYear(),D0.getMonth(),D0.getDate()+i);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const fmt=d=>d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
const hn=a=>HUB[a]?HUB[a].n:a;
const fh=h=>{const m=Math.round(h*60);const H=Math.floor(m/60),M=m%60;return H?(H+'h'+(M?String(M).padStart(2,'0'):'')):M+'m'};
function leg(a,b){
 const L=LEG[a+'|'+b]||LEG[b+'|'+a];
 if(L)return L;
 const [x1,y1]=HUB[a].ll,[x2,y2]=HUB[b].ll;
 const km=Math.hypot((x2-x1)*91,(y2-y1)*111)*1.3;
 return {t:Math.round((km/140+.6)*4)/4,m:'Train',y:'',est:1,how:['No direct route stored for this pair; this is a rough estimate from distance. Check Google Maps or Navitime.']};
}
const inCat=k=>S.days.some(d=>d.stops.some(s=>s.k===k));
function dayInfo(i){
 const d=S.days[i];let cur=i?S.days[i-1].sleep:TRIP.start;
 const legs=[],tm=[],w=[];let tr=0,act=0;const t0=d.st??8.5;let t=t0;
 const date=dt(i),ds=iso(date),dow=date.getDay();
 d.stops.forEach((s,j)=>{act+=s.h;
  if(s.a!==cur){const L=leg(cur,s.a);legs.push({at:j,from:cur,to:s.a,L,dep:t});tr+=L.t;t+=L.t;cur=s.a}
  else{const x=j?0.35:0.25;tr+=x;t+=x}
  const H=TH[s.k]||[];
  if(NB[s.k]!=null&&t<NB[s.k])t=NB[s.k];
  if(H[0]!=null&&t<H[0])t=H[0];
  if(AT[s.k]!=null){if(t>AT[s.k]+.1)w.push(['bad','You\u2019d reach '+s.n+' at '+ft(t)+', after its '+ft(AT[s.k])+' start.']);else t=AT[s.k]}
  const st=t,en=t+s.h;tm.push([st,en]);
  if(H[1]!=null){if(st>=H[1])w.push(['bad',s.n+' closes around '+ft(H[1])+' but you\u2019d get there at '+ft(st)+'. Move it earlier.']);else if(en>H[1]+.05)w.push(['',s.n+' closes around '+ft(H[1])+', so you\u2019d only get '+fh(H[1]-st)+' there.'])}
  t=en;
 });
 if(d.sleep!==cur){const L=leg(cur,d.sleep);legs.push({at:d.stops.length,from:cur,to:d.sleep,L,dep:t});tr+=L.t;t+=L.t}
 d.stops.forEach(s=>{const c=CAT[s.k];if(!c)return;
  if(c.fix&&!c.fix.includes(ds))w.push(['bad',s.n+' only happens on '+c.fix.map(x=>fmt(new Date(+x.slice(0,4),+x.slice(5,7)-1,+x.slice(8)))).join(' or ')+'.']);
  if(c.closed&&c.closed.includes(dow))w.push(['bad',s.n+' is closed on '+date.toLocaleDateString('en-US',{weekday:'long'})+'s.']);
 });
 if(legs.some(l=>l.L.m==='Bus'))w.push(['','Includes a bus leg: a reserved long-distance coach. Open the leg below for step-by-step details.']);
 if(legs.some(l=>l.L.est))w.push(['','One leg is a rough estimate; check it in a route app.']);
 legs.forEach(l=>{if(l.L.warn)w.push(['',l.L.warn])});
 const tot=act+tr;
 if(tot>11.5)w.push(['bad','About '+fh(tot)+' of activity plus travel. This day is rushed; move something to a lighter day.']);
 if(t>23)w.push(['','You\u2019d finish around '+ft(t)+'. That\u2019s a late night.']);
 return {legs,tr,act,tot,w,tm,t0,end:t};
}
function render(){
 const box=document.getElementById('days');
 const opts=(v)=>S.days.map((_,j)=>'<option value="'+j+'"'+(j===v?' selected':'')+'>'+fmt(dt(j))+'</option>').join('');
 const hubOpts=v=>Object.keys(HUB).map(k=>'<option value="'+k+'"'+(k===v?' selected':'')+'>'+(AIR.has(k)?'Flight home':esc(HUB[k].n))+'</option>').join('');
 const bk=Object.keys(CAT).filter(k=>!inCat(k)&&!SYS(k));const bankOpts='<option value="">Add from ideas…</option>'+[...new Set(bk.map(k=>CAT[k].a))].map(a=>'<optgroup label="'+esc(hn(a))+'">'+bk.filter(k=>CAT[k].a===a).map(k=>'<option value="'+k+'">'+esc(CAT[k].n)+'</option>').join('')+'</optgroup>').join('');
 box.innerHTML=S.days.map((d,i)=>{
  const I=dayInfo(i);const pa=Math.min(100,I.act/14*100),pt=Math.min(100-pa,I.tr/14*100);
  const lvl=I.tot>11.5?['Rushed','var(--bad)']:I.tot>9.5?['Full','var(--warn)']:['Comfortable','var(--ok)'];
  const legHtml=l=>'<details class="leg'+(l.L.m==='Bus'?' bus':'')+'"><summary><b>'+esc(l.L.m)+' '+fh(l.L.t)+'</b><span>leave '+ft(l.dep)+'</span><span>'+esc(hn(l.from))+' → '+esc(hn(l.to))+'</span>'+(l.L.y?'<span>'+esc(l.L.y)+'</span>':'')+(l.L.est?'<span class="est">estimate</span>':'')+'<span class="more">how</span></summary><ol>'+l.L.how.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></details>';
  let rows='';
  d.stops.forEach((s,j)=>{
   I.legs.filter(l=>l.at===j).forEach(l=>rows+=legHtml(l));
   const c=CAT[s.k]||{g:[],d:''};
   const nw=!REP[s.k]&&!SYS(s.k);rows+='<li class="s'+(nw?' nw':'')+'"><div class="nm"><span class="tm">'+((AT[s.k]!=null||SYS(s.k))?ft(I.tm[j][0])+' sharp':slot(I.tm[j][0]))+' · '+fh(s.h)+'</span>'+esc(s.n)+(CAT[s.k]&&!SYS(s.k)?'<span class="b b'+(RANK[s.k]||3)+'">'+RK[RANK[s.k]||3]+'</span>':'')+(nw?'<span class="b bn">New for you</span>':REP[s.k]?'<span class="b br">'+(REP[s.k]===1?'Repeat':'Likely repeat')+'</span>':'')+(SHR[s.k]?'<span class="b br">Shrine/temple</span>':'')+'<small>'+(c.d?esc(c.d):esc(hn(s.a)))+(SYS(s.k)?'':' · <a href="https://www.google.com/search?tbm=isch&q='+encodeURIComponent(s.n+' '+hn(s.a))+'" target="_blank" rel="noopener">photos</a>')+'</small></div><div class="ctl">'+
    '<select data-act="hrs" data-d="'+i+'" data-s="'+j+'" aria-label="Hours">'+HRS(s.h)+'</select>'+
    '<button data-act="up" data-d="'+i+'" data-s="'+j+'" aria-label="Move earlier" type="button">↑</button>'+
    '<button data-act="dn" data-d="'+i+'" data-s="'+j+'" aria-label="Move later" type="button">↓</button>'+
    '<select data-act="mv" data-d="'+i+'" data-s="'+j+'" aria-label="Move to day">'+opts(i)+'</select>'+
    '<button data-act="rm" data-d="'+i+'" data-s="'+j+'" aria-label="Remove" type="button">✕</button></div></li>';
  });
  I.legs.filter(l=>l.at===d.stops.length).forEach(l=>rows+=legHtml(l));
  return '<article class="day'+(i===sel?' sel':'')+'" id="day'+i+'"><div class="dh"><h3 data-act="sel" data-d="'+i+'">'+fmt(dt(i))+'<span>Day '+(i+1)+' ('+esc(place(i))+')</span></h3><label>'+(i?'Start':'Land')+' <select data-act="st" data-d="'+i+'">'+STO(d.st??8.5)+'</select></label><label>Sleep in <select data-act="sleep" data-d="'+i+'">'+hubOpts(d.sleep)+'</select></label></div>'+
   '<div class="dl2"><button type="button" data-gc="'+mainArea(i)+'">Map of '+esc(sn(mainArea(i)))+'</button>'+(gRoute(d.stops)?'<a href="'+gRoute(d.stops)+'" target="_blank" rel="noopener">Route in Google Maps</a>':'')+'</div><div class="load"><div class="tr"><div class="a" style="width:'+pa+'%"></div><div class="t" style="width:'+pt+'%"></div></div><b style="color:'+lvl[1]+'">'+lvl[0]+' · '+fh(I.tot)+'</b></div>'+
   '<div style="font-size:13px;color:var(--mute)">'+ft(I.t0)+' – '+ft(I.end)+' · '+fh(I.act)+' doing things · '+fh(I.tr)+' getting around</div>'+
   I.w.map(([c,t])=>'<p class="warn '+c+'">'+esc(t)+'</p>').join('')+
   '<ol class="st">'+rows+'</ol><div class="addrow"><select data-act="add" data-d="'+i+'" aria-label="Add a stop to this day">'+bankOpts+'</select>'+(i===S.days.length-1?'<button data-act="addday" type="button">+ Add a day</button>'+(S.days.length>1?'<button data-act="delday" type="button">Remove this day</button>':''):'')+'</div></article>';
 }).join('');
 renderSum();renderMap();renderBank();renderDead();renderBudgetInputs();renderCities();renderFood();save();
}
function mainArea(i){const c={};S.days[i].stops.forEach(s=>{if(!AIR.has(s.a))c[s.a]=(c[s.a]||0)+1});const k=Object.keys(c).sort((a,b)=>c[b]-c[a])[0];return k||(AIR.has(S.days[i].sleep)?(i?S.days[i-1].sleep:TRIP.start):S.days[i].sleep)}
function gRoute(st){const p=st.filter(x=>LL[x.k]).map(x=>LL[x.k][1]+','+LL[x.k][0]);return p.length>1?'https://www.google.com/maps/dir/'+p.join('/'):''}
function place(i){const d=S.days[i],from=i?S.days[i-1].sleep:TRIP.start;const nm=k=>AIR.has(k)?'flight home':sn(k);
 if(d.sleep!==from)return nm(from)+' → '+nm(d.sleep);
 const x=[...new Set(d.stops.map(s=>s.a).filter(a=>a!==from))];return nm(from)+(x.length?' + '+x.map(nm).join(', ')+' day trip':'')}
const HRS=v=>{let o='';for(let h=.5;h<=10;h+=.5)o+='<option value="'+h+'"'+(h===v?' selected':'')+'>'+fh(h)+'</option>';return o};
function renderSum(){
 const n={};S.days.forEach(d=>{if(!AIR.has(d.sleep))n[d.sleep]=(n[d.sleep]||0)+1});
 let tr=0,busy=0,bi=0;S.days.forEach((_,i)=>{const I=dayInfo(i);tr+=I.tr;if(I.tot>busy){busy=I.tot;bi=i}});
 document.getElementById('sum').innerHTML=Object.entries(n).map(([k,v])=>'<span><b>'+v+'</b>'+esc(hn(k))+'</span>').join('')+'<span><b>'+Math.round(tr)+'h</b>getting around</span><span><b>'+fh(busy)+'</b>busiest ('+fmt(dt(bi))+')</span>';
 document.querySelector('header h1').textContent=TRIP.title+', '+range();
}
function renderMap(){
 const g=document.getElementById('mapg');let h='',arr='';
 const seq=[];S.days.forEach(d=>{if(!seq.length||seq[seq.length-1]!==d.sleep)seq.push(d.sleep)});
 const nights={};S.days.forEach(d=>{if(!AIR.has(d.sleep))nights[d.sleep]=(nights[d.sleep]||0)+1});
 const used=new Set(seq);S.days.forEach(d=>d.stops.forEach(s=>used.add(s.a)));
 S.days.forEach((d,i)=>{const from=i?S.days[i-1].sleep:TRIP.start;const path=[from];d.stops.forEach(x=>{if(path[path.length-1]!==x.a)path.push(x.a)});if(path[path.length-1]!==d.sleep)path.push(d.sleep);if(path.length<2)return;
 const pts=path.map(k=>P(HUB[k].ll).join(',')).join(' ');const tr=d.sleep!==from;const dim=sel>=0&&i!==sel;
 if(tr){for(let q=1;q<path.length;q++){const [x1,y1]=P(HUB[path[q-1]].ll),[x2,y2]=P(HUB[path[q]].ll);if(Math.hypot(x2-x1,y2-y1)<16)continue;const ang=Math.atan2(y2-y1,x2-x1)*180/Math.PI;arr+='<path d="M-5,-4.5 L5,0 L-5,4.5 Z" transform="translate('+((x1+x2)/2).toFixed(1)+','+((y1+y2)/2).toFixed(1)+') rotate('+ang.toFixed(1)+')" fill="var(--red)" stroke="var(--land)" stroke-width="1" opacity="'+(dim?.35:1)+'"/>'}}
 h+='<polyline points="'+pts+'" fill="none" stroke="'+(tr?'var(--red)':'var(--ind)')+'" stroke-width="'+(tr?3:(i===sel?2.6:1.8))+'"'+(tr?'':' stroke-dasharray="4 3"')+' stroke-linejoin="round" stroke-linecap="round" opacity="'+(dim?.35:1)+'"/>'});
 h+=arr;
 const today=sel>=0?new Set([S.days[sel].sleep,...S.days[sel].stops.map(s=>s.a),sel?S.days[sel-1].sleep:TRIP.start]):null;
 for(const k in HUB){if(HUB[k].hide)continue;const [x,y]=P(HUB[k].ll);const u=used.has(k);const on=today&&today.has(k);
  h+='<g opacity="'+(u?1:.45)+'"><circle cx="'+x+'" cy="'+y+'" r="'+(nights[k]?7:on?5:3.5)+'" fill="'+(nights[k]?'var(--red)':on?'var(--ind)':'var(--card)')+'" stroke="'+(on?'var(--ink)':'var(--coast)')+'" stroke-width="'+(on?2:1)+'"/>'+
   (nights[k]?'<text x="'+x+'" y="'+(y+3.5)+'" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">'+nights[k]+'</text>':'')+
   (u?'<text x="'+(x+HUB[k].lb[0])+'" y="'+(y+HUB[k].lb[1])+'" text-anchor="'+HUB[k].lb[2]+'" font-size="'+(nights[k]?13:11)+'" font-weight="'+(nights[k]?700:500)+'" fill="var(--ink)" paint-order="stroke" stroke="var(--land)" stroke-width="3">'+esc(HUB[k].ml||HUB[k].n)+'</text>':'')+'</g>';
 }
 g.innerHTML=h;
}
const BDEF={fx:TRIP.currency.perUsd,food:TB.foodDefault,local:TB.local,misc:TB.misc,rate:{...TB.rate},fl:{}};
function nightsBy(){const n={};S.days.forEach(d=>{if(!AIR.has(d.sleep))n[d.sleep]=(n[d.sleep]||0)+1});return n}
function renderBudgetInputs(){
 if(!S.b)S.b=JSON.parse(JSON.stringify(BDEF));const b=S.b;const n=nightsBy();
 const row=(id,l,v,step)=>'<label for="'+id+'">'+l+'</label><input id="'+id+'" type="number" inputmode="decimal" min="0" step="'+(step||1)+'" value="'+v+'">';
 document.getElementById('bin').innerHTML='<h3>Flights</h3>'+TB.flights.map(f=>row('b-f-'+f.id,esc(f.label)+' ($)',(b.fl&&b.fl[f.id]!=null)?b.fl[f.id]:f.usd,10)).join('')+
  '<h3>Hotel per person per night ($)</h3>'+Object.keys(n).map(k=>row('b-r-'+k,esc(hn(k))+' × '+n[k]+' night'+(n[k]>1?'s':''),b.rate[k]??TB.defaultRate,5)).join('')+
  '<h3>Each day</h3><label for="b-food">Food per day</label><select id="b-food">'+TB.food.map(([v,t])=>'<option value="'+v+'"'+(+b.food===v?' selected':'')+'>'+t+' '+CUR+v.toLocaleString('en-US')+'</option>').join('')+'</select>'+
  row('b-local','Subways & buses ('+CUR+'/day)',b.local,100)+row('b-misc','Souvenirs & extras ($)',b.misc,25)+row('b-fx',CUR+' per $1',b.fx,1);
 calcBudget();
}
function calcBudget(){
 const b=S.b,n=nightsBy(),fx=+b.fx||TRIP.currency.perUsd,days=S.days.length;
 let rail=0;S.days.forEach((_,i)=>dayInfo(i).legs.forEach(l=>{rail+=fare(l.from,l.to)}));
 let fees=0;S.days.forEach(d=>d.stops.forEach(s=>fees+=FEE[s.k]||0));
 const hotel=Object.keys(n).reduce((t,k)=>t+n[k]*(+(b.rate[k]??TB.defaultRate)),0);
 const R=[['Flights',TB.flights.reduce((t,f)=>t+(+((b.fl&&b.fl[f.id]!=null)?b.fl[f.id]:f.usd)),0)],['Hotels',hotel],['Food',b.food*days/fx],['Trains & buses',rail/fx],['Local transit',b.local*days/fx],['Tickets & entry',fees/fx],['Souvenirs & extras',+b.misc]];
 const tot=R.reduce((t,r)=>t+r[1],0),mx=Math.max(...R.map(r=>r[1]));const $=v=>'$'+Math.round(v).toLocaleString('en-US');
 document.getElementById('btot').innerHTML=$(tot)+'<small>per person for '+days+' days · '+$(tot-R[0][1])+' once you land (~'+$((tot-R[0][1])/days)+'/day)</small>';
 document.getElementById('brows').innerHTML=R.map(([l,v])=>'<div class="r'+(v===mx?' hl':'')+'"><span>'+l+'</span><div class="tr"><div style="width:'+(v/mx*100).toFixed(1)+'%"></div></div><b>'+$(v)+'</b></div>').join('');
 document.getElementById('bnote').textContent='Individual train and bus tickets total about '+CUR+rail.toLocaleString('en-US')+'. '+(TB.note||'');
}
document.addEventListener('input',e=>{const t=e.target;if(!t.id||!t.id.startsWith('b-')||t.id==='b-food')return;const b=S.b;const v=+t.value;
 if(t.id.startsWith('b-f-')){b.fl=b.fl||{};b.fl[t.id.slice(4)]=v}else if(t.id.startsWith('b-r-'))b.rate[t.id.slice(4)]=v;else b[{'b-local':'local','b-misc':'misc','b-fx':'fx'}[t.id]]=v;
 calcBudget();save()});
document.addEventListener('change',e=>{if(e.target.id==='b-food'){S.b.food=+e.target.value;calcBudget();save()}});
let gcity='';
const km=(a,b)=>{const R=6371,toR=Math.PI/180,dLa=(b[1]-a[1])*toR,dLo=(b[0]-a[0])*toR;const x=Math.sin(dLa/2)**2+Math.cos(a[1]*toR)*Math.cos(b[1]*toR)*Math.sin(dLo/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
const walk=(a,b)=>{const d=km(a,b)*1.25,m=Math.round(d/4.8*60/5)*5||5;return [d,m]};
function renderCities(){
 const cities=[];S.days.forEach(d=>{[...d.stops.map(x=>x.a),d.sleep].forEach(a=>{if(!AIR.has(a)&&!cities.includes(a)&&(CITY[a]||LM[a]))cities.push(a)})});
 if(!cities.includes(gcity))gcity=cities[0];
 const nm=k=>sn(k);
 document.getElementById('gtabs').innerHTML=cities.map(c=>'<button type="button" data-gc="'+c+'" aria-pressed="'+(c===gcity)+'">'+esc(nm(c))+'</button>').join('');
 const plan=[];S.days.forEach((d,i)=>{const I=dayInfo(i);d.stops.forEach((x,j)=>{if(x.a===gcity&&LL[x.k])plan.push({k:x.k,n:x.n,ll:LL[x.k],day:i,t:I.tm[j][0]})})});
 const ideas=Object.keys(CAT).filter(k=>CAT[k].a===gcity&&!inCat(k)&&LL[k]);
 const foods=FOODS.filter(f=>f[1]===gcity&&FLL[f[0]]);
 const lms=LM[gcity]||[];
 const all=[...plan.map(p=>p.ll),...ideas.map(k=>LL[k]),...foods.map(f=>FLL[f[0]]),...lms.map(l=>[l[1],l[2]])];
 if(!all.length)all.push(HUB[gcity].ll);
 let x0=Math.min(...all.map(p=>p[0])),x1=Math.max(...all.map(p=>p[0])),y0=Math.min(...all.map(p=>p[1])),y1=Math.max(...all.map(p=>p[1]));
 const kx=Math.cos((y0+y1)/2*Math.PI/180);
 let w=Math.max((x1-x0)*kx,.012),h=Math.max(y1-y0,.012);const cx=(x0+x1)/2,cy=(y0+y1)/2;
 w*=1.25;h*=1.25;const W=640;let r=h/w;if(r<.55){h=w*.55}else if(r>.95){w=h/.95}
 const H=Math.round(W*h/w);x0=cx-w/2/kx;x1=cx+w/2/kx;y0=cy-h/2;y1=cy+h/2;
 const P=([lo,la])=>[((lo-x0)*kx/w*W).toFixed(1),((y1-la)/h*H).toFixed(1)];
 const svg=document.getElementById('gmap');svg.setAttribute('viewBox','0 0 '+W+' '+H);
 let g='';const cp=COAST.poly[gcity];
 if(cp){g+='<rect width="'+W+'" height="'+H+'" fill="var(--sea)"/>'+cp.map(r=>'<path d="M'+r.map(P).map(p=>p.join(' ')).join('L')+'Z" fill="var(--land)" stroke="var(--coast)" stroke-width="1"/>').join('')}
 else g+='<rect width="'+W+'" height="'+H+'" fill="var(--land)"/>';
 // grid every ~1km for scale feel
 const kmW=w*111;const step=[.5,1,2,5,10].find(s=>kmW/s<=8)||10;const px=W/kmW*step;
 for(let x=px;x<W;x+=px)g+='<line x1="'+x.toFixed(1)+'" y1="0" x2="'+x.toFixed(1)+'" y2="'+H+'" stroke="var(--line)" stroke-width=".6"/>';
 for(let y=px;y<H;y+=px)g+='<line x1="0" y1="'+y.toFixed(1)+'" x2="'+W+'" y2="'+y.toFixed(1)+'" stroke="var(--line)" stroke-width=".6"/>';
 // walking links per day (lines now, labels later)
 const byDay={};plan.forEach(p=>(byDay[p.day]=byDay[p.day]||[]).push(p));const wl=[];
 Object.values(byDay).forEach(ps=>{for(let q=1;q<ps.length;q++){const a=P(ps[q-1].ll),b=P(ps[q].ll);const [d,m]=walk(ps[q-1].ll,ps[q].ll);
  g+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="var(--ind)" stroke-width="2.5" stroke-dasharray="6 4"/>';
  wl.push([(+a[0]+ +b[0])/2,(+a[1]+ +b[1])/2,m<=45?m+' min walk':'train'])}});
 const boxes=[],hit=b=>b[0]<2||b[2]>W-2||b[1]<2||b[3]>H-2||boxes.some(o=>b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1]);
 const lab=(x,y,t,fs,wt,fill,cands)=>{const w=t.length*fs*.56;for(const [dx,dy,an] of cands){const lx=an==='start'?x+dx:an==='end'?x+dx-w:x+dx-w/2;const bb=[lx,y+dy-fs*.85,lx+w,y+dy+fs*.25];if(!hit(bb)){boxes.push(bb);return '<text x="'+(x+dx)+'" y="'+(y+dy)+'" text-anchor="'+an+'" font-size="'+fs+'" font-weight="'+wt+'" fill="'+fill+'" paint-order="stroke" stroke="var(--land)" stroke-width="4">'+esc(t)+'</text>'}}return ''};
 lms.forEach(l=>{const p=P([l[1],l[2]]);g+='<rect x="'+(p[0]-4)+'" y="'+(p[1]-4)+'" width="8" height="8" fill="var(--ink)"/>';boxes.push([p[0]-5,p[1]-5,+p[0]+5,+p[1]+5])});
 ideas.forEach(k=>{const p=P(LL[k]);g+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="var(--card)" stroke="var(--mute)" stroke-width="1.5"><title>'+esc(CAT[k].n)+' (idea)</title></circle>'});
 foods.forEach(f=>{const p=P(FLL[f[0]]);g+='<rect x="'+(p[0]-4.5)+'" y="'+(p[1]-4.5)+'" width="9" height="9" rx="2" fill="var(--warn)"><title>'+esc(f[0])+'</title></rect>'});
 plan.forEach(p=>{const c=P(p.ll);boxes.push([c[0]-11,c[1]-11,+c[0]+11,+c[1]+11]);g+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="10" fill="var(--red)" stroke="var(--card)" stroke-width="2"><title>'+esc(p.n)+'</title></circle><text x="'+c[0]+'" y="'+(+c[1]+4)+'" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">'+(p.day+1)+'</text>'});
 const C=[[14,4,'start'],[-14,4,'end'],[0,-15,'middle'],[0,24,'middle'],[14,-10,'start'],[-14,-10,'end'],[14,18,'start'],[-14,18,'end']];
 plan.forEach(p=>{const c=P(p.ll);g+=lab(+c[0],+c[1],p.n.split(/[:(+]/)[0].trim(),12.5,700,'var(--ink)',C)});
 lms.forEach(l=>{const p=P([l[1],l[2]]);g+=lab(+p[0],+p[1],l[0],11,400,'var(--mute)',[[8,12,'start'],[-8,12,'end'],[8,-4,'start'],[-8,-4,'end']])});
 wl.forEach(([x,y,t])=>{g+=lab(x,y,t,12,700,'var(--ind)',[[0,-5,'middle'],[0,14,'middle'],[8,4,'start'],[-8,4,'end']])});
 g+='<line x1="16" y1="'+(H-16)+'" x2="'+(16+px)+'" y2="'+(H-16)+'" stroke="var(--ink)" stroke-width="3"/><text x="16" y="'+(H-22)+'" font-size="12" fill="var(--ink)">'+step+' km</text>';
 svg.innerHTML=g;
 document.getElementById('gkey').textContent='Grid squares are '+step+' km. Walking times are straight-line estimates plus 25%.';
 const c=CITY[gcity]||['','','',''];
 const days=[...new Set(plan.map(p=>p.day))];
 document.getElementById('ginfo').innerHTML='<h3>'+esc(nm(gcity))+'</h3><dl>'+(c[0]?'<dt>Why go</dt><dd>'+esc(c[0])+'</dd>':'')+(c[1]?'<dt>Only here</dt><dd>'+esc(c[1])+'</dd>':'')+(c[3]?'<dt>Famous eats</dt><dd>'+esc(c[3])+'</dd>':'')+'</dl>'+
  (days.length?'<h4>On your plan</h4>'+days.map(i=>{const ps=plan.filter(p=>p.day===i);const rt=gRoute(S.days[i].stops.filter(x=>x.a===gcity));return '<p style="margin:8px 0 2px;font-weight:700">Day '+(i+1)+' · '+fmt(dt(i))+'</p><ol>'+ps.map((p,q)=>'<li>'+(AT[p.k]!=null?ft(p.t):slot(p.t))+': '+esc(p.n)+(q<ps.length-1?(()=>{const [d,m]=walk(p.ll,ps[q+1].ll);return '<div class="w">then '+d.toFixed(1)+' km to the next stop, '+(m<=45?'~'+m+' min walk':'take the train or a taxi')+'</div>'})():'')+'</li>').join('')+'</ol>'+(rt?'<a href="'+rt+'" target="_blank" rel="noopener">Route in Google Maps</a>':'')}).join(''):'')+
  (ideas.length?'<h4>Ideas nearby</h4><ul>'+ideas.map(k=>'<li>'+esc(CAT[k].n)+' <a href="https://www.google.com/search?tbm=isch&q='+encodeURIComponent(CAT[k].n+' '+hn(CAT[k].a))+'" target="_blank" rel="noopener">photos</a></li>').join('')+'</ul>':'')+
  (foods.length?'<h4>Food spots</h4><ul>'+foods.map(f=>'<li>'+esc(f[0])+': '+esc(f[3])+'</li>').join('')+'</ul>':'');
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-gc]');if(!b)return;gcity=b.dataset.gc;renderCities();if(!b.closest('#gtabs'))document.getElementById('guide').scrollIntoView({behavior:'smooth'})});
let fcity='all';
function renderFood(){
 if(!S.tried)S.tried={};
 const cities=['all',...new Set(FOODS.map(f=>f[1]))];
 document.getElementById('fchips').innerHTML=cities.map(c=>'<button type="button" data-fc="'+c+'" aria-pressed="'+(c===fcity)+'">'+(c==='all'?'All':c==='any'?'Anywhere':esc(sn(c)))+'</button>').join('');
 const list=FOODS.map((f,i)=>[f,i]).filter(([f])=>fcity==='all'||f[1]===fcity);
 document.getElementById('foods').innerHTML=list.map(([f,i])=>'<div class="fd'+(S.tried[i]?' done':'')+'"><h3>'+esc(f[0])+'<label><input type="checkbox" data-tried="'+i+'"'+(S.tried[i]?' checked':'')+'> Tried</label></h3><p>'+esc(f[2])+'</p><p class="wh">'+(f[1]==='any'?'Anywhere':esc(hn(f[1])))+': '+esc(f[3])+'</p><a href="https://www.google.com/search?tbm=isch&q='+encodeURIComponent(f[0]+' '+(f[1]==='any'?TRIP.title:hn(f[1]))+' food')+'" target="_blank" rel="noopener">photos</a></div>').join('');
 document.getElementById('fcnt').textContent=Object.values(S.tried).filter(Boolean).length+' of '+FOODS.length+' tried.';
}
document.addEventListener('click',e=>{const c=e.target.closest('[data-fc]');if(c){fcity=c.dataset.fc;renderFood()}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.tried!=null){S.tried[t.dataset.tried]=t.checked;save();renderFood()}});
let bsel='';
function renderBank(){
 const b=document.getElementById('bank');
 const ks=Object.keys(CAT).filter(k=>!inCat(k)&&!SYS(k));
 const dopt=S.days.map((_,j)=>'<option value="'+j+'">'+fmt(dt(j))+' ('+esc(place(j))+')</option>').join('');
 const order=[];S.days.forEach(d=>{[d.sleep,...d.stops.map(x=>x.a)].forEach(a=>{if(!order.includes(a))order.push(a)})});Object.keys(HUB).forEach(a=>{if(!order.includes(a))order.push(a)});
 const ph=k=>'<a href="https://www.google.com/search?tbm=isch&q='+encodeURIComponent(CAT[k].n+' '+hn(CAT[k].a))+'" target="_blank" rel="noopener">photos</a>';
 b.innerHTML=ks.length?order.filter(a=>ks.some(k=>CAT[k].a===a)).map(a=>'<h3 class="bh">'+esc(hn(a))+'</h3>'+ks.filter(k=>CAT[k].a===a).map(k=>'<div class="bi'+(bsel===k?' on':'')+'" data-bk="'+k+'" tabindex="0" role="button" aria-expanded="'+(bsel===k)+'"><div class="nm">'+esc(CAT[k].n)+(RANK[k]&&RANK[k]<3?'<span class="b b'+RANK[k]+'">'+RK[RANK[k]]+'</span>':'')+(REP[k]?'':'<span class="b bn">New</span>')+'<small>'+esc(CAT[k].d||'')+' '+ph(k)+'</small></div>'+(bsel===k?'<div class="badd"><select id="bd-'+k+'" aria-label="Day for '+esc(CAT[k].n)+'">'+dopt+'</select><button type="button" data-act="bank" data-k="'+k+'">Add to plan</button></div>':'')+'</div>').join('')).join(''):'<p>Everything is on the plan.</p>';
 document.getElementById('carea').innerHTML=Object.keys(HUB).filter(k=>!AIR.has(k)).map(k=>'<option value="'+k+'">'+esc(HUB[k].n)+'</option>').join('');
 document.getElementById('chrs').innerHTML=HRS(2);
 document.getElementById('cday').innerHTML=dopt;
}
document.addEventListener('click',e=>{if(e.target.closest('a,select,button'))return;const r=e.target.closest('[data-bk]');if(r){bsel=bsel===r.dataset.bk?'':r.dataset.bk;renderBank()}});
document.addEventListener('keydown',e=>{const r=e.target.closest&&e.target.closest('[data-bk]');if(r&&(e.key==='Enter'||e.key===' ')&&e.target===r){e.preventDefault();bsel=bsel===r.dataset.bk?'':r.dataset.bk;renderBank()}});
function renderDead(){
 document.getElementById('deadlines').innerHTML=DEADL.filter(x=>!x[2]||inCat(x[2])).map(x=>'<li><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></li>').join('');
}
function act(e){
 const t=e.target.closest('[data-act]');if(!t)return;const a=t.dataset.act,i=+t.dataset.d,j=+t.dataset.s;
 const isSel=t.tagName==='SELECT';if(isSel&&e.type!=='change')return;if(!isSel&&e.type!=='click')return;
 if(a==='sel'){sel=sel===i?-1:i;render();return}
 push();
 const D=S.days;
 if(a==='up'){if(j>0){const x=D[i].stops;[x[j-1],x[j]]=[x[j],x[j-1]]}else if(i>0){D[i-1].stops.push(D[i].stops.shift())}}
 else if(a==='dn'){const x=D[i].stops;if(j<x.length-1){[x[j+1],x[j]]=[x[j],x[j+1]]}else if(i<D.length-1){D[i+1].stops.unshift(x.pop())}}
 else if(a==='mv'){const to=+t.value;if(to!==i){D[to].stops.push(D[i].stops.splice(j,1)[0])}}
 else if(a==='rm'){D[i].stops.splice(j,1)}
 else if(a==='hrs'){D[i].stops[j].h=+t.value}
 else if(a==='sleep'){D[i].sleep=t.value}
 else if(a==='st'){D[i].st=+t.value}
 else if(a==='add'){if(!t.value){hist.pop();return}D[i].stops.push(mk(t.value))}
 else if(a==='bank'){const k=t.dataset.k;const to=+document.getElementById('bd-'+k).value;D[to].stops.push(mk(k));sel=to}
 else if(a==='addday'){D.push({sleep:AIR.has(D[D.length-1].sleep)?(D.length>1?D[D.length-2].sleep:TRIP.start):D[D.length-1].sleep,st:9,stops:[]})}
 else if(a==='delday'){const last=D.pop();if(D.length&&last.stops.length&&last.stops.some(s=>!CAT[s.k])){D[D.length-1].stops.push(...last.stops.filter(s=>!CAT[s.k]))}if(sel>=D.length)sel=-1}
 render();
}
document.addEventListener('click',act);document.addEventListener('change',act);
document.getElementById('edit').onclick=e=>{const on=document.body.classList.toggle('edit');e.target.setAttribute('aria-pressed',on);e.target.textContent=on?'Done editing':'Edit plan'};
document.getElementById('undo').onclick=()=>{if(hist.length){S=JSON.parse(hist.pop());render()}};
document.getElementById('reset').onclick=()=>{push();const keep=S.b,tr=S.tried;uid=0;S=fresh();S.b=keep;S.tried=tr;sel=-1;render()};
document.getElementById('cadd').onclick=()=>{const n=document.getElementById('cname').value.trim();if(!n)return;push();const a=document.getElementById('carea').value;S.days[+document.getElementById('cday').value].stops.push({id:'s'+(++uid),k:'custom',n,a,h:+document.getElementById('chrs').value});document.getElementById('cname').value='';render()};
document.getElementById('copy').onclick=async e=>{
 const txt=S.days.map((d,i)=>{const I=dayInfo(i);return fmt(dt(i))+' — sleep: '+(AIR.has(d.sleep)?'flight home':hn(d.sleep))+'\n'+d.stops.map((s,j)=>'  • '+(AT[s.k]!=null?ft(I.tm[j][0]):slot(I.tm[j][0]))+': '+s.n+' ('+hn(s.a)+')').join('\n')+(I.legs.length?'\n  Travel: '+I.legs.map(l=>hn(l.from)+'→'+hn(l.to)+' '+l.L.m+' '+fh(l.L.t)).join('; '):'')}).join('\n\n');
 const o=document.getElementById('out');try{await navigator.clipboard.writeText(txt);e.target.textContent='Copied';o.hidden=true}catch(err){o.hidden=false;o.value=txt;o.focus();o.select();e.target.textContent='Select + copy below'}
 setTimeout(()=>e.target.textContent='Copy plan',1800);
};
render();

})();
