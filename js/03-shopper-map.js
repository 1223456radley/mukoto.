/* From is where the product is right now (the store that holds it); To is the shopper. Typing an address overrides either. */
const errandShop=()=>{const c={'Grocery collection':'Groceries','Pharmacy collection':'Pharmacy'}[S.err.type];return ST.filter(s=>!c||s.c===c).sort((a,b)=>km(a)-km(b))[0]};
async function typed(which,q){q=q.trim();const e=S.err;if(!q){if(which==='to'){e.dest=S.me;e.name='My location'}else{e.pickup=null}e.routeKey=null;mapUI();errRoute();return}
try{const r=await(await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=zw&viewbox=${S.me[1]-.3},${S.me[0]+.3},${S.me[1]+.3},${S.me[0]-.3}&q=${encodeURIComponent(q)}`)).json();if(!r[0]){toast('Address not found. Add the suburb or city.');return}
const ll=[+r[0].lat,+r[0].lon];if(which==='to'){e.dest=ll;e.name=q}else{e.pickup=ll;e.pickName=q}e.routes=null;e.routeKey=null;mapUI();errRoute()}catch(_){toast('Address search is unreachable. Try again.')}}
const errPickup=()=>S.err.pickup?{ll:S.err.pickup,label:S.err.pickName||'Pickup point'}:{ll:errandShop().ll,label:errandShop().n};
const dropOff=()=>S.err.dest?{ll:S.err.dest,label:S.err.name||'Drop-off'}:{ll:S.me,label:'My location'};
window.addEventListener&&window.addEventListener('storage',e=>{if(e.key!=='mukoto4'||!e.newValue)return;const d=JSON.parse(e.newValue);S.orders=d.orders||[];S.errands=d.errands||[];S.myreels=d.myreels;if(S.tab!=='reels'&&S.tab!=='checkout')render()});
/* Rides use the same request, offers and code as errands. Fares are suggestions: the passenger decides, the driver answers. */
const RKIND=[['ride','car','Ride','4 seats','Everyday cars',1],['comfort','star','Comfort','4 seats','Newer cars and more room',1.25],['city','map','City to city','4 seats','Long trips between towns',.6]];
const rideFare=(km,k)=>Math.max(1.5,Math.round((.8+.32*km)*((RKIND.find(x=>x[0]===k)||RKIND[0])[5])*2)/2);
const rideDemo=f=>[['d1','Moses','4.89','620 rides','Honda Fit, silver',0,6],['d2','Maybin','4.91','344 rides','Toyota Aqua, white',.5,4],['d3','Rudo','4.8','96 rides','Nissan Note, blue',1,3]].map(([id,name,rating,rides,car,x,eta])=>({id,name,rating,rides,car,mode:'car',fare:+(f+x).toFixed(2),eta,yours:!x}));
const canDrive=()=>['car','truck'].includes(B().mode);
const rCls=r=>r==='hire'?'hire':r?'ride':'err';const mapTag=()=>S.mode==='err'?rCls(S.err.ride):S.mode==='nav'&&S.nav&&S.nav.kind==='e'?rCls((S.errands.find(x=>x.id===S.nav.id)||{}).ride):S.scope!=='all'?'near':S.tour?'tour':S.mtag||'all';
const kindOk=e=>rCls(e.ride)===rCls(S.err.ride);const errJob=()=>{if(S.err.ride==='hire')return null;const jb=S.errands.find(x=>x.id===(S.req||S.job));if(jb&&jb.s<4&&!old(jb)&&kindOk(jb))return jb;if(!S.req&&!S.job||jb&&!kindOk(jb)){const o=myE().filter(x=>x.s<4&&!old(x)&&kindOk(x)).sort((a,b)=>b.t-a.t)[0];if(o){(o.carrier?S.job=o.id:S.req=o.id);return o}}return null};
const sugOf=()=>{const r=S.err.routes&&S.err.routes[S.err.ri];return S.err.ride?rideFare(r?r.km:0,S.err.ride):r?Math.max(1.5,+(1.2+.55*r.km).toFixed(2)):1.5};
const fareCls=()=>{const f=S.err.offer||1.5,s=sugOf();if(f<=1.5)return 'hot';if(f>s+.5)return 'more';return 'rec'};
const fareNote=()=>{const f=S.err.offer||1.5,s=sugOf();if(f<=1.5)return '<div class="minf hot">Minimum fare reached</div>';if(f>s+.5)return '<div class="minf more">More offers from runners</div>';return '<div class="minf rec">Recommended fare</div>'};
const activeJobs=()=>myO().some(o=>!fin(o))||myE().some(e=>(e.s<4&&!old(e)));
/* The job that should be tracked right now, if any. Tracking opens on its own; it is not a tab of its own. */
const autoTrack=()=>{const o=myO().find(x=>!fin(x));if(o)return{kind:'o',id:o.id};const e=myE().filter(x=>x.s<4&&!old(x)&&x.ride!=='hire').sort((a,b)=>b.t-a.t)[0];return e?{kind:'e',id:e.id}:null};
const svcs=()=>[['st','Directions','stores'],['err','Errand','from $1.50']];
/* One tag is on at a time, and it decides what the map shows. */
const svcRow=()=>{const on=mapTag(),b=(k,i,l,at)=>`<button class="sv ${on===k?'on':''}" ${at||`data-mtag="${k}"`} aria-pressed="${on===k}">${ic(i,16)}${l}</button>`;return `<div class="svc">${b('near','nav','Near me')}${b('all','globe','Everywhere')}${b('ride','car','Get a ride','data-ride=""')}${b('err','box','Send an errand',`data-a="mode" data-v="${on==='err'?'st':'err'}"`)}${b('hire','wrench','Hire','data-hire=""')}${b('tour','star','Tourist')}${b('travel','plane','Travel')}${b('events','ticket','Events')}${S.mode==='st'&&!S.show?`<button class="sv fnd" data-find aria-label="Search">${ic('search',18)}</button>`:''}</div>`};
let pc=s=>{const sel=S.show===s.id,has=true,vh=104+(seed(s.id)%4)*24;return `<div class="prc ${sel?'on':''}"><button class="pc-img ph" data-a="${S.tab==='map'?'pick':'store'}" data-v="${s.id}" style="${sImg(s,540,vh)};height:${vh}px" aria-label="${esc(s.n)}"><span class="pc-tag">${eta(s)} min</span>${sel?`<span class="pc-ic">${ic(CI[s.c],20)}</span>`:''}</button><div class="pc-b"><b>${esc(s.n)}</b><span>${esc(s.a)} · ${km(s)} km · from ${M(fee(s))}</span></div><div class="pcb"><button class="btn g" data-a="dir" data-v="${s.id}">${ic('nav',14)}Directions</button><button class="btn lime" data-a="store" data-v="${s.id}">${s.c==='Restaurants'||s.c==='Groceries'||P.some(p=>p.sid===s.id)?'Order':'View'}</button></div></div>`};
const topCard=()=>'';
const DVR=[['Blessing','4.74','668 errands','Car · Honda Fit','Platinum runner','car'],['Khumbulani','4.92','3421 errands','Bicycle','Platinum runner','bike'],['Oliver','5.0','37 errands','On foot','','walk'],['Tariro','4.85','212 errands','Van · Nissan NV200','','truck']];
const modeOf=n=>(S.biz&&S.biz.name===n&&S.biz.mode)||(DVR.find(d=>d[0]===n)||[])[5]||'walk';
const isDemoC=()=>(ACC.get()||{}).email==='client@demo.mukoto';
/* Sample runners exist only in the demo account; everyone else sees real offers alone. */
const genOffers=f=>!isDemoC()?[]:S.err.ride?rideDemo(f):[{id:'d1',name:DVR[0][0],rating:DVR[0][1],rides:DVR[0][2],car:DVR[0][3],tier:DVR[0][4],fare:+f.toFixed(2),eta:6,yours:true},{id:'d2',name:DVR[1][0],rating:DVR[1][1],rides:DVR[1][2],car:DVR[1][3],tier:DVR[1][4],fare:+(f+1).toFixed(2),eta:5},{id:'d3',name:DVR[2][0],rating:DVR[2][1],rides:DVR[2][2],car:DVR[2][3],tier:DVR[2][4],fare:+f.toFixed(2),eta:2,yours:true}];
const autoAccept=job=>{const o=job.offers[0];job.acc=o.id;job.carrierPh=o.ph||'';job.carrierCar=o.car||'';job.tel=o.tel||'';job.carrier=o.name;job.carrierBy=o.by||'';job.offer=o.fare;job.s=1;S.req=null;S.job=job.id;save();note(o.name+(job.ride?' is your driver':' is your runner'),job.ride?'On the way to pick you up':'On the way to collect your package',{icon:'truck',go:()=>{}})};
let errSeq=0;
async function errRoute(){const e=S.err,p=errPickup();if(!p||!e.dest)return;
const key=[p.ll[0].toFixed(4),p.ll[1].toFixed(4),e.dest[0].toFixed(5),e.dest[1].toFixed(5)].join();if(e.routeKey===key)return;e.routeKey=key;
const n=++errSeq;e.state='loading';mapUI();
try{const L=await getRoutes(p.ll,e.dest,'car',2);if(n!==errSeq)return;if(!L.length)throw 0;e.routes=L.map(x=>({coords:x.c,km:x.k,min:x.m}));e.ri=0;e.state='ok';if(!e.touched)e.offer=sugOf();
if(map&&S.tab==='map'&&S.mode==='err')fitCoords(L[0].c)}catch(_){if(n!==errSeq)return;e.routes=null;e.state='err';e.routeKey=null}
mapUI()}
async function setErrDest(ll,label){const e=S.err;e.dest=ll;e.name=label;e.routes=null;e.routeKey=null;e.sugg=null;if(!e.touched&&!e.offer)e.offer=1.5;mapUI();errRoute()}

const LIMIT=90000,AT=[25,31,37];
const left=j=>Math.max(0,Math.ceil(((j.until||0)-Date.now())/1000)),mmss=s=>s>=3600?Math.floor(s/3600)+' h '+Math.floor(s%3600/60)+' min':Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const shown=j=>left(j)?(j.offers||[]).filter(o=>(o.real||90-left(j)>=AT[+o.id[1]-1])).sort((a,b)=>(b.real||0)-(a.real||0)):[];
const phase=j=>{const t=90-left(j);return t<8?['Offering your fare','Sending to runners near you']:t<15?['Searching further','Expanding search area']:t<20?['Searching for runners','Runners can accept or name a price']:['Waiting for responses','You choose your runner']};
const sig=j=>[j.id,shown(j).length,phase(j)[0],!left(j),j.ask,j.bid,Date.now()<j.load].join();
const tag=(a,v,t,on)=>`<button class="ftag ${on?'on':''}" data-a="${a}" data-v="${v}">${t}</button>`;
function searchUI(j){const o=shown(j),l=left(j),bar=`<div class="bar tm"><i style="width:${l/.9}%"></i></div>`,clock=`<b class="clk num">${mmss(l)}</b>`;
let x;
const why=['Runners are too far away','High fares','Accidental request','Wrong pickup or destination point','No offers from runners','Better alternative found'];
if(Date.now()<j.load)x='<div class="sh"><div class="sk"></div><div class="sk" style="width:45%"></div><div class="sk" style="height:52px"></div><div class="sk" style="height:52px"></div></div>';
else if(j.ask==='why')x=`<div class="dim"></div><div class="sh"><div class="row sp"><h3>Why do you want to cancel?</h3><button data-a="keep" aria-label="Close">${ic('x',18)}</button></div>${why.map(w=>`<button class="srow" data-a="why"><div>${w}</div>${ic('right',16)}</button>`).join('')}<button class="btn g w" data-a="why">Skip</button></div>`;
else if(j.ask)x=`<div class="dim"></div><div class="sh"><h2>Cancel your request?</h2><p class="mute">Better offers may still appear. Keep searching a bit longer?</p><button class="btn lime w" data-a="keep">Keep searching</button><button class="btn g w" data-a="cancelreq" data-v="${j.id}">Cancel request</button></div>`;
else if(!l)x=`<div class="sh"><h2>Time is up</h2><p class="mute">No runner was chosen within 1:30.</p><button class="btn lime w" data-a="again">Search again</button><button class="btn g w" data-a="cancelreq" data-v="${j.id}">Cancel request</button></div>`;
else if(o.length)x=`<div class="choose">${tag('askx','',ic('x',15)+'Cancel request')}<div class="row sp"><h2>Choose a runner</h2>${clock}</div>${bar}${o.map(q=>`<div class="dvc"><b style="font-size:26px">${Mp(q.fare)}</b> <span class="mute">${dur(q.eta)}</span><div>${q.fare<=j.offer?'<span class="yrb">Your fare</span>':''}${q.real?'':' <span class="yrb">Sample</span>'}</div><div class="row" style="margin:8px 0">${face(q.ph,q.name,48)}<div><b>${esc(q.name)}</b> ${ic('star',13).replace('class="ic"','class="in"')} ${esc(q.rating)} <span class="sm mute">${esc(q.rides)}</span>${q.real?`<div class="sm" style="font-weight:700">${ic(q.idc?'shield':'info',13)} ${q.idc?'ID checked by Mukoto':'ID not checked'}</div>`:''}<div class="sm row" style="gap:5px">${ic(q.mode||modeOf(q.name),15)}${q.car}</div></div></div><div class="row">${tag('doff',j.id+':'+q.id,'Decline')}<button class="ftag acc" data-a="aoff" data-v="${j.id}:${q.id}"><u class="dr" style="width:${l/.9}%"></u><span>Accept</span></button></div></div>`).join('')}</div>`;
else{const p=phase(j),n=2+(90-l)%5;x=`<div class="sh"><div class="row sp sm"><span>Your request is live</span><span class="mute">Cash on completion</span></div><div class="hr"></div><div class="row sp"><div><h3>${p[0]}</h3><span class="sm mute">${p[1]}</span></div>${clock}</div>${bar}<div class="offer"><button data-a="bid" data-v="-.5" aria-label="Lower fare">${ic('minus')}</button><div class="of-mid"><b>${Mp(j.bid)}</b></div><button data-a="bid" data-v=".5" aria-label="Raise fare">${ic('plus')}</button></div><button class="btn lime w" data-a="raise" ${j.bid>j.offer?'':'disabled'}>Confirm ${Mp(j.bid)}</button><div class="arow"><span>Auto-accept an offer of ${Mp(j.offer)} up to 5 min away</span><button class="tgl ${j.auto?'on':''}" data-a="jauto" role="switch" aria-checked="${!!j.auto}" aria-label="Auto-accept"></button></div><p class="sm">${Mp(j.offer)} cash · to ${esc(j.name)}</p><button class="btn g w" data-a="askx">Cancel request</button></div>`}
$('#mapui').innerHTML=x;S.sig=sig(j)}
function routeList(){const box=$('#rres');if(!box)return;const t=S.rtab||'sug',saved=S.saved||[];
S.sugs=t==='res'?(S.res||[]):t==='saved'?saved:[...(S.recent||[]),...list().slice(0,6).map(s=>[s.n,s.a,s.ll])];
const tabs=[...(S.rq?[['res','Search results']]:[]),['sug','Suggested'],['saved','Saved']];
box.innerHTML=`<div class="fulrow">${tabs.map(([k,n])=>`<button class="ftag ${t===k?'on':''}" data-a="rtab" data-v="${k}">${n}</button>`).join('')}</div>`+(t==='res'&&S.finding?'<div class="sk"></div><div class="sk"></div><div class="sk"></div>':S.sugs.map((r,i)=>`<div class="row"><button class="srow" data-a="sug" data-v="${i}">${ic('pin',18)}<div><b>${esc(r[0])}</b><div class="sm mute">${esc(r[1])}</div></div><span class="sm mute">${(hv(S.me,r[2])*1.3).toFixed(1)} km</span></button><button data-a="mark" data-v="${i}" aria-label="Save place" class="bm ${saved.some(x=>x[0]===r[0])?'on':''}">${ic('bookmark',18)}</button></div>`).join('')||'<p class="mute">No places yet.</p>')}
/* Places Mukoto already knows come first, and still work when the search service is slow. */
const hereHits=q=>{const k=norm(q);return ST.filter(s=>norm(s.n).includes(k)).sort((a,b)=>(norm(b.n).startsWith(k)-norm(a.n).startsWith(k))||km(a)-km(b)).slice(0,5).map(s=>[s.n,s.a,s.ll])};
let qt,qn=0;function liveSearch(q){S.rq=q.trim();clearTimeout(qt);const n=++qn;if(S.rq.length<3){S.rtab='sug';S.finding=0;routeList();return}S.rtab='res';S.finding=1;routeList();
qt=setTimeout(async()=>{let res=[];const near_=hereHits(S.rq);try{const j=await(await fetch(`https://photon.komoot.io/api/?limit=6&lat=${S.me[0]}&lon=${S.me[1]}&q=${encodeURIComponent(S.rq)}`)).json();res=j.features.filter(f=>f.properties.countrycode==='ZW').map(f=>{const p=f.properties;return[p.name||p.street||S.rq,[p.street,p.district,p.city].filter(Boolean).join(', '),[f.geometry.coordinates[1],f.geometry.coordinates[0]]]})}catch(_){if(!near_.length)toast('Search is unreachable. Try again.')}if(n!==qn)return;S.res=[...near_,...res.filter(r=>!near_.some(x=>norm(x[0])===norm(r[0])))];S.finding=0;routeList()},400)}
function routeUI(){const e=S.err;S.rq='';S.rtab='sug';
$('#mapui').innerHTML=`<div class="route"><div class="row sp"><h2>Enter your route</h2><button class="circ" data-a="step" data-v="" aria-label="Close">${ic('x',18)}</button></div>
<label for="ef">From</label><input id="ef" class="f" placeholder="Where is the item?" value="${esc(e.pickName||'')}"><label for="et">To</label><input id="et" class="f" placeholder="Where to?" autocomplete="off"><div id="rres"></div></div>`;routeList()}
setInterval(()=>{const j=S.tab==='map'&&S.mode==='err'&&errJob();if(!j||j.carrier)return;
const q=j.auto&&shown(j).find(o=>o.fare<=j.offer&&o.eta<=5);
if(q){j.offers=[q];autoAccept(j);S.mode='nav';S.nav={kind:'e',id:j.id};mapUI();loadNav();return}
if(sig(j)!==S.sig){mapUI();return}
document.querySelectorAll('#mapui .dr').forEach(u=>u.style.width=left(j)/.9+'%');const c=$('#mapui .clk'),b=$('#mapui .tm i');if(c)c.textContent=mmss(left(j));if(b)b.style.width=left(j)/.9+'%'},1000);
function mapUI(){if(S.tab==='biz'){if(S.nav&&S.nav.kind==='x'){navUI();if(map)pins()}else if(B().tab==='map')mapSheet();return}if(S.tab!=='map')return;const hadScroll=$('#frail')?$('#frail').scrollLeft:0;
if(S.mode==='nav'){navUI();if(map)pins();return}
if(S.mode==='err'){const j=errJob();if(j&&!j.carrier){searchUI(j);if(map)pins();return}if(!j&&S.err.step==='route'){routeUI();return}}
const e=S.err,sel=S.show&&st(S.show),b=map&&S.bounded?map.getBounds():null,ALLW=S.scope==='all',f=ALLW?hubList():list().filter(s=>!b||b.contains([s.ll[1],s.ll[0]])),snap=S.mode==='st'&&!sel?'full':'';
let body;
if(S.mode==='st'){
const selHas=!!sel;
body=sel?selCard(sel):snap==='low'?'':`${snap==='full'?actRows():''}<div class="frow"><div class="fld">${ic('search',18)}<input id="q" type="search" placeholder="${ALLW?'Search any place, city or country':'Search places near you'}" value="${S.q.replace(/"/g,'&quot;')}" aria-label="Search stores"></div><button class="fbtn ${filtOn()?'on':''}" data-a="filt" aria-label="Filters" aria-expanded="${S.filtOpen}">${ic('filter',20)}${filtOn()?'<i></i>':''}</button></div>${S.filtOpen?filtPanel():''}
<div class="rail" style="padding-bottom:6px;margin:0 -20px;padding-left:20px;padding-right:20px">${(ALLW?[...CATS,...HCATS.filter(h=>!CATS.some(c=>c[0]===h[0]))]:CATS).map(([c,i])=>`<button class="chip ${S.cat===c?'on':''}" data-a="cat" data-v="${c}">${ic(i,16)}${c}</button>`).join('')}${ALLW?'':`<button class="chip ${S.bounded?'on':''}" data-a="bound">${ic('map',16)}This area</button>`}</div>${ALLW?`<div id="hst">${hubStatus()}</div>`:''}${snap!=='full'?'':`
<div class="row sp" style="margin:8px 0 2px"><b>${ALLW?(S.q?'Places found':'Places in view'):'Places in '+esc(curCity())}</b><span class="sm mute">${f.length} in view</span></div>
${f.slice(0,80).map(s=>`<div class="srow" style="align-items:center"><button class="row" style="flex:1;text-align:left;gap:12px;min-width:0;background:none" data-a="pick" ${ALLW?'data-live="1"':''} data-v="${s.id}"><span class="t ph" style="${sImg(s,160,160)}">${noPic(s)}</span><span style="flex:1;min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s.n)}</b><span class="sm mute">${esc(s.a)} · ${kmT(s)} · ${s.c}</span><span class="sm lbr">${esc(briefOf(s))}</span></span></button><button class="btn g" style="padding:9px 13px" data-a="dir" ${ALLW?'data-live="1"':''} data-v="${s.id}" aria-label="Directions to ${esc(s.n)}">${ic('nav',16)}</button></div>`).join('')||''}
${ALLW?'':'<div class="sm mute" style="text-align:center;margin-top:12px">Store pins are at the suburb or city centre. </div>'}`}`;
}
else{const jb=errJob();
if(jb){const offs=jb.offers||[];
if(!jb.carrier)body=`<button class="btn cancelp" data-a="cancelreq" data-v="${jb.id}">${ic('x',16)} Cancel request</button>
<h2 style="font-size:30px;margin:14px 0 2px">${offs.length?'Choose a runner':'Searching for runners'}</h2>
<div class="sm row" style="gap:6px;color:#666666;font-weight:700;margin-bottom:2px">${ic('shield',15)} Check the photo and rating before you choose</div>
${offs.map(o=>`<div class="dvc"><div class="row" style="gap:10px;align-items:baseline"><b style="font-size:30px;letter-spacing:-.03em">${Mp(o.fare)}</b><span style="color:var(--mute2);font-weight:700;font-size:17px">${o.eta} min</span></div>
${o.yours?`<span class="yrb">${ic('thumb',13)} Your fare</span>`:''}
<div class="row" style="gap:12px;margin-top:10px;align-items:flex-start"><span class="av2">${esc((o.name||'?').slice(0,1).toUpperCase())}${o.idc||!o.real?`<i>${ic('check',11)}</i>`:''}</span><div style="flex:1;min-width:0"><b style="font-size:16px">${esc(o.name)} <span class="sm mute">${o.real?'':ic('star',13).replace('class="ic"','class="in"')} ${o.rating} ${o.rides}</span></b>${o.real?`<div class="sm" style="font-weight:700">${ic(o.idc?'shield':'x',13)} ${o.idc?'ID checked by Mukoto':'ID not checked'}</div>`:''}<div class="sm" style="color:#3a3a42">${esc(o.car)}</div>${o.tier?`<div class="sm" style="color:var(--purp);font-weight:700">${esc(o.tier)}</div>`:''}</div></div>
<div class="splita"><button class="btn g" data-a="doff" data-v="${jb.id}:${o.id}">Decline</button><button class="btn lime" data-a="aoff" data-v="${jb.id}:${o.id}">Accept</button></div></div>`).join('')||'<div class="empty">Waiting for nearby runners to answer…</div>'}`;
else body=`<div class="note">${esc(jb.carrier||'Your runner')} is on the way to collect.</div><button class="btn w" data-a="trackjob" data-v="${jb.id}">${ic('nav',18)}Track live</button>`;
}
else{const r=e.routes&&e.routes[e.ri],mins=r?r.min:3;
body=`${e.state==='loading'?'<p class="sm mute" style="margin:8px 0 0">Finding the road route…</p>':''}
${e.state==='err'?`<div class="note warn">Could not get a route. You can still set your price and try again.<br><button class="btn y" data-a="retryErr">Try again</button></div>`:''}
<div class="tiers">${PACKS.map(([t,i])=>`<button class="tier ${e.tier===t?'on':''}" data-a="tier" data-v="${t}" aria-label="${t}">${ic(i,22)}<b>${t}</b></button>`).join('')}</div>
<div class="offer ${fareCls()}"><button data-a="off" data-v="-.5" aria-label="Lower offer">${ic('minus')}</button><div class="of-mid"><b>${Mp(e.offer||1.5)}</b>${fareNote()}</div><button data-a="off" data-v=".5" aria-label="Raise offer">${ic('plus')}</button></div>
${e.step==='fare'?'':`<button class="fld where" data-a="step" data-v="route">${ic('search',20)}<b>Where to &amp; for how much?</b></button>${(S.recent||[]).slice(0,3).map((r,i)=>`<button class="srow" data-a="sug" data-v="${i}">${ic('pin',16)}<div><b>${esc(r[0])}</b><div class="sm mute">${esc(r[1])}</div></div></button>`).join('')}`}
<div class="tf" style="${e.step==='fare'?'':'display:none'}">
<div class="tfb ${e.tf==='from'?'on':''}" data-a="tf" data-v="from" data-tf="from"><span class="tfi">${ic('box',16)}</span><span style="flex:1;min-width:0"><em>From</em><input id="ef" placeholder="Type the pickup address" value="${esc(e.pickup?e.pickName:'')}" aria-label="Pickup address"></span></div>
<div class="tfb ${e.tf==='to'?'on':''}" data-a="tf" data-v="to" data-tf="to"><span class="tfi">${ic('nav',16)}</span><span style="flex:1;min-width:0"><em>To · my location</em><input id="et" placeholder="My location — type to change it" value="${esc(e.dest?e.name:'')}" aria-label="Drop-off address"></span></div>
</div>
<p class="sm mute" style="margin:8px 0 0">Type an address and press Enter. From is where the item is now, To is you.</p>
<span class="flab2">Parcel type</span>
<select id="ec" aria-label="Errand type">${ERR.map(x=>`<option ${x===e.type?'selected':''}>${x}</option>`).join('')}</select>
<input id="ed" class="f" style="margin-top:8px" placeholder="What should the runner collect?" value="${(e.desc||'').replace(/"/g,'&quot;')}" aria-label="Task">
${payBox(e)}<span class="sm mute" style="display:block;margin-top:6px">${e.tier} tier · about ${mins} min</span>
<div class="hr"></div>
<div class="arow">${ic('nav',18)}<span>Auto-accept offer of ${Mp(e.offer||1.5)}</span><button class="tgl ${e.auto?'on':''}" data-a="auto" role="switch" aria-checked="${!!e.auto}" aria-label="Auto-accept"></button></div>
<p class="sm mute" style="margin:-2px 0 10px">Plus ${M(FEE)} service fee. Nearby runners can take your offer or send their own price.</p>
<button class="btn lime w fdrv" data-a="req" ${r&&e.state==='ok'?'':'disabled'}>${ic('card',20)}<span>Find Runner</span>${ic('filter',22)}</button>`}
}
$('#mapui').innerHTML=`<div class="mtop"><button class="circ" data-a="tab" data-v="home" aria-label="Back">${ic('back')}</button><button class="circ" data-a="tab" data-v="cart" aria-label="Cart">${ic('bag')}${cnt()?`<i>${cnt()}</i>`:''}</button></div>${topCard()}
<div class="dock"><button class="loc" data-a="loc" aria-label="My location">${ic('nav',20)}</button>${S.mode==='st'&&!sel?`<div class="frail" id="frail">${railCards()}</div>`:''}<div class="sh ${snap}"><button class="grab" aria-label="Expand or collapse"></button>${svcRow()}${body}</div></div>`;
const fr=$('#frail');if(fr)fr.scrollLeft=hadScroll;
if(map){if(S.mode==='st')padMap();pins()}}

/* Reels: full-screen shoppable feed. Only the reel on screen loads its embed, like the RNB feed. */
let reelObs=null,snd=true;
const ytSrc=id=>`https://www.youtube.com/embed/${id}?enablejsapi=1&autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&fs=0`;
const ytFrame=id=>location.protocol==='file:'?'<p class="nofile">Videos cannot play from a saved file. Open the app from a web address.</p>':`<iframe src="${ytSrc(id)}" title="Product video" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" data-yt-frame></iframe>`;
/* A reel source is a YouTube id, "tt:<TikTok video id>" or "ig:<Instagram reel code>". */
const parseLink=u=>{let m;if(m=u.match(/tiktok\.com\/.*?(?:video|player\/v1)\/(\d{8,})/))return'tt:'+m[1];if(m=u.match(/instagram\.com\/(?:[\w.]+\/)?(?:reels?|p)\/([\w-]+)/))return'ig:'+m[1];if(m=u.match(/facebook\.com\/(?:watch\/?\?(?:.*&)?v=|reel\/|[\w.]+\/videos\/(?:[\w.%-]+\/)?)(\d{8,})/))return'fb:'+m[1];if(m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:shorts\/|watch\?(?:.*&)?v=|embed\/))([\w-]{11})/))return m[1];return null};
const tt=(f,type)=>f.contentWindow&&f.contentWindow.postMessage({type,'x-tiktok-player':true},'*');
const srcFrame=k=>{if(location.protocol==='file:'||!/^(tt|ig|fb):/.test(k))return ytFrame(k);const id=k.slice(3);if(k[0]==='f')return`<iframe class="fb on" title="Facebook video" src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent('https://www.facebook.com/watch/?v='+id)}&show_text=false&autoplay=true&mute=1" allow="autoplay; encrypted-media; picture-in-picture"></iframe>`;return k[0]==='t'?`<iframe class="tt on" title="TikTok video" src="https://www.tiktok.com/player/v1/${id}?autoplay=1&loop=1&controls=0&description=0&music_info=0&rel=0" allow="autoplay; encrypted-media; fullscreen"></iframe>`:`<iframe class="ig on" title="Instagram reel" src="https://www.instagram.com/reel/${id}/embed" allow="autoplay; encrypted-media"></iframe><span class="tapig">Instagram does not autoplay. Tap the video.</span>`};
window.ytReady=f=>{f.classList.add('on');if(!f.contentWindow)return;f.contentWindow.postMessage(JSON.stringify({event:'listening',id:1}),'*');yt(f,'playVideo');setTimeout(()=>yt(f,'playVideo'),900)};
const yt=(f,func)=>f.contentWindow&&f.contentWindow.postMessage(JSON.stringify({event:'command',func,args:[]}),'*');
window.addEventListener&&window.addEventListener('message',ev=>{if(!/youtube/.test(ev.origin))return;let d;try{d=JSON.parse(ev.data)}catch(e){return}const state=d.event==='onStateChange'?d.info:d.info&&d.info.playerState;if(state==null)return;
document.querySelectorAll('#reels iframe').forEach(f=>{if(f.contentWindow!==ev.source)return;
if(state===1&&!f.dataset.u){f.dataset.u=Date.now();if(snd)yt(f,'unMute')}
else if(state===2&&snd&&f.dataset.u&&Date.now()-f.dataset.u<2000){yt(f,'mute');yt(f,'playVideo');snd=false;const s=$('#reels .rsnd');if(s)s.innerHTML=ic('mute',22)}})});
const navBadge=()=>{const b=$('#nav button[data-v="cart"]');if(!b)return;let i=b.querySelector('i');if(cnt()){if(!i){i=document.createElement('i');b.appendChild(i)}i.textContent=cnt()}else if(i)i.remove()};
const fmtN=n=>n>=1000?(n/1000).toFixed(1).replace(/\.0$/,'')+'K':String(n);
const reelN=(id,salt,mult)=>1+((seed(id+salt)%97)*mult);
const handle=n=>n.toLowerCase().replace(/[^a-z0-9]/g,'');
function reelHTML(r){const p=pd(r.pid),s=st(p.sid),off=p.o&&p.o<p.p,lk=(S.rlikes||[]).includes(r.yt),sd=(S.rsaved||[]).includes(r.yt),cn=((S.rcom||{})[r.yt]||[]).length;
return `<section class="reel" data-yt="${r.yt}" data-pid="${r.pid}" ${r.own?'data-own="1"':''}><div class="rph" style="${img(p.kw,720,1280,p.id,COL[s.c])}"></div><div class="ryt"></div><div class="rshade"></div><div class="rtshade"></div>
<div class="rtop"><button data-a="radd" aria-label="Add a video">${ic('plus',18)}</button><button class="${S.feed==='f'?'on':''}" data-a="feed" data-v="f">Following</button><button class="${S.feed==='f'?'':'on'}" data-a="feed" data-v="">For you</button></div>
<div class="rrail">
<span class="rav"><span class="rav-img ph" style="${img(p.kw,120,120,p.id,COL[s.c])}"></span><b class="fal">${ic('plus',13)}</b></span>
<button class="ract ${lk?'liked':''}" data-a="rlike" data-v="${r.yt}" aria-label="Like">${ic('heart',30)}<b>${lk?'Liked':'Like'}</b></button>
<button class="ract" data-a="rcomment" data-v="${r.yt}" aria-label="Comments">${ic('chat',30)}<b>${cn||'Comment'}</b></button>
<button class="ract" data-a="rshare" data-v="${r.yt}" aria-label="Share">${ic('share',29)}<b>Share</b></button>
<button class="ract ${sd?'saved':''}" data-a="rsave" data-v="${r.yt}" aria-label="Save">${ic('bookmark',29)}<b>${sd?'Saved':'Save'}</b></button>
</div>
<div class="rsh"><div class="rmeta"><b>@${handle(s.n)}</b><button class="rfollow" data-a="follow" data-v="${s.id}">${(S.follow||[]).includes(s.id)?'Following':'Follow'}</button></div><span class="rwhere">${ic('pin',12)}${esc(s.a)} · ${km(s)} km away · ${esc(s.c)}</span><span class="rcap">${esc(r.cap)}</span><div class="ritem"><span data-a="prod" data-v="${p.id}" class="ri-img ph" style="${img(p.kw,200,200,p.id,COL[s.c])}"></span><div data-a="prod" data-v="${p.id}" style="flex:1;min-width:0"><b>${esc(p.n)}</b><span class="sm">${M(pr(p))}${off?` <s>${M(p.p)}</s>`:''} · ${esc(s.n)}</span></div><button class="btn lime" data-a="buy" data-v="${p.id}">${off?'Checkout':'Add'}</button><button class="btn g" data-a="info" data-v="${p.id}" aria-label="Request more information">${ic('chat',16)}</button></div></div></section>`}
/* A clip at videos/<product id>.mp4 plays first; YouTube is the fallback when there is none. */
function playReel(box,d){const v=document.createElement('video');v.loop=true;v.autoplay=true;v.muted=!snd;v.setAttribute('playsinline','');if(!snd)v.setAttribute('muted','');
v.onerror=()=>{if(v.parentNode===box)box.innerHTML=srcFrame(d.yt)};if(/^(tt|ig|fb):/.test(d.yt)||d.own){box.innerHTML=srcFrame(d.yt);return}v.src='videos/'+d.pid+'.mp4';box.innerHTML='';box.appendChild(v);
const p=v.play&&v.play();if(p)p.catch(e=>{if(e.name==='NotAllowedError'){v.muted=true;v.play().catch(()=>{})}})}
function reelsMount(){const host=$('#reels');if(host.dataset.built!=='1'){host.innerHTML=`<div id="reelrail">${reelList().map(reelHTML).join('')||'<div class="none">Follow a shop to see its reels here.<button class="btn lime" data-a="feed" data-v="">Back to For you</button></div>'}</div><button class="rsnd" data-a="rsnd" aria-label="Sound" aria-pressed="${snd}">${ic(snd?'vol':'mute',22)}</button>`;host.dataset.built='1'}
reelsUnmount();const rail=$('#reelrail');
reelObs=new IntersectionObserver(es=>es.forEach(e=>{const yt=e.target.querySelector('.ryt');if(!yt)return;
if(e.isIntersecting&&e.intersectionRatio>=.6){if(!yt.dataset.on){yt.dataset.yt=e.target.dataset.yt;playReel(yt,e.target.dataset);yt.dataset.on='1'}}
else if(yt.dataset.on&&(e.intersectionRatio<.2||!e.isIntersecting)){yt.innerHTML='';delete yt.dataset.on}}),{root:rail,threshold:[0,.2,.6]});
rail.querySelectorAll('.reel').forEach(r=>reelObs.observe(r))}
function reelsUnmount(){if(reelObs){reelObs.disconnect();reelObs=null}$('#reels').querySelectorAll('.ryt').forEach(y=>{y.innerHTML='';delete y.dataset.on})}

const pic=()=>S.pic||'';
document.addEventListener('change',ev=>{const t=ev.target;if(t.id!=='av'||!t.files[0])return;const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),m=Math.min(im.width,im.height);c.width=c.height=128;c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,128,128);S.pic=c.toDataURL('image/jpeg',.8);if(!save())toast('Could not save that photo');render()};im.src=URL.createObjectURL(t.files[0])});
const brand=n=>n.replace(/^TM /,''),branch=id=>ST.filter(x=>brand(x.n)===brand(st(id).n)).sort((a,b)=>km(a)-km(b))[0].id;
const norm=t=>brand(t).toLowerCase().replace(/[^a-z0-9]/g,'');
async function liveBranch(id){const s=st(id),n=norm(s.n);try{const j=await(await fetch(`https://photon.komoot.io/api/?limit=20&lat=${S.me[0]}&lon=${S.me[1]}&q=${encodeURIComponent(brand(s.n))}`)).json();
const c=j.features.filter(f=>f.properties.countrycode==='ZW'&&norm(f.properties.name||'').includes(n)).map(f=>({ll:[f.geometry.coordinates[1],f.geometry.coordinates[0]],a:f.properties.street||f.properties.district||f.properties.city||'Near you'})).sort((a,b)=>hv(S.me,a.ll)-hv(S.me,b.ll))[0];
if(!c||hv(S.me,c.ll)>hv(S.me,s.ll)-.2)return id;const nid='b'+c.ll.join('_').replace(/\./g,'d');if(!st(nid)){const x=Object.assign({},s,{id:nid,a:c.a,ll:c.ll});ST.push(x);(S.xst=S.xst||[]).push(x);save()}return nid}catch(e){return id}}
function render(){
const t=S.tab,isMap=t==='map',isReels=t==='reels';$('#mapwrap').style.display=$('#mapui').style.display=isMap?'block':'none';$('#app').style.display=(isMap||isReels)?'none':'block';$('#reels').style.display=isReels?'block':'none';$('#nav').style.display='flex';
if(isMap){initMap();if(!map){$('#app').style.display='block';$('#mapwrap').style.display=$('#mapui').style.display='none';$('#app').innerHTML=back('Places near you')+`<div class="note">${noGL?'This browser cannot draw the map because WebGL is off. Here are the stores as a list.':!window.maplibregl&&navigator.onLine!==false?'The map is loading.':'The map needs an internet connection.'}</div><div class="pgrid">${list().slice(0,60).map(pc).join('')}</div>`}else{map.resize();mapUI();tryLocate()}}
else if(isReels)reelsMount();else reelsUnmount();
if(!isMap&&!isReels)$('#app').innerHTML=({home,stores,explore,store:storePage,product,cart,checkout,orders})[t]();
const nv=[['home','home','Home'],['map','map','Map'],['reels','play','Reels'],['orders','ticket','Orders'],['cart','bag','Cart']];$('#nav').style.display='flex';const a=['store','checkout'].includes(t)?'home':t,act=myO().some(o=>!fin(o))||myE().some(e=>(e.s<4&&!old(e)));
$('#nav').innerHTML=nv.map(([k,i,l])=>`<button class="${a===k?'on':''}" data-a="tab" data-v="${k}" aria-label="${l}">${ic(i,22)}${k==='cart'&&cnt()?`<i>${cnt()}</i>`:k==='orders'&&act?'<i>•</i>':''}</button>`).join('');
if(S._f){const q=$('#q');if(q){q.focus();q.setSelectionRange(99,99)}S._f=0}}

document.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;let v=b.dataset.v;
if(['dir','pick','mapTo'].includes(a)&&!b.dataset.live&&!P.some(p=>p.sid===v)){if(!S.located)toast('Turn on location to get your nearest branch');const from=v;liveBranch(branch(from)).then(n=>{b.dataset.live='1';b.dataset.v=n;if(n!==from)toast('Nearest branch: '+st(n).n+', '+st(n).a);if(b.isConnected)b.click();else{const t=document.createElement('button');t.dataset.a=a;t.dataset.v=n;t.dataset.live='1';document.body.appendChild(t);t.click();t.remove()}});return}
if(!b.dataset.live&&['dir','pick','store','mapTo'].includes(a)){const n=branch(v);if(n!==v){v=n;toast('Nearest branch: '+st(n).n+', '+st(n).a)}}
if(a==='tab'&&v==='reels')$('#reels').dataset.built='';
if(a==='rsnd'){sndTap();return}
if(a==='xcat'){S.cat=v;S.tab='stores';scrollTo(0,0);render();return}
const J=errJob();
if(a==='step'){S.err.step=v;mapUI();return}
if(a==='sug'){const r=(S.err.step==='route'?S.sugs:S.recent)[v];S.err.dest=r[2];S.err.name=r[0];S.err.step='fare';S.err.routeKey=null;S.recent=[r,...(S.recent||[]).filter(x=>x[0]!==r[0])].slice(0,4);save();mapUI();errRoute();return}
if(['askx','keep','bid','raise','jauto','again'].includes(a)&&J){if(a==='askx')J.ask='why';if(a==='keep')J.ask=0;if(a==='bid')J.bid=Math.max(J.offer,J.bid+ +v);if(a==='jauto')J.auto=!J.auto;if(a==='raise')toast('You raised the fare');if(a==='raise'||a==='again'){J.offer=J.bid;J.offers=genOffers(J.offer).concat((J.offers||[]).filter(o=>o.real));J.until=Date.now()+LIMIT}save();mapUI();return}
if(a==='why'&&J){J.ask=1;mapUI();return}
if(a==='cancelreq'&&J){Object.assign(S.err,{dest:J.dest,name:J.name,pickup:J.pickup,pickName:J.pickName,offer:J.offer,step:'fare',routeKey:null});S.job=null;toast('Request cancelled');setTimeout(errRoute)}
if(a==='rtab'){S.rtab=v;routeList();return}
if(a==='mark'){const r=S.sugs[v],F=S.saved||[];S.saved=F.some(x=>x[0]===r[0])?F.filter(x=>x[0]!==r[0]):[r,...F];save();routeList();return}
if(a==='aoff'&&J&&!left(J)){mapUI();return}
if(a==='feed'||a==='follow'){if(a==='feed')S.feed=v;else{const F=S.follow||[];S.follow=F.includes(v)?F.filter(x=>x!==v):[...F,v];save();b.textContent=S.follow.includes(v)?'Following':'Follow';return}$('#reels').dataset.built='';reelsMount();return}
if(a==='rcomment'){const n=(S.rcom=S.rcom||{})[v]||[];$('#reels').insertAdjacentHTML('beforeend',`<div class="cm"><div class="row sp"><b>Comments</b><button data-a="cmx" aria-label="Close">${ic('x',18)}</button></div>${n.map(t=>`<p><b>${esc(t.n)}</b> ${esc(t.x)}</p>`).join('')||'<p class="mute">No comments yet.</p>'}<div class="row"><input id="cmt" class="f" placeholder="Add a comment"><button class="btn" data-a="cms" data-v="${v}">Post</button></div></div>`);return}
if(a==='cmx'||a==='cms'){const t=a==='cms'&&$('#cmt').value.trim();if(t){(S.rcom[v]=S.rcom[v]||[]).push({n:uName(),x:t,t:Date.now()});save();const c=document.querySelector(`#reels [data-a="rcomment"][data-v="${v}"] b`);if(c)c.textContent=S.rcom[v].length;toast('Comment posted')}$('#reels .cm').remove();return}
if(a==='deals'){S.x=Object.assign({},XD,{c:'All',deal:true});S.xq='';S.tab='explore';scrollTo(0,0);render();return}
if(a==='xf'){const k=b.dataset.k;S.x[k]=k==='max'?+v:k==='deal'?v==='true':v;render();return}
if(a==='xopen'){S.xo=!S.xo;render();return}
if(a==='xclear'){S.x=Object.assign({},XD);render();return}
if(a==='tab'&&v==='explore'){S.x=Object.assign({},XD);S.xq=''}
if(a==='hist'){S.hist=!S.hist;scrollTo(0,0);render();return}
if(a==='tab'&&v==='orders')S.hist=false;

if(a==='prod'){if(S.tab!=='product')S.from=S.tab;S.pid=v;S.more=false;S.tab='product';scrollTo(0,0);render();return}
if(a==='pback'){S.tab=S.from||'home';render();return}
if(a==='opt'){S.opts=S.opts||{};(S.opts[S.pid]=S.opts[S.pid]||{})[b.dataset.k]=v;save();render();return}
if(a==='more'){S.more=!S.more;render();return}
if(a==='buynow'){if(!S.cart[v])S.cart[v]=1;save();S.tab='cart';scrollTo(0,0);render();return}
if(a==='radd'){reelForm();return}
if(a==='paym'){S.paym=v;render();return}
if(a==='speed'){S.speed=v;render();return}
if(a==='del'){delete S.cart[v];save();render();return}
if(a==='co')S.draft=null;

if(a==='tab'){S.tab=v;S.snap='low';if(v!=='map'&&S.scope==='all'){S.scope='near';S.cat='All'}if(v==='map'&&!S.nav&&S.mode!=='err'&&activeJobs()){const at=autoTrack();if(at){S.mode='nav';S.nav=at;S.low=false}}else if(v!=='map'&&S.mode==='nav'){S.mode='st';S.nav=null}S.q='';S.show=null;S.err.sugg=null;scrollTo(0,0);if(S.mode==='nav'&&S.nav&&!S.nav.r)loadNav()}
else if(a==='cat')S.cat=v;else if(a==='bound'){S.bounded=!S.bounded}
else if(a==='store'){S.sid=v;S.tab='store';S.q='';scrollTo(0,0)}
else if(a==='back')S.tab='home';
else if(a==='fav'){S.favs=S.favs.includes(v)?S.favs.filter(x=>x!==v):[...S.favs,v];save();toast('Saved')}
else if(a==='inc'){S.cart[v]=(S.cart[v]||0)+1;save()}
else if(a==='dec'){if(--S.cart[v]<=0)delete S.cart[v];save()}
else if(a==='co'){S.co=v;S.tab='checkout'}
else if(a==='place'){const c=fulOf(S.co)!=='delivery',ad=c?'':$('#ad').value.trim(),ph=$('#ph').value.trim();if(!c){S.addr=$('#sv').checked?Object.assign({},S.draft):null}if((!c&&!ad)||ph.replace(/\D/g,'').length<9){toast(c?'Add a valid phone number':'Add an address and a valid phone number');return}
const pm=payOf(S.co),pf0=$('#payref')?$('#payref').value.trim().replace(/[<>"&]/g,''):'';if(pm[0]!=='cash'&&pf0.length<4){toast('Enter your '+pm[1]+' payment reference');return}
const g=groups()[S.co],t=tot(S.co,g,c),n=Date.now(),oid='o'+n;S.orders.unshift({id:oid,by:ACC.uid(),ref:'MK-'+String(n).slice(-6),t:n,hist:[n],sid:S.co,store:st(S.co).n,ful:c?'collect':'delivery',addr:[ad,$('#cy')&&$('#cy').value.trim()].filter(Boolean).join(', '),name:[$('#fn').value,$('#ln').value].join(' ').trim(),phone:ph,pids:g.map(([p,q])=>[p.id,q]),items:g.map(([p,q])=>[p.n+(OPT[okey(p.id)]?' ('+variant(p.id)+')':''),q,pr(p)]),sub:t.s,del:t.d,fee:t.f,total:t.t,s:0,method:pm[1],payref:pf0,code:String(1000+Math.floor(Math.random()*9000))});track('order',S.co);g.forEach(([p])=>delete S.cart[p.id]);save();setTimeout(()=>askKeep(g.map(([p])=>p.id)),1200);if(fulOf(S.co)==='runner'){runOrder(S.orders[0]);return}S.show=null;S.low=false;S.tab='map';S.mode='nav';S.nav={kind:'o',id:oid};toast(c?'Collection order placed. Tracking from the store.':'Delivery request sent. Tracking from the store.');render();loadNav();return}
else if(a==='adv'){const ie=v[0]==='e',o=ie?S.errands.find(x=>x.id===v):S.orders.find(x=>x.id===v),n=(ie?ERRSTAT:SL(o)).length-1;if(o.s<n){o.s++;(o.hist=o.hist||[])[o.s]=Date.now()}save()}
else if(a==='code'){const o=S.orders.find(x=>x.id===v);o.show=!o.show}
else if(a==='mode'){S.mode=v;S.show=null;S.err.sugg=null;if(v==='err'){const e=S.err;if(!e.pickup){const sh=errandShop();e.pickup=sh.ll;e.pickName=sh.n}if(!e.dest){e.dest=S.me;e.name='My location'}mapUI();errRoute();return}}else if(a==='ful'){const[sid,mode]=v.split(':');S.fulBy[sid]=mode;save()}else if(a==='rc'){const o=S.orders.find(x=>x.id===v);o.rc=!o.rc}else if(a==='pdf'){pdf(v);return}
else if(a==='filt'){S.filtOpen=!S.filtOpen;mapUI();return}
else if(a==='fset'){const[k,val]=v.split(':');S.filt[k]=k==='area'?val:(k==='sort'?val:+val);mapUI();return}
else if(a==='fclear'){S.filt={area:'',maxKm:0,maxFee:0,minRat:0,sort:'near'};mapUI();return}
else if(a==='track'||a==='dir'){S.nav=a==='dir'?{kind:'d',id:v}:{kind:v[0],id:v.slice(2)};S.tab='map';S.mode='nav';S.low=false;S.show=null;render();loadNav();return}else if(a==='navx'){S.mode='st';S.nav=null}
else if(a==='off'){S.err.touched=true;S.err.offer=Math.max(1,+(S.err.offer+ +v).toFixed(2));mapUI();return}
else if(a==='req'){const e=S.err,p=errPickup(),r=e.routes&&e.routes[e.ri];if(!p||!e.dest)return;const n=Date.now(),id='e'+n;S.errands.unshift({id,ride:e.ride||undefined,by:ACC.uid(),cust:((ACC.get()||{}).name||'').replace(/[<>"&]/g,''),phone:(ACC.get()||{}).phone||'',ref:'ME-'+String(n).slice(-6),t:n,hist:[n],c:e.type,d:e.desc,km:r?r.km:0,min:r?r.min:0,offer:e.offer,dest:e.dest,name:e.name,pickup:p.ll,pickName:p.label,coords:r?r.coords:null,offers:genOffers(e.offer),s:0,paid:e.paid,ok:e.ok,rcpt:e.rcpt||'',val:+e.val||0,rph:e.rph||'',pin:String(1000+crypto.getRandomValues(new Uint32Array(1))[0]%9000)});const auto=e.auto;S.err={type:ERR[0],desc:'',dest:null,name:'',pickup:null,pickName:'',km:0,min:0,offer:0,coords:null,auto:false,touched:false,routes:null,ri:0,state:'idle',sugg:null,tier:'Standard',tf:'to',ride:e.ride||''};S.mode='err';S.req=id;S.job=null;const J=S.errands[0];J.auto=auto;J.until=Date.now()+LIMIT;J.load=Date.now()+1200;J.bid=J.offer;save();mapUI();return}
else if(a==='auto'){S.err.auto=!S.err.auto;mapUI();return}
else if(a==='tier'){S.err.tier=v;mapUI();return}
else if(a==='tf'){S.err.tf=v;document.querySelectorAll('#mapui .tfb').forEach(x=>x.classList.toggle('on',x.dataset.tf===v));return}
else if(a==='aoff'){const [id,oid]=v.split(':'),j=S.errands.find(x=>x.id===id);if(!j)return;const o=j.offers.find(x=>x.id===oid)||j.offers[0];j.acc=o.id;j.carrierPh=o.ph||'';j.carrierCar=o.car||'';j.tel=o.tel||'';j.carrier=o.name;j.carrierBy=o.by||'';j.offer=o.fare;j.s=1;S.req=null;S.job=id;save();note(o.name+(j.ride?' is your driver':' is your runner'),j.ride?'On the way to pick you up':'On the way to collect your package',{icon:'truck',go:()=>{}});S.low=false;S.mode='nav';S.nav={kind:'e',id};mapUI();loadNav();return}
else if(a==='doff'){const [id,oid]=v.split(':'),j=S.errands.find(x=>x.id===id);if(!j)return;j.offers=j.offers.filter(x=>x.id!==oid);save();mapUI();return}
else if(a==='cancelreq'){S.errands=S.errands.filter(x=>x.id!==v);S.req=null;save();mapUI();return}
else if(a==='ealt'){S.err.ri=+v;if(!S.err.touched)S.err.offer=sugOf();mapUI();return}
else if(a==='retryErr'){S.err.routeKey=null;errRoute();return}
else if(a==='trackjob'){S.nav={kind:'e',id:v};S.mode='nav';S.low=false;render();loadNav();return}
else if(a==='loc'){tryLocate(true);return}
else if(a==='mapTo'){S.tab='map';S.mode='st';S.show=v;S.low=false;render();map&&map.jumpTo({center:ll2(st(v).ll),zoom:15});return}
else if(a==='pick'){S.show=v;S.low=false;mapUI();map&&map.jumpTo({center:ll2(st(v).ll),zoom:PZ[st(v).c]||15});return}
else if(a==='x'){S.show=null}
else if(a==='buy'){S.cart[v]=(S.cart[v]||0)+1;save();navBadge();toast(pd(v).n+' added to cart');return}
else if(a==='info'){const p=pd(v);chat(p.sid,ACC.uid(),'Hi, is '+p.n+' available?');return}
else if(a==='rlike'||a==='rsave'){const k=a==='rlike'?'rlikes':'rsaved',L=S[k]||[],on=!L.includes(v);S[k]=on?[v,...L]:L.filter(x=>x!==v);if(a==='rlike'&&on){const r=(S.myreels||[]).concat(REELS).find(r=>r.yt===v);if(r&&pd(r.pid))(S.liked=(S.liked||[]).slice(-60)).push(st(pd(r.pid).sid).c)}save();b.classList.toggle(a==='rlike'?'liked':'saved',on);b.querySelector('b').textContent=a==='rlike'?on?'Liked':'Like':on?'Saved':'Save';return}
else if(a==='rshare'){const r=(S.myreels||[]).concat(REELS).find(r=>r.yt===v);copyShare(r&&pd(r.pid)?pd(r.pid).n+' at '+st(pd(r.pid).sid).n+' on Mukoto':'Mukoto',location.origin);return}
else if(a==='scope'){if(S.mode!=='st'){S.mode='st';S.scope='near'}setScope(S.scope==='all'?'near':'all');return}
else if(a==='hretry'){liveKey='';liveLoad();return}
render()});
document.addEventListener('input',ev=>{const t=ev.target;if(t.id==='q'){S.q=t.value;if(S.tab==='map'){if(S.scope==='all')worldSearch();mapUI();const q=$('#q');q.focus();q.setSelectionRange(99,99)}else{S._f=1;render()}}else if(t.id==='ed')S.err.desc=t.value;else if(t.id==='xq'){S.xq=t.value;$('#xg').innerHTML=xItems()}else if(t.id==='et'&&S.err.step==='route')liveSearch(t.value);else if(S.tab==='checkout'&&t.id)S.draft[t.id]=t.value});
document.addEventListener('change',ev=>{const t=ev.target;if(t.id==='ec'){S.err.type=t.value;if(S.err.rcpt)return;const s=errandShop();S.err.pickup=s.ll;S.err.pickName=s.n;S.err.routeKey=null;mapUI();errRoute()}else if(t.id==='ef')typed('from',t.value);else if(t.id==='et'&&S.err.step!=='route')typed('to',t.value)});
render();tryLocate();
