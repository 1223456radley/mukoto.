/* ---------- Saved: items, stores and videos in one place ---------- */
let svt='items',lastUid='';
const snapOf=v=>{const p=pd(v);if(p){const s=st(p.sid)||{};return{k:'p',n:p.n,p:p.p,o:p.o||null,im:ownShot(p.id)||'',s:{id:s.id,n:s.n,a:s.a,c:s.c,ll:s.ll,h:s.h,r:s.r}}}const s=st(v);return s?{k:'s',n:s.n,s:{id:s.id,n:s.n,a:s.a,c:s.c,ll:s.ll,h:s.h,r:s.r}}:null};
/* Shops found on the live map are remembered with whatever was saved from them, so nothing disappears after a refresh. */
function restoreKeeps(){S.keepx=S.keepx||{};S.reports=S.reports||[];for(const v of S.favs||[]){const k=S.keepx[v];if(!k){const x=snapOf(v);if(x)S.keepx[v]=x;continue}if(k.s&&k.s.id&&!st(k.s.id)&&k.s.ll)PLX[k.s.id]=Object.assign({v:1},k.s)}}
const savedItems=()=>(S.favs||[]).filter(v=>((S.keepx||{})[v]||{}).k==='p'||pd(v)),savedStores=()=>(S.favs||[]).filter(v=>!pd(v)&&(((S.keepx||{})[v]||{}).k==='s'||st(v))),savedVids=()=>(S.rsaved||[]).map(y=>(S.myreels||[]).concat(REELS).find(r=>r.yt===y&&pd(r.pid))).filter(Boolean);
const savedN=()=>savedItems().length+savedStores().length+savedVids().length;
const unsave=v=>{S.favs=S.favs.filter(x=>x!==v);if(S.keepx)delete S.keepx[v];save()};
function savedPage(){restoreKeeps();const I_=savedItems(),T=savedStores(),V=savedVids(),row=(pic,t,sub,open,act,v,k)=>`<div class="box svr"><button class="svo" ${open}><span class="ph" style="${pic}"></span><span><b>${esc(t)}</b><small>${sub}</small></span></button><div class="row">${act}<button class="circ" data-l="unsave" data-k="${k}" data-v="${esc(v)}" aria-label="Remove ${esc(t)} from saved">${ic('x',17)}</button></div></div>`;
const L=svt==='items'?I_.map(v=>{const p=pd(v),k=(S.keepx||{})[v]||{},sh=p?st(p.sid):null,gone=!p||X.stock[v]===0,was=(S.bought||{})[v];return row(p?img(p.kw,200,200,p.id,COL[sh.c]):'background:#e4e4e8',p?p.n:k.n,`${p?M(pr(p)):'No longer sold'}${sh?' · '+esc(sh.n):''}${was?' · <em>Bought</em>':''}`,p?`data-shut data-a="prod" ${PLX[p.sid]?'data-live="1"':''} data-v="${v}"`:'disabled',p&&!gone?`<button class="ftag" data-l="cart" data-v="${v}">${S.cart[v]?'In cart':'Add to cart'}</button>`:p?'<span class="tg">Sold out</span>':'',v,'f')}):svt==='stores'?T.map(v=>{const s=st(v);return row(sImg(s,200,200),s.n,esc(placeLine(s)),`data-shut data-a="store" data-live="1" data-v="${v}"`,'',v,'f')}):V.map(r=>{const p=pd(r.pid);return row(/^[\w-]{11}$/.test(r.yt)?`background-image:url(https://i.ytimg.com/vi/${r.yt}/hqdefault.jpg)`:img(p.kw,200,200,p.id,COL[st(p.sid).c]),p.n,esc(st(p.sid).n),`data-shut data-q="reel" data-v="${esc(r.yt)}"`,'',r.yt,'r')});
const no={items:['heart','Nothing saved yet','Tap the heart on any product to keep it here.'],stores:['store','No saved stores','Tap the heart on a store page to keep it here.'],videos:['bookmark','No saved videos','Tap Save on a video in Reels to keep it here.']}[svt];
sheet('Saved',`<div class="htags">${[['items','Items',I_.length],['stores','Stores',T.length],['videos','Videos',V.length]].map(([k,l,n])=>`<button data-l="svt" data-v="${k}" class="${svt===k?'on':''}">${l} ${n}</button>`).join('')}</div><div style="margin-top:14px">${L.join('')||igNone(no[0],no[1],no[2],`<button class="btn" data-shut data-a="tab" data-v="${svt==='videos'?'reels':svt==='stores'?'stores':'explore'}">Look around</button>`)}</div>`)}
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-l]');if(!t)return;const a=t.dataset.l,v=t.dataset.v;
if(a==='saved'){svt=v||'items';savedPage()}else if(a==='svt'){svt=v;savedPage()}
else if(a==='unsave'){const r=t.dataset.k==='r',old=r?[...S.rsaved]:[...S.favs],k=(S.keepx||{})[v];if(r){S.rsaved=S.rsaved.filter(x=>x!==v);save()}else unsave(v);savedPage();render();undoBar('Removed from Saved',()=>{if(r)S.rsaved=old;else{S.favs=old;if(k)S.keepx[v]=k}save();render();if($('#sh'))savedPage()})}
else if(a==='cart'){if(S.cart[v]){$('#sh')?.remove();S.tab='cart';meOn=false;render();return}S.cart[v]=1;save();navBadge();savedPage();toast('Added to your cart')}});
let undoT;function undoBar(txt,fn){$('#undo')?.remove();const d=document.createElement('div');d.id='undo';d.innerHTML=`<span>${esc(txt)}</span><button>Undo</button>`;d.querySelector('button').onclick=()=>{d.remove();fn()};document.body.append(d);clearTimeout(undoT);undoT=setTimeout(()=>d.remove(),5000)}
/* Saving or removing with the heart keeps a copy of what was saved and says which happened. */
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-a=fav]');if(!t)return;ev.stopImmediatePropagation();const v=t.dataset.v,on=!S.favs.includes(v);S.keepx=S.keepx||{};if(on){S.favs=[...S.favs,v];const k=snapOf(v);if(k)S.keepx[v]=k;save()}else unsave(v);render();toast(on?'Saved':'Removed from Saved')},true);
/* After buying something that was saved: keep it or not. */
function askBox(h){const was=$('#ask');if(was){was.onclick=null;was.classList.add('still');was.firstElementChild.innerHTML=h;return was}const d=document.createElement('div');d.id='ask';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.innerHTML=`<div>${h}</div>`;document.body.append(d);return d}
function askKeep(ids,done){ids=ids.filter(v=>S.favs.includes(v));S.bought=S.bought||{};ids.forEach(v=>S.bought[v]=Date.now());save();if(!ids.length){done&&done();return}const n=ids.length,p=pd(ids[0])||(S.keepx||{})[ids[0]]||{};const d=askBox(`<h2>Keep ${n===1?'this':'these'} in Saved?</h2><p class="mute">You bought ${n===1?esc(p.n||'this item'):n+' saved items'}.</p><button class="btn w" data-kp="1">Keep in Saved</button><button class="btn g w" data-kp="0">Remove from Saved</button>`);d.onclick=e=>{const b=e.target.closest('[data-kp]');if(!b)return;d.remove();if(b.dataset.kp==='0'){ids.forEach(unsave);render()}done&&done()}}
/* ---------- Friday check-in ---------- */
const wkOf=(d=new Date())=>{const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+2)%7));return x.getFullYear()+'-'+(x.getMonth()+1)+'-'+x.getDate()};
/* Opens from Friday 12:00 and stays available until Sunday night for anyone who was offline. */
const wkOpen=(d=new Date())=>{const k=d.getDay();return k===5&&d.getHours()>=12||k===6||k===0};
function wkItems(){const cart=Object.keys(S.cart||{}).filter(v=>pd(v)),since=Date.now()-14*864e5,got=new Set(myO().filter(o=>o.t>since).flatMap(o=>o.items.map(i=>o.sid+'|'+i[0]))),bt=S.bought||{},L=[];
savedItems().filter(v=>pd(v)&&!cart.includes(v)&&!bt[v]&&!got.has(pd(v).sid+'|'+pd(v).n)).forEach(v=>L.push({k:'item',v}));
[...new Set((S.msgs||[]).filter(m=>m.u===ACC.uid()&&!m.biz&&m.t>Date.now()-8*864e5).map(m=>m.sid))].filter(sid=>st(sid)&&!L.some(x=>pd(x.v).sid===sid)&&!myO().some(o=>o.sid===sid&&o.t>since)).forEach(sid=>L.push({k:'shop',v:sid}));
return L.slice(0,8).concat(cart.slice(0,8).map(v=>({k:'cart',v})))}
let WK=null;
function weekly(force){if(!feat('checkin')||WK||!ACC.get()||ACC.biz()||!force&&(!wkOpen()||S.wk===wkOf()||(S.wkLater||0)>Date.now()))return;if(!force&&(NV.on||S.tab==='checkout'||$('#sh')||$('#ask')||$('#ok')||!$('#gate').hidden||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)))return;
const Q=wkItems();if(!Q.length){if(!force){S.wk=wkOf();save()}return false}WK={Q,i:-1,yes:0};wkDraw();return true}
const wkEnd=()=>{S.wk=wkOf();save();const y=WK.yes;WK=null;$('#ask')?.remove();render();toast(y?'Thank you. That helps shops and shoppers.':'Thank you');srvPush&&srvPush()};
function wkDraw(){const q=WK.Q[WK.i],n=WK.Q.length;if(WK.i>=n){wkEnd();return}
if(WK.i<0){askBox(`<span class="aski">${ic('check',30)}</span><h2>Did you find what you were looking for?</h2><p class="mute">A quick Friday check on ${n} thing${n>1?'s':''} you saved, asked about or left in your cart.</p><button class="btn w" data-wk="go">Start</button><button class="btn g w" data-wk="later">Ask me later</button>`);return}
const p=q.k==='shop'?null:pd(q.v),s=p?st(p.sid):st(q.v);if(!s){WK.i++;wkDraw();return}
const head=`<div class="askp">${WK.Q.map((_,i)=>`<i class="${i<=WK.i?'on':''}"></i>`).join('')}</div><span class="askph ph" style="${p?img(p.kw,360,260,p.id,COL[s.c]):sImg(s,360,260)}"></span><b class="askn">${esc(p?p.n:s.n)}</b><p class="mute sm">${p?M(pr(p))+' · '+esc(s.n):'You messaged this shop'}</p>`;
if(q.yes){askBox(head+`<h2>How did you pay?</h2><div class="fulrow askpay">${[['cash','Cash'],['ecocash','EcoCash'],['bank','Bank'],['other','Other']].map(([k,l])=>`<button class="ftag ${q.pay===k?'on':''}" data-wk="pay" data-v="${k}">${l}</button>`).join('')}</div>${p&&S.favs.includes(q.v)?`<h2>Keep it in Saved?</h2><button class="btn w" data-wk="keep" ${q.pay?'':'disabled'}>Keep in Saved</button><button class="btn g w" data-wk="drop" ${q.pay?'':'disabled'}>Remove from Saved</button>`:`<button class="btn w" data-wk="keep" ${q.pay?'':'disabled'}>Next</button>`}`);return}
if(q.k==='cart')askBox(head+`<h2>This is still in your cart</h2><button class="btn w" data-wk="buy">Buy it now</button><button class="btn g w" data-wk="yes">I already bought it</button><div class="row" style="gap:8px"><button class="btn g w" data-wk="stay">Keep in cart</button><button class="btn g w" data-wk="out">Remove</button></div>`);
else askBox(head+`<h2>${p?'Did you buy it?':'Did you buy from them?'}</h2><button class="btn w" data-wk="yes">Yes, I bought it</button><button class="btn g w" data-wk="no">No, I didn’t buy it</button>`)}
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-wk]');if(!t||!WK)return;const a=t.dataset.wk,q=WK.Q[WK.i],nxt=()=>{WK.i++;save();wkDraw()};
if(a==='go'){WK.i=0;wkDraw()}else if(a==='later'){S.wkLater=Date.now()+3*36e5;save();WK=null;$('#ask').remove()}
else if(a==='yes'){q.yes=1;wkDraw()}else if(a==='pay'){q.pay=t.dataset.v;wkDraw()}
else if(a==='no'){report(q,false);nxt()}
else if(a==='keep'||a==='drop'){report(q,true);WK.yes++;if(q.k==='cart')delete S.cart[q.v];if(pd(q.v)){(S.bought=S.bought||{})[q.v]=Date.now();if(a==='drop')unsave(q.v)}navBadge();nxt()}
else if(a==='stay')nxt();else if(a==='out'){delete S.cart[q.v];navBadge();nxt()}
else if(a==='buy'){WK.Q.splice(WK.i,1);const rest=WK.i<WK.Q.length;if(!rest)S.wk=wkOf();else S.wkLater=Date.now()+30*6e4;save();WK=null;$('#ask').remove();S.co=pd(q.v).sid;S.tab='checkout';meOn=false;render()}});
/* What shoppers say they bought is kept apart from sales Mukoto itself saw. */
function report(q,bought){const p=q.k==='shop'?null:pd(q.v),sid=p?p.sid:q.v;S.reports=(S.reports||[]).slice(-300);S.reports.push({id:'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),by:ACC.uid(),nm:uName(),pid:p?p.id:'',n:p?p.n:'',sid,amt:p?pr(p):0,pay:bought?q.pay:'',ok:bought?1:0,t:Date.now(),wk:wkOf(),st:''})}
setInterval(()=>weekly(),30000);setTimeout(()=>weekly(),6000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>weekly(),1500)});
/* The shop's side: customers who say they bought, for the shop to confirm. */
const repsOf=sid=>(S.reports||[]).filter(r=>r.sid===sid&&r.ok);
function repPage(){const L=repsOf(B().sid).sort((a,b)=>b.t-a.t);sheet('Reported purchases',`<p class="sm mute" style="margin:0 0 14px">Customers told us in the Friday check-in that they bought these from you outside Mukoto. These are not counted as verified sales until you confirm them.</p>${L.map(r=>`<div class="box"><div class="row sp"><b>${esc(r.n||'Purchase')}</b><b>${r.amt?M(r.amt):''}</b></div><p class="sm mute" style="margin:4px 0 0">${esc(r.nm)} · ${fm(r.t)} · ${esc({cash:'Cash',ecocash:'EcoCash',bank:'Bank',other:'Other'}[r.pay]||'')}</p>${r.st?`<span class="tg ${r.st==='yes'?'d':''}" style="margin-top:10px;display:inline-block">${r.st==='yes'?'Confirmed by you':'Not ours'}</span>`:`<div class="row" style="gap:8px;margin-top:12px"><button class="btn" style="flex:1" data-rep="yes" data-v="${r.id}">Yes, we sold it</button><button class="btn g" style="flex:1" data-rep="no" data-v="${r.id}">Not ours</button></div>`}</div>`).join('')||none('No reported purchases yet.')}`)}
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-rep]');if(!t)return;if(t.dataset.rep==='open'){repPage();return}const r=S.reports.find(x=>x.id===t.dataset.v);if(r){r.st=t.dataset.rep;save();repPage();srvRep&&srvRep(r)}});
/* ---------- Map containers at any height ---------- */
const HG={},hKey=()=>S.tab==='biz'?(S.nav?'bnav':'b'+(bp?'place':bmt)):S.mode==='nav'?(NV.on?'':'nav'):S.mode==='err'?'err':S.show?'sel':'st';
try{Object.assign(HG,JSON.parse(localStorage.getItem('mukotoHeights'))||{})}catch(e){}
const hTop=()=>Math.round(innerHeight-78),hMin=n=>{const g=n.querySelector('.grab'),t=[...n.children].find(c=>c.matches('.svc,.htags,.row'));const cs=getComputedStyle(n);return Math.round((g?g.offsetHeight:20)+(t?t.offsetHeight+10:40)+parseFloat(cs.paddingBottom))};
const hDef=(k,n)=>k==='st'?hMin(n):k==='bnav'||k==='nav'||k==='sel'||k==='bplace'?null:Math.round(innerHeight*.42);
function setH(n,h){const lo=hMin(n),v=Math.max(lo,Math.min(hTop(),h));n.style.height=v+'px';n.style.maxHeight='none';n.style.overflowY=v<=lo+4?'hidden':'auto';const d=n.closest('.dock');n.classList.toggle('min',v<=lo+4);if(d)d.classList.toggle('tall',v>innerHeight*.5);return v}
function fitH(){const n=$('#mapui .sh'),k=hKey();if(!n||!k||n.matches('.nvs'))return;n.style.height='';n.style.maxHeight='none';const h=HG[k]!=null?HG[k]*innerHeight:hDef(k,n);if(h==null){const a=Math.min(n.scrollHeight,innerHeight*.55);setH(n,a);return}setH(n,h)}
const keepH=()=>{try{localStorage.setItem('mukotoHeights',JSON.stringify(HG))}catch(e){}};
const slideH=(n,from,to)=>{if(calm()||Math.abs(from-to)<3)return;n.getAnimations().forEach(a=>a.cancel());n.animate([{height:from+'px'},{height:to+'px'}],{duration:Math.max(170,Math.min(340,Math.abs(to-from))),easing:'cubic-bezier(.22,1,.36,1)'})};
/* Drag to any height and it stays there. A quick flick goes all the way; a tap opens or closes. */
snapStep=function(dir){const n=$('#mapui .sh');if(!n)return;const from=n.offsetHeight,lo=hMin(n),mid=Math.round(innerHeight*.45),to=dir>0?hTop():dir<0?lo:from<=lo+8?mid:lo;HG[hKey()]=to/innerHeight;keepH();setH(n,to);slideH(n,from,n.offsetHeight);if(map&&S.mode==='st'&&S.tab==='map')padMap()};
sheetGo=function(from){const n=$('#mapui .sh');if(n)slideH(n,from,n.offsetHeight)};
const mapUIh=mapUI;mapUI=function(){const o=$('#mapui .sh'),y=o?o.scrollTop:0,k=o&&o.dataset.k;mapUIh();const n=$('#mapui .sh');if(!n||gd&&gd.on)return;fitH();n.dataset.k=hKey();if(k===n.dataset.k)n.scrollTop=y};
const mapSh=mapSheet;mapSheet=function(){if(gd&&gd.on){mapLate=true;return}const o=$('#mapui .sh'),y=o?o.scrollTop:0,k=o&&o.dataset.k;mapSh();const n=$('#mapui .sh');if(!n)return;fitH();n.dataset.k=hKey();if(k===n.dataset.k)n.scrollTop=y};
addEventListener('resize',()=>{if($('#mapui .sh')&&!(gd&&gd.on))fitH()});
/* ---------- Ownership: an imported account must be the shop's own ---------- */
X.own=X.own||{};X.codes=X.codes||{};
const ownOf=sid=>X.own[sid]=X.own[sid]||{};
const telKey=t=>String(t||'').replace(/\D/g,'').replace(/^00/,'').replace(/^0(?=\d{9}$)/,'263');
const hKeyOf=(k,h)=>k==='wa'?telKey(h):String(h||'').trim().toLowerCase().replace(/^@/,'').replace(/\/+$/,'');
/* The account a link points to: a phone number, a username or a web address. */
function whoIs(raw,want){raw=String(raw||'').trim();if(!raw)return null;if(want&&!/[./]/.test(raw.replace(/^@/,''))&&want!=='web'){const h=hKeyOf(want,raw);return h?{k:want,h}:null}
if(want==='wa'&&/^[+\d][\d\s()-]{7,}$/.test(raw))return{k:'wa',h:telKey(raw)};
let u;try{u=new URL(/^https?:/i.test(raw)?raw:'https://'+raw);if(!/\./.test(u.hostname))throw 0}catch(e){if(want&&/^@?[\w.]+$/.test(raw))return{k:want,h:hKeyOf(want,raw)};return null}
const host=u.hostname.toLowerCase().replace(/^(www|m|web|business)\./,''),k=(HOSTS.find(h=>h[0].test(host))||[])[1],seg=u.pathname.split('/').filter(Boolean).map(x=>{try{return decodeURIComponent(x)}catch(e){return x}});
if(!k)return host==='docs.google.com'?{k:'sheets',h:(u.pathname.match(/\/d\/([\w-]{20,})/)||[])[1]||'',u}:{k:'web',h:host,u};
let h='';if(k==='wa')h=(u.pathname.match(/\/(?:c\/|catalog\/)?(\d{8,15})/)||[])[1]||u.searchParams.get('phone')||'';
else if(k==='fb')h=u.searchParams.get('id')||(['share','groups','marketplace','pages','people','reel','watch','photo','story.php','permalink.php'].includes(seg[0])?(seg[0]==='pages'||seg[0]==='people'?seg[2]||'':''):seg[0]||'');
else if(k==='etsy')h=/^(etsy\.com|etsy\.me)$/.test(host)?(seg.includes('shop')?seg[seg.indexOf('shop')+1]||'':''):host.split('.')[0];
else if(k==='ebay')h=['usr','str'].includes(seg[0])?seg[1]||'':'';
else if(k==='yt')h=/^@/.test(seg[0]||'')?seg[0]:['channel','c','user'].includes(seg[0])?seg[1]||'':'';
else if(k==='tg')h=seg[0]==='s'?seg[1]||'':seg[0]||'';
else if(['p','reel','reels','stories','explore','tv','status','i','pin','video','t'].includes(seg[0]))h='';else h=seg[0]||'';
return{k,h:hKeyOf(k,h),u}}
const AUTO=['web'],EXPORT=['ig','fb'];
const codeOf=(sid,key)=>X.codes[sid+key]=X.codes[sid+key]||'mk-'+Array.from(crypto.getRandomValues(new Uint8Array(5)),b=>'abcdefghjkmnpqrstuvwxyz23456789'[b%31]).join('');
const showH=(k,h)=>k==='wa'?'+'+h:k==='web'||k==='sheets'?h:'@'+h;
/* The account on the shop's Mukoto profile for a platform. WhatsApp starts from the phone number the account signed up with. */
const claimOf=(sid,k)=>{const f=X.profile[sid]||{},o=ownOf(sid)[k];if(o)return o.h;if(k==='wa')return telKey(f.wa||f.phone||(ACC.get()||{}).phone);const s=String(f.social||'').split(/[\s,;]+/).map(x=>whoIs(x)).find(x=>x&&x.k===k&&x.h);return s?s.h:''};
const isMine=(sid,k,h)=>{const o=ownOf(sid)[k];return !!(o&&o.ok&&(!h||o.h===h))};
const taken=(sid,k,h)=>Object.entries(X.own).some(([id,o])=>id!==sid&&o[k]&&o[k].ok&&o[k].h===h);
/* Returns an error to show, or '' when the link matches this shop's profile. */
function matchMe(sid,w){const n=w.k==='web'?'website':PLN[w.k]||'account';if(!w.h)return'Paste the link to your own '+n+' profile or shop, not to a single post.';if(taken(sid,w.k,w.h))return showH(w.k,w.h)+' already belongs to another shop on Mukoto.';const c=claimOf(sid,w.k);if(c&&c!==w.h)return `That link is for ${showH(w.k,w.h)}, but your business profile says ${showH(w.k,c)}. You can only bring in your own account.`;const o=ownOf(sid);if(!o[w.k])o[w.k]={h:w.h,ok:0,t:Date.now()};keep();return''}
const markMine=(sid,k,h,how)=>{ownOf(sid)[k]={h,ok:Date.now(),how};const h_=((X.held||{})[sid]||{})[k];let n=0;if(h_){delete X.held[sid][k];n=h_.length;putRows(sid,{id:k},h_,false)}keep();return n};
