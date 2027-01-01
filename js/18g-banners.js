/* ---------- Picture header on Home, Places and a shop's own home; picture banners on Travel and What's on ----------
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
/* Home opens with a full photo behind the logo, the buttons and the search. The page below sits on it as a rounded sheet. */
/* The first thing it says is the town you are in. Its button opens the map there. */
BN.here=()=>{const c=curCity(),t=TWN.find(t=>t.img&&norm(t.n)===norm(c)),p=Object.values(PLX).find(p=>p.c==='Cities'&&norm(p.n)===norm(c));return{img:t&&t.img,ic:'pin',tag:'You are here',t:c,s:'',a:p?`data-a="mapTo" data-live="1" data-v="${p.id}"`:'data-a="tab" data-v="map"',b:'Open the map'}};
BN.top=()=>{const h=BN.here(),s=new Set(),T=TOUR.filter(x=>x.img&&x.k!=='street').map(x=>[hv(x.ll,S.me),x]).filter(x=>x[0]<400).sort((a,b)=>a[0]-b[0]).slice(0,4).map(x=>BN.tr(x[1]));
return [...(h.img?[h]:[]),...BN.mix(T,BN.places(2))].filter(x=>!s.has(x.img)&&s.add(x.img)).slice(0,6)};
const hhInfo=(x=BN.first())=>`<div><i>${ic(x.ic,15)}${esc(x.tag)}</i><h1>${esc(x.t)}</h1>${x.s?`<em>${esc(x.s)}</em>`:''}</div><button ${x.a}>${x.b}${ic('fwd',15)}</button>`;
const hhGo=n=>{const h=$('.hh');if(!h||!BN.L.length)return;n=(n+BN.L.length)%BN.L.length;BN.at[BN.k]=n;h.querySelectorAll('.hhp img').forEach((m,i)=>{if(i===n||i===(n+1)%BN.L.length)m.src||(m.src=m.dataset.src);m.classList.toggle('on',i===n)});h.querySelector('.hhi').innerHTML=hhInfo(BN.L[n])};
/* k names the page, so each one keeps its own place in the pictures. `first` is what it says when no picture is left. The top part holds an empty .hhi for the words. */
const hero=(k,L,top,body,first=BN.here)=>{BN.L=L;BN.k=k;BN.first=first;const n=BN.at[k]=Math.min(BN.at[k]||0,Math.max(0,L.length-1));
return `<div class="hh"><div class="hhp" aria-hidden="true">${L.map((x,k)=>`<img ${k===n?'src':'data-src'}="${esc(x.img)}" class="${k===n?'on':''}" alt="" decoding="async" referrerpolicy="no-referrer">`).join('')}</div>${top.replace('<div class="hhi"></div>',()=>`<div class="hhi">${hhInfo(L[n])}</div>`)}</div><div class="hsh">${body}</div>`};
const homeB=home;home=function(){const h=homeB(),i=h.indexOf('<div class="cats');return i<0?h:hero('home',BN.top(),h.slice(0,i),h.slice(i))};
/* A shop's home: its cover and product photos. */
BN.shop=id=>{const s=st(id),f=prof(id),t=TWN.find(t=>t.img&&norm(t.n)===norm(cityAt(s.ll))),shot=p=>det(p.id).photo||PH[p.kw]&&upic(PH[p.kw],900);return{s,img:f.cover||t&&t.img||'',P:ownList().map(p=>[p,shot(p)]).filter(x=>x[1]).slice(0,5)}};
const bizHomeB=bizHome;bizHome=id=>{const h=bizHomeB(id),i=h.indexOf('<div class="rail"><button class="story you"');if(i<0)return h;const {s,img,P:L}=BN.shop(id),open=!(S.closed||{})[id],me=()=>({img:img||L[0]&&L[0][1],ic:'store',tag:'Your shop',t:s.n,s:(open?'Open':'Closed')+(s.h?' · '+s.h:''),a:'data-p="store"',b:'View store'});
return hero('shop',[me(),...L.map(([p,u])=>({img:u,ic:'box',tag:'Your product',t:p.n,s:M(p.o||p.p),a:`data-p="open" data-v="${p.id}"`,b:'Edit'}))].filter((x,k,A)=>x.img&&A.findIndex(y=>y.img===x.img)===k),h.slice(0,i),h.slice(i),me)};
let hhX=null;document.addEventListener('touchstart',ev=>{hhX=ev.target.closest&&ev.target.closest('.hh')&&!ev.target.closest('.ask,#sxr')?ev.touches[0].clientX:null},{passive:true});
document.addEventListener('touchend',ev=>{if(hhX===null)return;const d=ev.changedTouches[0].clientX-hhX;hhX=null;if(Math.abs(d)>45){BN.hold=Date.now();hhGo((BN.at[BN.k]||0)+(d<0?1:-1))}},{passive:true});
document.addEventListener('error',ev=>{const m=ev.target;if(!m.closest||!m.closest('.hhp'))return;const u=m.dataset.src||m.getAttribute('src'),k=BN.L.findIndex(x=>x.img===u);if(k<0)return;BN.L.splice(k,1);m.remove();if(BN.L.length)hhGo(Math.min(BN.at[BN.k]||0,BN.L.length-1));else $('.hhi').innerHTML=hhInfo()},true);
const storesB=stores;stores=function(){const h=storesB();if(S.coll==='travel')return h.replace('<div class="tabsr">',()=>banners('travel',BN.sights(5))+'<div class="tabsr">');if(S.coll!=null&&S.coll!=='')return h;const i=h.indexOf('</h1>')+5,all=S.cat==='All',me=()=>({...BN.here(),ic:all?'pin':CI[S.cat]||'store',tag:all?'Places near you':S.cat+' near you'}),L=BN.mix(BN.places(4),all?BN.sights(2):[]);
return hero('places:'+S.cat,[me(),...L].filter(x=>x.img),`<div class="row sp hrow"><span></span><div class="row" style="gap:8px"><button class="circ" data-a="tab" data-v="home" aria-label="Back">${ic('back')}</button><button class="circ" data-loc="open" aria-label="Location">${ic('pin')}</button></div></div><div class="hhi"></div>${ask('Search places near you')}`,h.slice(i),me)};
const evListB=evList;evList=function(){return (evc||evq||evs?'':banners('events',BN.events(5)))+evListB()};
/* A page is drawn again when something changes, so the banner goes back to where it was. */
const renderB=render;render=function(){renderB();document.querySelectorAll('.fbs').forEach(b=>{const n=BN.at[b.dataset.bn];if(n&&n<b.children.length){b.style.scrollBehavior='auto';b.scrollLeft=n*bnStep(b);b.style.scrollBehavior='';bnDots(b)}})};
document.addEventListener('scroll',ev=>{const b=ev.target;if(b.classList&&b.classList.contains('fbs'))bnDots(b)},true);
document.addEventListener('pointerdown',ev=>{if(ev.target.closest&&ev.target.closest('.fbs'))BN.hold=Date.now()},true);
document.addEventListener('error',ev=>{const b=ev.target.closest&&ev.target.closest('.fbs>button');if(!b)return;const f=b.parentNode,d=f.parentNode.querySelector('.fbd s:last-child');b.remove();d&&d.remove();if(!f.children.length)f.parentNode.remove()},true);
setInterval(()=>{if(calm()||document.hidden||Date.now()-BN.hold<9000||!$('#gate').hidden)return;if($('.hh')&&!$('#sh')&&!document.body.classList.contains('sx')&&scrollY<360&&BN.L.length>1)return hhGo((BN.at[BN.k]||0)+1);const b=$('#sh')?$('#sh .fbs'):$('#app .fbs');if(!b||b.children.length<2)return;const r=b.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const n=bnDots(b)+1;b.scrollTo({left:n>=b.children.length?0:n*bnStep(b),behavior:'smooth'})},4800);
