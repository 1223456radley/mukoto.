/* ---------- Picture banners: Home, Places, Travel and What's on ----------
   Same design as the R&B app. Only real photos: organisers' posters, places' own pictures and photos of sights and towns.
   They move on by themselves, stop while someone is touching them, and each one opens what it shows. */
const BN={at:{},hold:0,
own:s=>{const x=siteOf(s);return s.pic&&!s.tour?s.pic:x&&x.img&&LRT[x.img]!==-1?x.img:''},
ev:e=>({img:e.img,poster:1,ic:'ticket',tag:evDt(e).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})+(e.t?' · '+e.t:''),t:e.n,s:[e.v,e.c].filter(Boolean).join(', '),a:`data-ev="${e.i}"`,b:e.x?'See event':'Get tickets'}),
tr:t=>({img:t.img,ic:'star',tag:t.town||'Zimbabwe',t:t.n,s:kmT(PLX['q'+t.id])+' from you',a:`data-tr="${t.id}"`,b:'See the story'}),
st:s=>({img:BN.own(s),ic:'store',tag:s.c,t:s.n,s:[s.a,kmT(s)].filter(Boolean).join(' · '),a:`data-a="store" data-v="${s.id}"`,b:'Have a look'}),
events:n=>feat('events')?evNear().filter(e=>e.img&&!e.x&&(e.d>evDay()||!e.t||new Date(e.d+'T'+e.t+'+02:00')>Date.now()-36e5)).slice(0,n).map(BN.ev):[],
sights:n=>{const s=new Set();return TOUR.filter(t=>t.img&&!s.has(t.img)&&s.add(t.img)).map(t=>[hv(t.ll,S.me)+(t.k==='street'?500:0),t]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>BN.tr(x[1]))},
places:n=>{const s=new Set();return list().filter(x=>BN.own(x)).filter(x=>{const i=BN.own(x);return !s.has(i)&&s.add(i)}).slice(0,n).map(BN.st)},
mix:(...L)=>{const o=[];for(let i=0;L.some(l=>l[i]);i++)L.forEach(l=>l[i]&&o.push(l[i]));return o}};
const bnPic=(u,c='')=>`<img src="${esc(u)}" class="${c}" alt="" decoding="async" referrerpolicy="no-referrer">`;
const banners=(k,L)=>L.length?`<div class="fbn" role="group" aria-label="Highlights"><div class="fbs" data-bn="${k}">${L.map(x=>`<button ${x.a} class="${x.poster?'pst':''}" aria-label="${esc(x.t)}. ${x.b}">${bnPic(x.img)}${x.poster?bnPic(x.img,'pt'):''}<i>${ic(x.ic,15)}${esc(x.tag)}</i><span><b>${esc(x.t)}</b><em>${esc(x.s)}</em></span><u>${x.b}${ic('fwd',15)}</u></button>`).join('')}</div>${L.length>1?`<div class="fbd" aria-hidden="true">${L.map((_,i)=>`<s class="${i?'':'on'}"></s>`).join('')}</div>`:''}</div>`:'';
const bnStep=b=>b.children[1]?b.children[1].offsetLeft-b.children[0].offsetLeft:1;
const bnDots=b=>{const end=b.scrollLeft+b.clientWidth>=b.scrollWidth-4,n=end&&b.scrollLeft>4?b.children.length-1:Math.round(b.scrollLeft/bnStep(b));BN.at[b.dataset.bn]=n;b.parentNode.querySelectorAll('.fbd s').forEach((d,i)=>d.classList.toggle('on',i===n));return n};
const homeB=home;home=function(){const h=homeB(),i=h.indexOf('<div class="h">'),x=banners('home',BN.mix(BN.events(2),BN.sights(2),BN.places(2)));return i<0?h+x:h.slice(0,i)+x+h.slice(i)};
const storesB=stores;stores=function(){const h=storesB();if(S.coll==='travel')return h.replace('<div class="tabsr">',()=>banners('travel',BN.sights(5))+'<div class="tabsr">');if(S.q||S.coll!=null&&S.coll!=='')return h;const i=h.indexOf('<div class="pgrid"');return i<0?h:h.slice(0,i)+banners('places',BN.mix(BN.places(4),S.cat==='All'?BN.sights(3):[]))+h.slice(i)};
const evListB=evList;evList=function(){return (evc||evq||evs?'':banners('events',BN.events(5)))+evListB()};
/* A page is drawn again when something changes, so the banner goes back to where it was. */
const renderB=render;render=function(){renderB();document.querySelectorAll('.fbs').forEach(b=>{const n=BN.at[b.dataset.bn];if(n&&n<b.children.length){b.style.scrollBehavior='auto';b.scrollLeft=n*bnStep(b);b.style.scrollBehavior='';bnDots(b)}})};
document.addEventListener('scroll',ev=>{const b=ev.target;if(b.classList&&b.classList.contains('fbs'))bnDots(b)},true);
document.addEventListener('pointerdown',ev=>{if(ev.target.closest&&ev.target.closest('.fbs'))BN.hold=Date.now()},true);
document.addEventListener('error',ev=>{const b=ev.target.closest&&ev.target.closest('.fbs>button');if(!b)return;const f=b.parentNode,d=f.parentNode.querySelector('.fbd s:last-child');b.remove();d&&d.remove();if(!f.children.length)f.parentNode.remove()},true);
setInterval(()=>{if(calm()||document.hidden||Date.now()-BN.hold<9000||!$('#gate').hidden)return;const b=$('#sh')?$('#sh .fbs'):$('#app .fbs');if(!b||b.children.length<2)return;const r=b.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const n=bnDots(b)+1;b.scrollTo({left:n>=b.children.length?0:n*bnStep(b),behavior:'smooth'})},4800);
