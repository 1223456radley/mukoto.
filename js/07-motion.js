/* Automatic route: whichever shop or place is chosen on the map gets its road route, distance and drive time without asking. */
const TR={},trKey=s=>s.id+'@'+S.me.map(x=>x.toFixed(3));let trT,trBusy={};
const trip=s=>TR[trKey(s)];
async function askTrip(s){const k=trKey(s);if(TR[k]||trBusy[k]||hv(S.me,s.ll)>1500)return TR[k];trBusy[k]=1;try{const r=(await getRoutes(S.me,s.ll,'car',0))[0];if(r)TR[k]={k:r.k,m:r.m,c:r.c}}catch(e){}delete trBusy[k];return TR[k]}
const tripTxt=s=>{const t=trip(s);return t?dur(t.m):''};
function showTrip(s){const t=s&&trip(s);document.querySelectorAll('[data-trip]').forEach(e=>{const x=st(e.dataset.trip),y=x&&trip(x);if(y)e.textContent=e.dataset.k?`${dur(y.m)} · ${kmF(y.k)}`:dur(y.m)});
if(!t||!map||S.tab!=='map'||S.mode!=='st'||(S.show||S.act)!==s.id)return;drawRoute(t.c)}
function autoRoute(fit){clearTimeout(trT);const s=st(S.show||S.act);if(!s||S.tab!=='map'||S.mode!=='st')return;if(trip(s)){showTrip(s);if(fit)fitTrip(s);return}clearLine();trT=setTimeout(async()=>{if(await askTrip(s)&&(S.show||S.act)===s.id){showTrip(s);fitTrip(s)}},450)}
const clearLine=()=>{if(map)['rtw','rt'].forEach(l=>{if(map.getLayer(l))map.removeLayer(l)});if(map&&map.getSource('rt'))map.removeSource('rt')};
function fitTrip(s){const t=trip(s);if(!t||!map||S.mode!=='st'||S.tab!=='map'||gd)return;const x=t.c.map(p=>p[1]),y=t.c.map(p=>p[0]);railBusy=true;map.fitBounds([[Math.min(...x),Math.min(...y)],[Math.max(...x),Math.max(...y)]],{padding:{top:24,bottom:26,left:46,right:46},maxZoom:15.5,duration:700})}
const pinsR=pins;pins=function(){pinsR();if(S.tab==='map'&&S.mode==='st')autoRoute()};
const actR=actOnly;actOnly=function(){actR();autoRoute(true)};
const nearR=nearView;nearView=function(){nearR();const s=list()[0];if(s&&!S.show&&!S.act&&S.scope==='near'){S.act=s.id;actOnly()}};
/* Compact store line: place, hours, rating and drive time together. */
const factLine=s=>{setTimeout(()=>askTrip(s).then(()=>showTrip(s)),60);return `<span class="facts"><span>${ic('pin',14)}${esc(placeLine(s))}</span>${s.h?`<span>${ic('clock',14)}${esc(s.h)}</span>`:''}${s.r?`<span>${ic('star',14)}${s.r}</span>`:''}<span>${ic('car',14)}<i data-trip="${s.id}">${tripTxt(s)||kmT(s)}</i></span></span>`};
/* The map sheet: follow the finger, settle on tags, search or the full list. Redraws wait until the finger lifts. */
let mapLate=false;const mapUIr=mapUI;mapUI=function(){if(gd&&gd.on){mapLate=true;return}mapUIr();const c=$('#mapui .rail .chip.on');if(c)c.parentElement.scrollLeft=Math.max(0,c.offsetLeft-c.parentElement.offsetLeft-60)};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
let sheetGo=()=>{};
const GZ='#mapui .grab,#mapui .sh>.svc,#mapui .sh>.htags,#mapui .sh>.row.sp:not(:has(input))';
document.addEventListener('pointerdown',ev=>{const g=ev.target.closest&&ev.target.closest(GZ);if(!g||ev.button>0||NV.on&&!g.matches('.grab'))return;ev.stopImmediatePropagation();const sh=g.closest('.sh');sh.getAnimations().forEach(a=>a.finish());gd={y:ev.clientY,x:ev.clientX,dy:0,sh,h:sh.offsetHeight,t:performance.now(),v:0,ly:ev.clientY,lt:performance.now(),grab:g.matches('.grab'),id:ev.pointerId,on:false}},true);
document.addEventListener('pointermove',ev=>{if(!gd)return;ev.stopImmediatePropagation();if(ev.pointerId!==gd.id)return;gd.dy=ev.clientY-gd.y;const n=performance.now();if(n>gd.lt)gd.v=.7*(ev.clientY-gd.ly)/(n-gd.lt)+.3*gd.v;gd.ly=ev.clientY;gd.lt=n;
if(!gd.on){if(Math.abs(ev.clientX-gd.x)>10&&Math.abs(ev.clientX-gd.x)>Math.abs(gd.dy)){gd=null;return}if(Math.abs(gd.dy)<6)return;gd.on=true;try{gd.sh.setPointerCapture(gd.id)}catch(e){}}
setH(gd.sh,gd.h-gd.dy)},true);
let gdEat=0;const gdEnd=ev=>{if(!gd)return;ev.stopImmediatePropagation();const g=gd;if(!g.on){gd=null;if(g.grab&&ev.type==='pointerup'){gdEat=Date.now();snapStep(0)}return}gdEat=Date.now();const late=mapLate,k=hKey();mapLate=false;gd=null;HG[k]=g.sh.offsetHeight/innerHeight;keepH();if(late)mapUI();else if(map&&S.mode==='st'&&S.tab==='map')padMap()};
['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,gdEnd,true));
document.addEventListener('click',ev=>{if(Date.now()-gdEat<350&&ev.target.closest&&ev.target.closest(GZ)){ev.stopImmediatePropagation();ev.preventDefault()}},true);
/* Search from the collapsed sheet. */
document.addEventListener('click',ev=>{if(!ev.target.closest('[data-find]'))return;const from=$('#mapui .sh').offsetHeight;S.mode='st';S.show=null;HG.st=.45;mapUI();sheetGo(from);const q=$('#mapui #q');q&&q.focus({preventScroll:true})});
/* A category with nothing on screen opens out to where its places are. */
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-a=cat]');if(!t||S.tab!=='map'||S.scope!=='all'||!map)return;setTimeout(()=>{if(!hubList().length){const L=Object.values(PLX).filter(s=>s.c===S.cat).sort((a,b)=>km(a)-km(b)).slice(0,6).concat({ll:S.me});if(L.length<2)return;const x=L.map(s=>s.ll[1]),y=L.map(s=>s.ll[0]);map.fitBounds([[Math.min(...x),Math.min(...y)],[Math.max(...x),Math.max(...y)]],{padding:40,maxZoom:12,duration:900})}},30)});
/* Motion: pages glide in, sheets rise, pop-ups scale. Nothing moves for people who ask their phone for less motion. */
let pgKey='',pgN=0;const pgOf=()=>S.tab==='biz'?'b'+B().tab+(B().tab==='hub'?ht:'')+(B().tab==='map'?bmt:''):S.tab+(meOn?'me':'')+(S.tab==='store'?S.sid:S.tab==='product'?S.pid:'');
const DEEP={home:0,stores:1,explore:1,store:2,product:3,cart:3,checkout:4};
const rdM=render;render=function(){const was=pgKey;rdM();const k=pgOf();if(k===was)return;pgKey=k;if(!was||calm())return;const a=$('#app'),d=DEEP[S.tab]??1,back=d<pgN;pgN=d;if(a.style.display!=='none'){a.classList.remove('pgi','pgb');void a.offsetWidth;a.classList.add(back?'pgb':'pgi');clearTimeout(a._t);a._t=setTimeout(()=>a.classList.remove('pgi','pgb'),520)}
if(S.tab==='map'||S.tab==='biz'&&B().tab==='map'){const d=$('#mapui .dock')||$('#mapui .sh');d&&d.animate([{transform:'translateY(60px)',opacity:0},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)'})}};
const shM=sheet;sheet=function(...a){const had=!!$('#sh');shM(...a);const n=$('#sh');if(n&&!had&&!calm())n.animate([{transform:'translateY(9%)',opacity:0},{transform:'none',opacity:1}],{duration:300,easing:'cubic-bezier(.22,1,.36,1)'})};
document.addEventListener('click',ev=>{const c=ev.target.closest('#sh [data-s=close],#picker [data-loc=close]');if(!c||calm())return;const o=c.closest('#sh,#picker'),g=o.cloneNode(true);g.removeAttribute('id');g.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));g.setAttribute('aria-hidden','true');g.className='shgo';g.style.cssText=o.style.cssText+';pointer-events:none';const y=o.scrollTop;setTimeout(()=>{if(o.isConnected)return;document.body.append(g);g.scrollTop=y;g.animate([{transform:'none',opacity:1},{transform:'translateY(9%)',opacity:0}],{duration:200,easing:'ease-in'}).onfinish=()=>g.remove()},0)},true);
