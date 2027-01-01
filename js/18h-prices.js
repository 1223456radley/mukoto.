/* ---------- Prices ----------
   prices.json comes from the live data job: today's fuel prices from ZERA, and the fixed prices that places publish themselves.
   A shop's own fixed prices come from its profile. A price is never guessed: with none published, the page says so. */
let PRC={};const feedPr=()=>feed('prices.json',d=>{PRC=d||{};relook()}).then(d=>{if(d){PRC=d;relook()}});feedPr();
const pDay=d=>new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
const isFuel=s=>s&&s.c==='Fuel'&&PRC.fuel,PSERV=['Stays','Travel','Cars','Beauty','Health','Sport','Services','Sights','Events','Nightlife'];
/* "Single room $50 a night" becomes the name, the price and what it is for */
const pOwn=t=>String(t||'').split('\n').map(l=>{const m=/^(.*?)[\s,:-]*\$\s?(\d+(?:\.\d{1,2})?)\s*(.*)$/.exec(l)||/^(.*\D)[\s,:-]+(\d+(?:\.\d{1,2})?)\s*(\D*)$/.exec(l);return m&&m[1].trim()?[m[1].trim(),Mp(+m[2]),m[3].replace(/^[\s,]+/,'').trim()]:0}).filter(Boolean);
const pPub=s=>(PRC.places||[]).find(p=>p.id?'q'+p.id===s.id:p.c===s.c&&norm(p.n)===norm(s.n));
function pricesOf(s){if(!s)return null;if(isFuel(s)){const f=PRC.fuel;return{rows:[['Petrol (E20)',Mp(f.petrol),'a litre',f.zpetrol?'ZiG '+f.zpetrol.toFixed(2):''],['Diesel',Mp(f.diesel),'a litre',f.zdiesel?'ZiG '+f.zdiesel.toFixed(2):'']],note:`ZERA’s price on ${pDay(f.d)}. A station may charge less.`}}
const own=pOwn((X.profile[s.id]||{}).prices);if(own.length)return{rows:own,note:'Set by '+esc(s.n)+'.'};const p=pPub(s);return p?{rows:p.rows.map(r=>[r[0],Mp(r[1]),r[2]||'']),from:p.from,note:`${esc(p.by)}, ${pDay(p.t)}. Check with them before you go.`}:null}
const pList=R=>`<div class="plist">${R.map(([n,p,u,z])=>`<div><span>${esc(n)}</span><b>${esc(p)}${u||z?`<small>${esc([u,z].filter(Boolean).join(', '))}</small>`:''}</b></div>`).join('')}</div>`;
const pAcc=s=>{const p=pricesOf(s);return p?['Prices',pList(p.rows)+`<p class="sm mute">${p.note}</p>`,1]:PSERV.includes(s.c)&&!s.tour?['Prices','<p class="mute">Not published. Ask them for the price.</p>',1]:null};
const pFig=s=>{const p=pricesOf(s);if(!p)return null;const r=p.rows[0];return isFuel(s)?{big:'Petrol '+r[1],tag:'Diesel '+p.rows[1][1]}:{big:(p.from?'From ':'')+r[1],tag:[r[0],r[2]].filter(Boolean).join(', ')}};
const pBox=s=>{const p=pricesOf(s);return p?`<div class="box"><b>Prices</b>${pList(p.rows)}<p class="sm mute">${p.note}</p></div>`:''};
const pTags=s=>{const p=pricesOf(s);return p?`<div class="ptags">${p.rows.slice(0,3).map(r=>`<span class="ftag">${ic(isFuel(s)?'fuel':'card',14)}${esc(r[0].replace(' (E20)',''))} ${esc(r[1])}</span>`).join('')}</div>`:''};
/* On the cards: fuel shows both prices, other places show the lowest one. */
const pcP=pc;pc=s=>{const p=pricesOf(s);if(!p)return pcP(s);const t=isFuel(s)?['Petrol '+p.rows[0][1],'Diesel '+p.rows[1][1]]:[(p.from?'From ':'')+p.rows[0][1]+(p.rows[0][2]?' '+p.rows[0][2]:'')];return pcP(s).replace('<div class="pcb">',()=>`<b class="pcp">${t.map(x=>`<span>${esc(x)}</span>`).join('')}</b><div class="pcb">`)};
/* ---------- The Stays page opens with the booking sites ---------- */
const storesP=stores;stores=function(){const h=storesP();return S.cat==='Stays'&&S.coll==null&&!S.q&&TRV.length?h.replace(/<div class="pgrid/,()=>stayBook()+'<div class="pgrid'):h};
