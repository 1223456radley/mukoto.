/* The map inside the Android and iPhone apps is this map. The app opens /?map=1 and tells it who and
   where the shopper is; the map tells the app what changed. Nothing here runs in a normal browser.
   App to map:  mukotoMap({me:[lat,lng],cart:{p1:2},orders:[...],go:{store|place|track|mode}})
   Map to app:  {cart:{p1:2}} · {errands:[...]} · {tab:'home'|'cart'|'orders'|'reels'} */
if(PHM){
document.head.insertAdjacentHTML('beforeend','<style>.phm #nav,.phm #brand,.phm #gate,.phm .sea-bar,.phm .sea-fall,.phm .sea-hi{display:none!important}.phm #mapui .mtop [data-v="cart"]{display:none}</style>');
const tell=m=>{const t=JSON.stringify(m);try{window.MukotoApp?(MukotoApp.postMessage?MukotoApp.postMessage(t):MukotoApp.post(t)):webkit.messageHandlers.mukoto.postMessage(t)}catch(e){}};
let last='',quiet=false,opened=false,page=false;
const share=()=>{if(quiet)return;const m={cart:{...S.cart},errands:S.errands.filter(e=>e.by===ACC.uid()).slice(0,30).map(e=>({id:String(e.id),type:e.c||'',notes:e.d||'',fare:+e.offer||0,km:+e.km||0,s:Math.min(e.s,4),t:e.t}))},j=JSON.stringify(m);if(j!==last){last=j;tell(m)}};
const svM=save;save=function(){const r=svM();share();return r};
/* Pages the phone app has itself open there. A shop or product page opened from a pin stays here, with its own way back to the map. */
const OUT=['home','cart','orders','reels','checkout'];
const rdM=render;render=function(){if(OUT.includes(S.tab)){const t=S.tab;S.tab='map';if(t!=='home'||opened&&!page)tell({tab:t==='checkout'?'cart':t})}opened=true;page=S.tab!=='map';rdM();share()};
window.mukotoMap=d=>{quiet=true;try{
if(d.me){S.me=d.me;S.located=true}
if(d.cart)S.cart=d.cart;
if(d.orders){const ids=new Set(d.orders.map(o=>o.id));S.orders=S.orders.filter(o=>!o.ph||ids.has(o.id));d.orders.forEach(o=>{const x=S.orders.find(y=>y.id===o.id),s=st(o.sid);if(!s)return;const v={...o,ph:1,by:ACC.uid(),store:s.n,items:o.items||[]};x?Object.assign(x,v):S.orders.push(v)})}
if(d.go){const g=d.go;$('#sh')?.remove();S.tab='map';S.low=false;S.show=null;
if(g.store&&st(g.store)){S.mode='nav';S.nav={kind:'d',id:g.store}}
else if(g.place){S.mode='nav';S.nav={kind:'x',title:g.place.n,sub:g.place.a||'',to:g.place.ll}}
else if(g.track){const id=g.track.slice(2),k=g.track[0];if((k==='o'?S.orders:S.errands).some(o=>String(o.id)===id)){S.mode='nav';S.nav={kind:k,id}}}
else if(g.mode==='errand'){S.mode='err';S.nav=null}else{S.mode='st';S.nav=null}}
last='';render();if(S.mode==='nav'&&S.nav)loadNav()}finally{quiet=false}};
S.tab='map';S.mode='st';render();addEventListener('load',()=>{const w=()=>{render();tell({ready:1})};setTimeout(w,60)});
}
