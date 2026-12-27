/* Road routes. Two independent services, so one being down never leaves a shopper with a guess. */
const HOW={car:['Drive','car',['https://routing.openstreetmap.de/routed-car/route/v1/driving/','https://router.project-osrm.org/route/v1/driving/']],foot:['Walk','walk',['https://routing.openstreetmap.de/routed-foot/route/v1/driving/']],run:['Run','run',['https://routing.openstreetmap.de/routed-foot/route/v1/driving/'],.5],bike:['Cycle','bike',['https://routing.openstreetmap.de/routed-bike/route/v1/driving/']]};
const vShape=t=>{const o=[];let i=0,la=0,lo=0;const n=()=>{let r=0,s=0,b;do{b=t.charCodeAt(i++)-63;r|=(b&31)<<s;s+=5}while(b>=32);return r&1?~(r>>1):r>>1};while(i<t.length){la+=n();lo+=n();o.push([la/1e6,lo/1e6])}return o};
const vRoute=(j,f)=>({c:vShape(j.trip.legs[0].shape),k:+j.trip.summary.length.toFixed(1),m:Math.max(1,Math.round(j.trip.summary.time/60*f))});
/* Each service gets a short head start, then the next one is asked as well. The first real road route wins. */
async function getRoutes(from,to,how='car',alts=2){const ll=p=>({lat:p[0],lon:p[1]}),jobs=HOW[how][2].map(u=>async s=>{const j=await(await fetch(`${u}${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&geometries=geojson${alts?'&alternatives='+alts:''}`,{signal:s})).json();if(j.code==='NoRoute')return[];if(!j.routes||!j.routes[0])throw 0;return j.routes.map(y=>({c:y.geometry.coordinates.map(p=>[p[1],p[0]]),k:+(y.distance/1000).toFixed(1),m:Math.max(1,Math.round(y.duration/60*(HOW[how][3]||1)))}))});
jobs.push(async s=>{const j=await(await fetch('https://valhalla1.openstreetmap.de/route?json='+encodeURIComponent(JSON.stringify({locations:[ll(from),ll(to)],costing:{car:'auto',foot:'pedestrian',run:'pedestrian',bike:'bicycle'}[how],units:'kilometers'})),{signal:s})).json();if(!j.trip)throw 0;return[vRoute(j,HOW[how][3]||1)]});
return new Promise((ok,no)=>{const cs=[],ts=[];let left=jobs.length,i=0,over=false;const end=(f,v)=>{if(over)return;over=true;ts.forEach(clearTimeout);cs.forEach(c=>c.abort());f(v)},go=()=>{if(over||i>=jobs.length)return;const c=new AbortController(),job=jobs[i++];cs.push(c);ts.push(setTimeout(()=>c.abort(),15000),setTimeout(go,2500));job(c.signal).then(v=>end(ok,v),()=>{if(--left<1)end(no,new Error('offline'));else go()})};go()})}
I.run='<circle cx="14" cy="4" r="1.600"/><path d="m4 17 5 1 .75-1.500M15 21v-4l-4-3 1-6M7 12V9l5-1 3 3 3 1"/>';I.up='<path d="M12 21V4"/><path d="m5 11 7-7 7 7"/>';I.menu='<path d="M4 6h16M4 12h16M4 18h16"/>';I.send='<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>';
const mT=m=>m<950?Math.max(10,Math.round(m/10)*10)+' m':(m/1000).toFixed(m<9950?1:0)+' km';
/* Lines: travelled part, road ahead, and a dotted last stretch from the road to the door. */
const LINES=['rtd','rtx','rtw','rt'];
const lineF=c=>({type:'Feature',properties:{},geometry:{type:'LineString',coordinates:c.map(ll2)}});
function setLine(id,data,paint,before){if(map.getSource(id)){map.getSource(id).setData(data);return}map.addSource(id,{type:'geojson',data});map.addLayer({id,type:'line',source:id,layout:{'line-cap':'round','line-join':'round'},paint},before&&map.getLayer(before)?before:undefined)}
function doorLines(c,a,b){if(!mapReady||!c.length)return;const parts=[[a,c[0]],[c[c.length-1],b]].filter(([x,y])=>x&&y&&hv(x,y)>.012);setLine('rtx',{type:'Feature',properties:{},geometry:{type:'MultiLineString',coordinates:parts.map(p=>p.map(ll2))}},{'line-color':'#0A0A0F','line-width':4,'line-dasharray':[.1,2]},'rtw')}
function dashLine(c){if(mapReady)setLine('rtx',lineF(c),{'line-color':'#8a8a92','line-width':3,'line-dasharray':[1,2.5]})}

/* Live guidance: follows the phone's GPS along the route and finds a new route if you leave it. */
const NV={on:false,watch:null,pos:null,hd:0,follow:true,off:0,mk:null,cum:null,prog:0,wake:null,raf:0,busy:false};
const brg=(a,b)=>{const t=Math.PI/180,y=Math.sin((b[1]-a[1])*t)*Math.cos(b[0]*t),x=Math.cos(a[0]*t)*Math.sin(b[0]*t)-Math.sin(a[0]*t)*Math.cos(b[0]*t)*Math.cos((b[1]-a[1])*t);return(Math.atan2(y,x)/t+360)%360};
function cumOf(c){const o=[0];for(let i=1;i<c.length;i++)o.push(o[i-1]+hv(c[i-1],c[i])*1000);return o}
/* Nearest point on the route: distance from it, distance along it, and the segment. */
function onRoute(p,c,cum,near){const kx=Math.cos(p[0]*Math.PI/180)*111320,ky=110540;let best={d:1/0};for(let i=0;i<c.length-1;i++){const ax=(c[i][1]-p[1])*kx,ay=(c[i][0]-p[0])*ky,bx=(c[i+1][1]-p[1])*kx,by=(c[i+1][0]-p[0])*ky,dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,-(ax*dx+ay*dy)/L)):0,d=Math.hypot(ax+t*dx,ay+t*dy),al=cum[i]+t*(cum[i+1]-cum[i]),pen=near!=null&&Math.abs(al-near)>400?25:0;
if(d+pen<best.d+(best.pen||0))best={d,pen,i,al,ll:[c[i][0]+t*(c[i+1][0]-c[i][0]),c[i][1]+t*(c[i+1][1]-c[i][1])]}}return best}
const wakeOn=async()=>{try{NV.wake=await navigator.wakeLock.request('screen')}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&NV.on)wakeOn()});
function startLive(){const r=S.nav&&S.nav.r;if(!r||r.approx||r.none){toast('Wait for the route to load first');return}if(!navigator.geolocation){toast('This device cannot share its location');return}
toast('Finding you…');navigator.geolocation.getCurrentPosition(p=>{if(!S.nav)return;Object.assign(NV,{on:true,follow:true,off:0,prog:0,cum:cumOf(S.nav.r.c),pos:null});wakeOn();if(!NV.drag){NV.drag=1;map.on('dragstart',()=>{if(NV.on&&NV.follow){NV.follow=false;const b=$('#nvc');if(b)b.hidden=false}});map.on('rotate',()=>cone())}
S.low=false;navDraw();gps(p);NV.watch=navigator.geolocation.watchPosition(gps,e=>{if(e.code===1){toast('Location was turned off');stopLive();navDraw()}},{enableHighAccuracy:true,maximumAge:1000,timeout:20000})},
e=>toast(e.code===1?'Allow location for this site in your browser settings, then tap Start again':'Your location could not be found. Move outside and try again.'),{enableHighAccuracy:true,timeout:15000,maximumAge:5000})}
function stopLive(){if(!NV.on)return;NV.on=false;if(NV.watch!=null)navigator.geolocation.clearWatch(NV.watch);NV.watch=null;cancelAnimationFrame(NV.raf);try{NV.wake&&NV.wake.release()}catch(e){}NV.wake=null;NV.mk=null;if(map){try{map.stop();map.setPadding({top:0,right:0,bottom:0,left:0});map.jumpTo({pitch:0,bearing:0})}catch(e){}}}
const navDraw=()=>{navUI();if(map)pins()};
const cone=()=>{const e=NV.mk&&NV.mk.getElement().querySelector('u');if(e)e.style.transform=`rotate(${NV.hd-map.getBearing()}deg)`};
function gps(p){if(!NV.on||!S.nav||!S.nav.r)return;const c=p.coords,q=[c.latitude,c.longitude];if(c.accuracy>150&&NV.pos)return;
const r=S.nav.r,o=onRoute(q,r.c,NV.cum,NV.pos?NV.prog:null),tol=Math.max(35,Math.min(90,(c.accuracy||20)*1.3)),onIt=o.d<=tol,at=onIt?o.ll:q,was=NV.pos||at;
if(c.heading!=null&&!isNaN(c.heading)&&c.speed>1)NV.hd=c.heading;else if(hv(was,at)*1000>4)NV.hd=brg(was,at);else if(onIt&&!NV.pos&&r.c[o.i+1])NV.hd=brg(r.c[o.i],r.c[o.i+1]);
S.me=q;S.located=true;NV.pos=at;if(onIt){NV.prog=o.al;NV.off=0}else NV.off++;
/* glide between fixes instead of jumping */
cancelAnimationFrame(NV.raf);const t0=performance.now(),go=t=>{const f=Math.min(1,(t-t0)/900),x=[was[0]+(at[0]-was[0])*f,was[1]+(at[1]-was[1])*f];if(NV.mk)NV.mk.setLngLat(ll2(x));cone();if(f<1&&NV.on)NV.raf=requestAnimationFrame(go)};go(t0);
if(NV.follow&&map)map.easeTo({center:ll2(at),zoom:16.8,pitch:50,bearing:NV.hd,padding:{top:110,bottom:($('#mapui .sh')||{offsetHeight:0}).offsetHeight,left:0,right:0},duration:900,easing:t=>t});
if(onIt&&mapReady){setLine('rtd',lineF([...r.c.slice(0,o.i+1),o.ll]),{'line-color':'#b4b4bc','line-width':6},'rtw');if(map.getSource('rt'))map.getSource('rt').setData(lineF([o.ll,...r.c.slice(o.i+1)]))}
const left=NV.cum[NV.cum.length-1]-NV.prog,to=navInfo().to;
if(onIt&&left<25||hv(q,to)*1000<30){const n=navInfo().title;stopLive();S.nav.done=true;navDraw();success('You have arrived at '+n+'.');return}
if(NV.off>=3&&!NV.busy)reroute(q);liveText()}
async function reroute(q){NV.busy=true;const N=S.nav;const h=$('#nvk');if(h)h.textContent='Finding a new route…';try{const L=await getRoutes(q,navInfo().to,N.how||'car',0);if(NV.on&&S.nav===N&&L[0]){N.r=L[0];N.alts=null;NV.cum=cumOf(L[0].c);NV.prog=0;NV.off=0;NV.pos=null;pins()}}catch(e){NV.off=0}NV.busy=false;liveText()}
function liveText(){const r=S.nav&&S.nav.r;if(!NV.on||NV.busy||!r||!$('#nvm'))return;const tot=NV.cum[NV.cum.length-1],left=Math.max(0,tot-NV.prog),min=Math.max(1,Math.round(r.m*left/(tot||1)));$('#nvm').textContent=dur(min);$('#nvk').textContent=mT(left)+' · arrive '+new Date(Date.now()+min*6e4).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}
const liveUI=()=>`<div class="dock"><button class="loc" id="nvc" data-nv="re" aria-label="Follow my location" ${NV.follow?'hidden':''}>${ic('nav',20)}</button><div class="sh nvs"><div class="row sp"><div><b id="nvm"></b><div class="sm mute" id="nvk"></div></div><button class="btn lime" data-nv="end">End</button></div>${howRow()}</div></div>`;
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-nv]');if(!t)return;const a=t.dataset.nv;
if(a==='start')startLive();else if(a==='end'){stopLive();navDraw();if(S.nav&&S.nav.r)fitCoords(S.nav.r.c)}else if(a==='re'){NV.follow=true;t.hidden=true;if(NV.pos)map.easeTo({center:ll2(NV.pos),zoom:16.8,pitch:50,bearing:NV.hd,duration:500})}
else if(a==='how'){S.nav.how=t.dataset.v;if(NV.on){navDraw();reroute(S.me);return}S.nav.r=S.nav.alts=null;navDraw();loadNav()}else if(a==='retry'){S.nav.r=null;navDraw();loadNav()}});
const howRow=()=>`<div class="nvm">${Object.entries(HOW).map(([k,[l,c]])=>`<button class="${(S.nav.how||'car')===k?'on':''}" data-nv="how" data-v="${k}" aria-pressed="${(S.nav.how||'car')===k}">${ic(c,17)}${l}</button>`).join('')}</div>`;
const goLive=i=>i&&!i.rid&&i.from===S.me;
const navTools=(i,r)=>!goLive(i)?'':`${howRow()}${r&&(r.approx||r.none)?`<div class="note row sp"><span>${r.none?'There is no '+(S.nav.how==='foot'||S.nav.how==='run'?'walking':S.nav.how==='bike'?'cycling':'road')+' route to this place.':'The route could not load. The dotted line only shows the direction.'}</span><button class="ftag" data-nv="retry">Try again</button></div>`:''}`;
/* Businesses and runners get the same guidance inside the app. */
function bizNav(to,title,sub){const go=()=>{S.mode='nav';S.nav={kind:'x',to,title,sub};S.low=false;bizAt=null;render();loadNav()};if(S.located||!navigator.geolocation){go();return}navigator.geolocation.getCurrentPosition(p=>{S.me=[p.coords.latitude,p.coords.longitude];S.located=true;go()},()=>{toast('Allow location access to get directions from where you are');go()},{timeout:9000})}
